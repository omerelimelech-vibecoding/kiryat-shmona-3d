(()=>{var ui=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var o0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function a0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=Ao("canvas");return i.style.display="block",i}function Au(...i){let t="THREE."+i.shift();Pr?Pr("log",t,...i):console.log(t,...i)}function ep(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=ep(i);let t="THREE."+i.shift();if(Pr)Pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=ep(i);let t="THREE."+i.shift();if(Pr)Pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in Df||(Df[t]=!0,ge(...i))}function np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function h0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function u0(i,t,e){return i!==t?(e-i)/(t-i):0}function Mo(i,t,e){return(1-e)*i+e*t}function f0(i,t,e,n){return Mo(i,t,1-Math.exp(-e*n))}function d0(i,t=1){return t-Math.abs(Ru(i,t*2)-t)}function p0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function m0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function g0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function x0(i,t){return i+Math.random()*(t-i)}function _0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(Nf=i);let t=Nf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function y0(i){return i*yo}function M0(i){return i*Ir}function b0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function S0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function aa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function E0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function w0(){let i={enabled:!0,workingColorSpace:wo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?To:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wo]:{primaries:t,whitePoint:n,transfer:To,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ge,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}function Th(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Nh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function G0(i,t,e,n,s,r,o,a){let l;if(t.side===yn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Cs,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function ja(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Wa),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",c,qa);let h=G0(i,t,e,n,Wa,Xa,qa,Jf);if(h){let f=new Z;Co.getBarycoord(Jf,Wa,Xa,qa,f),s&&(i.getVertexAttribute("uv",a,Ya),i.getVertexAttribute("uv",l,Za),i.getVertexAttribute("uv",c,$a),h.uv=new Gt().addScaledVector(Ya,f.x).addScaledVector(Za,f.y).addScaledVector($a,f.z)),r&&(i.getVertexAttribute("uv1",a,Ya),i.getVertexAttribute("uv1",l,Za),i.getVertexAttribute("uv1",c,$a),h.uv1=new Gt().addScaledVector(Ya,f.x).addScaledVector(Za,f.y).addScaledVector($a,f.z)),o&&(i.getVertexAttribute("normal",a,Zf),i.getVertexAttribute("normal",l,$f),i.getVertexAttribute("normal",c,Kf),h.normal=new Z().addScaledVector(Zf,f.x).addScaledVector($f,f.y).addScaledVector(Kf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Z,materialIndex:0};Co.getNormal(Wa,Xa,qa,u.normal),h.face=u,h.barycoord=f}return h}function nl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(El.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),e.distanceSqToSegment(El,wl,kh,nd)>n)return;kh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kh);if(!(c<t.near||c>t.far))return{distance:c,point:nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function ad(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function X0(i,t){let e=1-i;return e*e*t}function q0(i,t){return 2*(1-i)*i*t}function Y0(i,t){return i*i*t}function bo(i,t,e,n){return X0(i,t)+q0(i,e)+Y0(i,n)}function Z0(i,t){let e=1-i;return e*e*e*t}function $0(i,t){let e=1-i;return 3*e*e*i*t}function K0(i,t){return 3*(1-i)*i*i*t}function J0(i,t){return i*i*i*t}function So(i,t,e,n,s){return Z0(i,t)+$0(i,e)+K0(i,n)+J0(i,s)}function j0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ap(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ig(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Fo(r,o,e,a,l,c,0),o}function ap(i,t,e,n,s){let r;if(s===pg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=cd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=cd(o/n|0,i[o],i[o+1],r);return r&&zr(r,r.next)&&(Bo(r),r=r.next),r}function $s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||ln(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&lg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tg(i,n,s,r):Q0(i)){t.push(l.i,i.i,c.i),Bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=eg($s(i),t),Fo(i,t,e,n,s,r,2)):o===2&&ng(i,t,e,n,s,r):Fo($s(i),t,e,n,s,r,1);break}}}function Q0(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&vo(s,a,r,l,o,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),_=Math.max(a,l,c),g=Math.max(h,f,u),x=$h(d,p,t,e,n),y=$h(_,g,t,e,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=x&&v&&v.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&vo(a,h,l,f,c,u,b.x,b.y)&&ln(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&vo(a,h,l,f,c,u,v.x,v.y)&&ln(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=x;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&vo(a,h,l,f,c,u,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&vo(a,h,l,f,c,u,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function eg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!zr(n,s)&&cp(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return $s(e)}function ng(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ug(o,a)){let l=hp(o,a);o=$s(o,o.next),l=$s(l,l.next),Fo(o,t,e,n,s,r,0),Fo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ig(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ap(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hg(c))}s.sort(sg);for(let r=0;r<s.length;r++)e=rg(s[r],e);return e}function sg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function rg(i,t){let e=og(i,t);if(!e)return t;let n=hp(e,i);return $s(n,n.next),$s(e,e.next)}function og(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(zr(i,e))return e;do{if(zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&ag(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function ag(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function lg(i,t,e,n){let s=i;do s.z===0&&(s.z=$h(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function $h(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function vo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&lp(i,t,e,n,s,r,o,a)}function ug(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fg(i,t)&&(Oo(i,t)&&Oo(t,i)&&dg(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||zr(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zr(i,t){return i.x===t.x&&i.y===t.y}function cp(i,t,e,n){let s=sl(ln(i,t,e)),r=sl(ln(i,t,n)),o=sl(ln(e,n,i)),a=sl(ln(e,n,t));return!!(s!==r&&o!==a||s===0&&il(i,e,t)||r===0&&il(i,n,t)||o===0&&il(e,i,n)||a===0&&il(e,t,n))}function il(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sl(i){return i>0?1:i<0?-1:0}function fg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function dg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hp(i,t){let e=Kh(i.i,i.x,i.y),n=Kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cd(i,t,e,n){let s=Kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function hd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ud(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fd(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}function Er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _g(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=fp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=_g(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function yd(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}function Nu(i,t,e,n){let s=Rg(n);switch(e){case vu:return i*t;case Ql:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case Is:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(t,8)/2;case ac:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case ra:case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(i){switch(i){case Zn:case mu:return{byteLength:1,components:1};case Xr:case gu:case Ui:return{byteLength:2,components:1};case Jl:case jl:return{byteLength:2,components:4};case Ni:case Kl:case kn:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var xi,Di,Md,nu,bd,js,Sd,Vr,Cs,yn,Ye,Qs,Wr,Ko,iu,su,Ed,tr,wd,Td,Ad,Rd,Cd,Pd,Id,Ld,ru,ou,Dd,Nd,Ud,Fd,Od,Bd,zd,kd,Hd,ul,fl,dl,Rr,pl,ml,gl,xl,Jo,Gd,Vd,qn,au,lu,cu,jo,hu,uu,fu,du,hs,Ps,Qo,ta,as,Gi,_l,cn,$l,pu,_n,Wd,Yn,Zn,mu,gu,Xr,Kl,Ni,kn,Ui,Jl,jl,er,xu,_u,vu,yu,ri,Vi,Yi,Ql,tc,Is,ec,nc,ea,na,ia,sa,ic,sc,rc,oc,ac,lc,cc,hc,uc,ra,fc,dc,pc,mc,gc,xc,_c,vc,yc,Mc,bc,Sc,Ec,wc,Tc,Ac,Rc,Cc,Pc,Ic,oa,Lc,Eo,vl,cl,Xh,qh,Yh,Zh,Xd,qr,qd,_i,Ze,wo,To,Ge,hl,Mu,bu,Yd,Zd,$d,Kd,Su,Jd,jd,Eu,wu,Qd,Tu,di,Cr,l0,Df,Pr,ip,Ri,In,Nf,yo,Ir,Dc,Gt,qe,Z,vh,Uf,Ee,yh,Ff,Of,Fe,dr,yl,T0,Lr,A0,bh,vn,Be,Ml,ei,Xs,bl,Le,pr,Ei,R0,C0,vs,Da,Qn,Bf,zf,Ci,Dr,P0,kf,mr,es,Na,uo,I0,L0,Hf,Gf,Vf,Wf,D0,gr,Sh,Eh,wh,Cn,pn,N0,Nr,op,wi,ks,ue,Ln,Ro,Ur,Ti,ns,Ah,is,xr,_r,Xf,Rh,Ch,Ph,Ih,Lh,Dh,Co,Wi,ss,Ai,Ua,vr,yr,Mr,ys,Ms,Hs,fo,Fa,Oa,Gs,U0,gn,Ba,F0,an,Fr,Or,re,O0,po,Uh,Pi,B0,fi,Fh,br,ti,mo,ki,za,ka,Ne,Oh,z0,k0,Fn,H0,Ii,rs,Bh,Ha,Ga,Ss,Tn,qf,Vs,Va,Yf,Wa,Xa,qa,Zf,$f,Kf,Ya,Za,$a,zh,Ka,Jf,Ja,fe,qs,ls,Sr,jf,Qa,Qf,V0,go,xo,Bn,Ws,W0,tl,Es,td,Sl,ws,El,wl,ed,_o,el,kh,nd,Ys,id,sd,Po,Io,ni,cs,Lo,Do,Xi,Zs,mi,Tl,ii,No,Al,rd,od,Hh,Gh,Vh,Rl,Cl,Pl,Il,Br,Ll,Dl,Nl,ld,Uo,Jh,qi,zo,zn,Li,up,gg,xg,gi,Ul,kr,ko,Ho,$e,Ks,Fl,Ts,Ol,Bl,zl,kl,si,As,Hl,Gl,Vl,Go,Rs,Wl,Xl,dp,ql,Vo,Wo,Wh,md,gd,Yl,ol,al,Hi,Xo,bs,xd,_d,On,qo,jh,Yo,Zo,wr,Tr,Hr,Zl,Lu,yg,Du,Mg,bg,Sg,Eg,wg,Tg,Ag,ll,Qh,rn,YM,vd,Js,Gr,eu,$o,Uu=ui(()=>{xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,nu=1,bd=2,js=1,Sd=2,Vr=3,Cs=0,yn=1,Ye=2,Qs=0,Wr=1,Ko=2,iu=3,su=4,Ed=5,tr=100,wd=101,Td=102,Ad=103,Rd=104,Cd=200,Pd=201,Id=202,Ld=203,ru=204,ou=205,Dd=206,Nd=207,Ud=208,Fd=209,Od=210,Bd=211,zd=212,kd=213,Hd=214,ul=0,fl=1,dl=2,Rr=3,pl=4,ml=5,gl=6,xl=7,Jo=0,Gd=1,Vd=2,qn=0,au=1,lu=2,cu=3,jo=4,hu=5,uu=6,fu=7,du=300,hs=301,Ps=302,Qo=303,ta=304,as=1e3,Gi=1001,_l=1002,cn=1003,$l=1004,pu=1005,_n=1006,Wd=1007,Yn=1008,Zn=1009,mu=1010,gu=1011,Xr=1012,Kl=1013,Ni=1014,kn=1015,Ui=1016,Jl=1017,jl=1018,er=1020,xu=35902,_u=35899,vu=1021,yu=1022,ri=1023,Vi=1026,Yi=1027,Ql=1028,tc=1029,Is=1030,ec=1031,nc=1033,ea=33776,na=33777,ia=33778,sa=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,ra=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,Mc=37816,bc=37817,Sc=37818,Ec=37819,wc=37820,Tc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,oa=36285,Lc=36286,Eo=2300,vl=2301,cl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402,Xd=3200,qr=0,qd=1,_i="",Ze="srgb",wo="srgb-linear",To="linear",Ge="srgb",hl=7680,Mu=7682,bu=514,Yd=519,Zd=512,$d=513,Kd=514,Su=515,Jd=516,jd=517,Eu=518,wu=519,Qd=35044,Tu="300 es",di=2e3,Cr=2001;l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l0.Float16Array=Float16Array);Df={},Pr=null;ip={[ul]:ul,[dl]:gl,[pl]:pl,[Rr]:ml,[fl]:fl,[gl]:dl,[xl]:xl,[ml]:Rr},Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,yo=Math.PI/180,Ir=180/Math.PI;Dc={DEG2RAD:yo,RAD2DEG:Ir,generateUUID:Yr,clamp:Re,euclideanModulo:Ru,mapLinear:h0,inverseLerp:u0,lerp:Mo,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:_0,seededRandom:v0,degToRad:y0,radToDeg:M0,isPowerOfTwo:b0,ceilPowerOfTwo:S0,floorPowerOfTwo:aa,setQuaternionFromProperEuler:E0,normalize:rp,denormalize:sp},Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*_;g<0&&(u=-u,d=-d,p=-p,_=-_,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+_*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new Z,Uf=new qe,Ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],g=s[3],x=s[6],y=s[1],b=s[4],v=s[7],S=s[2],M=s[5],m=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*g+a*b+l*M,r[6]=o*x+a*v+l*m,r[1]=c*_+h*y+f*S,r[4]=c*g+h*b+f*M,r[7]=c*x+h*v+f*m,r[2]=u*_+d*y+p*S,r[5]=u*g+d*b+p*M,r[8]=u*x+d*v+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yh=new Ee,Ff=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Fe=w0();yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Ao("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,Lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};A0=0,bh=new Z,vn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=_n,o=Yn,a=ri,l=Zn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Yr(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=du;vn.DEFAULT_ANISOTROPY=1;Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,S=(x+1)/2,M=(h+u)/4,m=(f+_)/4,w=(p+g)/4;return b>v&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=m/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=m/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},bl=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,C0)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),vs.crossVectors(n,Qn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),vs.crossVectors(n,Qn)),vs.normalize(),Da.crossVectors(Qn,vs),s[0]=vs.x,s[4]=Da.x,s[8]=Qn.x,s[1]=vs.y,s[5]=Da.y,s[9]=Qn.y,s[2]=vs.z,s[6]=Da.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],g=n[10],x=n[14],y=n[3],b=n[7],v=n[11],S=n[15],M=s[0],m=s[4],w=s[8],L=s[12],P=s[1],H=s[5],$=s[9],R=s[13],N=s[2],I=s[6],F=s[10],z=s[14],Q=s[3],tt=s[7],nt=s[11],D=s[15];return r[0]=o*M+a*P+l*N+c*Q,r[4]=o*m+a*H+l*I+c*tt,r[8]=o*w+a*$+l*F+c*nt,r[12]=o*L+a*R+l*z+c*D,r[1]=h*M+f*P+u*N+d*Q,r[5]=h*m+f*H+u*I+d*tt,r[9]=h*w+f*$+u*F+d*nt,r[13]=h*L+f*R+u*z+d*D,r[2]=p*M+_*P+g*N+x*Q,r[6]=p*m+_*H+g*I+x*tt,r[10]=p*w+_*$+g*F+x*nt,r[14]=p*L+_*R+g*z+x*D,r[3]=y*M+b*P+v*N+S*Q,r[7]=y*m+b*H+v*I+S*tt,r[11]=y*w+b*$+v*F+S*nt,r[15]=y*L+b*R+v*z+S*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],g=t[11],x=t[15],y=l*d-c*u,b=a*d-c*f,v=a*u-l*f,S=o*d-c*h,M=o*u-l*h,m=o*f-a*h;return e*(_*y-g*b+x*v)-n*(p*y-g*S+x*M)+s*(p*b-_*S+x*m)-r*(p*v-_*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],g=t[14],x=t[15],y=e*a-n*o,b=e*l-s*o,v=e*c-r*o,S=n*l-s*a,M=n*c-r*a,m=s*c-r*l,w=h*_-f*p,L=h*g-u*p,P=h*x-d*p,H=f*g-u*_,$=f*x-d*_,R=u*x-d*g,N=y*R-b*$+v*H+S*P-M*L+m*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/N;return t[0]=(a*R-l*$+c*H)*I,t[1]=(s*$-n*R-r*H)*I,t[2]=(_*m-g*M+x*S)*I,t[3]=(u*M-f*m-d*S)*I,t[4]=(l*P-o*R-c*L)*I,t[5]=(e*R-s*P+r*L)*I,t[6]=(g*v-p*m-x*b)*I,t[7]=(h*m-u*v+d*b)*I,t[8]=(o*$-a*P+c*w)*I,t[9]=(n*P-e*$-r*w)*I,t[10]=(p*M-_*v+x*y)*I,t[11]=(f*v-h*M-d*y)*I,t[12]=(a*L-o*H-l*w)*I,t[13]=(e*H-n*L+s*w)*I,t[14]=(_*b-p*S-g*y)*I,t[15]=(h*S-f*b+u*y)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,_=o*h,g=o*f,x=a*f,y=l*c,b=l*h,v=l*f,S=n.x,M=n.y,m=n.z;return s[0]=(1-(_+x))*S,s[1]=(d+v)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(u+x))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+b)*m,s[9]=(g-y)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,f=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Cr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===di)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Cr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new Z,Ei=new Le,R0=new Z(0,0,0),C0=new Z(1,1,1),vs=new Z,Da=new Z,Qn=new Z,Bf=new Le,zf=new qe,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zf.setFromEuler(this),this.setFromQuaternion(zf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,kf=new Z,mr=new qe,es=new Le,Na=new Z,uo=new Z,I0=new Z,L0=new qe,Hf=new Z(1,0,0),Gf=new Z(0,1,0),Vf=new Z(0,0,1),Wf={type:"added"},D0={type:"removed"},gr={type:"childadded",child:null},Sh={type:"childremoved",child:null},Eh=!0,wh=!0,Cn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Ci,n=new qe,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ee}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Hf,t)}rotateY(t){return this.rotateOnAxis(Gf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hf,t)}translateY(t){return this.translateOnAxis(Gf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(uo,Na,this.up):es.lookAt(Na,uo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(es),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wf),gr.child=t,this.dispatchEvent(gr),gr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wf),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh=t}};Cn.DEFAULT_UP=new Z(0,1,0);pn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},N0={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ks={h:0,s:0,l:0};ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Ru(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Th(o,r,t+1/3),this.g=Th(o,r,t),this.b=Th(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Fe.workingToColorSpace(Ln.copy(this),t),Math.round(Re(Ln.r*255,0,255))*65536+Math.round(Re(Ln.g*255,0,255))*256+Math.round(Re(Ln.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Ze){Fe.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(ks),wi.s===0&&(wi.h=ks.h),ks.s===0&&(ks.h=wi.h);let n=Mo(wi.h,ks.h,e),s=Mo(wi.s,ks.s,e),r=Mo(wi.l,ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ue;ue.NAMES=op;Ro=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new Z,ns=new Z,Ah=new Z,is=new Z,xr=new Z,_r=new Z,Xf=new Z,Rh=new Z,Ch=new Z,Ph=new Z,Ih=new Be,Lh=new Be,Dh=new Be,Co=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ti.subVectors(t,e),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ti.subVectors(s,e),ns.subVectors(n,e),Ah.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(ns),l=Ti.dot(Ah),c=ns.dot(ns),h=ns.dot(Ah),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ih.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(t,e),Lh.fromBufferAttribute(t,n),Dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(t,e,n,s){return Ti.subVectors(n,e),ns.subVectors(t,e),Ti.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ti.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),_r.subVectors(r,n),Rh.subVectors(t,n);let l=xr.dot(Rh),c=_r.dot(Rh);if(l<=0&&c<=0)return e.copy(n);Ch.subVectors(t,s);let h=xr.dot(Ch),f=_r.dot(Ch);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(xr,o);Ph.subVectors(t,r);let d=xr.dot(Ph),p=_r.dot(Ph);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(_r,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Xf.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Xf,a);let x=1/(g+_+u);return o=_*x,a=u*x,e.copy(n).addScaledVector(xr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(t.matrixWorld),this.union(Ua)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fo),Fa.subVectors(this.max,fo),vr.subVectors(t.a,fo),yr.subVectors(t.b,fo),Mr.subVectors(t.c,fo),!Nh(U0,vr,yr,Mr,Fa)))return!1;ys.subVectors(yr,vr),Ms.subVectors(Mr,yr),Hs.subVectors(vr,Mr);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Hs.z,Hs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Hs.z,0,-Hs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Hs.y,Hs.x,0];return Nh(e,vr,yr,Mr,Fa)?(Oa.crossVectors(ys,Ms),e=[Oa.x,Oa.y,Oa.z],Nh(e,vr,yr,Mr,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ai=new Z,Ua=new Wi,vr=new Z,yr=new Z,Mr=new Z,ys=new Z,Ms=new Z,Hs=new Z,fo=new Z,Fa=new Z,Oa=new Z,Gs=new Z,U0=[1,0,0,0,1,0,0,0,1];gn=new Z,Ba=new Gt,F0=0,an=class extends Ri{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:F0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Cu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rp(t,this.array)}},Fr=class extends an{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Or=class extends an{constructor(t,e,n){super(new Uint32Array(t),e,n)}},re=class extends an{constructor(t,e,n){super(new Float32Array(t),e,n)}},O0=new Wi,po=new Z,Uh=new Z,Pi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):O0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Uh)),this.expandByPoint(po.copy(t.center).sub(Uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},B0=0,fi=new Le,Fh=new Cn,br=new Z,ti=new Wi,mo=new Wi,ki=new Z,za=new Z,ka=new Z,Ne=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(a0(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,ti.min),ka.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(za.addVectors(ti.min,mo.min),ka.addVectors(ti.max,mo.max),ti.expandByPoint(za),ti.expandByPoint(ka)):(ti.expandByPoint(mo.min),ti.expandByPoint(mo.max))}ti.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ki.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(t,c),ki.add(br)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new Z,l[L]=new Z;let h=new Z,f=new Z,u=new Z,d=new Gt,p=new Gt,_=new Gt,g=new Z,x=new Z;function y(L,P,H){c[L]=c[P]=c[H]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),u.fromBufferAttribute(n,H),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,H),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let $=1/(p.x*_.y-_.x*p.y);isFinite($)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar($),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar($),a[L].add(g),a[P].add(g),a[H].add(g),l[L].add(x),l[P].add(x),l[H].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,P=b.length;L<P;++L){let H=b[L],$=H.start,R=H.count;for(let N=$,I=Math.min(t.count,$+R);N<I;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new Z,S=new Z,M=new Z,m=new Z;function w(L){M.fromBufferAttribute(s,L),m.copy(M);let P=a[L];v.copy(P),v.sub(M.multiplyScalar(M.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),S.crossVectors(m,P);let $=S.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,$)}for(let L=0,P=n.count;L<P;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new an(u,h,f)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new Z,z0=new Z,k0=new Ee,Fn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oh.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(Oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,Ii=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Wr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rs=new Z,Bh=new Z,Ha=new Z,Ga=new Z,Ss=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bh.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),Ga.copy(this.origin).sub(Bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ha),a=Ga.dot(this.direction),l=-Ga.dot(Ha),c=Ga.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bh).addScaledVector(Ha,u),d}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,v=Math.abs(l),S=Math.abs(c),M=Math.abs(h),m,w,L,P,H,$,R,N,I,F,z,Q;if(v>=S&&v>=M?(L=l,$=f,I=p,Q=x,l>=0?(m=c,w=h,P=u,H=d,R=_,N=g,F=y,z=b):(m=h,w=c,P=d,H=u,R=g,N=_,F=b,z=y)):S>=M?(L=c,$=u,I=_,Q=y,c>=0?(m=h,w=l,P=d,H=f,R=g,N=p,F=b,z=x):(m=l,w=h,P=f,H=d,R=p,N=g,F=x,z=b)):(L=h,$=d,I=g,Q=b,h>=0?(m=l,w=c,P=f,H=u,R=p,N=_,F=x,z=y):(m=c,w=l,P=u,H=f,R=_,N=p,F=y,z=x)),L===0)return null;let tt=m/L,nt=w/L,D=1/L,O=P-tt*$,k=H-nt*$,C=R-tt*I,T=N-nt*I,W=F-tt*Q,U=z-nt*Q,K=W*T-U*C,q=O*U-k*W,G=C*k-T*O;if(s){if(K<0||q<0||G<0)return null}else if((K<0||q<0||G<0)&&(K>0||q>0||G>0))return null;let Y=K+q+G;if(Y===0)return null;let ut=D*(K*$+q*I+G*Q);return(Y>0?ut<0:ut>0)?null:this.at(ut/Y,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qf=new Le,Vs=new Ss,Va=new Pi,Yf=new Z,Wa=new Z,Xa=new Z,qa=new Z,Zf=new Z,$f=new Z,Kf=new Z,Ya=new Gt,Za=new Gt,$a=new Gt,zh=new Be,Ka=new Be,Jf=new Z,Ja=new Z,fe=class extends Cn{constructor(t=new Ne,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ka.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(zh.fromBufferAttribute(o[c],e),a?Ka.addScaledVector(zh,f):Ka.addScaledVector(zh.sub(n),f))}n.add(Ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(Va.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Va,Yf)===null||Vs.origin.distanceToSquared(Yf)>(t.far-t.near)**2))&&(qf.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(qf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],x=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=b;v<S;v+=3){let M=a.getX(v),m=a.getX(v+1),w=a.getX(v+2);s=ja(this,x,t,n,c,h,f,M,m,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let y=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=ja(this,o,t,n,c,h,f,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let g=u[p],x=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=b;v<S;v+=3){let M=v,m=v+1,w=v+2;s=ja(this,x,t,n,c,h,f,M,m,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,x=_;g<x;g+=3){let y=g,b=g+1,v=g+2;s=ja(this,o,t,n,c,h,f,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};qs=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,h=cn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ls=class extends an{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new Le,jf=new Le,Qa=[],Qf=new Wi,V0=new Le,go=new fe,xo=new Pi,Bn=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,V0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Qf.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),xo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),t.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),jf.multiplyMatrices(n,Sr),go.matrixWorld=jf,go.raycast(t,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,e.push(l)}Qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,Ql,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new Pi,W0=new Gt(.5,.5),tl=new Z,Es=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],g=r[10],x=r[11],y=r[12],b=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,x-p,S-y).normalize(),s[1].setComponents(c+o,d+h,x+p,S+y).normalize(),s[2].setComponents(c+a,d+f,x+_,S+b).normalize(),s[3].setComponents(c-a,d-f,x-_,S-b).normalize(),n)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,d-u,x-g,S-v).normalize();else if(s[4].setComponents(c-l,d-u,x-g,S-v).normalize(),e===di)s[5].setComponents(c+l,d+u,x+g,S+v).normalize();else if(e===Cr)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=W0.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tl.x=s.normal.x>0?t.max.x:t.min.x,tl.y=s.normal.y>0?t.max.y:t.min.y,tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new Le,Sl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},ws=class extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},El=new Z,wl=new Z,ed=new Le,_o=new Ss,el=new Pi,kh=new Z,nd=new Z,Ys=class extends Cn{constructor(t=new Ne,e=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)El.fromBufferAttribute(e,s-1),wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=El.distanceTo(wl);t.setAttribute("lineDistance",new re(n,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;ed.copy(s).invert(),_o.copy(t.ray).applyMatrix4(ed);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let x=h.getX(_),y=h.getX(_+1),b=nl(this,t,_o,l,x,y,_);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(d),x=nl(this,t,_o,l,_,g,p-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=c){let x=nl(this,t,_o,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=nl(this,t,_o,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};id=new Z,sd=new Z,Po=class extends Ys{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)id.fromBufferAttribute(e,s),sd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+id.distanceTo(sd);t.setAttribute("lineDistance",new re(n,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Io=class extends vn{constructor(t=[],e=hs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ni=class extends vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends vn{constructor(t,e,n=Ni,s,r,o,a=cn,l=cn,c,h=Vi,f=1){if(h!==Vi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lo=class extends cs{constructor(t,e=Ni,n=hs,s,r,o=cn,a=cn,l,c=Vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Do=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xi=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function p(_,g,x,y,b,v,S,M,m,w,L){let P=v/m,H=S/w,$=v/2,R=S/2,N=M/2,I=m+1,F=w+1,z=0,Q=0,tt=new Z;for(let nt=0;nt<F;nt++){let D=nt*H-R;for(let O=0;O<I;O++){let k=O*P-$;tt[_]=k*y,tt[g]=D*b,tt[x]=N,c.push(tt.x,tt.y,tt.z),tt[_]=0,tt[g]=0,tt[x]=M>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(O/m),f.push(1-nt/w),z+=1}}for(let nt=0;nt<w;nt++)for(let D=0;D<m;D++){let O=u+D+I*nt,k=u+D+I*(nt+1),C=u+(D+1)+I*(nt+1),T=u+(D+1)+I*nt;l.push(O,k,T),l.push(k,C,T),Q+=6}a.addGroup(d,Q,L),d+=Q,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zs=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Z,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mi=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],g=n/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new re(f,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function y(){let v=new Z,S=new Z,M=0,m=(e-t)/n;for(let w=0;w<=r;w++){let L=[],P=w/r,H=P*(e-t)+t;for(let $=0;$<=s;$++){let R=$/s,N=R*l+a,I=Math.sin(N),F=Math.cos(N);S.x=H*I,S.y=-P*n+g,S.z=H*F,f.push(S.x,S.y,S.z),v.set(I,m,F).normalize(),u.push(v.x,v.y,v.z),d.push(R,1-P),L.push(p++)}_.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let P=_[L][w],H=_[L+1][w],$=_[L+1][w+1],R=_[L][w+1];(t>0||L!==0)&&(h.push(P,H,R),M+=3),(e>0||L!==r-1)&&(h.push(H,$,R),M+=3)}c.addGroup(x,M,0),x+=M}function b(v){let S=p,M=new Gt,m=new Z,w=0,L=v===!0?t:e,P=v===!0?1:-1;for(let $=1;$<=s;$++)f.push(0,g*P,0),u.push(0,P,0),d.push(.5,.5),p++;let H=p;for(let $=0;$<=s;$++){let N=$/s*l+a,I=Math.cos(N),F=Math.sin(N);m.x=L*F,m.y=g*P,m.z=L*I,f.push(m.x,m.y,m.z),u.push(0,P,0),M.x=I*.5+.5,M.y=F*.5*P+.5,d.push(M.x,M.y),p++}for(let $=0;$<s;$++){let R=S+$,N=H+$;v===!0?h.push(N,N+1,R):h.push(N+1,N,R),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new Z,v=new Z,S=new Z;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],v),d(e[M+2],S),l(b,v,S,y)}function l(y,b,v,S){let M=S+1,m=[];for(let w=0;w<=M;w++){m[w]=[];let L=y.clone().lerp(v,w/M),P=b.clone().lerp(v,w/M),H=M-w;for(let $=0;$<=H;$++)$===0&&w===M?m[w][$]=L:m[w][$]=L.clone().lerp(P,$/H)}for(let w=0;w<M;w++)for(let L=0;L<2*(M-w)-1;L++){let P=Math.floor(L/2);L%2===0?(u(m[w][P+1]),u(m[w+1][P]),u(m[w][P])):(u(m[w][P+1]),u(m[w+1][P+1]),u(m[w+1][P]))}}function c(y){let b=new Z;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new Z;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=g(y)/2/Math.PI+.5,S=x(y)/Math.PI+.5;o.push(v,1-S)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],S=o[y+4],M=Math.max(b,v,S),m=Math.min(b,v,S);M>.9&&m<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let y=new Z,b=new Z,v=new Z,S=new Z,M=new Gt,m=new Gt,w=new Gt;for(let L=0,P=0;L<r.length;L+=9,P+=6){y.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(o[P+0],o[P+1]),m.set(o[P+2],o[P+3]),w.set(o[P+4],o[P+5]),S.copy(y).add(b).add(v).divideScalar(3);let H=g(S);_(M,P+0,y,H),_(m,P+2,b,H),_(w,P+4,v,H)}}function _(y,b,v,S){S<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],o=[],a=new Z,l=new Le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},No=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Al=class extends No{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};rd=new Z,od=new Z,Hh=new Pu,Gh=new Pu,Vh=new Pu,Rl=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),c=od);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Hh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,g),Gh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,g),Vh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Gh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Vh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Hh.calc(l),Gh.calc(l),Vh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Cl=class extends ii{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends ii{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(So(t,s.x,r.x,o.x,a.x),So(t,s.y,r.y,o.y,a.y),So(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends ii{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends ii{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends ii{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bo(t,s.x,r.x,o.x),bo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends ii{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bo(t,s.x,r.x,o.x),bo(t,s.y,r.y,o.y),bo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ad(a,l.x,c.x,h.x,f.x),ad(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},ld=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Rl,CubicBezierCurve:Cl,CubicBezierCurve3:Pl,EllipseCurve:No,LineCurve:Il,LineCurve3:Br,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:Dl,SplineCurve:Nl}),Uo=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ld[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ld[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};Jh=class{static triangulate(t,e,n=2){return j0(t,e,n)}},qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hd(t),ud(n,t);let o=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ud(n,e[l]);let a=Jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};zo=class i extends Tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},zn=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],_=[],g=[];for(let x=0;x<h;x++){let y=x*u-o;for(let b=0;b<c;b++){let v=b*f-r;p.push(v,-y,0),_.push(0,0,1),g.push(b/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let b=y+c*x,v=y+c*(x+1),S=y+1+c*(x+1),M=y+1+c*x;d.push(b,v,M),d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Li=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new Z,u=new Z,d=[],p=[],_=[],g=[];for(let x=0;x<=n;x++){let y=[],b=x/n,v=o+b*a,S=t*Math.cos(v),M=Math.sqrt(t*t-S*S),m=0;x===0&&o===0?m=.5/e:x===n&&l===Math.PI&&(m=-.5/e);for(let w=0;w<=e;w++){let L=w/e,P=s+L*r;f.x=-M*Math.cos(P),f.y=S,f.z=M*Math.sin(P),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(L+m,1-b),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let b=h[x][y+1],v=h[x][y],S=h[x+1][y],M=h[x+1][y+1];(x!==0||o>0)&&d.push(b,v,M),(x!==n-1||l<Math.PI)&&d.push(v,S,M)}this.setIndex(d),this.setAttribute("position",new re(p,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};up={clone:nr,merge:Dn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ul=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kr=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ko=class extends kr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ho=class extends Ii{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ue(16777215),this.specular=new ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$e=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ks=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,a=2*e-n;break;case Zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=t,l=2*n-e;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,x=-u*g+2*u*_-u*p,y=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let S=0;S!==a;++S)r[S]=x*o[h+S]+y*o[c+S]+b*o[l+S]+v*o[f+S];return r}},Bl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},zl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kl=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],x=d*u+p*2,y=f[x],b=f[x+1],v=t*u+p*2,S=h[v],M=h[v+1],m=vg(n,e,y,S,s);r[p]=fp(m,_,b,M,g)}return r}};si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),rl(t.settings)&&(n.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case vl:e=this.InterpolantFactoryMethodLinear;break;case cl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;rl(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;rl(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ye("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&c0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=vl;As=class extends si{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Eo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;Hl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="color";Gl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="number";Vl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Go=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;Rs=class extends si{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Eo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;Wl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="vector";Xl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";Vo=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wo=class extends Vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wh=new Le,md=new Z,gd=new Z,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ol=new Z,al=new qe,Hi=new Z,Xo=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ol,al,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,al,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new Z,xd=new Gt,_d=new Gt,On=class extends Xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,xd,_d),e.subVectors(_d,xd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qo=class extends Xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends Yl{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yo=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Zo=class extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},wr=-90,Tr=1,Hr=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(wr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new On(wr,Tr,t,e);r.layers=this.layers,this.add(r);let o=new On(wr,Tr,t,e);o.layers=this.layers,this.add(o);let a=new On(wr,Tr,t,e);a.layers=this.layers,this.add(a);let l=new On(wr,Tr,t,e);l.layers=this.layers,this.add(l);let c=new On(wr,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Lu="\\[\\]\\.:\\/",yg=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",Mg="[^"+Lu.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",Du),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Tg=new RegExp("^"+bg+Sg+Eg+wg+"$"),Ag=["material","materials","bones","map"],ll=["__proto__","constructor","prototype"],Qh=class{constructor(t,e,n){let s=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(t){let e=Tg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(ll.includes(n)||ll.includes(e.objectIndex)||ll.includes(s)||ll.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Qh;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];YM=new Float32Array(1),vd=new Le,Js=class{constructor(t,e,n=0,s=1/0){this.ray=new Ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(yd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(yd),n}};Gr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},eu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},$o=class extends Ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Up(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ug(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Oc(i,t,e){return new ha(i,{minFilter:Yn,generateMipmaps:t,type:Ui,colorSpace:wo,depthBuffer:e})}function Kr(i,t,e){return new gi({name:i,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:yn,blending:Qs,depthTest:!1,depthWrite:!1})}function pp(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function x1(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function v1(i,t,e,n,s,r){let o=new ue(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let m=M.mapping;(m===hs||m===Ps||m===Qo||m===ta)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=t.get(M)}return M}function g(S){let M=S.background,m=d.get(S);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(S,m));let w=S.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==w){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Bu(i)),m.renderTarget=p.fromTexture(M,w,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function x(S){let M=!1,m=_(S);m===null?b(o,a):m&&m.isColor&&(b(m,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new fe(new Xi(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:nr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=Fe.getTransfer(m.colorSpace)!==Ge,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new fe(new zn(2,2),new gi({name:"BackgroundMaterial",uniforms:nr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(m.colorSpace)!==Ge,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,M){S.getRGB(Nc,Iu(i)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,b(o,a)},render:x,addToRenderList:y,dispose:v}}function y1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(H,$,R,N,I){let F=!1,z=f(H,N,R,$);r!==z&&(r=z,c(r.object)),F=d(H,N,R,I),F&&p(H,N,R,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(H,$,R,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function f(H,$,R,N){let I=N.wireframe===!0,F=n[$.id];F===void 0&&(F={},n[$.id]=F);let z=H.isInstancedMesh===!0?H.id:0,Q=F[z];Q===void 0&&(Q={},F[z]=Q);let tt=Q[R.id];tt===void 0&&(tt={},Q[R.id]=tt);let nt=tt[I];return nt===void 0&&(nt=u(l()),tt[I]=nt),nt}function u(H){let $=[],R=[],N=[];for(let I=0;I<e;I++)$[I]=0,R[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:R,attributeDivisors:N,object:H,attributes:{},index:null}}function d(H,$,R,N){let I=r.attributes,F=$.attributes,z=0,Q=R.getAttributes();for(let tt in Q)if(Q[tt].location>=0){let D=I[tt],O=F[tt];if(O===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(O=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(O=H.instanceColor)),D===void 0||D.attribute!==O||O&&D.data!==O.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(H,$,R,N){let I={},F=$.attributes,z=0,Q=R.getAttributes();for(let tt in Q)if(Q[tt].location>=0){let D=F[tt];D===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(D=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(D=H.instanceColor));let O={};O.attribute=D,D&&D.data&&(O.data=D.data),I[tt]=O,z++}r.attributes=I,r.attributesNum=z,r.index=N}function _(){let H=r.newAttributes;for(let $=0,R=H.length;$<R;$++)H[$]=0}function g(H){x(H,0)}function x(H,$){let R=r.newAttributes,N=r.enabledAttributes,I=r.attributeDivisors;R[H]=1,N[H]===0&&(i.enableVertexAttribArray(H),N[H]=1),I[H]!==$&&(i.vertexAttribDivisor(H,$),I[H]=$)}function y(){let H=r.newAttributes,$=r.enabledAttributes;for(let R=0,N=$.length;R<N;R++)$[R]!==H[R]&&(i.disableVertexAttribArray(R),$[R]=0)}function b(H,$,R,N,I,F,z){z===!0?i.vertexAttribIPointer(H,$,R,I,F):i.vertexAttribPointer(H,$,R,N,I,F)}function v(H,$,R,N){_();let I=N.attributes,F=R.getAttributes(),z=$.defaultAttributeValues;for(let Q in F){let tt=F[Q];if(tt.location>=0){let nt=I[Q];if(nt===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(nt=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(nt=H.instanceColor)),nt!==void 0){let D=nt.normalized,O=nt.itemSize,k=t.get(nt);if(k===void 0)continue;let C=k.buffer,T=k.type,W=k.bytesPerElement,U=T===i.INT||T===i.UNSIGNED_INT||nt.gpuType===Kl;if(nt.isInterleavedBufferAttribute){let K=nt.data,q=K.isInterleavedBuffer===!0?K.stride:K.itemSize,G=nt.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let Y=0;Y<tt.locationSize;Y++)x(tt.location+Y,K.meshPerAttribute);H.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Y=0;Y<tt.locationSize;Y++)g(tt.location+Y);i.bindBuffer(i.ARRAY_BUFFER,C);for(let Y=0;Y<tt.locationSize;Y++)b(tt.location+Y,O/tt.locationSize,T,D,q*W,(G+O/tt.locationSize*Y)*W,U)}else{if(nt.isInstancedBufferAttribute){for(let K=0;K<tt.locationSize;K++)x(tt.location+K,nt.meshPerAttribute);H.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let K=0;K<tt.locationSize;K++)g(tt.location+K);i.bindBuffer(i.ARRAY_BUFFER,C);for(let K=0;K<tt.locationSize;K++)b(tt.location+K,O/tt.locationSize,T,D,O*W,O/tt.locationSize*K*W,U)}}else if(z!==void 0){let D=z[Q];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(tt.location,D);break;case 3:i.vertexAttrib3fv(tt.location,D);break;case 4:i.vertexAttrib4fv(tt.location,D);break;default:i.vertexAttrib1fv(tt.location,D)}}}}y()}function S(){L();for(let H in n){let $=n[H];for(let R in $){let N=$[R];for(let I in N){let F=N[I];for(let z in F)h(F[z].object),delete F[z];delete N[I]}}delete n[H]}}function M(H){if(n[H.id]===void 0)return;let $=n[H.id];for(let R in $){let N=$[R];for(let I in N){let F=N[I];for(let z in F)h(F[z].object),delete F[z];delete N[I]}}delete n[H.id]}function m(H){for(let $ in n){let R=n[$];for(let N in R){let I=R[N];if(I[H.id]===void 0)continue;let F=I[H.id];for(let z in F)h(F[z].object),delete F[z];delete I[H.id]}}}function w(H){for(let $ in n){let R=n[$],N=H.isInstancedMesh===!0?H.id:0,I=R[N];if(I!==void 0){for(let F in I){let z=I[F];for(let Q in z)h(z[Q].object),delete z[Q];delete I[F]}delete R[N],Object.keys(R).length===0&&delete n[$]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function M1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function b1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ri&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let w=m===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Zn&&m!==kn&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:M}}function S1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,b=y*4,v=x.clippingState||null;l.value=v,v=h(p,u,b,d);for(let S=0;S!==b;++S)v[S]=e[S];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let x=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,v=d;b!==_;++b,v+=4)o.copy(f[b]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function C1(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function P1(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function I1(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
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
	`)}function L1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Qo||d===ta)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new ha(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Qo||d===ta,_=d===hs||d===Ps;if(p||_){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new $r(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new $r(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===Qo?u.mapping=hs:d===ta&&(u.mapping=Ps),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function D1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,b=g.count>=65535?Or:Fr,v=new b(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let m=_.array;x=_.version;for(let w=0,L=0;w<y;w+=3){let P=m[w+0],H=m[w+1],$=m[w+2];S[L++]=P,S[L++]=H,S[L++]=H,S[L++]=$,S[L++]=$,S[L++]=P}}else{x=g.version;for(let m=0,w=0;m<y;m+=3){let L=m+0,P=m+1,H=m+2;S[w++]=L,S[w++]=P,S[w++]=P,S[w++]=H,S[w++]=H,S[w++]=L}}v.version=x;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function u(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function U1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O1(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*f),m=new Xs(M,v,S,f);m.type=kn,m.needsUpdate=!0;let w=b*4;for(let P=0;P<f;P++){let H=g[P],$=x[P],R=y[P],N=v*S*4*P;for(let I=0;I<H.count;I++){let F=I*w;d===!0&&(s.fromBufferAttribute(H,I),M[N+F+0]=s.x,M[N+F+1]=s.y,M[N+F+2]=s.z,M[N+F+3]=0),p===!0&&(s.fromBufferAttribute($,I),M[N+F+4]=s.x,M[N+F+5]=s.y,M[N+F+6]=s.z,M[N+F+7]=0),_===!0&&(s.fromBufferAttribute(R,I),M[N+F+8]=s.x,M[N+F+9]=s.y,M[N+F+10]=s.z,M[N+F+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new Gt(v,S)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function B1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function k1(i,t,e,n,s,r){let o=new ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ne;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let f=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fe(h,f),d=new qo(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,y=null,b=[],v=!1,S=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let w=0;w<b.length;w++){let L=b[w];L.setSize&&L.setSize(M,m)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let m=o.width,w=o.height;b.length>0&&a===null&&(a=new ei(m,w,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new ei(m,w,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(P=>P.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new cs(m,w),r===!0&&(c.format=Yi,c.type=er)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let P=0;P<b.length;P++){let H=b[P];H.setSize&&H.setSize(m,w),L&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===qn&&b.length===0)return!1;if(y=m,m!==null){let w=m.width,L=m.height;(o.width!==w||o.height!==L)&&this.setSize(w,L)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=qn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),w=(m-S)/1e3;S=m;let L=o,P=a;for(let H=0;H<b.length;H++){let $=b[H];$.enabled!==!1&&($.render(M,P,L,w),$.needsSwap!==!1&&(L=P,P=P===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},Fe.getTransfer(p)===Ge&&(f.defines.SRGB_TRANSFER="");let H=z1[_];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),bn(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),bn(e,n)}}function Y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),bn(e,n)}}function Z1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function j1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function kc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kc(kp):r=zp,e.setTexture2D(t||r,s)}function iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vp,s)}function sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kc(Hp):r=Wp,e.setTextureCube(t||r,s)}function rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gp,s)}function ov(i){switch(i){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return $1;case 35668:case 35672:return K1;case 35669:case 35673:return J1;case 5125:return j1;case 36294:return Q1;case 36295:return tv;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(i,t){i.uniform1fv(this.addr,t)}function lv(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function cv(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function hv(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function uv(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fv(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dv(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pv(i,t){i.uniform1iv(this.addr,t)}function mv(i,t){i.uniform2iv(this.addr,t)}function gv(i,t){i.uniform3iv(this.addr,t)}function xv(i,t){i.uniform4iv(this.addr,t)}function _v(i,t){i.uniform1uiv(this.addr,t)}function vv(i,t){i.uniform2uiv(this.addr,t)}function yv(i,t){i.uniform3uiv(this.addr,t)}function Mv(i,t){i.uniform4uiv(this.addr,t)}function bv(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kc(kp):o=zp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Sv(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vp,r[o])}function Ev(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kc(Hp):o=Wp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function wv(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function Tv(i){switch(i){case 5126:return av;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return fv;case 35676:return dv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return vv;case 36295:return yv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return wv}}function Sp(i,t){i.seq.push(t),i.map[t.id]=t}function Av(i,t,e){let n=i.name,s=n.length;for(Fu.lastIndex=0;;){let r=Fu.exec(n),o=Fu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sp(e,c===void 0?new zu(a,i,t):new ku(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Hu(a),Sp(e,f)),e=f}}}function Ep(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Pv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Iv(i){Fe._getMatrix(wp,Fe.workingColorSpace,i);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Pv(i.getShaderSource(t),a)}else return r}function Lv(i,t){let e=Iv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Nv(i,t){let e=Dv[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Uv(){Fe.getLuminanceCoefficients(Uc);let i=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Ov(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function Ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Gu(i){return i.replace(zv,kv)}function kv(i,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gu(e)}function Cp(i){return i.replace(Hv,Gv)}function Gv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wv(i){return Vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function qv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yv[i.combine]||"ENVMAP_BLENDING_NONE"}function $v(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Wv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qv(e),f=Zv(e),u=Fv(e),d=Ov(r),p=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(_=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Ce.tonemapping_pars_fragment:"",e.toneMapping!==qn?Nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,Lv("linearToOutputTexel",e.outputColorSpace),Uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=Gu(o),o=Ap(o,e),o=Rp(o,e),a=Gu(a),a=Ap(a,e),a=Rp(a,e),o=Cp(o),a=Cp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+_+o,b=x+g+a,v=Ep(s,s.VERTEX_SHADER,y),S=Ep(s,s.FRAGMENT_SHADER,b);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(p)||"",$=s.getShaderInfoLog(v)||"",R=s.getShaderInfoLog(S)||"",N=H.trim(),I=$.trim(),F=R.trim(),z=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let tt=Tp(s,v,"vertex"),nt=Tp(s,S,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+tt+`
`+nt)}else N!==""?ge("WebGLProgram: Program Info Log:",N):(I===""||F==="")&&(Q=!1);Q&&(P.diagnostics={runnable:z,programLog:N,vertexShader:{log:I,prefix:_},fragmentShader:{log:F,prefix:g}})}s.deleteShader(v),s.deleteShader(S),m=new Zr(s,p),w=Bv(s,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Rv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}function Jv(i){return i===Is||i===ra||i===oa}function jv(i,t,e,n,s,r){let o=new Dr,a=new Vu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,w,L,P,H,$){let R=P.fog,N=H.geometry,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=t.get(m.envMap||I,F),Q=u[m.type],tt=n.precision;m.precision!==null&&(tt=n.getMaxPrecision(m.precision),tt!==m.precision&&ge("WebGLProgram.getParameters:",m.precision,"not supported, using",tt,"instead."));let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,D=nt!==void 0?nt.length:0,O=0;N.morphAttributes.position!==void 0&&(O=1),N.morphAttributes.normal!==void 0&&(O=2),N.morphAttributes.color!==void 0&&(O=3);let k,C,T,W;if(Q){let Yt=$i[Q];k=Yt.vertexShader,C=Yt.fragmentShader}else{k=m.vertexShader,C=m.fragmentShader;let Yt=a.getVertexShaderStage(m),Te=a.getFragmentShaderStage(m);a.update(m,Yt,Te),T=Yt.id,W=Te.id}let U=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),q=H.isInstancedMesh===!0,G=H.isBatchedMesh===!0,Y=!!m.map,ut=!!m.matcap,ht=!!z,st=ht&&z.isPMREMTexture===!0,bt=!!m.aoMap,Lt=!!m.lightMap,Nt=!!m.bumpMap&&m.wireframe===!1,xt=!!m.normalMap,Ct=!!m.displacementMap,zt=!!m.emissiveMap,de=!!m.metalnessMap,ve=!!m.roughnessMap,ae=m.anisotropy>0,j=m.clearcoat>0,oe=m.diffuseRoughness>0,Rt=m.dispersion>0,Kt=m.retroreflectivity>0,It=m.iridescence>0,Ie=m.sheen>0,Pt=m.transmission>0,he=ae&&!!m.anisotropyMap,B=j&&!!m.clearcoatMap,E=j&&!!m.clearcoatNormalMap,ct=j&&!!m.clearcoatRoughnessMap,Et=oe&&!!m.diffuseRoughnessMap,gt=It&&!!m.iridescenceMap,Dt=It&&!!m.iridescenceThicknessMap,Vt=Ie&&!!m.sheenColorMap,yt=Ie&&!!m.sheenRoughnessMap,St=!!m.specularMap,Ft=!!m.specularColorMap,Jt=!!m.specularIntensityMap,J=Pt&&!!m.transmissionMap,vt=Pt&&!!m.thicknessMap,Tt=!!m.gradientMap,Ut=!!m.alphaMap,Wt=m.alphaTest>0,Xt=!!m.alphaHash,xe=!!m.extensions,At=qn;m.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(At=i.toneMapping);let _e=st?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ee={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:k,fragmentShader:C,defines:m.defines,customVertexShaderID:T,customFragmentShaderID:W,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:tt,batching:G,batchingColor:G&&H._colorsTexture!==null,instancing:q,instancingColor:q&&H.instanceColor!==null,instancingMorph:q&&H.morphTexture!==null,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Y,matcap:ut,envMap:ht,envMapMode:ht&&z.mapping,envMapPMREM:st,envMapMaxLod:st?_e.length-1:null,envMapSize:st?_e[0].width:null,aoMap:bt,lightMap:Lt,bumpMap:Nt,normalMap:xt,displacementMap:Ct,emissiveMap:zt,normalMapObjectSpace:xt&&m.normalMapType===qd,normalMapTangentSpace:xt&&m.normalMapType===qr,packedNormalMap:xt&&m.normalMapType===qr&&Jv(m.normalMap.format),metalnessMap:de,roughnessMap:ve,anisotropy:ae,anisotropyMap:he,clearcoat:j,clearcoatMap:B,clearcoatNormalMap:E,clearcoatRoughnessMap:ct,diffuseRoughness:oe,diffuseRoughnessMap:Et,dispersion:Rt,retroreflection:Kt,iridescence:It,iridescenceMap:gt,iridescenceThicknessMap:Dt,sheen:Ie,sheenColorMap:Vt,sheenRoughnessMap:yt,specularMap:St,specularColorMap:Ft,specularIntensityMap:Jt,transmission:Pt,transmissionMap:J,thicknessMap:vt,gradientMap:Tt,opaque:m.transparent===!1&&m.blending===Wr&&m.alphaToCoverage===!1,alphaMap:Ut,alphaTest:Wt,alphaHash:Xt,combine:m.combine,mapUv:Y&&d(m.map.channel),aoMapUv:bt&&d(m.aoMap.channel),lightMapUv:Lt&&d(m.lightMap.channel),bumpMapUv:Nt&&d(m.bumpMap.channel),normalMapUv:xt&&d(m.normalMap.channel),displacementMapUv:Ct&&d(m.displacementMap.channel),emissiveMapUv:zt&&d(m.emissiveMap.channel),metalnessMapUv:de&&d(m.metalnessMap.channel),roughnessMapUv:ve&&d(m.roughnessMap.channel),anisotropyMapUv:he&&d(m.anisotropyMap.channel),clearcoatMapUv:B&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:yt&&d(m.sheenRoughnessMap.channel),specularMapUv:St&&d(m.specularMap.channel),specularColorMapUv:Ft&&d(m.specularColorMap.channel),specularIntensityMapUv:Jt&&d(m.specularIntensityMap.channel),transmissionMapUv:J&&d(m.transmissionMap.channel),thicknessMapUv:vt&&d(m.thicknessMap.channel),alphaMapUv:Ut&&d(m.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||ae),vertexNormals:!!N.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(Y||Ut),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||N.attributes.normal===void 0&&xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:K,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:O,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Y&&m.map.isVideoTexture===!0&&Fe.getTransfer(m.map.colorSpace)===Ge,decodeVideoTextureEmissive:zt&&m.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(m.emissiveMap.colorSpace)===Ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ye,flipSided:m.side===yn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:xe&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&m.extensions.multiDraw===!0||G)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function _(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)w.push(L),w.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(g(w,m),x(w,m)),w.push(m.customProgramCacheKey),w.join()}function g(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function x(m,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let w=u[m.type],L;if(w){let P=$i[w];L=up.clone(P.uniforms)}else L=m.uniforms;return L}function b(m,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new $v(i,w,m,s),c.push(L),h.set(w,L)),L}function v(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function S(m){a.remove(m)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:M}}function Qv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ip(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,_,g,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=o(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=g,y.group=x),t++,y}function l(u,d,p,_,g,x,y){y.reversedDepth===!0&&(g=-g);let b=a(u,d,p,_,g,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,d,p,_,g,x){let y=a(u,d,p,_,g,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||ty),n.length>1&&n.sort(d||Ip),s.length>1&&s.sort(d||Ip)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ey(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lp,i.set(n,[o])):s>=r.length?(o=new Lp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ny(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new ue};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function iy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function ry(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function oy(i){let t=new ny,e=iy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Le,o=new Le;function a(c){let h=0,f=0,u=0,d=0,p=0,_=0,g=0,x=0,y=0,b=0,v=0,S=0,M=0,m=0,w=0,L=0;c.sort(ry);for(let H=0,$=c.length;H<$;H++){let R=c[H],N=R.color,I=R.intensity,F=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Is?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*I,f+=N.g*I,u+=N.b*I;else if(R.isSunLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,nt=e.get(R);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=z;let D=tt.getViewportCount();for(let O=0;O<D;O++)n.sunShadowMatrix[_+O]=tt.getMatrix(O),n.sunShadowCascade[_+O]=tt._cascadeData[O];_+=D,p++}n.sun[d]=Q,d++}else if(R.isDirectionalLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,nt=e.get(R);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.directionalShadow[g]=nt,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=R.shadow.matrix,S++}n.directional[g]=Q,g++}else if(R.isSpotLight){let Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(N).multiplyScalar(I),Q.distance=F,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,n.spot[y]=Q;let tt=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,tt.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[y]=tt.matrix,R.castShadow){let nt=e.get(R);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,n.spotShadow[y]=nt,n.spotShadowMap[y]=z,m++}y++}else if(R.isRectAreaLight){let Q=t.get(R);Q.color.copy(N).multiplyScalar(I),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=Q,b++}else if(R.isPointLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let tt=R.shadow,nt=e.get(R);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,n.pointShadow[x]=nt,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=R.shadow.matrix,M++}n.point[x]=Q,x++}else if(R.isHemisphereLight){let Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(I),Q.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[v]=Q,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==y||P.rectAreaLength!==b||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==m||P.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,P.sunLength=d,P.directionalLength=g,P.pointLength=x,P.spotLength=y,P.rectAreaLength=b,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=m,P.numSpotMaps=w,n.version=sy++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,g=0,x=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),u++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Dp(i){let t=new oy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ay(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dp(i),t.set(s,[a])):r>=o.length?(a=new Dp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function fy(i,t,e){let n=new Es,s=new Gt,r=new Gt,o=new Be,a=new Ks,l=new Fl,c={},h=e.maxTextureSize,f={[Cs]:yn,[yn]:Cs,[Ye]:Ye},u=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ne;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let x=this.type;this.render=function(M,m,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Sd&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Qs),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let R=x!==this.type;R&&m.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(I=>I.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,I=M.length;N<I;N++){let F=M[N],z=F.shadow;if(z===void 0){ge("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=tt,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vr){if(F.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ei(s.x,s.y,{format:Is,type:Ui,minFilter:_n,magFilter:_n,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new cs(s.x,s.y,kn),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn}else F.isPointLight?(z.map=new ha(s.x),z.map.depthTexture=new Lo(s.x,Ni)):(z.map=new ei(s.x,s.y),z.map.depthTexture=new cs(s.x,s.y,Ni)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Vi,this.type===js?(z.map.depthTexture.compareFunction=tt?Eu:Su,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let nt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,w);let D=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let O=0;O<nt;O++){let k=z.getCamera(O);if(F.isPointLight){let C=z.camera,T=z.matrix,W=F.distance||C.far;W!==C.far&&(C.far=W,C.updateProjectionMatrix()),la.setFromMatrixPosition(F.matrixWorld),C.position.copy(la),Ou.copy(C.position),Ou.add(hy[O]),C.up.copy(uy[O]),C.lookAt(Ou),C.updateMatrixWorld(),T.makeTranslation(-la.x,-la.y,-la.z),Np.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Np,C.coordinateSystem,C.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,O),i.clear();else{O===0&&(i.setRenderTarget(z.map),i.clear());let C=z.getViewport(O);o.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),$.viewport(o)}n=z.getFrustum(O),v(m,w,k,F,D,this.type)}z.isPointLightShadow!==!0&&this.type===Vr&&y(z,w),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(L,P,H)};function y(M,m){let w=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new ei(s.x,s.y,{format:Is,type:Ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,w,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,w,d,_,null)}function b(M,m,w,L){let P=null,H=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(H!==void 0)P=H;else if(P=w.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let $=P.uuid,R=m.uuid,N=c[$];N===void 0&&(N={},c[$]=N);let I=N[R];I===void 0&&(I=P.clone(),N[R]=I,m.addEventListener("dispose",S)),P=I}if(P.visible=m.visible,P.wireframe=m.wireframe,L===Vr?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:f[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let $=i.properties.get(P);$.light=w}return P}function v(M,m,w,L,P,H){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===Vr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=t.update(M),I=M.material;if(Array.isArray(I)){let F=N.groups;for(let z=0,Q=F.length;z<Q;z++){let tt=F[z],nt=I[tt.materialIndex];if(nt&&nt.visible){let D=b(M,nt,L,H);M.onBeforeShadow(i,M,m,w,N,D,tt),i.renderBufferDirect(w,null,N,D,M,tt),M.onAfterShadow(i,M,m,w,N,D,tt)}}}else if(I.visible){let F=b(M,I,L,H);M.onBeforeShadow(i,M,m,w,N,F,null),i.renderBufferDirect(w,null,N,F,M,null),M.onAfterShadow(i,M,m,w,N,F,null)}}let R=M.children;for(let N=0,I=R.length;N<I;N++)v(R[N],m,w,L,P,H)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let L=c[w],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function dy(i,t){function e(){let J=!1,vt=new Be,Tt=null,Ut=new Be(0,0,0,0);return{setMask:function(Wt){Tt!==Wt&&!J&&(i.colorMask(Wt,Wt,Wt,Wt),Tt=Wt)},setLocked:function(Wt){J=Wt},setClear:function(Wt,Xt,xe,At,_e){_e===!0&&(Wt*=At,Xt*=At,xe*=At),vt.set(Wt,Xt,xe,At),Ut.equals(vt)===!1&&(i.clearColor(Wt,Xt,xe,At),Ut.copy(vt))},reset:function(){J=!1,Tt=null,Ut.set(-1,0,0,0)}}}function n(){let J=!1,vt=!1,Tt=null,Ut=null,Wt=null;return{setReversed:function(Xt){if(vt!==Xt){let xe=t.get("EXT_clip_control");Xt?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),vt=Xt;let At=Wt;Wt=null,this.setClear(At)}},getReversed:function(){return vt},setTest:function(Xt){Xt?K(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Xt){Tt!==Xt&&!J&&(i.depthMask(Xt),Tt=Xt)},setFunc:function(Xt){if(vt&&(Xt=ip[Xt]),Ut!==Xt){switch(Xt){case ul:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=Xt}},setLocked:function(Xt){J=Xt},setClear:function(Xt){Wt!==Xt&&(Wt=Xt,vt&&(Xt=1-Xt),i.clearDepth(Xt))},reset:function(){J=!1,Tt=null,Ut=null,Wt=null,vt=!1}}}function s(){let J=!1,vt=null,Tt=null,Ut=null,Wt=null,Xt=null,xe=null,At=null,_e=null;return{setTest:function(ee){J||(ee?K(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(ee){vt!==ee&&!J&&(i.stencilMask(ee),vt=ee)},setFunc:function(ee,Yt,Te){(Tt!==ee||Ut!==Yt||Wt!==Te)&&(i.stencilFunc(ee,Yt,Te),Tt=ee,Ut=Yt,Wt=Te)},setOp:function(ee,Yt,Te){(Xt!==ee||xe!==Yt||At!==Te)&&(i.stencilOp(ee,Yt,Te),Xt=ee,xe=Yt,At=Te)},setLocked:function(ee){J=ee},setClear:function(ee){_e!==ee&&(i.clearStencil(ee),_e=ee)},reset:function(){J=!1,vt=null,Tt=null,Ut=null,Wt=null,Xt=null,xe=null,At=null,_e=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,g=!1,x=null,y=null,b=null,v=null,S=null,M=null,m=null,w=new ue(0,0,0),L=0,P=!1,H=null,$=null,R=null,N=null,I=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(tt)[1]),z=Q>=1):tt.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),z=Q>=2);let nt=null,D={},O=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),C=new Be().fromArray(O),T=new Be().fromArray(k);function W(J,vt,Tt,Ut){let Wt=new Uint8Array(4),Xt=i.createTexture();i.bindTexture(J,Xt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<Tt;xe++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(vt+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Xt}let U={};U[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Rr),xt(!1),Ct(nu),K(i.CULL_FACE),Lt(Qs);function K(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function q(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function G(J,vt){return J===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===vt&&u[i.READ_FRAMEBUFFER]===vt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,vt),u[i.DRAW_FRAMEBUFFER]=vt,u[i.READ_FRAMEBUFFER]=vt,!0):u[J]===vt?!1:(i.bindFramebuffer(J,vt),u[J]=vt,!0)}function Y(J){return J===i.FRAMEBUFFER&&(J=i.DRAW_FRAMEBUFFER),u[J]||null}function ut(J,vt){let Tt=p,Ut=!1;if(J){Tt=d.get(vt),Tt===void 0&&(Tt=[],d.set(vt,Tt));let Wt=J.textures;if(Tt.length!==Wt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let Xt=0,xe=Wt.length;Xt<xe;Xt++)Tt[Xt]=i.COLOR_ATTACHMENT0+Xt;Tt.length=Wt.length,Ut=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(Tt)}function ht(J){return _!==J?(i.useProgram(J),_=J,!0):!1}let st={[tr]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};st[Ad]=i.MIN,st[Rd]=i.MAX;let bt={[Cd]:i.ZERO,[Pd]:i.ONE,[Id]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[Od]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Dd]:i.DST_ALPHA,[Ld]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[Fd]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[Bd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Hd]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(J,vt,Tt,Ut,Wt,Xt,xe,At,_e,ee){if(J===Qs){g===!0&&(q(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),J!==Ed){if(J!==x||ee!==P){if((y!==tr||S!==tr)&&(i.blendEquation(i.FUNC_ADD),y=tr,S=tr),ee)switch(J){case Wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",J);break}else switch(J){case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",J);break}b=null,v=null,M=null,m=null,w.set(0,0,0),L=0,x=J,P=ee}return}Wt=Wt||vt,Xt=Xt||Tt,xe=xe||Ut,(vt!==y||Wt!==S)&&(i.blendEquationSeparate(st[vt],st[Wt]),y=vt,S=Wt),(Tt!==b||Ut!==v||Xt!==M||xe!==m)&&(i.blendFuncSeparate(bt[Tt],bt[Ut],bt[Xt],bt[xe]),b=Tt,v=Ut,M=Xt,m=xe),(At.equals(w)===!1||_e!==L)&&(i.blendColor(At.r,At.g,At.b,_e),w.copy(At),L=_e),x=J,P=!1}function Nt(J,vt){J.side===Ye?q(i.CULL_FACE):K(i.CULL_FACE);let Tt=J.side===yn;vt&&(Tt=!Tt),xt(Tt),J.blending===Wr&&J.transparent===!1?Lt(Qs):Lt(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),r.setMask(J.colorWrite);let Ut=J.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),de(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(J){H!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),H=J)}function Ct(J){J!==Md?(K(i.CULL_FACE),J!==$&&(J===nu?i.cullFace(i.BACK):J===bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),$=J}function zt(J){J!==R&&(z&&i.lineWidth(J),R=J)}function de(J,vt,Tt){J?(K(i.POLYGON_OFFSET_FILL),(N!==vt||I!==Tt)&&(N=vt,I=Tt,o.getReversed()&&(vt=-vt,Tt=-Tt),i.polygonOffset(vt,Tt))):q(i.POLYGON_OFFSET_FILL)}function ve(J){J?K(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function ae(J){J===void 0&&(J=i.TEXTURE0+F-1),nt!==J&&(i.activeTexture(J),nt=J)}function j(J,vt,Tt){Tt===void 0&&(nt===null?Tt=i.TEXTURE0+F-1:Tt=nt);let Ut=D[Tt];Ut===void 0&&(Ut={type:void 0,texture:void 0},D[Tt]=Ut),(Ut.type!==J||Ut.texture!==vt)&&(nt!==Tt&&(i.activeTexture(Tt),nt=Tt),i.bindTexture(J,vt||U[J]),Ut.type=J,Ut.texture=vt)}function oe(){let J=D[nt];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function It(){try{i.texSubImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function B(){try{i.texStorage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function E(){try{i.texStorage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function ct(){try{i.texImage2D(...arguments)}catch(J){ye("WebGLState:",J)}}function Et(){try{i.texImage3D(...arguments)}catch(J){ye("WebGLState:",J)}}function gt(J){return f[J]!==void 0?f[J]:i.getParameter(J)}function Dt(J,vt){f[J]!==vt&&(i.pixelStorei(J,vt),f[J]=vt)}function Vt(J){C.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),C.copy(J))}function yt(J){T.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),T.copy(J))}function St(J,vt){let Tt=c.get(vt);Tt===void 0&&(Tt=new WeakMap,c.set(vt,Tt));let Ut=Tt.get(J);Ut===void 0&&(Ut=i.getUniformBlockIndex(vt,J.name),i.uniformBlockBinding(vt,Ut,Ut),Tt.set(J,Ut))}function Ft(J,vt,Tt){let Wt=c.get(vt).get(J);l[Wt]!==Tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Wt,Tt),l[Wt]=Tt)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},nt=null,D={},u={},l={},d=new WeakMap,p=[],_=null,g=!1,x=null,y=null,b=null,v=null,S=null,M=null,m=null,w=new ue(0,0,0),L=0,P=!1,H=null,$=null,R=null,N=null,I=null,C.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:q,bindFramebuffer:G,getBoundFramebuffer:Y,drawBuffers:ut,useProgram:ht,setBlending:Lt,setMaterial:Nt,setFlipSided:xt,setCullFace:Ct,setLineWidth:zt,setPolygonOffset:de,setScissorTest:ve,activeTexture:ae,bindTexture:j,unbindTexture:oe,compressedTexImage2D:Rt,compressedTexImage3D:Kt,texImage2D:ct,texImage3D:Et,pixelStorei:Dt,getParameter:gt,updateUBOMapping:St,uniformBlockBinding:Ft,texStorage2D:B,texStorage3D:E,texSubImage2D:It,texSubImage3D:Ie,compressedTexSubImage2D:Pt,compressedTexSubImage3D:he,scissor:Vt,viewport:yt,reset:Jt}}function py(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(B=>p.delete(B)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,E){return g?new OffscreenCanvas(B,E):Ao("canvas")}function y(B,E,ct){let Et=1,gt=he(B);if((gt.width>ct||gt.height>ct)&&(Et=ct/Math.max(gt.width,gt.height)),Et<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let Dt=Math.floor(Et*gt.width),Vt=Math.floor(Et*gt.height);u===void 0&&(u=x(Dt,Vt));let yt=E?x(Dt,Vt):u;return yt.width=Dt,yt.height=Vt,yt.getContext("2d").drawImage(B,0,0,Dt,Vt),ge("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Dt+"x"+Vt+")."),yt}else return"data"in B&&ge("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),B;return B}function b(B){return B.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function v(B){i.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(B,E,ct,Et,gt,Dt=!1){if(B!==null){if(i[B]!==void 0)return i[B];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Vt;Et&&(Vt=t.get("EXT_texture_norm16"),Vt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=E;if(E===i.RED&&(ct===i.FLOAT&&(yt=i.R32F),ct===i.HALF_FLOAT&&(yt=i.R16F),ct===i.UNSIGNED_BYTE&&(yt=i.R8),ct===i.UNSIGNED_SHORT&&Vt&&(yt=Vt.R16_EXT),ct===i.SHORT&&Vt&&(yt=Vt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.R8UI),ct===i.UNSIGNED_SHORT&&(yt=i.R16UI),ct===i.UNSIGNED_INT&&(yt=i.R32UI),ct===i.BYTE&&(yt=i.R8I),ct===i.SHORT&&(yt=i.R16I),ct===i.INT&&(yt=i.R32I)),E===i.RG&&(ct===i.FLOAT&&(yt=i.RG32F),ct===i.HALF_FLOAT&&(yt=i.RG16F),ct===i.UNSIGNED_BYTE&&(yt=i.RG8),ct===i.UNSIGNED_SHORT&&Vt&&(yt=Vt.RG16_EXT),ct===i.SHORT&&Vt&&(yt=Vt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(yt=i.RG16UI),ct===i.UNSIGNED_INT&&(yt=i.RG32UI),ct===i.BYTE&&(yt=i.RG8I),ct===i.SHORT&&(yt=i.RG16I),ct===i.INT&&(yt=i.RG32I)),E===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),ct===i.UNSIGNED_INT&&(yt=i.RGB32UI),ct===i.BYTE&&(yt=i.RGB8I),ct===i.SHORT&&(yt=i.RGB16I),ct===i.INT&&(yt=i.RGB32I)),E===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(yt=i.RGBA32UI),ct===i.BYTE&&(yt=i.RGBA8I),ct===i.SHORT&&(yt=i.RGBA16I),ct===i.INT&&(yt=i.RGBA32I)),E===i.RGB&&(ct===i.UNSIGNED_SHORT&&Vt&&(yt=Vt.RGB16_EXT),ct===i.SHORT&&Vt&&(yt=Vt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),E===i.RGBA){let St=Dt?To:Fe.getTransfer(gt);ct===i.FLOAT&&(yt=i.RGBA32F),ct===i.HALF_FLOAT&&(yt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(yt=St===Ge?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Vt&&(yt=Vt.RGBA16_EXT),ct===i.SHORT&&Vt&&(yt=Vt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function m(B,E){let ct;return B?E===null||E===Ni||E===er?ct=i.DEPTH24_STENCIL8:E===kn?ct=i.DEPTH32F_STENCIL8:E===Xr&&(ct=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===er?ct=i.DEPTH_COMPONENT24:E===kn?ct=i.DEPTH_COMPONENT32F:E===Xr&&(ct=i.DEPTH_COMPONENT16),ct}function w(B,E){return b(B)===!0||B.isFramebufferTexture&&B.minFilter!==cn&&B.minFilter!==_n?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function L(B){let E=new WeakRef(B);n.get(B).__ref=E,p.add(E),_.register(B,E,E)}function P(B){let E=n.get(B).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function H(B){R(B.target)}function $(B){N(B.target)}function R(B){B.removeEventListener("dispose",H),P(B),F(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function N(B){B.removeEventListener("dispose",$),P(B),Q(B)}function I(){for(let B of p){let E=B.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):R(E))}p.clear(),f.clear()}function F(B){let E=n.get(B);if(E.__webglInit===void 0)return;let ct=B.source,Et=d.get(ct);if(Et){let gt=Et[E.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&z(B),Object.keys(Et).length===0&&d.delete(ct)}n.remove(B)}function z(B){let E=n.get(B);i.deleteTexture(E.__webglTexture);let ct=B.source,Et=d.get(ct);delete Et[E.__cacheKey],o.memory.textures--}function Q(B){let E=n.get(B);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ct=B.depthTexture;if(ct&&ct.renderTarget===B&&R(ct),B.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(E.__webglFramebuffer[gt]))for(let Dt=0;Dt<E.__webglFramebuffer[gt].length;Dt++)i.deleteFramebuffer(E.__webglFramebuffer[gt][Dt]);else i.deleteFramebuffer(E.__webglFramebuffer[gt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[gt])}else{if(Array.isArray(E.__webglFramebuffer))for(let gt=0;gt<E.__webglFramebuffer.length;gt++)i.deleteFramebuffer(E.__webglFramebuffer[gt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let gt=0;gt<E.__webglColorRenderbuffer.length;gt++)E.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[gt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Et=B.textures;for(let gt=0,Dt=Et.length;gt<Dt;gt++){let Vt=n.get(Et[gt]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),o.memory.textures--),n.remove(Et[gt])}n.remove(B)}let tt=0;function nt(){tt=0}function D(){return tt}function O(B){tt=B}function k(){let B=tt;return B>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,B}function C(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.mipmapsAutoUpdate),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function T(B,E){let ct=n.get(B);if(B.isVideoTexture&&Ie(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ct.__version!==B.version){let Et=B.image;if(Et===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(ct,B,E);return}}else B.isExternalTexture&&(ct.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+E)}function W(B,E){let ct=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ct.__version!==B.version){Lt(ct,B,E);return}else B.isExternalTexture&&(ct.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+E)}function U(B,E){let ct=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ct.__version!==B.version){Lt(ct,B,E);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+E)}function K(B,E){let ct=n.get(B);if(B.version>0&&ct.__version!==B.version){Nt(ct,B,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+E)}let q={[as]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},G={[cn]:i.NEAREST,[$l]:i.NEAREST_MIPMAP_NEAREST,[pu]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Wd]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},Y={[Zd]:i.NEVER,[wu]:i.ALWAYS,[$d]:i.LESS,[Su]:i.LEQUAL,[Kd]:i.EQUAL,[Eu]:i.GEQUAL,[Jd]:i.GREATER,[jd]:i.NOTEQUAL};function ut(B,E){let ct=E.magFilter,Et=E.minFilter;if(E.type===kn&&E.format!==Vi&&E.format!==Yi&&t.has("OES_texture_float_linear")===!1&&((ct!==cn||Et!==cn&&Et!==$l)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ct=cn,Et=Et!==cn&&Et!==_n&&E.mipmaps.length>0?$l:cn),i.texParameteri(B,i.TEXTURE_WRAP_S,q[E.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,q[E.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,q[E.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,G[ct]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,G[Et]),E.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Y[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==pu&&E.minFilter!==Yn||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ht(B,E){let ct=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",H),L(E));let Et=E.source,gt=d.get(Et);gt===void 0&&(gt={},d.set(Et,gt));let Dt=C(E);if(Dt!==B.__cacheKey){gt[Dt]===void 0&&(gt[Dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),gt[Dt].usedTimes++;let Vt=gt[B.__cacheKey];Vt!==void 0&&(gt[B.__cacheKey].usedTimes--,Vt.usedTimes===0&&z(E)),B.__cacheKey=Dt,B.__webglTexture=gt[Dt].texture}return ct}function st(B,E,ct){return Math.floor(Math.floor(B/ct)/E)}function bt(B,E,ct,Et){let Dt=B.updateRanges;if(Dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ct,Et,E.data);else{Dt.sort((Jt,J)=>Jt.start-J.start);let Vt=0;for(let Jt=1;Jt<Dt.length;Jt++){let J=Dt[Vt],vt=Dt[Jt],Tt=J.start+J.count,Ut=st(vt.start,E.width,4),Wt=st(J.start,E.width,4);vt.start<=Tt+1&&Ut===Wt&&st(vt.start+vt.count-1,E.width,4)===Ut?J.count=Math.max(J.count,vt.start+vt.count-J.start):(++Vt,Dt[Vt]=vt)}Dt.length=Vt+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),St=e.getParameter(i.UNPACK_SKIP_PIXELS),Ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Jt=0,J=Dt.length;Jt<J;Jt++){let vt=Dt[Jt],Tt=Math.floor(vt.start/4),Ut=Math.ceil(vt.count/4),Wt=Tt%E.width,Xt=Math.floor(Tt/E.width),xe=Ut,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,Wt,Xt,xe,At,ct,Et,E.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function Lt(B,E,ct){let Et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Et=i.TEXTURE_3D);let gt=ht(B,E),Dt=E.source;e.bindTexture(Et,B.__webglTexture,i.TEXTURE0+ct);let Vt=n.get(Dt);if(Dt.version!==Vt.__version||gt===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let At=Fe.getPrimaries(Fe.workingColorSpace),_e=E.colorSpace===_i?null:Fe.getPrimaries(E.colorSpace),ee=E.colorSpace===_i||At===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let St=y(E.image,!1,s.maxTextureSize);St=Pt(E,St);let Ft=r.convert(E.format,E.colorSpace),Jt=r.convert(E.type),J=M(E.internalFormat,Ft,Jt,E.normalized,E.colorSpace,E.isVideoTexture);ut(Et,E);let vt,Tt=E.mipmaps,Ut=E.isVideoTexture!==!0,Wt=Vt.__version===void 0||gt===!0,Xt=Dt.dataReady,xe=w(E,St);if(E.isDepthTexture)J=m(E.format===Yi,E.type),Wt&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,J,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,J,St.width,St.height,0,Ft,Jt,null));else if(E.isDataTexture)if(Tt.length>0){Ut&&Wt&&e.texStorage2D(i.TEXTURE_2D,xe,J,Tt[0].width,Tt[0].height);for(let At=0,_e=Tt.length;At<_e;At++)vt=Tt[At],Ut?Xt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,vt.width,vt.height,Ft,Jt,vt.data):e.texImage2D(i.TEXTURE_2D,At,J,vt.width,vt.height,0,Ft,Jt,vt.data);E.generateMipmaps=!1}else Ut?(Wt&&e.texStorage2D(i.TEXTURE_2D,xe,J,St.width,St.height),Xt&&bt(E,St,Ft,Jt)):e.texImage2D(i.TEXTURE_2D,0,J,St.width,St.height,0,Ft,Jt,St.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ut&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xe,J,Tt[0].width,Tt[0].height,St.depth);for(let At=0,_e=Tt.length;At<_e;At++)if(vt=Tt[At],E.format!==ri)if(Ft!==null)if(Ut){if(Xt)if(E.layerUpdates.size>0){let ee=Nu(vt.width,vt.height,E.format,E.type);for(let Yt of E.layerUpdates){let Te=vt.data.subarray(Yt*ee/vt.data.BYTES_PER_ELEMENT,(Yt+1)*ee/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Yt,vt.width,vt.height,1,Ft,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,vt.width,vt.height,St.depth,Ft,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,J,vt.width,vt.height,St.depth,0,vt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,vt.width,vt.height,St.depth,Ft,Jt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,J,vt.width,vt.height,St.depth,0,Ft,Jt,vt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ut&&Wt&&e.texStorage2D(i.TEXTURE_2D,xe,J,Tt[0].width,Tt[0].height);for(let At=0,_e=Tt.length;At<_e;At++)vt=Tt[At],E.format!==ri?Ft!==null?Ut?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,vt.width,vt.height,Ft,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,At,J,vt.width,vt.height,0,vt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?Xt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,vt.width,vt.height,Ft,Jt,vt.data):e.texImage2D(i.TEXTURE_2D,At,J,vt.width,vt.height,0,Ft,Jt,vt.data)}else if(E.isDataArrayTexture)if(Ut){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xe,J,St.width,St.height,St.depth),Xt)if(E.layerUpdates.size>0){let At=Nu(St.width,St.height,E.format,E.type);for(let _e of E.layerUpdates){let ee=St.data.subarray(_e*At/St.data.BYTES_PER_ELEMENT,(_e+1)*At/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,St.width,St.height,1,Ft,Jt,ee)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ft,Jt,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,St.width,St.height,St.depth,0,Ft,Jt,St.data);else if(E.isData3DTexture)Ut?(Wt&&e.texStorage3D(i.TEXTURE_3D,xe,J,St.width,St.height,St.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ft,Jt,St.data)):e.texImage3D(i.TEXTURE_3D,0,J,St.width,St.height,St.depth,0,Ft,Jt,St.data);else if(E.isFramebufferTexture){if(Wt)if(Ut)e.texStorage2D(i.TEXTURE_2D,xe,J,St.width,St.height);else{let At=St.width,_e=St.height;for(let ee=0;ee<xe;ee++)e.texImage2D(i.TEXTURE_2D,ee,J,At,_e,0,Ft,Jt,null),At>>=1,_e>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let At=i.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),St.hasAttribute("drawable")||St.setAttribute("drawable",""),St.parentNode!==At){At.appendChild(St),f.add(E),At.onpaint=Te=>{let hn=Te.changedElements;for(let wn of f)hn.includes(wn.image)&&(wn.needsUpdate=!0)},At.requestPaint();return}let _e;try{_e=At.getElementImageDefaultSize(St)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;At.requestPaint();return}let ee=Math.ceil(_e.width),Yt=Math.ceil(_e.height);if(ee===0||Yt===0)return;(Wt||B.__width!==ee||B.__height!==Yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ee,Yt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=ee,B.__height=Yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,St,{width:ee,height:Yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(Ut&&Wt){let At=he(Tt[0]);e.texStorage2D(i.TEXTURE_2D,xe,J,At.width,At.height)}for(let At=0,_e=Tt.length;At<_e;At++)vt=Tt[At],Ut?Xt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Ft,Jt,vt):e.texImage2D(i.TEXTURE_2D,At,J,Ft,Jt,vt);E.generateMipmaps=!1}else if(Ut){if(Wt){let At=he(St);e.texStorage2D(i.TEXTURE_2D,xe,J,At.width,At.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,Jt,St)}else e.texImage2D(i.TEXTURE_2D,0,J,Ft,Jt,St);b(E)&&E.mipmapsAutoUpdate===!0&&v(Et),Vt.__version=Dt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function Nt(B,E,ct){if(E.image.length!==6)return;let Et=ht(B,E),gt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+ct);let Dt=n.get(gt);if(gt.version!==Dt.__version||Et===!0){e.activeTexture(i.TEXTURE0+ct);let Vt=Fe.getPrimaries(Fe.workingColorSpace),yt=E.colorSpace===_i?null:Fe.getPrimaries(E.colorSpace),St=E.colorSpace===_i||Vt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ft=E.isCompressedTexture||E.image[0].isCompressedTexture,Jt=E.image[0]&&E.image[0].isDataTexture,J=[];for(let Yt=0;Yt<6;Yt++)!Ft&&!Jt?J[Yt]=y(E.image[Yt],!0,s.maxCubemapSize):J[Yt]=Jt?E.image[Yt].image:E.image[Yt],J[Yt]=Pt(E,J[Yt]);let vt=J[0],Tt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),Wt=M(E.internalFormat,Tt,Ut,E.normalized,E.colorSpace),Xt=E.isVideoTexture!==!0,xe=Dt.__version===void 0||Et===!0,At=gt.dataReady,_e=w(E,vt);ut(i.TEXTURE_CUBE_MAP,E);let ee;if(E.isDepthTexture){if(Wt=m(E.format===Yi,E.type),xe)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,vt.width,vt.height);else for(let Yt=0;Yt<6;Yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Wt,vt.width,vt.height,0,Tt,Ut,null)}else if(Ft){Xt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Wt,vt.width,vt.height);for(let Yt=0;Yt<6;Yt++){ee=J[Yt].mipmaps;for(let Te=0;Te<ee.length;Te++){let hn=ee[Te];E.format!==ri?Tt!==null?Xt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te,0,0,hn.width,hn.height,Tt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te,Wt,hn.width,hn.height,0,hn.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te,0,0,hn.width,hn.height,Tt,Ut,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te,Wt,hn.width,hn.height,0,Tt,Ut,hn.data)}}}else{if(ee=E.mipmaps,Xt&&xe){ee.length>0&&_e++;let Yt=he(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Wt,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(Jt){Xt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,J[Yt].width,J[Yt].height,Tt,Ut,J[Yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Wt,J[Yt].width,J[Yt].height,0,Tt,Ut,J[Yt].data);for(let Te=0;Te<ee.length;Te++){let wn=ee[Te].image[Yt].image;Xt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te+1,0,0,wn.width,wn.height,Tt,Ut,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te+1,Wt,wn.width,wn.height,0,Tt,Ut,wn.data)}}else{Xt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,Tt,Ut,J[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,Wt,Tt,Ut,J[Yt]);for(let Te=0;Te<ee.length;Te++){let hn=ee[Te];Xt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te+1,0,0,Tt,Ut,hn.image[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,Te+1,Wt,Tt,Ut,hn.image[Yt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Dt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function xt(B,E,ct,Et,gt,Dt){let Vt=r.convert(ct.format,ct.colorSpace),yt=r.convert(ct.type),St=M(ct.internalFormat,Vt,yt,ct.normalized,ct.colorSpace),Ft=n.get(E),Jt=n.get(ct);if(Jt.__renderTarget=E,!Ft.__hasExternalTextures){let J=Math.max(1,E.width>>Dt),vt=Math.max(1,E.height>>Dt);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,Dt,St,J,vt,E.depth,0,Vt,yt,null):e.texImage2D(gt,Dt,St,J,vt,0,Vt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),It(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,gt,Jt.__webglTexture,0,Kt(E)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,gt,Jt.__webglTexture,Dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(B,E,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,B),E.depthBuffer){let Et=E.depthTexture,gt=Et&&Et.isDepthTexture?Et.type:null,Dt=m(E.stencilBuffer,gt),Vt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;It(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(E),Dt,E.width,E.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(E),Dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,B)}else{let Et=E.textures;for(let gt=0;gt<Et.length;gt++){let Dt=Et[gt],Vt=r.convert(Dt.format,Dt.colorSpace),yt=r.convert(Dt.type),St=M(Dt.internalFormat,Vt,yt,Dt.normalized,Dt.colorSpace);It(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(E),St,E.width,E.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(E),St,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,St,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(B,E,ct){let Et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=n.get(E.depthTexture);gt.__renderTarget=E;let Dt=Et?E.depthTexture.image[0]:E.depthTexture.image;(!gt.__webglTexture||Dt.width!==E.width||Dt.height!==E.height)&&(Dt.width=E.width,Dt.height=E.height,E.depthTexture.needsUpdate=!0),Et?K(E.depthTexture,0):T(E.depthTexture,0);let Vt=gt.__webglTexture,yt=Kt(E),St=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Ft=E.depthTexture.format===Yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Vi)It(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,St,Vt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,St,Vt,0);else if(E.depthTexture.format===Yi)It(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,St,Vt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Ft,St,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(B){let E=n.get(B),ct=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let Et=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Et){let gt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Et.removeEventListener("dispose",gt)};Et.addEventListener("dispose",gt),E.__depthDisposeCallback=gt}E.__boundDepthTexture=Et}if(B.depthTexture&&!E.__autoAllocateDepthBuffer)if(ct)for(let Et=0;Et<6;Et++)zt(E.__webglFramebuffer[Et],B,Et);else B.texture.mipmaps.length>0?zt(E.__webglFramebuffer[0],B,0):zt(E.__webglFramebuffer,B,0);else if(ct){E.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Et]),E.__webglDepthbuffer[Et]===void 0)E.__webglDepthbuffer[Et]=i.createRenderbuffer(),Ct(E.__webglDepthbuffer[Et],B,!1);else{let gt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=E.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Dt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ct(E.__webglDepthbuffer,B,!1);else{let gt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(B,E,ct){let Et=n.get(B);E!==void 0&&xt(Et.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&de(B)}function ae(B){let E=B.texture,ct=n.get(B),Et=n.get(E);B.addEventListener("dispose",$),L(B);let gt=B.textures,Dt=B.isWebGLCubeRenderTarget===!0,Vt=gt.length>1;if(Vt||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=E.version,o.memory.textures++),Dt){ct.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps.length>0){ct.__webglFramebuffer[yt]=[];for(let St=0;St<E.mipmaps.length;St++)ct.__webglFramebuffer[yt][St]=i.createFramebuffer()}else ct.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ct.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)ct.__webglFramebuffer[yt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let yt=0,St=gt.length;yt<St;yt++){let Ft=n.get(gt[yt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&It(B)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let yt=0;yt<gt.length;yt++){let St=gt[yt];ct.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[yt]);let Ft=r.convert(St.format,St.colorSpace),Jt=r.convert(St.type),J=M(St.internalFormat,Ft,Jt,St.normalized,St.colorSpace,B.isXRRenderTarget===!0),vt=Kt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,J,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(ct.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Dt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),ut(i.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)xt(ct.__webglFramebuffer[yt][St],B,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,St);else xt(ct.__webglFramebuffer[yt],B,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);b(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Vt){for(let yt=0,St=gt.length;yt<St;yt++){let Ft=gt[yt],Jt=n.get(Ft),J=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(J=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,Jt.__webglTexture),ut(J,Ft),xt(ct.__webglFramebuffer,B,Ft,i.COLOR_ATTACHMENT0+yt,J,0),b(Ft)&&v(J)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Et.__webglTexture),ut(yt,E),E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)xt(ct.__webglFramebuffer[St],B,E,i.COLOR_ATTACHMENT0,yt,St);else xt(ct.__webglFramebuffer,B,E,i.COLOR_ATTACHMENT0,yt,0);b(E)?v(yt):E.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&de(B)}function j(B){let E=B.textures;for(let ct=0,Et=E.length;ct<Et;ct++){let gt=E[ct];if(b(gt)&&gt.mipmapsAutoUpdate===!0){let Dt=S(B),Vt=n.get(gt).__webglTexture;e.bindTexture(Dt,Vt),v(Dt),e.unbindTexture()}}}let oe=[];function Rt(B){if(B.samples>0){if(It(B)===!1){let E=B.textures,ct=B.width,Et=B.height,gt=i.COLOR_BUFFER_BIT,Dt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(B),yt=E.length>1;if(yt)for(let Ft=0;Ft<E.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ft=0;Ft<E.length;Ft++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ft]);let Jt=n.get(E[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,ct,Et,0,0,ct,Et,gt,i.NEAREST),l===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+Ft),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&oe.push(Dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ft=0;Ft<E.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ft]);let Jt=n.get(E[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let E=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Kt(B){return Math.min(s.maxSamples,B.samples)}function It(B){let E=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(B){let E=o.render.frame;h.get(B)!==E&&(h.set(B,E),B.update())}function Pt(B,E){let ct=B.colorSpace,Et=B.format,gt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ct!==wo&&ct!==_i&&(Fe.getTransfer(ct)===Ge?(Et!==ri||gt!==Zn)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",ct)),E}function he(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=nt,this.getTextureUnits=D,this.setTextureUnits=O,this.setTexture2D=T,this.setTexture2DArray=W,this.setTexture3D=U,this.setTextureCube=K,this.rebindTextures=ve,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=It,this.dispose=I}function my(i,t){function e(n,s=_i){let r,o=Fe.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===yu)return i.RGB;if(n===ri)return i.RGBA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===ra||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===Ec||n===wc||n===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===oa||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function vy(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Iu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,b,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&d(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,y,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===yn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===yn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xp),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yy(i,t,e,n){let s={},r={};function o(y,b){let v=b.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,b){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let S=b.program;n.updateUBOMapping(y,S);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let b=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,m=v.length;M<m;M++){let w=v[M];if(Array.isArray(w))for(let L=0,P=w.length;L<P;L++)h(w[L],M,L,S);else h(w,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,v,S){if(u(y,b,v,S)===!0){let M=y.__offset,m=y.value;if(Array.isArray(m)){let w=0;for(let L=0;L<m.length;L++){let P=m[L],H=_(P,!0);f(P,y.__data,w),w+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function f(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function u(y,b,v,S){let M=y.value,m=b+"_"+v;if(Array.isArray(M)){S[m]===void 0&&(S[m]=[]);let w=S[m],L=!1;for(let P=0;P<M.length;P++)d(M[P],w,P)===!0&&(L=!0);return L}return d(M,S,m)}function d(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let S=b[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,S=16;for(let m=0,w=b.length;m<w;m++){let L=Array.isArray(b[m])?b[m]:[b[m]];for(let P=0,H=L.length;P<H;P++){let $=L[P],R=Array.isArray($.value)?$.value:[$.value],N=Array.isArray(b[m])||Array.isArray($.value),I=v;for(let z=0,Q=R.length;z<Q;z++){let tt=R[z],nt=_(tt,N),D=v%S,O=D%nt.boundary,k=D+O;v+=O,k!==0&&S-k<nt.storage&&(v+=S-k),z===0&&(I=v),v+=nt.storage}let F=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new F((v-I)/Float32Array.BYTES_PER_ELEMENT),$.__offset=I}}let M=v%S;return M>0&&(v+=S-M),y.__size=v,y.__cache={},this}function _(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let b=y.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}function by(){return Zi===null&&(Zi=new qs(My,16,16,Is,Ui),Zi.name="DFG_LUT",Zi.minFilter=_n,Zi.magFilter=_n,Zi.wrapS=Gi,Zi.wrapT=Gi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Fg,Og,Bg,zg,kg,Hg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Kg,Jg,jg,Qg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,vx,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Gx,Vx,Wx,Xx,qx,Yx,Zx,$x,Kx,Jx,jx,Qx,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,Y_,Z_,$_,K_,J_,j_,Q_,t1,e1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,Ce,ha,Fc,m1,gp,g1,Bu,$t,$i,Nc,_1,Fp,xp,E1,w1,Op,Bp,T1,A1,R1,$r,z1,zp,kp,Hp,Gp,Vp,Wp,_p,vp,yp,Mp,bp,zu,ku,Hu,Fu,Zr,Rv,Cv,wp,Dv,Uc,zv,Hv,Vv,Xv,Yv,Kv,Vu,Wu,sy,ly,cy,hy,uy,Np,la,Ou,gy,xy,Xu,qu,_y,Xp,My,Zi,Bc,vi=ui(()=>{Uu();Uu();Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gg=`#ifdef USE_AOMAP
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
#endif`,Vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$g=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ox=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bx=`#ifdef USE_GRADIENTMAP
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
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ANISOTROPY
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
#endif`,Rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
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
#endif`,Dx=`uniform sampler2D dfgLUT;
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
}`,Nx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$x=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jx=`#ifdef USE_MORPHTARGETS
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
#endif`,jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,V_=`#define DISTANCE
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
}`,W_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,K_=`uniform vec3 diffuse;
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
}`,J_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define MATCAP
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
}`,t1=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:Fg,alphahash_pars_fragment:Og,alphamap_fragment:Bg,alphamap_pars_fragment:zg,alphatest_fragment:kg,alphatest_pars_fragment:Hg,aomap_fragment:Gg,aomap_pars_fragment:Vg,batching_pars_vertex:Wg,batching_vertex:Xg,begin_vertex:qg,beginnormal_vertex:Yg,bsdfs:Zg,iridescence_fragment:$g,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:tx,color_fragment:ex,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,defaultnormal_vertex:ox,displacementmap_pars_vertex:ax,displacementmap_vertex:lx,emissivemap_fragment:cx,emissivemap_pars_fragment:hx,colorspace_fragment:ux,colorspace_pars_fragment:fx,envmap_fragment:dx,envmap_common_pars_fragment:px,envmap_pars_fragment:mx,envmap_pars_vertex:gx,envmap_physical_pars_fragment:Ax,envmap_vertex:xx,fog_vertex:_x,fog_pars_vertex:vx,fog_fragment:yx,fog_pars_fragment:Mx,gradientmap_pars_fragment:bx,lightmap_pars_fragment:Sx,lights_lambert_fragment:Ex,lights_lambert_pars_fragment:wx,lights_pars_begin:Tx,lights_toon_fragment:Rx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Px,lights_phong_pars_fragment:Ix,lights_physical_fragment:Lx,lights_physical_pars_fragment:Dx,lights_fragment_begin:Nx,lights_fragment_maps:Ux,lights_fragment_end:Fx,lightprobes_pars_fragment:Ox,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:kx,logdepthbuf_vertex:Hx,map_fragment:Gx,map_pars_fragment:Vx,map_particle_fragment:Wx,map_particle_pars_fragment:Xx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:Zx,morphcolor_vertex:$x,morphnormal_vertex:Kx,morphtarget_pars_vertex:Jx,morphtarget_vertex:jx,normal_fragment_begin:Qx,normal_fragment_maps:t_,normal_pars_fragment:e_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:l_,opaque_fragment:c_,packing:h_,premultiplied_alpha_fragment:u_,project_vertex:f_,dithering_fragment:d_,dithering_pars_fragment:p_,roughnessmap_fragment:m_,roughnessmap_pars_fragment:g_,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:__,shadowmap_vertex:v_,shadowmask_pars_fragment:y_,skinbase_vertex:M_,skinning_pars_vertex:b_,skinning_vertex:S_,skinnormal_vertex:E_,specularmap_fragment:w_,specularmap_pars_fragment:T_,tonemapping_fragment:A_,tonemapping_pars_fragment:R_,transmission_fragment:C_,transmission_pars_fragment:P_,uv_pars_fragment:I_,uv_pars_vertex:L_,uv_vertex:D_,worldpos_vertex:N_,background_vert:U_,background_frag:F_,backgroundCube_vert:O_,backgroundCube_frag:B_,cube_vert:z_,cube_frag:k_,depth_vert:H_,depth_frag:G_,distance_vert:V_,distance_frag:W_,equirect_vert:X_,equirect_frag:q_,linedashed_vert:Y_,linedashed_frag:Z_,meshbasic_vert:$_,meshbasic_frag:K_,meshlambert_vert:J_,meshlambert_frag:j_,meshmatcap_vert:Q_,meshmatcap_frag:t1,meshnormal_vert:e1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},ha=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xi(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Qs});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===Yn&&(e.minFilter=_n),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new fe(new Xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};m1=256,gp=256,g1=512,Bu=class{constructor(t){this._cubeMapGenerator=new Fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(aa(6/r),16),m1),a=Math.min(2*o,gp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Oc(o,!1,!1),n.texture.minFilter=_n);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=x1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(aa(s),gp),g1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};$t={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Dn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Dn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Dn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Dn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new ue(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Dn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Dn([$t.points,$t.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Dn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Dn([$t.common,$t.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Dn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Dn([$t.sprite,$t.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Dn([$t.common,$t.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Dn([$t.lights,$t.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};Nc={r:0,b:0,g:0},_1=new Le,Fp=new Ee;Fp.set(-1,0,0,0,1,0,0,0,1);xp=256,E1=3,w1=20,Op=256,Bp=16,T1=3,A1=new Z,R1=new ue,$r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=A1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(R1));let g=new Hr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xp,aa(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Ps?this._setSize(t.image.length===0?xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),n=Math.log2(t)-E1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=P1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-T1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};z1={[au]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};zp=new vn,kp=new cs(1,1),Hp=new Lo(1),Gp=new Xs,Vp=new bl,Wp=new Io,_p=[],vp=[],yp=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ov(e.type)}},ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tv(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;Zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Av(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Rv=37297,Cv=0;wp=new Ee;Dv={[au]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[jo]:"ACESFilmic",[uu]:"AgX",[fu]:"Neutral",[hu]:"Custom"};Uc=new Z;zv=/^[ \t]*#include +<([\w\d./]+)>/gm;Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Vv={[js]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};Xv={[Ps]:"ENVMAP_MODE_REFRACTION"};Yv={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};Kv=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wu(t),e.set(t,n)),n}},Wu=class{constructor(t){this.id=Kv++,this.code=t,this.usedTimes=0}};sy=0;ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`,hy=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],uy=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Np=new Le,la=new Z,Ou=new Z;gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Do(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:gy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Xu,x={},y=e.getContextAttributes(),b=null,v=null,S=[],M=[],m=new Gt,w=null,L=null,P=new On;P.viewport=new Be;let H=new On;H.viewport=new Be;let $=[P,H],R=new Zl,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let T=S[C];return T===void 0&&(T=new Nr,S[C]=T),T.getTargetRaySpace()},this.getControllerGrip=function(C){let T=S[C];return T===void 0&&(T=new Nr,S[C]=T),T.getGripSpace()},this.getHand=function(C){let T=S[C];return T===void 0&&(T=new Nr,S[C]=T),T.getHandSpace()};function F(C){let T=M.indexOf(C.inputSource);if(T===-1)return;let W=S[T];W!==void 0&&(W.update(C.inputSource,C.frame,c||o),W.dispatchEvent({type:C.type,data:C.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let C=0;C<S.length;C++){let T=M[C];T!==null&&(M[C]=null,S[C].disconnect(T))}N=null,I=null,g.reset();for(let C in x)delete x[C];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,v=null,k.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(m.width,m.height,!1),L!==null){let C=L.camera;C.fov=L.fov,C.zoom=L.zoom,C.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,U=null,K=null;y.depth&&(K=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=y.stencil?Yi:Vi,U=y.stencil?er:Ni);let q={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(q),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ei(u.textureWidth,u.textureHeight,{format:ri,type:Zn,depthTexture:new cs(u.textureWidth,u.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let W={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ei(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(C){for(let T=0;T<C.removed.length;T++){let W=C.removed[T],U=M.indexOf(W);U>=0&&(M[U]=null,S[U].disconnect(W))}for(let T=0;T<C.added.length;T++){let W=C.added[T],U=M.indexOf(W);if(U===-1){for(let q=0;q<S.length;q++)if(q>=M.length){M.push(W),U=q;break}else if(M[q]===null){M[q]=W,U=q;break}if(U===-1)break}let K=S[U];K&&K.connect(W)}}function tt(C,T){T===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(T.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let T=C.near,W=C.far;g.texture!==null&&(g.depthNear>0&&(T=g.depthNear),g.depthFar>0&&(W=g.depthFar)),R.near=H.near=P.near=T,R.far=H.far=P.far=W,(N!==R.near||I!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,I=R.far),R.layers.mask=C.layers.mask|6,P.layers.mask=R.layers.mask&-5,H.layers.mask=R.layers.mask&-3;let U=C.parent,K=R.cameras;tt(R,U);for(let q=0;q<K.length;q++)tt(K[q],U);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&C.isPerspectiveCamera&&(L={camera:C,fov:C.fov,zoom:C.zoom}),nt(C,R,U)};function nt(C,T,W){W===null?C.matrix.copy(T.matrixWorld):(C.matrix.copy(W.matrixWorld),C.matrix.invert(),C.matrix.multiply(T.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Ir*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(C){l=C,u!==null&&(u.fixedFoveation=C),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=C)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(C){return x[C]};let D=null;function O(C,T){if(h=T.getViewerPose(c||o),p=T,h!==null){let W=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let U=!1;W.length!==R.cameras.length&&(R.cameras.length=0,U=!0);for(let Y=0;Y<W.length;Y++){let ut=W[Y],ht=null;if(d!==null)ht=d.getViewport(ut);else{let bt=f.getViewSubImage(u,ut);ht=bt.viewport,Y===0&&(t.setRenderTargetTextures(v,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(v))}let st=$[Y];st===void 0&&(st=new On,st.layers.enable(Y),st.viewport=new Be,$[Y]=st),st.matrix.fromArray(ut.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ut.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ht.x,ht.y,ht.width,ht.height),Y===0&&(R.matrix.copy(st.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),U===!0&&R.cameras.push(st)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Y=f.getDepthInformation(W[0]);Y&&Y.isValid&&Y.texture&&g.init(Y,s.renderState)}if(K&&K.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Y=0;Y<W.length;Y++){let ut=W[Y].camera;if(ut){let ht=x[ut];ht||(ht=new Do,x[ut]=ht);let st=f.getCameraImage(ut);ht.sourceTexture=st}}}}for(let W=0;W<S.length;W++){let U=M[W],K=S[W];U!==null&&K!==void 0&&K.update(U,T,c||o)}D&&D(C,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),p=null}let k=new Up;k.setAnimationLoop(O),this.setAnimationLoop=function(C){D=C},this.dispose=function(){}}},_y=new Le,Xp=new Ee;Xp.set(-1,0,0,0,1,0,0,0,1);My=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;Bc=class{constructor(t={}){let{canvas:e=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,g=new Set([nc,ec,tc]),x=new Set([Zn,Ni,Xr,er,Jl,jl]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,m=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,$=null,R=null,N=null,I=null;this._outputColorSpace=Ze;let F=0,z=0,Q=null,tt=-1,nt=null,D=new Be,O=new Be,k=null,C=new ue(0),T=0,W=e.width,U=e.height,K=1,q=null,G=null,Y=new Be(0,0,W,U),ut=new Be(0,0,W,U),ht=!1,st=new Es,bt=new Sl,Lt=!1,Nt=!1,xt=new Le,Ct=new Z,zt=new Be,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ae(){return Q===null?K:1}let j=n;function oe(A,et){return e.getContext(A,et)}let Rt,Kt,It,Ie,Pt,he,B,E,ct,Et,gt,Dt,Vt,yt,St,Ft,Jt,J,vt,Tt,Ut,Wt,Xt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),j===null){let et="webgl2";if(j=oe(et,A),j===null)throw oe(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),ye("WebGLRenderer: "+A.message),A}function xe(){Rt=new D1(j),Rt.init(),Ut=new my(j,Rt),Kt=new b1(j,Rt,t,Ut),It=new dy(j,Rt),Kt.reversedDepthBuffer&&u&&It.buffers.depth.setReversed(!0),R=j.createFramebuffer(),N=j.createFramebuffer(),I=j.createFramebuffer(),Ie=new F1(j),Pt=new Qv,he=new py(j,Rt,It,Pt,Kt,Ut,Ie),B=new L1(P),E=new Ug(j),Wt=new y1(j,E),ct=new N1(j,E,Ie,Wt),Et=new B1(j,ct,E,Wt,Ie),J=new O1(j,Kt,he),St=new S1(Pt),gt=new jv(P,B,Rt,Kt,Wt,St),Dt=new vy(P,Pt),Vt=new ey,yt=new ay(Rt),Jt=new v1(P,B,It,Et,p,l),Ft=new fy(P,Et,Kt),Xt=new yy(j,Ie,Kt,It),vt=new M1(j,Rt,Ie),Tt=new U1(j,Rt,Ie),Ie.programs=gt.programs,P.capabilities=Kt,P.extensions=Rt,P.properties=Pt,P.renderLists=Vt,P.shadowMap=Ft,P.state=It,P.info=Ie}_!==Zn&&(L=new k1(_,e.width,e.height,a,s,r));let At=new qu(P,j);this.xr=At,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let A=Rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A===void 0||A===K||(K=A,this.setSize(W,U,!1))},this.getSize=function(A){return A.set(W,U)},this.setSize=function(A,et,pt=!0){if(At.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,U=et,e.width=Math.floor(A*K),e.height=Math.floor(et*K),pt===!0&&(e.style.width=A+"px",e.style.height=et+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,et)},this.getDrawingBufferSize=function(A){return A.set(W*K,U*K).floor()},this.setDrawingBufferSize=function(A,et,pt){W=A,U=et,K=pt,e.width=Math.floor(A*pt),e.height=Math.floor(et*pt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,et)},this.setEffects=function(A){if(_===Zn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let et=0;et<A.length;et++)if(A[et].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,et,pt,ot){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,et,pt,ot),It.viewport(D.copy(Y).multiplyScalar(ae()).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,et,pt,ot){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,et,pt,ot),It.scissor(O.copy(ut).multiplyScalar(ae()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){It.setScissorTest(ht=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){G=A},this.getClearColor=function(A){return A.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(A=!0,et=!0,pt=!0){let ot=0;if(A){let ft=!1;if(Q!==null){let kt=Q.texture.format;ft=g.has(kt)}if(ft){let kt=Q.texture.type,te=x.has(kt),Ht=Jt.getClearColor(),Zt=Jt.getClearAlpha(),le=Ht.r,me=Ht.g,De=Ht.b;te?(y[0]=le,y[1]=me,y[2]=De,y[3]=Zt,j.clearBufferuiv(j.COLOR,0,y)):(b[0]=le,b[1]=me,b[2]=De,b[3]=Zt,j.clearBufferiv(j.COLOR,0,b))}else ot|=j.COLOR_BUFFER_BIT}et&&(ot|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ot|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&j.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),$=A},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),L!==null&&L.dispose(),Jt.dispose(),Vt.dispose(),yt.dispose(),he.dispose(),Pt.dispose(),B.dispose(),Et.dispose(),ct.dispose(),Wt.dispose(),Xt.dispose(),gt.dispose(),At.dispose(),At.removeEventListener("sessionstart",Ca),At.removeEventListener("sessionend",Bs),ci.stop()};function _e(A){A.preventDefault(),Au("WebGLRenderer: Context Lost."),H=!0}function ee(){Au("WebGLRenderer: Context Restored."),H=!1;let A=Ie.autoReset,et=Ft.enabled,pt=Ft.autoUpdate,ot=Ft.needsUpdate,ft=Ft.type;xe(),Ie.autoReset=A,Ft.enabled=et,Ft.autoUpdate=pt,Ft.needsUpdate=ot,Ft.type=ft}function Yt(A){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Te(A){let et=A.target;et.removeEventListener("dispose",Te),hn(et)}function hn(A){wn(A),Pt.remove(A)}function wn(A){let et=Pt.get(A).programs;et!==void 0&&(et.forEach(function(pt){gt.releaseProgram(pt)}),(A.isShaderMaterial||A.isNodeMaterial)&&gt.releaseShaderCache(A))}this.renderBufferDirect=function(A,et,pt,ot,ft,kt){et===null&&(et=de);let te=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ht=Ia(A,et,pt,ot,ft);It.setMaterial(ot,te);let Zt=pt.index,le=1;if(ot.wireframe===!0){if(Zt=ct.getWireframeAttribute(pt),Zt===void 0)return;le=2}let me=pt.drawRange,De=pt.attributes.position,ie=me.start*le,Ae=(me.start+me.count)*le;kt!==null&&(ie=Math.max(ie,kt.start*le),Ae=Math.min(Ae,(kt.start+kt.count)*le)),Zt!==null?(ie=Math.max(ie,0),Ae=Math.min(Ae,Zt.count)):De!=null&&(ie=Math.max(ie,0),Ae=Math.min(Ae,De.count));let sn=Ae-ie;if(sn<0||sn===1/0)return;Wt.setup(ft,ot,Ht,pt,Zt);let Xe,ke=vt;if(Zt!==null&&(Xe=E.get(Zt),ke=Tt,ke.setIndex(Xe)),ft.isMesh)ot.wireframe===!0?(It.setLineWidth(ot.wireframeLinewidth*ae()),ke.setMode(j.LINES)):ke.setMode(j.TRIANGLES);else if(ft.isLine){let mn=ot.linewidth;mn===void 0&&(mn=1),It.setLineWidth(mn*ae()),ft.isLineSegments?ke.setMode(j.LINES):ft.isLineLoop?ke.setMode(j.LINE_LOOP):ke.setMode(j.LINE_STRIP)}else ft.isPoints?ke.setMode(j.POINTS):ft.isSprite&&ke.setMode(j.TRIANGLES);if(ft.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))ke.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let mn=ft._multiDrawStarts,ne=ft._multiDrawCounts,An=ft._multiDrawCount,Oe=Zt?E.get(Zt).bytesPerElement:1,V=Pt.get(ot).currentProgram.getUniforms();for(let rt=0;rt<An;rt++)V.setValue(j,"_gl_DrawID",rt),ke.render(mn[rt]/Oe,ne[rt])}else if(ft.isInstancedMesh)ke.renderInstances(ie,sn,ft.count);else if(pt.isInstancedBufferGeometry){let mn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,ne=Math.min(pt.instanceCount,mn);ke.renderInstances(ie,sn,ne)}else ke.render(ie,sn)};function Qi(A,et,pt,ot){$!==null&&A.isNodeMaterial&&$.setObject(ot,A),Lt===!0&&St.setState(A,pt,!1),A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,xs(A,et,ot),A.side=Cs,A.needsUpdate=!0,xs(A,et,ot),A.side=Ye):xs(A,et,ot)}this.compile=function(A,et,pt=null){pt===null&&(pt=A),$!==null&&$.renderStart(A,et,pt),M=yt.get(pt),M.init(et),w.push(M),pt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(et.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),A!==pt&&A.traverseVisible(function(ft){ft.isLight&&ft.layers.test(et.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),M.setupLights(),$!==null&&$.updateLights(M.state.lightsArray),Nt=this.localClippingEnabled,Lt=St.init(this.clippingPlanes,Nt),Lt===!0&&St.setGlobalState(this.clippingPlanes,et),$!==null&&Ft.render(M.state.shadowsArray,pt,et);let ot=new Set;return A.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let kt=ft.material;if(kt)if(Array.isArray(kt))for(let te=0;te<kt.length;te++){let Ht=kt[te];Qi(Ht,pt,et,ft),ot.add(Ht)}else Qi(kt,pt,et,ft),ot.add(kt)}),M=w.pop(),$!==null&&$.renderEnd(),ot},this.compileAsync=function(A,et,pt=null){let ot=this.compile(A,et,pt);return new Promise(ft=>{function kt(){if(ot.forEach(function(te){let Zt=Pt.get(te).currentProgram;(Zt===void 0||Zt.isReady())&&ot.delete(te)}),ot.size===0){ft(A);return}setTimeout(kt,10)}Rt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let bi=null;function Os(A){bi&&bi(A)}function Ca(){ci.stop()}function Bs(){ci.start()}let ci=new Up;ci.setAnimationLoop(Os),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(A){bi=A,At.setAnimationLoop(A),A===null?ci.stop():ci.start()},At.addEventListener("sessionstart",Ca),At.addEventListener("sessionend",Bs),this.render=function(A,et){if(et!==void 0&&et.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;$!==null&&$.renderStart(A,et);let pt=At.enabled===!0&&At.isPresenting===!0,ot=L!==null&&(Q===null||pt)&&L.begin(P,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(et),et=At.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,et,Q),M=yt.get(A,w.length),M.init(et),M.state.textureUnits=he.getTextureUnits(),w.push(M),xt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),et.isArrayCamera?bt.setFromArrayCamera(et):st.setFromProjectionMatrix(xt,di,et.reversedDepth),Nt=this.localClippingEnabled,Lt=St.init(this.clippingPlanes,Nt),S=Vt.get(A,m.length),S.init(),m.push(S),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let te=P.xr.getDepthSensingMesh();te!==null&&gs(te,et,-1/0,P.sortObjects)}gs(A,et,0,P.sortObjects),S.finish(),$!==null&&$.updateLights(M.state.lightsArray),P.sortObjects===!0&&S.sort(q,G),ve=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,ve&&Jt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&St.beginShadows();let ft=M.state.shadowsArray;if(Ft.render(ft,A,et),Lt===!0&&St.endShadows(),(ot&&L.hasRenderPass())===!1){let te=S.opaque,Ht=S.transmissive;if(M.setupLights(),et.isArrayCamera){let Zt=et.cameras;if(Ht.length>0)for(let le=0,me=Zt.length;le<me;le++){let De=Zt[le];cr(te,Ht,A,De)}ve&&Jt.render(A);for(let le=0,me=Zt.length;le<me;le++){let De=Zt[le];ho(S,A,De,De.viewport)}}else Ht.length>0&&cr(te,Ht,A,et),ve&&Jt.render(A),ho(S,A,et)}Q!==null&&z===0&&(he.updateMultisampleRenderTarget(Q),he.updateRenderTargetMipmap(Q)),ot&&L.end(P),A.isScene===!0&&A.onAfterRender(P,A,et),Wt.resetDefaultState(),tt=-1,nt=null,w.pop(),w.length>0?(M=w[w.length-1],he.setTextureUnits(M.state.textureUnits),Lt===!0&&St.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,$!==null&&$.renderEnd()};function gs(A,et,pt,ot){if(A.visible===!1)return;if(A.layers.test(et.layers)){if(A.isGroup)pt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(et);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let te=et.isArrayCamera?bt:st;if(!A.frustumCulled||A.intersectsFrustum(te)){ot&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let Ht=Et.update(A),Zt=A.material;Zt.visible&&S.push(A,Ht,Zt,pt,zt.z,null,et)}}else if(A.isMesh||A.isLine||A.isPoints){let te=et.isArrayCamera?bt:st;if(!A.frustumCulled||A.intersectsFrustum(te)){let Ht=Et.update(A),Zt=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),zt.copy(Ht.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(Zt)){let le=Ht.groups;for(let me=0,De=le.length;me<De;me++){let ie=le[me],Ae=Zt[ie.materialIndex];Ae&&Ae.visible&&S.push(A,Ht,Ae,pt,zt.z,ie,et)}}else Zt.visible&&S.push(A,Ht,Zt,pt,zt.z,null,et)}}}let kt=A.children;for(let te=0,Ht=kt.length;te<Ht;te++)gs(kt[te],et,pt,ot)}function ho(A,et,pt,ot){let{opaque:ft,transmissive:kt,transparent:te}=A;M.setupLightsView(pt),Lt===!0&&St.setGlobalState(P.clippingPlanes,pt),ot&&It.viewport(D.copy(ot)),ft.length>0&&hr(ft,et,pt),kt.length>0&&hr(kt,et,pt),te.length>0&&hr(te,et,pt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function cr(A,et,pt,ot){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ot.id]===void 0){let ie=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ot.id]=new ei(1,1,{generateMipmaps:!0,type:ie?Ui:Zn,minFilter:Yn,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let kt=M.state.transmissionRenderTarget[ot.id],te=ot.viewport||D;kt.setSize(te.z*P.transmissionResolutionScale,te.w*P.transmissionResolutionScale);let Ht=P.getRenderTarget(),Zt=P.getActiveCubeFace(),le=P.getActiveMipmapLevel();P.setRenderTarget(kt),P.getClearColor(C),T=P.getClearAlpha(),T<1&&P.setClearColor(16777215,.5),P.clear(),ve&&Jt.render(pt);let me=P.toneMapping;P.toneMapping=qn;let De=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),M.setupLightsView(ot),Lt===!0&&St.setGlobalState(P.clippingPlanes,ot),hr(A,pt,ot),he.updateMultisampleRenderTarget(kt),he.updateRenderTargetMipmap(kt),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Ae=0,sn=et.length;Ae<sn;Ae++){let Xe=et[Ae],{object:ke,geometry:mn,material:ne,group:An}=Xe;if(ne.side===Ye&&ke.layers.test(ot.layers)){let Oe=ne.side;ne.side=yn,ne.needsUpdate=!0,Pa(ke,pt,ot,mn,ne,An),ne.side=Oe,ne.needsUpdate=!0,ie=!0}}ie===!0&&(he.updateMultisampleRenderTarget(kt),he.updateRenderTargetMipmap(kt))}P.setRenderTarget(Ht,Zt,le),P.setClearColor(C,T),De!==void 0&&(ot.viewport=De),P.toneMapping=me}function hr(A,et,pt){let ot=et.isScene===!0?et.overrideMaterial:null;for(let ft=0,kt=A.length;ft<kt;ft++){let te=A[ft],{object:Ht,geometry:Zt,group:le}=te,me=te.material;me.allowOverride===!0&&ot!==null&&(me=ot),Ht.layers.test(pt.layers)&&Pa(Ht,et,pt,Zt,me,le)}}function Pa(A,et,pt,ot,ft,kt){$!==null&&ft.isNodeMaterial&&$.setObject(A,ft),A.onBeforeRender(P,et,pt,ot,ft,kt),A.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ft.onBeforeRender(P,et,pt,ot,A,kt),ft.transparent===!0&&ft.side===Ye&&ft.forceSinglePass===!1?(ft.side=yn,ft.needsUpdate=!0,P.renderBufferDirect(pt,et,ot,ft,A,kt),ft.side=Cs,ft.needsUpdate=!0,P.renderBufferDirect(pt,et,ot,ft,A,kt),ft.side=Ye):P.renderBufferDirect(pt,et,ot,ft,A,kt),A.onAfterRender(P,et,pt,ot,ft,kt)}function ur(A){let et=0;for(let pt of A)pt.texture!==null&&et++;return et}function xs(A,et,pt){et.isScene!==!0&&(et=de);let ot=Pt.get(A),ft=M.state.lights,kt=M.state.shadowsArray,te=ft.state.version,Ht=gt.getParameters(A,ft.state,kt,et,pt,M.state.lightProbeGridArray),Zt=gt.getProgramCacheKey(Ht),le=ot.programs;ot.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?et.environment:null,ot.fog=et.fog;let me=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ot.envMap=B.get(A.envMap||ot.environment,me),ot.envMapRotation=ot.environment!==null&&A.envMap===null?et.environmentRotation:A.envMapRotation,le===void 0&&(A.addEventListener("dispose",Te),le=new Map,ot.programs=le,ot.programVariants=new Map);let De=le.get(Zt);if(De!==void 0){if(ot.currentProgram===De&&ot.lightsStateVersion===te)return ts(A,Ht),De}else Ht.uniforms=gt.getUniforms(A),$!==null&&A.isNodeMaterial&&$.build(A,pt,Ht),A.onBeforeCompile(Ht,P),De=gt.acquireProgram(Ht,Zt),le.set(Zt,De),ot.uniforms=Ht.uniforms;let ie=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ie.clippingPlanes=St.uniform),ts(A,Ht),ot.needsLights=_h(A),ot.lightsStateVersion=te,ot.needsLights&&(ie.ambientLightColor.value=ft.state.ambient,ie.sunLights.value=ft.state.sun,ie.sunLightShadows.value=ft.state.sunShadow,ie.directionalLights.value=ft.state.directional,ie.directionalLightShadows.value=ft.state.directionalShadow,ie.spotLights.value=ft.state.spot,ie.spotLightShadows.value=ft.state.spotShadow,ie.rectAreaLights.value=ft.state.rectArea,ie.ltc_1.value=ft.state.rectAreaLTC1,ie.ltc_2.value=ft.state.rectAreaLTC2,ie.pointLights.value=ft.state.point,ie.pointLightShadows.value=ft.state.pointShadow,ie.hemisphereLights.value=ft.state.hemi,ie.sunShadowMatrix.value=ft.state.sunShadowMatrix,ie.sunShadowCascade.value=ft.state.sunShadowCascade,ie.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,ie.spotLightMatrix.value=ft.state.spotLightMatrix,ie.spotLightMap.value=ft.state.spotLightMap,ie.pointShadowMatrix.value=ft.state.pointShadowMatrix),ot.numLightProbeGrids=ur(M.state.lightProbeGridArray),ot.currentProgram=De,ot.uniformsList=null,De}function xh(A,et,pt,ot,ft){let kt=Pt.get(A),te=kt.currentProgram.id+","+ot+","+ft,Ht=kt.programVariants.get(te);return Ht===void 0?(Ht=xs(A,et,pt),kt.programVariants.set(te,Ht)):(kt.currentProgram=Ht,kt.uniformsList=null,kt.outputColorSpace=ot,kt.toneMapping=ft),Ht}function fr(A){if(A.uniformsList===null){let et=A.currentProgram.getUniforms();A.uniformsList=Zr.seqWithValue(et.seq,A.uniforms)}return A.uniformsList}function ts(A,et){let pt=Pt.get(A);pt.outputColorSpace=et.outputColorSpace,pt.batching=et.batching,pt.batchingColor=et.batchingColor,pt.instancing=et.instancing,pt.instancingColor=et.instancingColor,pt.instancingMorph=et.instancingMorph,pt.skinning=et.skinning,pt.morphTargets=et.morphTargets,pt.morphNormals=et.morphNormals,pt.morphColors=et.morphColors,pt.morphTargetsCount=et.morphTargetsCount,pt.numClippingPlanes=et.numClippingPlanes,pt.numIntersection=et.numClipIntersection,pt.vertexAlphas=et.vertexAlphas,pt.vertexTangents=et.vertexTangents,pt.toneMapping=et.toneMapping}function Ia(A,et,pt,ot,ft){et.isScene!==!0&&(et=de),he.resetTextureUnits();let kt=et.fog,te=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?et.environment:null,Ht=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Fe.workingColorSpace,Zt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,le=B.get(ot.envMap||te,Zt),me=ot.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,De=!!pt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ie=!!pt.morphAttributes.position,Ae=!!pt.morphAttributes.normal,sn=!!pt.morphAttributes.color,Xe=qn;ot.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xe=P.toneMapping);let ke=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,mn=ke!==void 0?ke.length:0,ne=Pt.get(ot),An=M.state.lights;if(Lt===!0&&(Nt===!0||A!==nt)){let mt=A===nt&&ot.id===tt;St.setState(ot,A,mt)}let Oe=!1,V=!1;ot.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==An.state.version||ft.isBatchedMesh&&ne.batching===!1||!ft.isBatchedMesh&&ne.batching===!0||ft.isBatchedMesh&&ne.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&ne.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&ne.instancing===!1||!ft.isInstancedMesh&&ne.instancing===!0||ft.isSkinnedMesh&&ne.skinning===!1||!ft.isSkinnedMesh&&ne.skinning===!0||ft.isInstancedMesh&&ne.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&ne.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&ne.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&ne.instancingMorph===!1&&ft.morphTexture!==null||ne.envMap!==le||ot.fog===!0&&ne.fog!==kt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==St.numPlanes||ne.numIntersection!==St.numIntersection)||ne.vertexAlphas!==me||ne.vertexTangents!==De||ne.morphTargets!==ie||ne.morphNormals!==Ae||ne.morphColors!==sn||ne.morphTargetsCount!==mn||ne.numLightProbeGrids!==ur(M.state.lightProbeGridArray)?Oe=!0:(ne.outputColorSpace!==Ht||ne.toneMapping!==Xe)&&(V=!0):(Oe=!0,ne.__version=ot.version);let rt=ne.currentProgram;(Oe===!0||V===!0)&&(rt=V===!0?xh(ot,et,ft,Ht,Xe):xs(ot,et,ft),$&&ot.isNodeMaterial&&$.onUpdateProgram(ot,rt,ne));let lt=!1,X=!1,at=!1,it=rt.getUniforms(),_t=ne.uniforms;if(It.useProgram(rt.program)&&(lt=!0,X=!0,at=!0),ot.id!==tt&&(tt=ot.id,X=!0),lt||nt!==A){It.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),it.setValue(j,"projectionMatrix",A.projectionMatrix),it.setValue(j,"viewMatrix",A.matrixWorldInverse);let wt=it.map.cameraPosition;wt!==void 0&&wt.setValue(j,Ct.setFromMatrixPosition(A.matrixWorld)),Kt.logarithmicDepthBuffer&&it.setValue(j,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&it.setValue(j,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,X=!0,at=!0)}if(ne.needsLights&&(An.state.sunShadowMap.length>0&&it.setValue(j,"sunShadowMap",An.state.sunShadowMap,he),An.state.directionalShadowMap.length>0&&it.setValue(j,"directionalShadowMap",An.state.directionalShadowMap,he),An.state.spotShadowMap.length>0&&it.setValue(j,"spotShadowMap",An.state.spotShadowMap,he),An.state.pointShadowMap.length>0&&it.setValue(j,"pointShadowMap",An.state.pointShadowMap,he)),ft.isSkinnedMesh){it.setOptional(j,ft,"bindMatrix"),it.setOptional(j,ft,"bindMatrixInverse");let mt=ft.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),it.setValue(j,"boneTexture",mt.boneTexture,he))}ft.isBatchedMesh&&(it.setOptional(j,ft,"batchingTexture"),it.setValue(j,"batchingTexture",ft._matricesTexture,he),it.setOptional(j,ft,"batchingIdTexture"),it.setValue(j,"batchingIdTexture",ft._indirectTexture,he),it.setOptional(j,ft,"batchingColorTexture"),ft._colorsTexture!==null&&it.setValue(j,"batchingColorTexture",ft._colorsTexture,he));let dt=pt.morphAttributes;if((dt.position!==void 0||dt.normal!==void 0||dt.color!==void 0)&&J.update(ft,pt,rt),(X||ne.receiveShadow!==ft.receiveShadow)&&(ne.receiveShadow=ft.receiveShadow,it.setValue(j,"receiveShadow",ft.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&et.environment!==null&&(_t.envMapIntensity.value=et.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=by()),X){if(it.setValue(j,"toneMappingExposure",P.toneMappingExposure),ne.needsLights&&zs(_t,at),kt&&ot.fog===!0&&Dt.refreshFogUniforms(_t,kt),Dt.refreshMaterialUniforms(_t,ot,K,U,M.state.transmissionRenderTarget[A.id]),ne.needsLights&&ne.numLightProbeGrids>0){let mt=v,wt=0;for(let Mt of M.state.lightProbeGridArray)Mt.texture!==null&&(mt.textures[wt]=Mt.texture,mt.min[wt]=Mt.boundingBox.min,mt.max[wt]=Mt.boundingBox.max,mt.resolution[wt]=Mt.resolution,mt.intensity[wt]=Mt.intensity,wt++);for(let Mt in mt)mt[Mt].length=wt;_t.probesSH.value=mt.textures,_t.probesMin.value=mt.min,_t.probesMax.value=mt.max,_t.probesResolution.value=mt.resolution,_t.probesIntensity.value=mt.intensity}Zr.upload(j,fr(ne),_t,he)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Zr.upload(j,fr(ne),_t,he),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&it.setValue(j,"center",ft.center),it.setValue(j,"modelViewMatrix",ft.modelViewMatrix),it.setValue(j,"normalMatrix",ft.normalMatrix),it.setValue(j,"modelMatrix",ft.matrixWorld),ot.uniformsGroups!==void 0){let mt=ot.uniformsGroups;for(let wt=0,Mt=mt.length;wt<Mt;wt++){let qt=mt[wt];Xt.update(qt,rt),Xt.bind(qt,rt)}}return rt}function zs(A,et){A.ambientLightColor.needsUpdate=et,A.sunLights.needsUpdate=et,A.sunLightShadows.needsUpdate=et,A.directionalLights.needsUpdate=et,A.directionalLightShadows.needsUpdate=et,A.pointLights.needsUpdate=et,A.pointLightShadows.needsUpdate=et,A.spotLights.needsUpdate=et,A.spotLightShadows.needsUpdate=et,A.rectAreaLights.needsUpdate=et,A.hemisphereLights.needsUpdate=et}function _h(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,et,pt){let ot=Pt.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=et,Pt.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:pt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,et){let pt=Pt.get(A);pt.__webglFramebuffer=et,pt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(A,et=0,pt=0){Q=A,F=et,z=pt;let ot=null,ft=!1,kt=!1;if(A){let Ht=Pt.get(A);if(Ht.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(j.FRAMEBUFFER,Ht.__webglFramebuffer),D.copy(A.viewport),O.copy(A.scissor),k=A.scissorTest,It.viewport(D),It.scissor(O),It.setScissorTest(k),tt=-1;return}else if(Ht.__webglFramebuffer===void 0)he.setupRenderTarget(A);else if(Ht.__hasExternalTextures)he.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let me=A.depthTexture;if(Ht.__boundDepthTexture!==me){if(me!==null&&Pt.has(me)&&(A.width!==me.image.width||A.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(A)}}let Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(kt=!0);let le=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(le[et])?ot=le[et][pt]:ot=le[et],ft=!0):A.samples>0&&he.useMultisampledRTT(A)===!1?ot=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(le)?ot=le[pt]:ot=le,D.copy(A.viewport),O.copy(A.scissor),k=A.scissorTest}else D.copy(Y).multiplyScalar(K).round(),O.copy(ut).multiplyScalar(K).round(),k=ht;if(pt!==0&&(ot=R),It.bindFramebuffer(j.FRAMEBUFFER,ot)&&It.drawBuffers(A,ot),It.viewport(D),It.scissor(O),It.setScissorTest(k),ft){let Ht=Pt.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ht.__webglTexture,pt)}else if(kt){let Ht=et;for(let Zt=0;Zt<A.textures.length;Zt++){let le=Pt.get(A.textures[Zt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Zt,le.__webglTexture,pt,Ht)}}else if(A!==null&&pt!==0){let Ht=Pt.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ht.__webglTexture,pt)}tt=-1};function _s(A){let et=Pt.get(A);return(et.__readFormat!==A.format||et.__readType!==A.type)&&(et.__readFormat=A.format,et.__readType=A.type,et.__formatReadable=Kt.textureFormatReadable(A.format),et.__typeReadable=Kt.textureTypeReadable(A.type)),et}this.readRenderTargetPixels=function(A,et,pt,ot,ft,kt,te,Ht=0){if(!(A&&A.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&te!==void 0&&(Zt=Zt[te]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt){let le=It.getBoundFramebuffer(j.READ_FRAMEBUFFER);It.bindFramebuffer(j.READ_FRAMEBUFFER,Zt);try{let me=A.textures[Ht],De=me.format,ie=me.type;A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ht);let Ae=_s(me);if(Ae.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=A.width-ot&&pt>=0&&pt<=A.height-ft&&j.readPixels(et,pt,ot,ft,Ut.convert(De),Ut.convert(ie),kt)}finally{It.bindFramebuffer(j.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(A,et,pt,ot,ft,kt,te,Ht=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&te!==void 0&&(Zt=Zt[te]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt)if(et>=0&&et<=A.width-ot&&pt>=0&&pt<=A.height-ft){let le=It.getBoundFramebuffer(j.READ_FRAMEBUFFER);It.bindFramebuffer(j.READ_FRAMEBUFFER,Zt);let me=A.textures[Ht],De=me.format,ie=me.type;A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ht);let Ae=_s(me);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,sn),j.bufferData(j.PIXEL_PACK_BUFFER,kt.byteLength,j.STREAM_READ),j.readPixels(et,pt,ot,ft,Ut.convert(De),Ut.convert(ie),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),It.bindFramebuffer(j.READ_FRAMEBUFFER,le);let Xe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await np(j,Xe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,sn),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,kt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(sn),j.deleteSync(Xe),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,et=null,pt=0){let ot=Math.pow(2,-pt),ft=Math.floor(A.image.width*ot),kt=Math.floor(A.image.height*ot),te=et!==null?et.x:0,Ht=et!==null?et.y:0;he.setTexture2D(A,0),It.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,pt,0,0,te,Ht,ft,kt),It.unbindTexture()},this.copyTextureToTexture=function(A,et,pt=null,ot=null,ft=0,kt=0){let te,Ht,Zt,le,me,De,ie,Ae,sn,Xe=A.isCompressedTexture?A.mipmaps[kt]:A.image;if(pt!==null)te=pt.max.x-pt.min.x,Ht=pt.max.y-pt.min.y,Zt=pt.isBox3?pt.max.z-pt.min.z:1,le=pt.min.x,me=pt.min.y,De=pt.isBox3?pt.min.z:0;else{let it=Math.pow(2,-ft);te=Math.floor(A.width*it),Ht=Math.floor(A.height*it),A.isDataArrayTexture?Zt=Xe.depth:A.isData3DTexture?Zt=Math.floor(Xe.depth*it):Zt=1,le=0,me=0,De=0}ot!==null?(ie=ot.x,Ae=ot.y,sn=ot.z):(ie=0,Ae=0,sn=0);let ke=Ut.convert(et.format),mn=Ut.convert(et.type),ne;et.isData3DTexture?(he.setTexture3D(et,0),ne=j.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(he.setTexture2DArray(et,0),ne=j.TEXTURE_2D_ARRAY):(he.setTexture2D(et,0),ne=j.TEXTURE_2D),It.activeTexture(j.TEXTURE0),It.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,et.flipY),It.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),It.pixelStorei(j.UNPACK_ALIGNMENT,et.unpackAlignment);let An=It.getParameter(j.UNPACK_ROW_LENGTH),Oe=It.getParameter(j.UNPACK_IMAGE_HEIGHT),V=It.getParameter(j.UNPACK_SKIP_PIXELS),rt=It.getParameter(j.UNPACK_SKIP_ROWS),lt=It.getParameter(j.UNPACK_SKIP_IMAGES);It.pixelStorei(j.UNPACK_ROW_LENGTH,Xe.width),It.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Xe.height),It.pixelStorei(j.UNPACK_SKIP_PIXELS,le),It.pixelStorei(j.UNPACK_SKIP_ROWS,me),It.pixelStorei(j.UNPACK_SKIP_IMAGES,De);let X=A.isDataArrayTexture||A.isData3DTexture,at=et.isDataArrayTexture||et.isData3DTexture;if(A.isDepthTexture){let it=Pt.get(A),_t=Pt.get(et),dt=Pt.get(it.__renderTarget),mt=Pt.get(_t.__renderTarget);It.bindFramebuffer(j.READ_FRAMEBUFFER,dt.__webglFramebuffer),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let wt=0;wt<Zt;wt++)X&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,ft,De+wt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Pt.get(et).__webglTexture,kt,sn+wt)),j.blitFramebuffer(le,me,le+te,me+Ht,ie,Ae,ie+te,Ae+Ht,j.DEPTH_BUFFER_BIT,j.NEAREST);It.bindFramebuffer(j.READ_FRAMEBUFFER,null),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ft!==0||A.isRenderTargetTexture||Pt.has(A)){let it=Pt.get(A),_t=Pt.get(et);It.bindFramebuffer(j.READ_FRAMEBUFFER,N),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,I);for(let dt=0;dt<Zt;dt++)X?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.__webglTexture,ft,De+dt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,it.__webglTexture,ft),at?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,_t.__webglTexture,kt,sn+dt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,_t.__webglTexture,kt),ft!==0?j.blitFramebuffer(le,me,le+te,me+Ht,ie,Ae,ie+te,Ae+Ht,j.COLOR_BUFFER_BIT,j.NEAREST):at?j.copyTexSubImage3D(ne,kt,ie,Ae,sn+dt,le,me,te,Ht):j.copyTexSubImage2D(ne,kt,ie,Ae,le,me,te,Ht);It.bindFramebuffer(j.READ_FRAMEBUFFER,null),It.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else at?A.isDataTexture||A.isData3DTexture?j.texSubImage3D(ne,kt,ie,Ae,sn,te,Ht,Zt,ke,mn,Xe.data):et.isCompressedArrayTexture?j.compressedTexSubImage3D(ne,kt,ie,Ae,sn,Xe.width,Xe.height,Zt,ke,Xe.data):j.texSubImage3D(ne,kt,ie,Ae,sn,te,Ht,Zt,ke,mn,Xe):A.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,kt,ie,Ae,te,Ht,ke,mn,Xe.data):A.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,kt,ie,Ae,Xe.width,Xe.height,ke,Xe.data):j.texSubImage2D(j.TEXTURE_2D,kt,ie,Ae,te,Ht,ke,mn,Xe);It.pixelStorei(j.UNPACK_ROW_LENGTH,An),It.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Oe),It.pixelStorei(j.UNPACK_SKIP_PIXELS,V),It.pixelStorei(j.UNPACK_SKIP_ROWS,rt),It.pixelStorei(j.UNPACK_SKIP_IMAGES,lt),kt===0&&et.generateMipmaps===!0&&et.mipmapsAutoUpdate===!0&&j.generateMipmap(ne),It.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&he.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?he.setTextureCube(A,0):A.isData3DTexture?he.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?he.setTexture2DArray(A,0):he.setTexture2D(A,0),It.unbindTexture()},this.resetState=function(){F=0,z=0,Q=null,It.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}}});function Ey(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ty(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zp),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ay(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Zu)}function Ry(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Cy(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(Zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zp))}function Py(i){this.enabled!==!1&&this._handleKeyDown(i)}function Iy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(Zu)}function Ly(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function Dy(i){this.enabled!==!1&&i.preventDefault()}function Ny(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Uy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qp,Zu,Zp,Hc,Yp,Sy,Sn,$n,ze,Yu,Gc,$p=ui(()=>{vi();qp={type:"change"},Zu={type:"start"},Zp={type:"end"},Hc=new Ss,Yp=new Fn,Sy=Math.cos(70*Dc.DEG2RAD),Sn=new Z,$n=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yu=1e-6,Gc=class extends $o{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xi.ROTATE,MIDDLE:xi.DOLLY,RIGHT:xi.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new qe,this._lastTargetPosition=new Z,this._quat=new qe().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gr,this._sphericalDelta=new Gr,this._scale=1,this._panOffset=new Z,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new Z,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wy.bind(this),this._onPointerDown=Ey.bind(this),this._onPointerUp=Ty.bind(this),this._onContextMenu=Dy.bind(this),this._onMouseWheel=Cy.bind(this),this._onKeyDown=Py.bind(this),this._onTouchStart=Iy.bind(this),this._onTouchMove=Ly.bind(this),this._onMouseDown=Ay.bind(this),this._onMouseMove=Ry.bind(this),this._interceptControlDown=Ny.bind(this),this._interceptControlUp=Uy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(qp),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Sn.copy(e).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$n:n>Math.PI&&(n-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Sn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hc.origin.copy(this.object.position),Hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hc.direction))<Sy?this.object.lookAt(this.target):(Yp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hc.intersectPlane(Yp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yu||this._lastTargetPosition.distanceToSquared(this.target)>Yu?(this.dispatchEvent(qp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$n/60*this.autoRotateSpeed*t:$n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Sn.setFromMatrixColumn(e,0),Sn.multiplyScalar(-t),this._panOffset.add(Sn)}_panUp(t,e){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(e,1):(Sn.setFromMatrixColumn(e,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(t),this._panOffset.add(Sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($n*this._rotateDelta.x/e.clientHeight),this._rotateUp($n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var $u,Vc,jr,Ku,Wc,Kp=ui(()=>{vi();$p();$u=new Fn,Vc=new Js,jr=new Gt,Ku=new Z,Wc=class extends Gc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:xi.PAN,MIDDLE:xi.DOLLY,RIGHT:xi.ROTATE},this.touches={ONE:Di.PAN,TWO:Di.DOLLY_ROTATE},this._panWorldStart=new Z}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;$u.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();jr.x=(t.clientX-n.left)/n.width*2-1,jr.y=-((t.clientY-n.top)/n.height)*2+1,Vc.setFromCamera(jr,this.object),Vc.ray.intersectPlane($u,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();jr.x=(t.clientX-n.left)/n.width*2-1,jr.y=-((t.clientY-n.top)/n.height)*2+1,Vc.setFromCamera(jr,this.object),Vc.ray.intersectPlane($u,Ku)&&(Ku.sub(this._panWorldStart),this._panOffset.copy(Ku).negate(),this.update())}}});function Fy(){let t=new Uint8Array(262144),e=h=>h*h*(3-2*h),n=(h,f)=>{let u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=En(d%h,d/h|0,f);return(d,p)=>{d*=h/256,p*=h/256;let _=d|0,g=p|0,x=e(d-_),y=e(p-g),b=_%h,v=(_+1)%h,S=g%h*h,M=(g+1)%h*h;return(u[S+b]*(1-x)+u[S+v]*x)*(1-y)+(u[M+b]*(1-x)+u[M+v]*x)*y}},s=[[4,.5],[9,.27],[21,.15],[47,.08]].map(([h,f],u)=>[n(h,u),f]),r=[[32,.3],[64,.35],[128,.35]].map(([h,f],u)=>[n(h,u+9),f]),o=[[5,.6],[13,.4]].map(([h,f],u)=>[n(h,u+20),f]),a=(h,f,u)=>{let d=0;for(let[p,_]of h)d+=p(f,u)*_;return d},l=h=>Math.max(0,Math.min(255,h*255));for(let h=0;h<256;h++)for(let f=0;f<256;f++){let u=(h*256+f)*4;t[u]=l((a(s,f,h)-.5)*1.5+.5),t[u+1]=l((a(r,f,h)-.5)*1.5+.5),t[u+2]=l(Math.pow(1-Math.min(1,Math.abs(a(o,f,h)-.5)*9),6)),t[u+3]=En(f,h,77)*255}let c=new qs(t,256,256);return c.wrapS=c.wrapT=as,c.magFilter=_n,c.minFilter=Yn,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}function jp(){return new gi({side:yn,depthWrite:!1,fog:!1,uniforms:{uNz:ce.nz,top:ce.top,bot:ce.bot,sd:ce.sunD,sc:ce.sunC,ng:ce.night,tm:{value:0},uSky:ce.sky,uSk:ce.sk,uSu:ce.su,hd:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D uNz;uniform vec3 top,bot,sd,sc;uniform float ng,tm,uSk,uSu,hd;uniform sampler2D uSky;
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
}`})}function Qp(){let i=new $e({color:16777215});return i.onBeforeCompile=t=>{yi(t),fa(t),ua(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`vec3 nb_=vec3(-9.);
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
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},i.customProgramCacheKey=()=>"ks-ground"+Xc.on,i}function tm(){let i=new $e({color:16777215});return i.onBeforeCompile=t=>{yi(t),fa(t),ua(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
 diffuseColor.rgb=c;}`)},i.customProgramCacheKey=()=>"ks-roof"+Xc.on,i}function em(){return ju(Ju(512,256,i=>{for(let t=0;t<900;t++){let e=En(t,1,1)*6.283,n=Math.pow(En(t,2,1),.62)*112,s=128+Math.cos(e)*n,r=128+Math.sin(e)*n,o=60+En(t,3,1)*42+t/900*38-18;i.save(),i.translate(s,r),i.rotate(En(t,4,1)*6.28),i.fillStyle=`hsl(${74+En(t,5,1)*22},${20+En(t,6,1)*14}%,${o*.47}%)`,i.beginPath(),i.ellipse(0,0,8+En(t,7,1)*4,3.4+En(t,8,1)*1.8,0,0,7),i.fill(),i.restore()}i.strokeStyle="#8d9b62",i.lineWidth=6,i.beginPath(),i.moveTo(384,254),i.lineTo(384,8),i.stroke();for(let t=0;t<40;t++){let e=246-t*6,n=92*Math.sin(Math.min(1,(t+5)/24)*1.57)*(1-Math.max(0,t-24)/22);for(let s of[-1,1])i.strokeStyle=`hsl(${76+En(t,s,3)*14},30%,${36+En(t,s,4)*16}%)`,i.lineWidth=4.6,i.beginPath(),i.moveTo(384,e),i.quadraticCurveTo(384+s*n*.6,e-14,384+s*n,e+6),i.stroke()}}))}function Qu(i,t=.42){let e=new $e({map:i,vertexColors:!0,side:Ye,alphaTest:t});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"ks-leaf",e}function nm(){return ju(Ju(256,128,i=>{for(let t=0;t<210;t++){let e=8+En(t,1,9)*240,n=34+En(t,2,9)*84,s=(En(t,3,9)-.5)*46;i.strokeStyle=`hsl(${50+En(t,4,9)*38},${30+En(t,5,9)*14}%,${48+En(t,6,9)*28}%)`,i.lineWidth=1.6+En(t,7,9)*2,i.beginPath(),i.moveTo(e,128),i.quadraticCurveTo(e+s*.2,128-n*.6,e+s,128-n),i.stroke()}}))}function Qr(){return ju(Ju(64,128,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=Math.max(0,Math.abs(r/t-.5)*2-.45)/.55,a=Math.max(0,Math.abs(s/e-.5)*2-.6)/.4,l=Math.max(0,1-Math.hypot(o,a));n.data[(s*t+r)*4+3]=215*l*l*(3-2*l)}i.putImageData(n,0,0)}))}function tf(i,{half:t=0,trunk:e}={}){let n=[],s=[],r=[],o=[],a=new qe,l=new Z,c=new Z(0,0,1),h=new Z;if(i.forEach(({at:u,dir:d,s:p,w:_=p,roll:g=0,tint:x=1,nrm:y},b)=>{a.setFromUnitVectors(c,h.copy(d).normalize());let v=(y||d).clone().normalize(),S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,w])=>{let L=m*Math.cos(g)-w*Math.sin(g),P=m*Math.sin(g)+w*Math.cos(g);return l.set(L*_,P*p,0).applyQuaternion(a).add(u).toArray()}),M=[[0,0],[1,0],[1,1],[0,1]].map(([m,w])=>[t*.5+m*.5,w]);for(let m of[0,1,2,0,2,3])n.push(...S[m]),s.push(v.x,v.y,v.z),r.push(...M[m]),o.push(x,x,x*.95)}),e){let u=e.toNonIndexed(),d=u.attributes.position;for(let p=0;p<d.count;p++)n.push(d.getX(p),d.getY(p),d.getZ(p)),s.push(u.attributes.normal.getX(p),u.attributes.normal.getY(p),u.attributes.normal.getZ(p)),r.push(.25,.5),o.push(.62,.47,.36)}let f=new Ne;return f.setAttribute("position",new re(n,3)),f.setAttribute("normal",new re(s,3)),f.setAttribute("uv",new re(r,2)),f.setAttribute("color",new re(o,3)),f}var En,ce,Xc,Jp,yi,Ds,ua,fa,Ju,ju,ir=ui(()=>{vi();En=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};ce={nz:{value:Fy()},map:{value:0},top:{value:new ue},bot:{value:new ue},sunD:{value:new Z(0,1,0)},sunC:{value:new ue},night:{value:0},brake:{value:0},hp:{value:new Be},hy:{value:-9999},tc:{value:null},tn:{value:null},fc:{value:null},fn:{value:null},sky:{value:null},sk:{value:0},su:{value:0},time:{value:0}},Xc={on:!1},Jp=()=>{Xc.on=!0};Ce.fog_fragment=`#ifdef USE_FOG
#ifdef KSFOG
{vec3 fd=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);float ff=fogNear>5000.?smoothstep(fogNear,fogFar,vFogDepth):1.-exp(-pow(max(0.,vFogDepth-20.)/(fogFar*.42),1.15));float sg=pow(max(0.,dot(normalize(fd.xz+1e-5),normalize(uSunD.xz))),5.)*(1.-uNight*.8);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(fogColor,min(vec3(1.),fogColor*.55+uSunC*.5),sg*.55),ff);}
#else
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,smoothstep(fogNear,fogFar,vFogDepth));
#endif
#endif`;yi=i=>{i.uniforms.uNz=ce.nz,i.uniforms.uMap=ce.map,i.uniforms.uTop=ce.top,i.uniforms.uBot=ce.bot,i.uniforms.uSunD=ce.sunD,i.uniforms.uSunC=ce.sunC,i.uniforms.uNight=ce.night,i.uniforms.uBrake=ce.brake,i.uniforms.uHP=ce.hp,i.uniforms.uHY=ce.hy;for(let[t,e]of[["uTC",ce.tc],["uTN",ce.tn],["uFC",ce.fc],["uFN",ce.fn],["uSky",ce.sky],["uSk",ce.sk],["uSu",ce.su],["uTime",ce.time]])i.uniforms[t]=e;Xc.on&&(i.fragmentShader=`#define KS_TX 1
`+i.fragmentShader)},Ds=`#define KSFOG 1
uniform sampler2D uNz,uSky,uFC,uFN;uniform highp sampler2DArray uTC,uTN;uniform float uSk,uSu,uTime;uniform float uMap,uNight,uBrake;uniform vec3 uTop,uBot,uSunD,uSunC;uniform vec4 uHP;uniform float uHY;
vec3 headl(vec3 p){if(uNight<.2)return vec3(0.);vec2 q=p.xz-uHP.xy;float f=dot(q,uHP.zw)-1.8,s=abs(q.x*uHP.w-q.y*uHP.z);return vec3(1.,.90,.70)*(uNight*2.6*smoothstep(0.,5.,f)*exp(-f*.042)*(1.-smoothstep(.35,1.,s/(1.5+f*.36)))*(1.-smoothstep(.4,3.2,abs(p.y-uHY))));}
vec3 skyc(vec3 r){vec3 c=mix(uBot,uTop,pow(clamp(r.y*1.5,0.,1.),.6));return r.y<0.?mix(uBot*.75,vec3(.10,.095,.08)*(1.-uNight*.9),clamp(-r.y*5.,0.,1.)):c;}
vec3 skyr(vec3 r){if(uSk<.5||r.y<.0)return skyc(r);float e=asin(clamp(r.y,0.,1.))*57.2958;return textureLod(uSky,vec2(atan(r.x,-r.z)*.159155+uSu,(e+5.625)/95.625),2.5).rgb;}
#ifdef KS_TX
vec3 tx(vec2 p,float l){return texture(uTC,vec3(p,l)).rgb*3.333;}
vec2 tn(vec2 p,float l){return texture(uTN,vec3(p,l)).xy*2.-1.;}
#endif
`,ua=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifdef KS_TX
if(nb_.x>-8.)normal=normalize((viewMatrix*vec4(nb_,0.)).xyz);
#endif`)},fa=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 g_=vec4(transformed,1.);
#ifdef USE_INSTANCING
g_=instanceMatrix*g_;
#endif
vGW=(modelMatrix*g_).xyz;}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;
`+Ds)};Ju=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},ju=i=>{let t=new ni(i);return t.colorSpace=Ze,t.anisotropy=2,t}});function ef(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=im(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let p=im(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function im(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?kn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new an(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);a.setComponent(u+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Oy,JE,sm=ui(()=>{vi();Oy=new Float64Array(1),JE=new Int32Array(Oy.buffer)});function om({Buf:i,C:t,ground:e,scene:n,wallM:s,geo:r,U:o}){let a=new i,l=t("#77736b"),c=t("#d9c79c"),h=t("#a9583f"),f=t("#efeee8"),u=t("#ded8ca"),d=t("#6b4a33"),p=t("#32383a"),_=t("#9aa3a5"),g=t("#c23b2c"),x=t("#2f62b5"),y=t("#d98a34"),b=t("#a9aca8"),v=t("#138a78"),S=4,M=(R,N,I,F,z)=>{let Q=Math.hypot(N[0]-R[0],N[1]-R[1]);a.quad([R[0],I,R[1]],[N[0],I,N[1]],[N[0],F,N[1]],[R[0],F,R[1]],z,0,0,Q,F-I,[S,1])},m=(R,N,I=9)=>{let F=e(R,N);a.box(R,F,N,.12,I,.12,0,_),a.box(R+.95,F+I-1.3,N,1.8,1.2,.05,0,f);for(let z of[.12,.92])a.box(R+.95,F+I-1.3+z,N,1.8,.16,.07,0,x);a.box(R+.95,F+I-.85,N,.35,.32,.08,.78,x)},w=(R,N,I,F,z,Q)=>{let tt=Math.hypot(N[0]-R[0],N[1]-R[1]),nt=[(N[0]-R[0])/tt,(N[1]-R[1])/tt],D=[-nt[1],nt[0]],O=Math.max(e(...R),e(...N)),k=(q,G,Y=0)=>{let ut=q?N:R,ht=q?Y:-Y;return[ut[0]+D[0]*G*(I/2+Y)+nt[0]*ht,ut[1]+D[1]*G*(I/2+Y)+nt[1]*ht]},C=[k(0,-1),k(1,-1),k(1,1),k(0,1)];for(let q=0;q<4;q++)M(C[q],C[(q+1)%4],O-2,O+F,Q);let T=.45,W=[R[0]-nt[0]*T,O+F+z,R[1]-nt[1]*T],U=[N[0]+nt[0]*T,O+F+z,N[1]+nt[1]*T],K=q=>[q[0],O+F-.12,q[1]];a.quad(K(k(0,1,T)),K(k(1,1,T)),U,W,h,0,0,tt,I/2,[6,0]),a.quad(K(k(1,-1,T)),K(k(0,-1,T)),W,U,h,0,0,tt,I/2,[6,0]);for(let q of[0,1]){let G=k(q,-1),Y=k(q,1),ut=q?N:R;a.tri([G[0],O+F,G[1]],[Y[0],O+F,Y[1]],[ut[0],O+F+z,ut[1]],Q,[[0,0],[I,0],[I/2,z]],[S,1])}for(let q=3;q<tt-2;q+=4.2)for(let G of[-1,1]){let Y=R[0]+nt[0]*q+D[0]*G*I/2,ut=R[1]+nt[1]*q+D[1]*G*I/2;a.box(Y,O+1.3,ut,.9,1.5,.14,Math.atan2(nt[1],nt[0]),p),a.box(Y,O+2.8,ut,1.2,.22,.2,Math.atan2(nt[1],nt[0]),c)}return O};w([68.5,-2485.5],[108,-2478.7],9.5,4,2,l),w([68.4,-2479.5],[66.4,-2466],6.6,4,1.7,l),w([104.6,-2474],[102.6,-2458.6],9.2,4,2,l),w([123.5,-2469],[131,-2467.6],6.6,3.6,1.5,l);{let R=e(127,-2482),N=[[122.9,-2490.7],[132.8,-2490.7],[132.8,-2473.2],[122.9,-2473.2]].reverse();for(let I=0;I<4;I++)M(N[I],N[(I+1)%4],R-2,R+7.8,l);a.box(127.85,R+7,-2482,9.4,.2,17,0,u),a.box(121.9,R+3.6,-2482,2,.18,15,0,d);for(let I=-2489;I<=-2475;I+=3.5)a.box(121,R,I,.16,6.4,.16,0,d);a.box(121,R+4.5,-2482,.08,.1,15,0,d),a.box(121.8,R+6.4,-2482,2.6,.16,15.6,0,h),a.box(127.8,R+7.8,-2489,.1,5,.1,0,_),a.box(128.8,R+11.4,-2489,1.8,1.2,.05,0,f),a.box(128.8,R+11.5,-2489,1.8,.16,.07,0,x),a.box(128.8,R+12.3,-2489,1.8,.16,.07,0,x)}{let R=e(-173,461),N=[[-179.2,466.3],[-167.2,466.3],[-167.2,455.3],[-179.2,455.3]];for(let F=0;F<4;F++)M(N[F],N[(F+1)%4],R-1.5,R+1.7,l),M(N[F],N[(F+1)%4],R+1.7,R+4.6,c);a.box(-173.2,R+4.6,460.8,12.7,.4,11.7,0,u);for(let[F,z,Q]of[[-176.4,466.35,0],[-170,466.35,0],[-167.1,463,1.57],[-167.1,458.6,1.57],[-176.2,455.25,0],[-170.2,455.25,0]])a.box(F,R+1.2,z,1.25,2.4,.16,Q,c),a.box(F,R+1.3,z,.85,2.1,.24,Q,p);a.box(-173.2,R+.2,455.25,1.4,2.8,.22,0,x);for(let F of[-179,-175.1,-171.3,-167.4])a.box(F,R,452.3,.4,4.2,.4,0,f);a.box(-173.2,R+4.2,452.3,12.6,.35,.4,0,f);for(let F=-179;F<=-167;F+=1.5)a.box(F,R+4.3,453.8,.22,.25,3.4,0,f);let I=(F,z,Q,tt,nt,D=8)=>{for(let O=0;O<D;O++){let k=O/D*6.2832,C=(O+1)/D*6.2832;a.quad([-181+Math.cos(C)*F,Q,457+Math.sin(C)*F],[-181+Math.cos(k)*F,Q,457+Math.sin(k)*F],[-181+Math.cos(k)*z,Q+tt,457+Math.sin(k)*z],[-181+Math.cos(C)*z,Q+tt,457+Math.sin(C)*z],nt,0,0,1,tt,[S,1])}};for(let F=0;F<9;F++)I(1.45-F*.03,1.42-F*.03,R-.5+F*.85,.85,F%2?c:l);I(1.2,1.95,R+7.15,.5,c),I(1.95,0,R+7.65,.02,u),I(.75,.7,R+7.65,2,l),I(.85,.1,R+9.65,.9,l)}{let[R,N]=r(35.57668,33.238),I=e(R,N),F=[],z=-.6;for(let[O,k,C]of[[5.4,5.4,.9],[4.6,4.6,.5],[3.7,3.4,1.5],[3,2.1,3.1],[2.3,2.3,.22]]){let T=new mi(k/1.4142,O/1.4142,C,4,1);T.rotateY(Math.PI/4),T.scale(1,1,.82),T.translate(0,z+C/2,0);let W=T.toNonIndexed();W.computeVertexNormals(),F.push(W),z+=C}let Q=(O,k,C,T,W=1,U=1,K=1)=>{let q=new zo(O,2);q.scale(W,U,K),q.translate(k,z+C,T),F.push(q)};Q(.72,0,.75,-.25,1,1.05,1.1),Q(.62,0,1.45,.1,1,1.25,.95),Q(.55,0,2.15,.22,1.05,1,1),Q(.33,0,2.62,.42,.9,1.25,.9);for(let O of[-1,1])Q(.24,O*.38,.75,.62,1,3,1),Q(.36,O*.62,.4,.2,.8,1,1.5),Q(.22,O*.4,.12,.85,1,.6,1.4),Q(.13,O*.27,2.62,.16);for(let O of F)O.deleteAttribute("uv");let tt=new fe(ef(F),new $e({color:15327954}));tt.position.set(R,I,N),tt.rotation.y=1.9,tt.castShadow=tt.receiveShadow=!0,n.add(tt);let nt=[];for(let[O,k]of[[2.6,6],[3.3,7],[4,6.5],[4.7,7.5],[5.4,6.5]]){let C=new Li(1.15,9,9).scale(1,4.4,1),T=R+Math.cos(O)*k,W=N+Math.sin(O)*k;C.translate(T,e(T,W)+4.9,W),nt.push(C)}let D=new fe(ef(nt),new $e({color:3954230}));D.castShadow=!0,n.add(D)}{let R=(N,I,F,z,Q,tt)=>{let nt=e(N,I);for(let D=0;D<Q;D++)for(let O=0;O<6;O++){let k=tt(D,O);a.box(N+F*D*.85,nt-1,I+(O-2.5)*z/6,.85,1.4+D*.45,z/6-(O===2||O===3?.1:.5),0,k)}a.box(N+F*Q*.85,nt,I,.12,2+Q*.45,z,0,_)};R(-20.5,419.5,1,94,18,()=>b),R(-101.5,397,-1,54,13,(N,I)=>N>8?f:I===1||I===4?y:x);{let N=e(-114,397);a.box(-114.6,N,397,2.6,7.4,18,0,b),a.box(-114.6,N+7.2,397,3.4,2.8,20,0,f),a.box(-112.8,N+7.9,397,.1,1.3,18,0,p)}for(let[N,I]of[[-106,372],[-112,470],[-12,372],[-18,478]]){let F=e(N,I);for(let z=0;z<6;z++)a.box(N,F+z*5,I,.7,5,.7,0,z%2?g:f);a.box(N,F+28.5,I,4.6,2.4,.5,N<-50?-.7:.7,f)}for(let N of[361,474.5]){let F=e(-62,N);for(let z of[-3.66,3.66])a.box(-62+z,F,N,.14,2.44,.14,0,f);a.box(-62,F+2.44,N,7.4,.14,.14,0,f)}}{let N=e(-665,243);a.box(-665,N+4.6,243,9.5,.7,56,-.08,u);for(let I=-25;I<=25;I+=6.2)for(let F of[-2.6,2.6]){let z=-665+F+I*.08,Q=243+I;a.box(z,e(z,Q),Q,.45,4.8,.45,0,u)}for(let I=0;I<6;I++){let F=-652+I*.3,z=222+I*7.6,Q=e(F,z);a.box(F,Q+.4,z,11.6,1,2.5,.22,v),a.box(F,Q+1.4,z,11.5,1.2,2.46,.22,p),a.box(F,Q+2.6,z,11.6,.4,2.5,.22,f);for(let tt of[-3.8,3.6])a.box(F+tt,Q,z+tt*.22,.95,.9,2.55,.22,t("#141617"))}}{let I=e(-817.5,581);a.box(-817.5,I-.6,581,2.4,1.1,14,0,t("#a8987c")),a.box(-817.5,I+.5,581,.4,2.7,9.5,0,f);for(let F=0;F<6;F++)a.box(-817.5+.23,I+.9,581-3.95+F*1.58,.06,2,1.2,0,t("#cfcabd"));for(let F of[0,1.7,3.4])m(-817.5+.4,570+F)}let L=t("#4d6156"),P=t("#b98f63"),H=t("#6f6b64");{let I=e(6,-2826);a.box(6,I-.4,-2826,2.6,.8,2.6,.3,u),a.box(6,I+.4,-2826,1.5,1.3,1.5,.3,L);let F=(z,Q,tt,nt,D=0,O=0)=>{for(let k=0;k<9;k++){let C=k/9*6.2832,T=(k+1)/9*6.2832;a.quad([6+D+Math.cos(T)*z,I+tt,-2826+O+Math.sin(T)*z],[6+D+Math.cos(C)*z,I+tt,-2826+O+Math.sin(C)*z],[6+D+Math.cos(C)*Q,I+nt,-2826+O+Math.sin(C)*Q],[6+D+Math.cos(T)*Q,I+nt,-2826+O+Math.sin(T)*Q],L,0,0,1,1,[9,0])}};F(.62,.5,1.7,3.2),F(.5,.56,3.2,4.1),F(.56,.16,4.1,4.45),F(.16,.24,4.4,4.65),F(.24,.22,4.65,4.95),F(.3,.05,4.95,5.15),a.box(6+.1,I+3.2,-2826+.52,.75,1,.14,.3,L),a.box(6-.7,I+1.7,-2826+.2,.09,3.1,.09,0,L)}{for(let I=0;I<3;I++)for(let F=0;F<11;F++){let z=Math.PI+.35+F*.22,Q=6.2+I*1.5,tt=-10+Math.cos(z)*Q,nt=-2794+Math.sin(z)*Q,D=e(tt,nt);a.box(tt,D-1,nt,1.35,1.45+I*.5,Q*.235,-z,H),a.box(tt,D+.45+I*.5,nt,1.2,.1,Q*.235,-z,u)}for(let[I,F,z]of[[3.4,1.5,1.5],[4.6,-.6,1]]){let Q=e(-10+I,-2794+F);a.box(-10+I,Q-.2,-2794+F,z,z*1.1,.7,1.2,P)}}{let R=t("#b3a48b"),N=(I,F,z,Q,tt,nt,D=0)=>a.box(I,e(I,F)+D-.3,F,z,Q,tt,nt,R);N(32,-2694,.55,3.4,.55,.2),N(34.4,-2693.2,.6,3.4,.6,.1),N(33.2,-2693.6,3.6,.55,1.3,-.3,3.3),N(31,-2694.6,2,.4,.6,-.3,1.6);for(let[I,F,z]of[[29.4,-2697,2],[27.8,-2699.4,1.8],[26.4,-2701.8,1.6]])N(I,F,.5,z,.5,I)}{let I=e(-66.5,-3066);a.box(-66.5+1.6,I-.5,-3066,.5,2.1,13,0,H),a.box(-66.5,I-.3,-3066,2.2,.5,8,0,u);for(let[F,z,Q]of[[-2.4,2.2,1.2],[0,2.7,1.6],[2.2,2.2,1.2]])a.box(-66.5+.3,I+.2,-3066+F,.3,z,Q,0,f);a.box(-66.5-.8,I-.1,-3062,.5,2,.6,.3,P)}let $=new fe(a.geo(),s);$.castShadow=$.receiveShadow=!0,n.add($)}function am({D:i,Buf:t,C:e,ground:n,chunks:s,chunkOf:r,cells:o,cellOf:a,wallM:l,U:c,hs:h,parkedGeo:f,parkedMat:u}){let d=o.map(()=>new t),p=["#cdbf9f","#b9ab8d","#d9d0bd","#8b867b"].map(e),_=["#5f7a3f","#6d8647"].map(e),g=e("#4b5753");i.wl.forEach(([k,C,T,W,U],K)=>{k/=10,C/=10,T/=10,W/=10;let q=d[a(k,C).id],G=n(k,C),Y=n(T,W),ut=Math.hypot(T-k,W-C),ht=-(W-C)/ut*.13,st=(T-k)/ut*.13,bt=U===3?.75:U===1?1:1.3,Lt=p[(U+(K>>5))%4],Nt=(xt,Ct,zt,de,ve)=>{let ae=[ht*zt,st*zt],j=[k+ae[0],C+ae[1]],oe=[T+ae[0],W+ae[1]],Rt=[T-ae[0],W-ae[1]],Kt=[k-ae[0],C-ae[1]];q.quad([j[0],G+xt,j[1]],[oe[0],Y+xt,oe[1]],[oe[0],Y+Ct,oe[1]],[j[0],G+Ct,j[1]],de,0,0,ut,Ct-xt,ve),q.quad([Rt[0],Y+xt,Rt[1]],[Kt[0],G+xt,Kt[1]],[Kt[0],G+Ct,Kt[1]],[Rt[0],Y+Ct,Rt[1]],de,0,0,ut,Ct-xt,ve),q.quad([j[0],G+Ct,j[1]],[oe[0],Y+Ct,oe[1]],[Rt[0],Y+Ct,Rt[1]],[Kt[0],G+Ct,Kt[1]],de,0,0,1,1,[9,0])};if(Nt(-.4,bt,1,Lt,[4,1]),U===1&&Nt(bt,bt+.85+h(K)*.4,3.2,_[K%2],[7,0]),U===3){Nt(bt+.9,bt+.97,.35,g,[9,0]);for(let xt=0;xt<5;xt++){let Ct=xt/5;q.box(k+(T-k)*Ct,G+(Y-G)*Ct+bt,C+(W-C)*Ct,.05,.95,.05,0,g)}}}),o.forEach((k,C)=>{if(d[C].p.length){let T=new fe(d[C].geo(),l);T.castShadow=T.receiveShadow=!0,k.group.add(T),k.near.push([T,1100])}});let x=new $e({vertexColors:!0,side:Ye}),y=["#f1f1ee","#e9e9e6","#c9ccce","#8c9196","#3f454a","#1f2326","#a9372c","#31557d","#b9ad97"].map(e),b=(k,C,T,W,U,K,q=o,G=a)=>{let Y=q.map(()=>[]);for(let ut of typeof k=="string"?i[k]:k)Y[G(ut[0]/10,ut[1]/10).id].push(ut);q.forEach((ut,ht)=>{if(!Y[ht].length)return;let st=new Bn(C,T,Y[ht].length);Y[ht].forEach((bt,Lt)=>U(st,bt,Lt)),st.computeBoundingSphere(),st.castShadow=K,ut.group.add(st),ut.near.push([st,W]),(T===$||T===R)&&ut.lit.push(st)})},v=new Le,S=new qe,M=new qe,m=new Z(0,1,0),w=new Z,L=new Z(1,1,1),P=new Z,H=new Z,$=new Tn({color:16767392,fog:!1}),R=new Tn({color:16758889,transparent:!0,depthWrite:!1,blending:Ko,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexColors:!0});b("cr",f,u,1e3,(k,[C,T,W,U],K)=>{C/=10,T/=10,H.set(n(C-1.5,T)-n(C+1.5,T),3,n(C,T-1.5)-n(C,T+1.5)).normalize(),S.setFromUnitVectors(m,H).multiply(M.setFromAxisAngle(m,W/100)),k.setMatrixAt(K,v.compose(w.set(C,n(C,T)+.16,T),S,(q=>q<.34?P.set(.96,1.03,.88):q<.58?P.set(1.04,1.17,1.02):q<.65?P.set(1.04,1.36,1.06):P.set(1,.97,1.03))(h(K*3.7+C)))),k.setColorAt(K,y[U])},!0);{let k=new zn(2.7,5.3);k.rotateX(-Math.PI/2);let C=new Tn({map:Qr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14});b("cr",k,C,260,(T,[W,U,K],q)=>{W/=10,U/=10,H.set(n(W-1.5,U)-n(W+1.5,U),3,n(W,U-1.5)-n(W,U+1.5)).normalize(),S.setFromUnitVectors(m,H).multiply(M.setFromAxisAngle(m,K/100)),T.setMatrixAt(q,v.compose(w.set(W,n(W,U)+.19,U),S,L))},!1)}let N=new t,I=e("#234f4b");N.box(0,0,0,.17,1.1,.17,0,I),N.box(0,1.1,0,.11,6.5,.11,.78,I),N.box(0,7.4,.9,.07,.07,1.9,0,I),N.box(0,7.32,1.7,.3,.12,.7,0,e("#cfd3cf"));let F=new Xi(.32,.1,.7);F.translate(0,7.28,1.7);let z=new Zs(11,20);z.rotateX(-Math.PI/2),z.translate(0,.35,3.2);{let k=z.attributes.position.count,C=new Float32Array(k*3);C.set([.27,.27,.27],0),z.setAttribute("color",new an(C,3))}let Q=(k,[C,T,W],U)=>{C/=10,T/=10,k.setMatrixAt(U,v.compose(w.set(C,n(C,T),T),S.setFromAxisAngle(m,W/100),L))},tt=(k,[C,T,W],U)=>{C/=10,T/=10,H.set(n(C-5,T)-n(C+5,T),10,n(C,T-5)-n(C,T+5)).normalize(),S.setFromUnitVectors(m,H).multiply(M.setFromAxisAngle(m,W/100)),k.setMatrixAt(U,v.compose(w.set(C,n(C,T),T),S,L))};b("lp",N.geo(),x,800,Q,!0),b("lp",F,$,5200,Q,!1,s,r),b("lp",z,R,4200,tt,!1,s,r),D(),O();function nt(k,C,T){let W=!1;for(let U=0,K=k.length-2;U<k.length;K=U,U+=2)k[U+1]>T!=k[K+1]>T&&C<(k[K]-k[U])*(T-k[U+1])/(k[K+1]-k[U+1])+k[U]&&(W=!W);return W}function D(){let k=[],C=[];for(let[q,,G]of i.a){if(q!=="cemetery")continue;let Y=1e9,ut=-1e9,ht=1e9,st=-1e9;for(let bt=0;bt<G.length;bt+=2)Y=Math.min(Y,G[bt]),ut=Math.max(ut,G[bt]),ht=Math.min(ht,G[bt+1]),st=Math.max(st,G[bt+1]);for(let bt=ht+30;bt<st;bt+=34)for(let Lt=Y+30;Lt<ut;Lt+=21){let Nt=k.length,xt=Math.round((bt-ht)/34),Ct=Math.round((Lt-Y)/21);xt%9===4||Ct%14===7||h(Lt*.7+bt)<.22||[[-25,0],[25,0],[0,-25],[0,25]].every(([zt,de])=>nt(G,Lt+zt,bt+de))&&k.push([Lt,bt,0,h(Nt)*4|0])}for(let bt=0;bt<G.length;bt+=2){let Lt=(bt+2)%G.length,Nt=Math.hypot(G[Lt]-G[bt],G[Lt+1]-G[bt+1]);for(let xt=40;xt<Nt;xt+=95)C.push([G[bt]+(G[Lt]-G[bt])*xt/Nt,G[bt+1]+(G[Lt+1]-G[bt+1])*xt/Nt,0,0])}}let T=new t,W=e("#ffffff");T.box(0,0,0,.85,.45,1.8,0,W),T.box(0,.4,-.8,.75,.85,.16,0,W);let U=["#e6e1d6","#d6cfc0","#8d8b88","#f0ede6"].map(e);b(k,T.geo(),x,420,(q,[G,Y,,ut],ht)=>{Q(q,[G,Y,0],ht),q.setColorAt(ht,U[ut])},!0);let K=new Li(1,6,6).toNonIndexed();K.scale(1,5,1),K.translate(0,4.8,0),K.setAttribute("color",new re(new Float32Array(K.attributes.position.count*3).map((q,G)=>[.045,.095,.035][G%3]),3)),b(C,K,x,2200,Q,!0)}function O(){let k=new t,C=e("#c8352f"),T=e("#2a62c4"),W=e("#e58a2c"),U=e("#29406b"),K=(G,Y)=>{let ut=[[G-1.1,3.6,-1.1],[G+1.1,3.6,-1.1],[G+1.1,3.6,1.1],[G-1.1,3.6,1.1]],ht=[G,4.9,0];for(let st=0;st<4;st++)k.tri(ut[(st+1)%4],ut[st],ht,Y,[[0,0],[1,0],[0,1]],[9,0])};for(let G of[-1.5,1.5]){for(let Y of[-.85,.85])for(let ut of[-.85,.85])k.box(G+Y,0,ut,.12,3.7,.12,0,U);k.box(G,1.5,0,1.8,.12,1.8,0,W);for(let Y of[-.85,.85])k.box(G,1.6,Y,1.7,.75,.06,0,G<0?W:C)}K(-1.5,W),K(1.5,C),k.box(0,1.5,0,1.4,.1,.9,0,U);for(let G=0;G<7;G++)k.box(-2.6-G*.42,1.35-G*.2,0,.5,.12,.75,0,C),k.box(1.5,1.35-G*.2,1.15+G*.42,.8,.3,.5,0,T);for(let G of[-3.2,-5.6])k.box(4.6,0,G,.12,2.4,.12,0,U);k.box(4.6,2.3,-4.4,.12,.12,2.6,0,U);for(let G of[-3.9,-4.9]){k.box(4.6,.5,G,.5,.08,.3,0,C);for(let Y of[-.13,.13])k.box(4.6,.55,G+Y,.03,1.8,.03,0,U)}let q=[];for(let[G,,Y]of i.a)if(G==="playground"){let ut=0,ht=0;for(let st=0;st<Y.length;st+=2)ut+=Y[st],ht+=Y[st+1];ut*=2/Y.length,ht*=2/Y.length,q.push([ut,ht,h(ut)*628,0])}b(q,k.geo(),x,1e3,Q,!0)}}function cm({D:i,Buf:t,C:e,ground:n,hs:s,wood:r,tiles:o,cellOf:a,wallM:l,clear:c}){let h=[],f=new Map,u=(m,w)=>{let L=a(m,w);return f.has(L)||f.set(L,new t),f.get(L)},d=e("#a9b0b2"),p=e("#1f4b49"),_=e("#7d1c22"),g=e("#e9e7e0"),x=e("#a3a39e"),y=e("#54483a"),b=e("#dfe5e2"),v=e("#b5afa3");for(let m of i.r)if(m[0]==="trunk"&&m[2]){let w=m[7];for(let L=2;L<w.length;L+=2){let P=[w[L-2]/10,w[L-1]/10],H=[w[L]/10,w[L+1]/10],$=Math.hypot(H[0]-P[0],H[1]-P[1]);$>.5&&h.push({a:P,d:[(H[0]-P[0])/$,(H[1]-P[1])/$],L:$,w:m[1],town:!!m[5]})}}let S=0,M=0;for(let m of h){let L=Math.atan2(m.d[1],m.d[0]),P=[m.d[1],-m.d[0]];for(let H=2.5/2;H<m.L;H+=2.5,S++){let $=m.a[0]+m.d[0]*H,R=m.a[1]+m.d[1]*H;if(m.d[1]<0){let N=99;for(let I of h){if(I.d[0]*m.d[0]+I.d[1]*m.d[1]>-.8)continue;let F=$-I.a[0],z=R-I.a[1],Q=F*I.d[0]+z*I.d[1];if(Q<0||Q>I.L)continue;let tt=-(F-I.d[0]*Q),nt=-(z-I.d[1]*Q),D=tt*P[0]+nt*P[1];D>0&&D<30&&(N=Math.min(N,D-m.w/2-I.w/2))}if(N>1&&N<16){let I=m.w/2+N/2,F=$+P[0]*I,z=R+P[1]*I;if(c(F,z,-1.5)&&c(F+m.d[0]*3,z+m.d[1]*3,-1.5)&&c(F-m.d[0]*3,z-m.d[1]*3,-1.5)){let Q=u(F,z),tt=n(F,z),nt=Math.max(.35,N/2-.25);M++,N<5.5&&Q.box(F,tt-.3,z,2.5+.3,.46,nt*2-.3,L,y);for(let D of[-1,1])Q.box(F+P[0]*nt*D,tt-.3,z+P[1]*nt*D,2.5+.02,.5,.2,L,M%2?g:x);if(m.town){let D=nt-.3>.3?nt-.35:0,O=F-P[0]*D,k=z-P[1]*D,C=tt+.15;Q.box(O,C+1,k,2.5,.045,.045,L,d),Q.box(O,C+.14,k,2.5,.035,.035,L,d);for(let T of[-.5,.5])Q.box(O+m.d[0]*2.5*T*.98,C,k+m.d[1]*2.5*T*.98,.05,1.08,.05,L,d);for(let T=1;T<9;T++)Q.box(O+m.d[0]*2.5*(T/9-.5),C+.14,k+m.d[1]*2.5*(T/9-.5),.014,.86,.014,L,d)}for(let D=0;D<(N>3?5:3);D++){let O=(s(S*3+D)-.5)*(nt*1.3);r.push([F+P[0]*O+(s(S+D)-.5)*1.6*m.d[0],z+P[1]*O+(s(S+D)-.5)*1.6*m.d[1],.3+s(S*7+D)*.26,5])}if(M%9===4&&r.push([F,z,.34,6]),N>5&&M%14===9&&r.push([F,z,.8+s(S)*.2,s(S)<.6?8:7]),M%13===0){Q.box(F,tt,z,.26,1,.26,L,p),Q.box(F,tt+1,z,.15,7.8,.15,L,p);for(let D of[-1,1]){let O=[F,tt+8.2,z];for(let k=1;k<=7;k++){let C=k/7,T=1.75*D*(1-Math.cos(C*1.57)),W=[F+P[0]*T,tt+8.2+1.05*Math.sin(C*1.57),z+P[1]*T];lm(Q,O,W,.035,p),O=W}Q.box(F+P[0]*2.1*D,tt+9.2,z+P[1]*2.1*D,.26,.12,.85,L,p),Q.box(F+P[0]*2.1*D,tt+9.17,z+P[1]*2.1*D,.2,.04,.7,L,b)}}}}}if(m.town&&R>-760&&R<700){let N=m.w/2+1.98,I=$-P[0]*N,F=R-P[1]*N;if(c(I,F,-1.62)&&c(I+m.d[0]*7,F+m.d[1]*7,-1.62)&&c(I-m.d[0]*7,F-m.d[1]*7,-1.62)&&s(Math.floor(S/9)*1.7)<.72){let z=u(I,F),Q=n(I,F);for(let tt of[.18,.92,1.06])z.box(I,Q+tt,F,2.5,.05,.05,L,_);for(let tt=0;tt<10;tt++)z.box(I+m.d[0]*2.5*(tt/10-.45),Q+(tt?.18:0),F+m.d[1]*2.5*(tt/10-.45),tt?.022:.08,tt?.76:1.15,tt?.022:.08,L,_)}}}}for(let[m,w]of f){let L=new fe(w.geo(),l);L.castShadow=L.receiveShadow=!0,m.group.add(L),m.near.push([L,700])}}function hm({D:i,Buf:t,C:e,ground:n,scene:s,wallM:r,wood:o,hit:a,clear:l}){let c=new t,h=d=>{let p=Math.sin(d*12.9898)*43758.5;return p-Math.floor(p)};{let d=n(-815,533),p=e("#efc39d"),_=e("#f3e2bf"),g=e("#a9b4c0"),x=e("#e8e8e4"),y=e("#30353a"),b=e("#c98d33"),v=e("#a9b1b5"),S=-815.8,M=518,m=549;c.box((S-6+S)/2-.1,d+3.4,(M+m)/2,6.6,.5,m-M+.8,0,p);let w=I=>d+9.6-(I-M)/(m-M)*2.1;c.quad([S,d+4.6,m],[S,d+4.6,M],[S,w(M),M],[S,w(m),m],p,0,0,1,1,[9,0]);for(let I of[M,m])c.quad([S,d+3,I],[S-11,d+3,I],[S-11,w(I),I],[S,w(I),I],p,0,0,1,1,[9,0]);c.quad([S,w(M),M],[S,w(m),m],[S-11,w(m),m],[S-11,w(M),M],e("#b9b4a8"),0,0,1,1,[9,0]);for(let I=1;I<7;I++)c.box(S+.01,d+4.6+I*.66,(M+m)/2,.02,.015,m-M-.1,0,e("#c99b78"));c.quad([S+.02,d+3.4,m-5],[S+.02,d+3.4,M+9],[S+.02,d+4.62,M+9],[S+.02,d+4.62,m-5],_,0,.28,5,.62,[2.16,4]);let L=S+3.4,P=513,H=552;c.quad([L,d-1,H],[L,d-1,P],[L,d,P],[L,d,H],_,0,0,1,1,[9,0]),c.quad([L,d,H],[L,d,P],[L,d+3.05,P],[L,d+3.05,H],_,0,0,1,1,[9,0]);for(let[I,F]of[[549,1.9],[546.4,1.9],[543.8,1.9],[539.5,1.7],[530,1.5],[526.5,1.3],[523.5,1.5],[520,1.5],[516.5,1.5]]){c.box(L+.02,d+1.2,I,.06,1.1,F,0,x),c.box(L+.04,d+1.27,I,.06,.96,F-.14,0,y);for(let z=1;z<F/.16;z++)c.box(L+.1,d+1.2,I-F/2+z*.16,.025,1.1,.025,0,x)}c.box(L+.03,d+.02,534,.06,2.15,1,0,x),c.box(L+.07,d+1.05,534.38,.05,.05,.14,0,y);for(let I of[P,H])c.quad([L,d-1,I],[L-5,d-1,I],[L-5,d+3.1,I],[L,d+3.1,I],_,0,0,1,1,[9,0]);c.box(L-2.4,d+3.05,(P+H)/2,5.4,.28,H-P+.7,0,g),c.box(L-1.2,d+3.33,(P+H)/2,.5,.75,H-P+.5,0,p);for(let I of[515.5,523,528,539,545.5,550])c.box(L+.3,d+2.25,I,.4,.62,.95,0,x),c.box(L+.51,d+2.31,I+.1,.02,.5,.5,0,y);let $=["#7d2f3a","#a8623a","#b98a35","#8c4638","#96572f","#6f2b3f"].map(e),R=["#8fc0bf","#e8dcc0","#d9b04a"].map(e);[[5,1],[3,6],[1,9],[0,11],[1,10],[3,7],[7,2]].forEach(([I,F],z)=>{for(let Q=0;Q<F;Q++){let tt=z*17+Q,nt=M+4.2+(I+Q)*1.05,D=d+8.45-z*.52-(I+Q)*.07,O=R[h(tt+9)*3|0];c.box(S+.05,D,nt,.1,.51,1.03,0,$[h(tt)*6|0]);let k=h(tt+3);if(k<.34){c.box(S+.12,D+.2,nt,.05,.15,.5,0,O),c.box(S+.12,D+.3,nt+.26,.05,.14,.14,0,O);for(let C of[-.18,.16])c.box(S+.12,D+.06,nt+C,.05,.16,.06,0,O)}else if(k<.6){c.box(S+.12,D+.05,nt,.05,.38,.05,0,O);for(let C of[.16,.3])c.box(S+.12,D+C,nt,.05,.07,.4-C*.5,0,O)}else k<.78&&(c.box(S+.12,D+.12,nt,.05,.1,.62,0,O),c.box(S+.12,D+.2,nt,.05,.22,.2,0,O))}});for(let I=0;I<8;I++){let F=I/8*6.283,z=[m-4,d+6.55];c.quad([S+.1,z[1]+Math.sin(F-.2)*.3,z[0]+Math.cos(F-.2)*.3],[S+.1,z[1]+Math.sin(F+.2)*.3,z[0]+Math.cos(F+.2)*.3],[S+.12,z[1]+Math.sin(F+.05)*.85,z[0]+Math.cos(F+.05)*.85],[S+.12,z[1]+Math.sin(F-.05)*.85,z[0]+Math.cos(F-.05)*.85],b,0,0,1,1,[9,0])}c.box(S+.1,d+6.25,m-4,.14,.6,.6,0,b);for(let I=M+5;I<m;I+=3.4){let F=w(I);c.quad([S-1,F+.1,I+1.3],[S-8,F+.1,I+1.3],[S-8,F+1.05,I-.5],[S-1,F+1.05,I-.5],e("#1c2a3c"),0,0,1,1,[9,0])}for(let I of[524,544]){let F=L+1.9,z=n(F,I);c.box(F,z,I,.16,3.2,.16,0,v);for(let Q of[-1,1]){{let tt=[F,z+3.1,I];for(let nt=1;nt<=6;nt++){let D=nt/6,O=[F,z+3.1+2.8*D,I+Q*1.2*D*D];lm(c,tt,O,.055,v),tt=O}}c.box(F,z+5.85,I+Q*1.35,.22,.09,.8,0,y)}}}for(let d=0,p=0;d<60&&p<9;d++){let _=d*2.4,g=2.5*Math.sqrt(d),x=-431+Math.sin(_)*g,y=-807+Math.cos(_)*g;l(x,y,1.2)&&!a(x,y)&&!o.some(b=>Math.hypot(b[0]-x,b[1]-y)<5)&&(o.push([x,y,.85+h(d)*.3,7]),p++)}let f=i.b.find(d=>d[6]===8923973);if(f){let d=f[4],p=[],_=e("#ead6a4"),g=e("#2f62a8"),x=e("#2a2e31"),y=e("#efeee8"),b=e("#b4402f");for(let $=0;$<d.length;$+=2)p.push([d[$]/10,d[$+1]/10]);let v=p.reduce(($,R)=>$+R[0],0)/p.length,S=p.reduce(($,R)=>$+R[1],0)/p.length,M=n(v,S),m=f[1],w=($,R,N,I,F,z)=>{let Q=Math.cos(z),tt=Math.sin(z),nt=(O,k)=>[$+O*Q*N/2-k*tt*I/2,R+O*tt*N/2+k*Q*I/2],D=[nt(-1,1),nt(1,1),nt(1,-1),nt(-1,-1)];for(let O=0;O<4;O++){let k=D[O],C=D[(O+1)%4],T=O%2?I:N;c.quad([k[0],M-2,k[1]],[C[0],M-2,C[1]],[C[0],M+F,C[1]],[k[0],M+F,k[1]],_,0,0,T,F+2,[4,3])}c.quad(...D.map(O=>[O[0],M+F,O[1]]),e("#b9b4a8"),0,0,1,1,[9,0])},L=Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]),P=[...p].sort(($,R)=>Math.hypot(R[0]-v,R[1]-S)-Math.hypot($[0]-v,$[1]-S)),H=[];for(let $ of P)H.length<2&&H.every(R=>Math.hypot($[0]-R[0],$[1]-R[1])>40)&&H.push($);H.forEach(($,R)=>{let N=$[0]+(v-$[0])*.12,I=$[1]+(S-$[1])*.12;w(N,I,8.5,8.5,m+5.2,L),w(N+2,I+1,4.8,4.8,m+8,L+.5);for(let F=0;F<3;F++)c.box(N,M+m+5.2+F*4,I,.35,4,.35,0,F%2?y:b);c.box(N,M+m+14,I,2.6,.1,.1,R,b)});for(let $=0;$<p.length;$++){let R=p[$],N=p[($+1)%p.length],I=Math.hypot(N[0]-R[0],N[1]-R[1]),F=Math.atan2(N[1]-R[1],N[0]-R[0]);if(I<6)continue;for(let nt=2.4;nt<I-1;nt+=2.6){let D=R[0]+(N[0]-R[0])*nt/I,O=R[1]+(N[1]-R[1])*nt/I;for(let k of[m*.62,m*.2])if(h(nt+$+k)<.85){c.box(D,M+k,O,.5,1.35,.1,F,x);for(let C of[-.14,.14])c.box(D+Math.cos(F)*C,M+k,O+Math.sin(F)*C,.04,1.35,.22,F,h(nt)<.5?g:y)}}let z=Math.sign((N[0]-R[0])*(S-R[1])-(N[1]-R[1])*(v-R[0])),Q=(N[1]-R[1])/I*z,tt=-(N[0]-R[0])/I*z;if(Q>.5)for(let[nt,D,O,k]of[[.25,4,8,.62],[.45,4.5,8,.55],[.62,7,6,1.35],[.67,9,6,1.5],[.72,6.5,6,1.3],[.7,11,6,1.45],[.35,3,5,.8],[.4,2.6,5,.6],[.55,3,5,.75]]){let C=R[0]+(N[0]-R[0])*nt+Q*D,T=R[1]+(N[1]-R[1])*nt+tt*D;a(C,T)||o.push([C,T,k,O])}}}let u=new fe(c.geo(),r);u.castShadow=u.receiveShadow=!0,s.add(u)}var rm,lm,um=ui(()=>{vi();ir();sm();rm=[[86,-2472],[127,-2482],[127,-2469],[-173,461],[-109.5,396.8],[-11.6,419.6],[-112,434.5]];lm=(i,t,e,n,s)=>{let r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=Math.hypot(...r)||1,a=Math.abs(r[1]/o)>.9?[1,0,0]:[0,1,0],l=(p,_)=>[p[1]*_[2]-p[2]*_[1],p[2]*_[0]-p[0]*_[2],p[0]*_[1]-p[1]*_[0]],c=p=>{let _=Math.hypot(...p);return p.map(g=>g/_*n)},h=c(l(r,a)),f=c(l(r,h)),u=(p,_,g)=>[0,1,2].map(x=>p[x]+h[x]*_+f[x]*g),d=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let p=0;p<4;p++){let[_,g]=[d[p],d[(p+1)%4]];i.quad(u(t,..._),u(t,...g),u(e,...g),u(e,..._),s,0,0,1,1,[9,0])}}});function dm({Buf:i,C:t,ground:e,scene:n,wallM:s,wood:r,hit:o,clear:a,D:l}){let c=new i,h=new i,f=Object.fromEntries(Object.entries({white:"#efeee8",stone:"#e9e4d6",pink:"#dcc6b2",jer:"#dcc597",grey:"#9aa0a2",dark:"#20282b",steel:"#8f979a",lintel:"#6d7370",green:"#1d6b4c",red:"#8a1816",roof:"#b9b4a8",tile:"#633629",blue:"#2f6fae",conc:"#c9c3b6",black:"#17191b",teal:"#1f4b49"}).map(([D,O])=>[D,t(O)])),u=[9,0],d=D=>l.b.find(O=>O[6]===D),p=D=>{let O=d(D)[4],k=[];for(let C=0;C<O.length;C+=2)k.push([O[C]/10,O[C+1]/10]);return g(k)},_=D=>D.reduce((O,k,C)=>{let T=D[(C+1)%D.length];return O+k[0]*T[1]-T[0]*k[1]},0)/2;function g(D){return _(D)>0?[...D].reverse():D}let x=(D,O)=>{let k=Math.hypot(O[0]-D[0],O[1]-D[1]),C=[(O[0]-D[0])/k,(O[1]-D[1])/k],T=[-C[1],C[0]];return{a:D,b:O,L:k,r:C,n:T,at:(W,U=0)=>[D[0]+C[0]*W+T[0]*U,D[1]+C[1]*W+T[1]*U]}},y=D=>{let O=1e9,k=-1e9;for(let[C,T]of D){let W=e(C,T);O=Math.min(O,W),k=Math.max(k,W)}return[O,k]},b=(D,O,k,C,T,W,U,K=u,q=[0,0,1,1],G=c)=>{let Y=D.at(O,W),ut=D.at(k,W);G.quad([Y[0],C,Y[1]],[ut[0],C,ut[1]],[ut[0],T,ut[1]],[Y[0],T,Y[1]],U,...q,K)},v=(D,O,k,C,T,W,U,K,q=u)=>{let G=D.at(O,U+W/2);c.box(G[0],k,G[1],C,T,W,Math.atan2(D.r[1],D.r[0]),K,q)},S=(D,O,k,C,T,W=1,U=1,K=.05)=>b(D,O,k,C,T,K,f.dark,By,[0,0,W,U]),M=(D,O,k,C,T)=>b(D,O-C/2,O+C/2,k,k+T,.05,f.white,[5.05,3.4],[0,1.26,.999,1.665]),m=(D,O,k,C=u)=>{for(let T of qi.triangulateShape(D.map(W=>new Gt(...W)),[])){let[W,U,K]=T.map(G=>[D[G][0],typeof O=="function"?O(...D[G]):O,D[G][1]]),q=(U[2]-W[2])*(K[0]-W[0])-(U[0]-W[0])*(K[2]-W[2])>0;c.tri(W,q?U:K,q?K:U,k,[[0,0],[1,0],[0,1]],C)}},w=(D,O,k,C,T=Fi,W=!0)=>{for(let U=0;U<D.length;U++){let K=x(D[U],D[(U+1)%D.length]);if(K.L<.05)continue;let q=typeof k=="function"?k(...K.a):k,G=typeof k=="function"?k(...K.b):k;c.quad([K.a[0],O,K.a[1]],[K.b[0],O,K.b[1]],[K.b[0],G,K.b[1]],[K.a[0],q,K.a[1]],C,0,0,1,1,T)}W&&m(D,typeof k=="function"?k:k-.5,f.roof)},L=(D,O,k,C,T,W=10)=>{let U=new Z(O[0]-D[0],O[1]-D[1],O[2]-D[2]).normalize(),K=new Z(0,Math.abs(U.y)>.9?0:1,Math.abs(U.y)>.9?1:0).cross(U).normalize(),q=U.clone().cross(K),G=(Y,ut,ht)=>[0,1,2].map(st=>Y[st]+(K.getComponent(st)*Math.cos(ht)+q.getComponent(st)*Math.sin(ht))*ut);for(let Y=0;Y<W;Y++){let ut=Y/W*6.2832,ht=(Y+1)/W*6.2832;c.quad(G(D,k,ut),G(D,k,ht),G(O,C,ht),G(O,C,ut),T,0,0,1,1,u),c.tri(O,G(O,C,ut),G(O,C,ht),T,[[0,0],[0,0],[0,0]],u),c.tri(D,G(D,k,ht),G(D,k,ut),T,[[0,0],[0,0],[0,0]],u)}},P=(D,O,k)=>{for(let C=r.length;C--;)Math.hypot(r[C][0]-D,r[C][1]-O)<k&&r.splice(C,1)},H=[["בית החייל קריית שמונה","#1d2b5a","#f1efe9"],["פארק בנצי","#ffffff","#b4b9be"],["אודיטוריום Auditorium","#3a3d3e",null],["בית קנדה   Canada House","#2a2d2e",null],["המכללה האקדמית תל-חי","#33302b",null],["ברוכים הבאים עיריית קריית שמונה","#1c4f9c","#f6f6f3"],["סופר בשר","#ffffff","#2b1a18"],["מחסני אופנה","#141414",null],["בית המדרש","#4a3d28",null]],$=96,R=document.createElement("canvas");R.width=1024,R.height=1024;let N=R.getContext("2d");N.direction="rtl",N.textAlign="center",N.textBaseline="middle",H.forEach(([D,O,k],C)=>{k&&(N.fillStyle=k,N.fillRect(0,C*$+2,1024,$-4)),N.fillStyle=O;let T=74;do N.font=`700 ${T}px Arial, sans-serif`;while(N.measureText(D).width>990&&(T-=2));N.save();let W=N.measureText(D).width;N.translate(512,C*$+$/2+4),N.scale(Math.min(1.9,985/W),1),N.fillText(D,0,0),N.restore()});let I=(D,O,k,C,T,W,U)=>b(O,k,C,T,W,U,f.white,u,[0,1-((D+1)*$-3)/1024,1,1-(D*$+3)/1024],h);{let D=(O,k,C,T)=>{let W=e(O,k)+.04,U=c.p.length,K=Math.cos(C),q=Math.sin(C),G=(xt,Ct,zt)=>[O+K*xt-q*zt,W+Ct,k+q*xt+K*zt],Y=(xt,Ct,zt,de,ve,ae,j=T)=>{let oe=G(xt,Ct,zt);c.box(oe[0],oe[1],oe[2],de,ve,ae,C,j)},ut=(xt,Ct,zt,de,ve=T)=>c.quad(G(...xt),G(...Ct),G(...zt),G(...de),ve,0,0,1,1,u),ht=t("#3a3430");Y(0,.45,0,5.7,.55,1.9);for(let xt of[-1,1]){Y(0,.98,xt*1.27,6,.07,.6),Y(0,0,xt*1.27,4.3,.08,.5,ht),Y(0,.86,xt*1.27,5.3,.08,.5,ht);for(let[Ct,zt]of[[1,2.55],[-1,2.55]])ut([Ct*2.15,.02,xt*1.02],[Ct*2.15,.02,xt*1.52],[Ct*(zt+.42),.5,xt*1.52],[Ct*(zt+.42),.5,xt*1.02],ht),ut([Ct*(zt+.42),.5,xt*1.02],[Ct*(zt+.42),.5,xt*1.52],[Ct*zt,.94,xt*1.52],[Ct*zt,.94,xt*1.02],ht);for(let Ct of[-1.9,-.98,0,.92,1.8])L(G(Ct,.47,xt*1),G(Ct,.47,xt*1.5),.41,.41,T,14),L(G(Ct,.47,xt*1.5),G(Ct,.47,xt*1.56),.13,.1,T,8);for(let Ct of[-2.6,2.6])L(G(Ct,.58,xt*1.05),G(Ct,.58,xt*1.48),.3,.3,T,12);L(G(-2.7,1.2,xt*1.35),G(-1.6,1.2,xt*1.35),.16,.16,T,8)}let st=[[2.75,.95],[.95,1.98],[-1.15,1.98],[-1.5,1.05]],bt=[1.3,.92,.92,1.25];for(let xt=0;xt<3;xt++)ut([st[xt][0],st[xt][1],bt[xt]],[st[xt][0],st[xt][1],-bt[xt]],[st[xt+1][0],st[xt+1][1],-bt[xt+1]],[st[xt+1][0],st[xt+1][1],bt[xt+1]]);for(let xt of[-1,1])ut(...st.map((Ct,zt)=>[...Ct,xt*bt[zt]]));ut([2.75,.95,1.3],[2.95,.5,1],[2.95,.5,-1],[2.75,.95,-1.3]),ut([-1.4,1.3,1.2],[-1.4,1.3,-1.2],[-2.95,1,-1.2],[-2.95,1,1.2]),ut([-2.95,1,1.2],[-2.95,1,-1.2],[-3.05,.5,-.95],[-3.05,.5,.95]),L(G(-.45,1.9,.62),G(-.45,2.25,.62),.42,.4,T,12),L(G(1.5,1.55,.12),G(2.3,1.66,.12),.46,.3,T,12),L(G(2.2,1.65,.12),G(6.1,2.2,.12),.115,.085,T,10),L(G(5.9,2.17,.12),G(6.12,2.2,.12),.1,.1,T,10);let Lt=(e(O+2.5,k)-e(O-2.5,k))/5,Nt=(e(O,k+1.5)-e(O,k-1.5))/3;for(let xt=U;xt<c.p.length;xt+=3)c.p[xt+1]+=(c.p[xt]-O)*Lt+(c.p[xt+2]-k)*Nt};for(let[O,k,C,T]of[[-681.3,1025,.34,"#cf2a23"],[-682.3,1020,.28,"#1c7cc0"],[-680.4,1015.2,.16,"#ead558"]])P(O,k,5.5),P(O+5,k+1.5,3.5),D(O,k,C,t(T))}{let D=[-23,-15],O=Math.hypot(...D),k=D.map(Nt=>Nt/O),C=[-k[1],k[0]],T=[-150+k[0]*8.5,476+k[1]*8.5],W=e(...T);P(T[0],T[1],4);let U=(Nt,xt,Ct=0)=>[T[0]+C[0]*Nt-k[0]*Ct,W+xt,T[1]+C[1]*Nt-k[1]*Ct],K=18,q=4.7,G=t("#c6cacf"),Y=.28,ut=(Nt,xt)=>{let Ct=.08+Nt/K*1.62;return[-2.9+Math.cos(Ct)*xt*1.16,Math.sin(Ct)*xt*.92]};for(let Nt=0;Nt<K;Nt++){let xt=.34+.16*Nt/K,Ct=.34+.16*(Nt+1)/K,zt=ut(Nt,q-xt),de=ut(Nt+1,q-Ct),ve=ut(Nt+1,q+Ct),ae=ut(Nt,q+xt);for(let j of[-Y/2,Y/2])c.quad(U(...zt,j),U(...de,j),U(...ve,j),U(...ae,j),G,0,0,1,1,u);for(let[j,oe]of[[zt,de],[ae,ve]])c.quad(U(...j,-Y/2),U(...oe,-Y/2),U(...oe,Y/2),U(...j,Y/2),G,0,0,1,1,u);if(Nt>9){let j=1-(Nt-10)/8,oe=1-(Nt-9)/8,Rt=[1-(2*$-8)/1024,1-($+8)/1024],Kt=Y/2+.02;h.tri(U(...de,Kt),U(...zt,Kt),U(...ae,Kt),f.white,[[oe,Rt[0]],[j,Rt[0]],[j,Rt[1]]],u),h.tri(U(...de,Kt),U(...ae,Kt),U(...ve,Kt),f.white,[[oe,Rt[0]],[j,Rt[1]],[oe,Rt[1]]],u)}}let ht=Math.atan2(C[1],C[0]),st=U(.35,0,.35);c.box(st[0],W-.2,st[2],.75,4.1,.45,ht,f.black);let bt=U(.35,0,.6);c.box(bt[0],W+.9,bt[2],.58,1.6,.03,ht,t("#c9ccce"));let Lt=U(1.1,0,0);c.box(Lt[0],W-.3,Lt[2],4.8,.42,1.9,ht,t("#5c5a55"));for(let Nt=0;Nt<110;Nt++){let xt=Math.sin(Nt*91.7)*437.5,Ct=Math.sin(Nt*37.3)*251.9,zt=U(1.1+(xt-Math.floor(xt)-.5)*4.6,0,(Ct-Math.floor(Ct)-.5)*1.75);c.box(zt[0],W+.08,zt[2],.24,.14,.19,Nt,f.white)}}{let D=p(580998228),[O,k]=y(D),C=(O+k)/2,T=21.5;w(D,O-1.5,C+4.1,t("#e2d6c6"),Fi);let W=g([[-608.7,64],[-610,96.4],[-623,95.8],[-621.7,63.4]]);w(W,C+3,C+T+1,f.pink,Fi);for(let U=0;U<4;U++){let K=x(W[U],W[(U+1)%4]);if(K.L>20)for(let q=0;q<6;q++)for(let G=0;G<5;G++){let Y=K.L*(G+.5)/5;S(K,Y-2.4,Y+2.4,C+5+q*2.85,C+6.5+q*2.85,4,1)}else for(let q=0;q<6;q++)S(K,K.L/2-1.2,K.L/2+1.2,C+5+q*2.85,C+6.3+q*2.85,2,1);if(K.n[0]>.8){v(K,K.L/2,C+3.1,K.L+.6,1.3,.5,1.6,t("#eeece5")),I(0,K,6,K.L-6,C+3.2,C+4.3,2.14),S(K,1,K.L-8,C+.3,C+3,9,1,1.7);for(let q=0;q<9;q++){let G=q/9*3.1416,Y=(q+1)/9*3.1416,ut=(ht,st)=>{let bt=K.at(K.L-4+Math.cos(ht)*2.5,st);return[bt[0],C+2.5+Math.sin(ht)*1.7,bt[1]]};c.quad(ut(G,1.6),ut(Y,1.6),ut(Y,9),ut(G,9),f.green,0,0,1,1,u)}for(let q of[-2.5,2.5])for(let G of[3,6,8.9]){let Y=K.at(K.L-4+q,G);c.box(Y[0],e(...Y),Y[1],.12,C+2.5-e(...Y),.12,0,f.steel)}v(K,K.L/2-6,C+T+1,12,1,.12,-.2,t("#e6e3dc"))}}for(let[U,K,q]of[[-610,66,4],[-611,94,3],[-621,65,5]])c.box(U,C+T+.8,K,.12,q,.12,0,f.steel);c.box(-616,C+T+.5,79,5,2.6,6,0,f.pink)}{let D=p(580998224),O=D.findIndex(K=>K[1]>0&&K[0]<-650),k=g([[-641.4,1.3],[-656,-3.7],[-648.6,-28],[-647,-33],[-644.6,-36],[-641.6,-37.2],[-638.8,-36],[-637.6,-32.5]]),[C,T]=y(k),W=(C+T)/2;w(k,C-1.5,W+3.6,t("#8e2a26"),u,!1),w(k,W+3.4,W+12.2,t("#aab0b2"),fm);for(let K=0;K<k.length;K++){let q=x(k[K],k[(K+1)%k.length]),G=Math.max(1,Math.round(q.L/2.2));if(!(q.n[1]>.9&&q.L>10)){S(q,0,q.L,W+.5,W+3,G,1,.08);for(let Y of[5.1,8.6])S(q,.05,q.L-.05,W+Y,W+Y+1.5,G,1,.1);b(q,0,q.L,W+3.2,W+3.8,.14,f.red)}}let U=x([-641.4,1.3],[-637.6,-32.5]);v(U,U.L-3,W-1,3.4,14.2,.4,0,t("#cfc9bd"))}{let D=[[-659.9,-69.6],[-661.2,-65.1],[-651.8,-62.4],[-657,-44.4]],O=e(-655,-66),k=O+8.2,C=t("#8d979b");for(let T=1;T<3;T++){let W=x(D[T],D[T+1]),U=W.n[0]*1+W.n[1]*-.3>0?W:x(D[T+1],D[T]);b(U,0,U.L,O+3.6,k,.16,C,fm,[0,1,U.L/3.3,1.99]),b(U,0,U.L,O-1,O+3.6,.12,t("#d3c19c"),Fi);let K=U.at(-.3,.1),q=U.at(U.L+.3,.1),G=U.at(U.L+.3,2.6),Y=U.at(-.3,2.6);c.quad([K[0],O+4.3,K[1]],[q[0],O+4.3,q[1]],[G[0],O+3.4,G[1]],[Y[0],O+3.4,Y[1]],C,0,0,1,1,u),U.L<12&&(v(U,U.L/2,k-1.5,7,2,.3,.3,t("#2b1a18")),I(6,U,U.L/2-3.3,U.L/2+3.3,k-1.2,k+.3,.64))}}{let D=x([-692.8,-80],[-675.7,-75.4]),O=D.n[1]<0?D:x([-675.7,-75.4],[-692.8,-80]),k=e(-684,-78)+10.3;I(7,O,2.2,O.L-2.2,k,k+2.3,-.6);for(let C=2.6;C<O.L-2;C+=2){let T=O.at(C,-.7);c.box(T[0],k-.3,T[1],.07,2.4,.07,0,f.steel)}}{let D=[[[-695.6,-106.7],[-675,-100.6]],[[-675,-100.6],[-667.4,-126.4]],[[-660.2,-94.6],[-638.4,-88.1]],[[-638.4,-88.1],[-630.4,-114.9]]],O=[-650,-121];for(let[C,T]of D){let W=x(C,T),U=W.at(W.L/2,1.5);o(...U)&&(W=x(T,C));let K=Math.round(W.L/4.6),q=W.L/K;for(let G=0;G<K;G++){let Y=(G+.5)*q,ut=Math.max(e(...W.at(Y,1)),e(...W.at(Y,3)))+.1,ht=q/2-.12,st=(bt,Lt)=>{let Nt=W.at(Y+Math.cos(bt)*ht,Lt);return[Nt[0],ut+3+Math.sin(bt)*ht*.72,Nt[1]]};P(...W.at(Y,1.5),3);for(let bt=0;bt<8;bt++){let Lt=bt/8*3.1416,Nt=(bt+1)/8*3.1416;c.quad(st(Lt,-.1),st(Nt,-.1),st(Nt,3.2),st(Lt,3.2),f.red,0,0,1,1,u);let xt=st(Lt,3.2),Ct=st(Nt,3.2),zt=W.at(Y+Math.cos(Nt)*q/2,3.2),de=W.at(Y+Math.cos(Lt)*q/2,3.2);c.quad(xt,Ct,[zt[0],ut+4.95,zt[1]],[de[0],ut+4.95,de[1]],f.red,0,0,1,1,u)}for(let bt of[0,q]){let Lt=W.at(G*q+bt,3.05);(!G||bt)&&c.box(Lt[0],ut-.6,Lt[1],.28,3.7,.28,0,f.red)}}}let k=x([-692,-100.6],[-618,-78.4]);for(let C=0;C<k.L;C+=3){let T=k.at(C,1.6);if(!(!a(T[0],T[1],.9)||o(...T)))for(let[W,U]of[[0,1.05],[1,1.05]])for(let K=0;K<2;K++){let q=k.at(C+(W?1.1:K*.75),1.6+(W?(K-.5)*.9:K*.75));c.box(q[0],e(...q)+.02,q[1],U,.26,.3,Math.atan2(k.r[1],k.r[0])+(W?1.571:.785),(K+W)%2?f.white:f.blue)}}}let F=(D,O,k,C,T)=>{w(D,O,k+C,f.stone,Fi);for(let W=0;W<D.length;W++){let U=x(D[W],D[(W+1)%D.length]);if(U.L<5||T?.(U))continue;let K=Math.max(1,Math.floor(U.L/3.7)),q=U.L/K;for(let G=0;G<K;G++){let Y=(G+.5)*q;if(!(U.L>12&&G%7===6)){S(U,Y-1.2,Y+1.2,k+.25,k+3.35,2,1),b(U,Y-1.2,Y+1.2,k+3.35,k+4,.06,t("#566a5e")),S(U,Y-1.2,Y+1.2,k+4,k+6.9,2,1),v(U,Y,k+6.95,3,.34,.62,0,f.lintel);for(let st of[-1.34,1.34])v(U,Y+st,k-.3,.26,7.2,.3,0,f.stone)}let ht=(W*7+G*5)%4;for(let st of ht===0?[-.9,.1]:ht===1?[-.6,.9]:[0])S(U,Y+st-.3,Y+st+.3,k+8-(C<10?.6:0),k+9.8-(C<10?.9:0),1,1)}}};{let D=p(603472160),O=p(603472161),k=y(D),C=y(O),T=k[0]*.5+k[1]*.5,W=C[0]*.5+C[1]*.5;F(D,k[0]-1.5,T,11.8),F(O,C[0]-1.5,W,11.8);{let ht=x([524,-2094],[535,-2099.5]),st=Math.max(T,W)+4.4;for(let[Lt,Nt]of[[st,0],[st+3.4,0]])for(let xt of[-1.6,1.6]){let Ct=ht.at(ht.L/2,xt);c.box(Ct[0],Lt-.2,Ct[1],ht.L,.35,.3,Math.atan2(ht.r[1],ht.r[0]),f.lintel)}let bt=ht.at(ht.L/2,0);c.box(bt[0],st-.1,bt[1],ht.L,.15,3.2,Math.atan2(ht.r[1],ht.r[0]),f.lintel),c.box(bt[0],st+3.4,bt[1],ht.L,.2,3.6,Math.atan2(ht.r[1],ht.r[0]),f.lintel),S(ht,0,ht.L,st,st+1.2,6,1,1.6),S(x(ht.b,ht.a),0,ht.L,st,st+1.2,6,1,1.6)}let U=p(551070572),K=y(U),q=(K[0]+K[1])/2,G=ht=>ht.b[0]<434&&ht.a[1]<-2078||ht.a[0]<434&&ht.b[1]<-2078;F(U,K[0]-1.5,q,9.4,ht=>G(ht));let Y=g([[418.4,-2079.6],[415.2,-2101.3],[432.9,-2104.6],[447.4,-2078.8]]),ut=(ht,st)=>q+9.6+Math.max(0,(-2079-st)/25.6)*8.4;w(Y,K[0]-1.5,ut,f.stone,Fi);for(let ht=0;ht<4;ht++){let st=x(Y[ht],Y[(ht+1)%4]);if(st.n[0]>.6){S(st,1,st.L-3,q+.2,q+3.2,10,1),S(st,1,st.L-6,q+4,q+7.2,9,1),v(st,st.L/2,q+3.3,st.L,.5,1.8,0,f.lintel);for(let Lt=1;Lt<st.L-2;Lt+=2.8)v(st,Lt,q,.4,7.4,.5,0,f.stone);let bt=st.a[1]<st.b[1];{let xt=bt?15.2:9.2,Ct=bt?9.9:15.2,zt=st.at(3,.08),de=st.at(17,.08),ve=[1-(3*$-3)/1024,1-(2*$+3)/1024];h.quad([zt[0],q+xt-1.4,zt[1]],[de[0],q+Ct-1.4,de[1]],[de[0],q+Ct,de[1]],[zt[0],q+xt,zt[1]],f.white,0,ve[0],1,ve[1],u)}}if(st.n[1]<-.8){S(st,3,st.L-3.4,q+.3,q+3.4,5,1),S(st,3,st.L-3.4,q+4.4,q+8.4,5,2);let bt=st.at(st.n[1]<0?.4:st.L,2);c.box(bt[0],q-1,bt[1],.5,19.5,5,Math.atan2(st.r[1],st.r[0]),f.stone,Fi)}}for(let ht=0;ht<U.length;ht++){let st=x(U[ht],U[(ht+1)%U.length]);st.L>11&&st.L<16&&st.n[1]<-.8&&st.a[0]>440&&(v(st,st.L-5,q+7.15,9.4,2.2,.1,0,f.stone,Fi),I(3,st,st.L-9,st.L-1.2,q+7.6,q+8.8,.14))}for(let[ht,st]of[[440,-2112],[455,-2100],[470,-2104],[488,-2112],[508,-2122],[527,-2132],[500,-2050],[520,-2060],[540,-2072]]){if(o(ht,st))continue;let bt=e(ht,st);c.box(ht,bt,st,.42,.9,.42,0,f.conc),c.box(ht,bt,st,.13,4.6,.13,0,f.green),c.box(ht+.4,bt+4.5,st,1.1,.2,.4,0,f.green),c.box(ht+3,bt+.42,st+1,1.9,.08,.5,.3,t("#7c2026")),c.box(ht+2.9,bt+.5,st+1.3,1.9,.5,.07,.3,t("#7c2026"));for(let Lt of[2.3,3.7])c.box(ht+Lt,bt,st+1,.07,.45,.4,.3,f.steel)}}{let D=p(140001004),[O,k]=y(D),C=O+(k-O)*.5+9.5,T=(W,U,K,q,G,Y)=>{let ut=Math.cos(G),ht=Math.sin(G),st=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([Nt,xt])=>[W+Nt*ut*K/2-xt*ht*q/2,C,U+Nt*ht*K/2+xt*ut*q/2]),bt=Math.max(0,K-q)/2,Lt=[[W-ut*bt,C+Y,U-ht*bt],[W+ut*bt,C+Y,U+ht*bt]];for(let Nt of[[st[1],st[0],Lt[0],Lt[1]],[st[3],st[2],Lt[1],Lt[0]]])c.quad(...Nt,f.tile,0,0,K,q/2,[6,1]);c.tri(st[0],st[3],Lt[0],f.tile,[[0,0],[q,0],[q/2,Y]],[6,1]),c.tri(st[2],st[1],Lt[1],f.tile,[[0,0],[q,0],[q/2,Y]],[6,1])};T(225.5,-2689,17,13,1.45,2.6),T(213.5,-2713,24,12,.98,2.4),T(211,-2663.5,22,11,-.62,2.4),T(199,-2723,10,11,-.5,2.1);for(let W=0;W<D.length;W++){let U=x(D[W],D[(W+1)%D.length]);U.L>21&&U.n[0]>.5&&I(4,U,2,U.L-2,C-2.1,C-.4,.12)}}{let D=e(43,879)+.6,O=g([[33,870.5],[55.5,869.5],[55,886],[33,887.5]]);w(O,D+7,D+13,t("#f4f4f1"),u,!1);for(let C=0;C<4;C++){let T=x(O[C],O[(C+1)%4]);S(T,1,T.L-1,D+9.4,D+12.2,Math.round(T.L/1.6),2,.06)}let k=t("#4d7fb5");c.quad([32.2,D+13,888.3],[56.2,D+13,886.6],[55.6,D+16,877.7],[32.6,D+16,879],k,0,0,8,1,[3,.1]),c.quad([56.2,D+13,868.7],[32.2,D+13,869.8],[32.6,D+16,879],[55.6,D+16,877.7],k,0,0,8,1,[3,.1]),c.tri([33,D+13,870.5],[33,D+13,887.5],[32.8,D+16,879],f.white,[[0,0],[1,0],[0,1]],u),c.tri([55,D+13,886],[55.5,D+13,869.5],[55.4,D+16,877.7],f.white,[[0,0],[1,0],[0,1]],u)}P(-1229,797,11);{let D=p(581846515),[O,k]=y(D),C=O+(k-O)*.5,T=C+9.6,W=(q,G)=>{w(g(q),T-.5,T+G,f.jer,Fi);for(let Y=0;Y<q.length;Y++){let ut=g(q),ht=x(ut[Y],ut[(Y+1)%q.length]);v(ht,ht.L/2,T+G-.1,ht.L+.5,.55,.35,-.05,f.jer,Fi)}};W([[-1243.5,769],[-1227,751],[-1218.5,760],[-1234.5,777.5]],4.2),W([[-1229,781],[-1219,771.5],[-1212,779],[-1221,787]],5.6),W([[-1203,758],[-1194,765],[-1201,773],[-1210,766]],2.6);let U=x([-1235.4,786.3],[-1222.6,786.3]),K=e(-1229,790);v(U,U.L/2,C+5.6,U.L+2,2.3,4.4,0,f.jer,Fi),I(8,U,2,U.L-2,C+6.2,C+7.3,4.46);for(let q of[.6,4.4,8.4,12.2]){let G=U.at(q,3.8);L([G[0],e(...G)-.5,G[1]],[G[0],C+5.7,G[1]],.42,.42,f.jer,14)}S(U,4.4,8.4,K,K+2.9,4,2,.1);for(let q of[1.4,3.4,9.6,11.6])S(U,q-.7,q+.7,C+3.6,C+4.7,3,1,.1)}{let D=x([-840.05,519.3],[-840.05,547.2]),O=e(-841,533),k=t("#d9cbb0"),C=T=>O+7.4+T/D.L*1.5;{let T=D.at(0,.02),W=D.at(D.L,.02);c.quad([T[0],O-1.5,T[1]],[W[0],O-1.5,W[1]],[W[0],C(D.L),W[1]],[T[0],C(0),T[1]],k,0,0,1,1,u);for(let[K,q]of[[0,T],[D.L,W]])c.quad([q[0],O-1,q[1]],[q[0]+13,O-1,q[1]],[q[0]+13,C(K),q[1]],[q[0],C(K),q[1]],k,0,0,1,1,u);let U=[-841.1,-826.7];c.quad([U[0],C(0)+.35,518.6],[U[0],C(D.L)+.35,547.9],[U[1],C(D.L)+.35,547.9],[U[1],C(0)+.35,518.6],f.roof,0,0,1,1,u),c.quad([U[0],C(0)-.2,518.6],[U[0],C(D.L)-.2,547.9],[U[0],C(D.L)+.35,547.9],[U[0],C(0)+.35,518.6],t("#b7a88d"),0,0,1,1,u)}for(let T of[6.8,9.6,12.4,15.2])M(D,T,O+5.3,2.5,1.25);for(let T of[20.8,24.2])M(D,T,O+6.5,3.2,1.15);for(let T of[2.4,5.2,13.8,17.2,20.6,24.4])M(D,T,O+2.2,2.6,1);S(D,8.6,10.6,O,O+2.6,2,1,.06),v(D,10.4,O+3.65,16,1.15,.25,.1,f.white),I(5,D,2.7,18.1,O+3.72,O+4.72,.38)}for(let[D,O,k,C]of[[-434,-796,"#7c5a2f","#d9c9a4"],[-440,-799,"#4b3a66","#8d3f58"],[-437,-802,"#2d6f6a","#d9d2c4"],[-427,-797,"#e6e3da","#6a7f8c"]]){if(o(D,O)||!a(D,O,.3))continue;let T=e(D,O),W=t(k),U=t(C);P(D,O,2),L([D,T-.2,O],[D,T+.35,O],.8,.7,f.conc,12),L([D,T+.35,O],[D,T+.95,O],.62,.8,W),L([D,T+.95,O],[D,T+1.6,O],.8,.42,W),L([D,T+1.6,O],[D,T+1.85,O],.4,.22,U),L([D,T+1.85,O],[D,T+2.2,O],.2,.32,U),L([D,T+2.2,O],[D,T+2.5,O],.32,.1,U)}let z=new fe(c.geo(),s);z.castShadow=z.receiveShadow=!0,n.add(z);let Q=h.geo();Q.setAttribute("uv",Q.attributes.wuv);let tt=new ni(R);tt.colorSpace=Ze,tt.anisotropy=8;let nt=new fe(Q,new $e({map:tt,emissive:16777215,emissiveMap:tt,emissiveIntensity:.22,transparent:!0,alphaTest:.25,side:Ye}));nt.receiveShadow=!0,n.add(nt)}function pm(i,t){let e=new i,n=t("#f2f2ef"),s=t("#22282b"),r=t("#3f7fb8"),o=t("#d9a531");e.box(0,-2.1,0,1.95,.8,1.75,0,n),e.box(0,-2.2,0,1.5,.12,1.4,0,o),e.box(0,-1.3,0,2.02,.95,1.8,0,s,[9,100.3]);for(let a of[-1,1])for(let l of[-1,1])e.box(a*.98,-1.3,l*.87,.12,.95,.12,0,n);return e.box(0,-.35,0,1.9,.2,1.7,0,n),e.box(0,-.15,0,.1,1.9,.1,0,r),e.box(0,1.65,0,1,.18,.22,0,s),e.geo()}function mm(i,t,e,n,s,r,o=14){let a=t("#8c9290"),l=12;for(let c=0;c<l;c++){let h=c/l*6.2832,f=(c+1)/l*6.2832,u=(d,p,_)=>[e+Math.cos(d)*p,n+_,s+Math.sin(d)*p];i.quad(u(f,.85,-2),u(h,.85,-2),u(h,.55,o+.4),u(f,.55,o+.4),a,0,0,1,1,[9,0])}i.box(e,n+o+.3,s,.6,.55,7.6,r,a);for(let c of[-2.8,2.8])i.box(e-Math.sin(r)*c,n+o+.05,s+Math.cos(r)*c,4.4,.3,.35,r,t("#3b4144"))}var nf,qc,Fi,By,fm,gm=ui(()=>{vi();nf=new Set([580998228,580998224,551070572,603472160,603472161]),qc={580465289:[2,"#f3f3ef",8.4,.0231],140001004:[2,"#e0cba6",8.9,.04112],140001008:[2,"#e0cba6",10,.04112],581846515:[2,"#dfc797",9.6,.02106]},Fi=[9,200.04112],By=[9,100.3],fm=[3,.5]});async function Gy(i){rf++;let t=[],e=0;try{let n=i.body.getReader();for(;;){let{done:s,value:r}=await n.read();if(s)break;t.push(r),e+=r.length,sf+=r.length,ky()}return new Blob(t)}catch(n){throw sf-=e,n}finally{rf--,Hy()}}async function sr(i,t=!0,e=4096){let n=await Vy(i);n.width>e&&(n=await createImageBitmap(n,{resizeWidth:e,resizeHeight:Math.round(n.height*e/n.width),resizeQuality:"high",premultiplyAlpha:"none"}));let s=new vn(n);return s.flipY=!1,s.colorSpace=t?Ze:_i,s.generateMipmaps=!0,s.minFilter=Yn,s.anisotropy=4,s.needsUpdate=!0,s}async function vm(i,t){let e=await Promise.all(i.map(async l=>createImageBitmap(await Zc(l),{colorSpaceConversion:"none"}))),n=Yc?256:512,s=new Uint8Array(n*n*4*12),r=document.createElement("canvas");r.width=r.height=n;let o=r.getContext("2d",{willReadFrequently:!0});for(let l=0;l<12;l++)o.save(),o.translate(0,n),o.scale(1,-1),o.drawImage(e[l/6|0],0,l%6*512,512,512,0,0,n,n),o.restore(),s.set(o.getImageData(0,0,n,n).data,l*n*n*4);let a=new Xs(s,n,n,12);return a.format=ri,a.colorSpace=t?Ze:_i,a.wrapS=a.wrapT=as,a.magFilter=_n,a.minFilter=Yn,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}async function ym(){let[i,t,e,n]=await Promise.all([vm(["tc0.webp","tc1.webp"],!0),vm(["tn0.webp","tn1.webp"],!1),sr("fc.webp",!0,Yc?1024:2048),sr("fn.webp",!1,Yc?1024:2048)]);ce.tc.value=i,ce.tn.value=t,ce.fc.value=e,ce.fn.value=n}var xm,Yc,da,zy,sf,rf,of,_m,ky,Hy,Zc,Vy,af,Wy,Mm,bm=ui(()=>{vi();ir();xm=window.KSA||{},Yc=matchMedia("(pointer:coarse)").matches,da=document.getElementById("hq"),zy=3614072,sf=0,rf=0,of=!1,_m=0,ky=()=>{!of&&da&&(da.hidden=!1,da.textContent=`טוען גרפיקה מלאה ${Math.min(99,Math.round(sf/zy*100))}%`)},Hy=()=>{clearTimeout(_m),_m=setTimeout(()=>{!rf&&!of&&(of=!0,da&&(da.hidden=!0))},2500)};Zc=async(i,t=2)=>{try{let e=await fetch(`a/${i}${xm[i]?"?"+xm[i]:""}`);if(!e.ok)throw Error(e.status);return await Gy(e)}catch(e){if(!t)throw e;return await new Promise(n=>setTimeout(n,1500)),Zc(i,t-1)}},Vy=async i=>createImageBitmap(await Zc(i),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),af=async i=>new DataView(await new Response((await Zc(i)).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());Wy={},Mm=i=>Wy[i]??=sr(`sky_${i}.webp`,!0,Yc?2048:4096).then(t=>(t.wrapS=as,t))});function Sm({scene:i,wood:t,tiles:e,cellOf:n,ground:s,hs:r,small:o,tr:a,tm:l,lf:c,bin:h}){let f=h.getUint32(0,!0),u=JSON.parse(new TextDecoder().decode(new Uint8Array(h.buffer,4,f))),d=4+f,p=(T,W)=>{let U=new T(h.buffer.slice(d,d+W*T.BYTES_PER_ELEMENT));return d+=W*T.BYTES_PER_ELEMENT,d+=-d&3,U};d+=-d&3;let _={value:new Be(0,0,0,0)},g=new $e({map:c,side:Ye,alphaTest:.42,vertexColors:!0});g.customProgramCacheKey=()=>"ks-twig";let x="vBk=bk;{float w=smoothstep(1.5,9.,position.y)*(1.-bk*.6);vec3 o=instanceMatrix[3].xyz;transformed.x+=w*(sin(uTime*1.3+o.x+position.y*.5)*.06+sin(uTime*3.1+position.x*2.+o.z)*.022);transformed.z+=w*cos(uTime*1.1+o.z+position.z)*.05;}";g.onBeforeCompile=T=>{yi(T),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;varying vec3 vGW;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+x+"vGW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;varying vec3 vGW;
`+Ds).replace("#include <map_fragment>","vec2 u_=vBk>.5?vec2((2.+.02+.96*fract(vMapUv.x))/3.,(1.+.02+.96*fract(vMapUv.y))/2.):vMapUv;vec4 lc=vBk>.5?textureGrad(map,u_,dFdx(vMapUv)*vec2(.33,.5),dFdy(vMapUv)*vec2(.33,.5)):texture2D(map,u_);if(vBk>.5)lc.a=1.;diffuseColor*=lc;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(1.-vBk)*(.10+.85*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let y=new Ks({map:c,alphaTest:.42,side:Ye});y.onBeforeCompile=T=>{T.uniforms.uTime=ce.time,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
attribute float bk;varying float vBk;uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+x),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying float vBk;`).replace("#include <map_fragment>","diffuseColor.a*=vBk>.5?1.:texture2D(map,vMapUv).a;")};let b=o?16:44,v=o?26:46,S=u.map(T=>{let W=p(Int16Array,T.q*12),U=p(Int8Array,T.q*3),K=p(Int16Array,T.v*3),q=p(Int8Array,T.v*3),G=p(Int16Array,T.v*2),Y=p(Uint16Array,T.i),ut=o&&!T.strip?T.q>>1:T.q,ht=ut*4+T.v,st=new Float32Array(ht*3),bt=new Float32Array(ht*3),Lt=new Float32Array(ht*2),Nt=new Float32Array(ht*3),xt=new Float32Array(ht),Ct=[],zt=T.slot%3,de=1-(T.slot/3|0);for(let Rt=0;Rt<ut;Rt++){let Kt=.58+r(Rt+T.q)*.42,It=[0,1,2].map(Pt=>(W[Rt*12+Pt]+W[Rt*12+6+Pt])/800),Ie=o&&!T.strip?1.35:1;for(let Pt=0;Pt<4;Pt++){let he=Rt*4+Pt;for(let E=0;E<3;E++)st[he*3+E]=It[E]+(W[Rt*12+Pt*3+E]/400-It[E])*Ie,bt[he*3+E]=U[Rt*3+E]/127,Nt[he*3+E]=T.tint[E]*Kt*[1.12,.98,.8][E]*(T.n==="cypress"?1.05:1);let B=Pt===0||Pt===3?1:0;T.strip&&(B=(Rt%T.strip+B)/T.strip),Lt[he*2]=(zt+(Pt>1?.985:.015))/3,Lt[he*2+1]=(de+.015+B*.97)/2}Ct.push(Rt*4,Rt*4+1,Rt*4+2,Rt*4,Rt*4+2,Rt*4+3)}let ve=ut*4;for(let Rt=0;Rt<T.v;Rt++){for(let Kt=0;Kt<3;Kt++)st[(ve+Rt)*3+Kt]=K[Rt*3+Kt]/400,bt[(ve+Rt)*3+Kt]=q[Rt*3+Kt]/127,Nt[(ve+Rt)*3+Kt]=T.n==="eucalyptus"?[1.9,1.85,1.75][Kt]:T.n==="fan"?[1.25,1.2,1.1][Kt]:.95;Lt[(ve+Rt)*2]=G[Rt*2]/250,Lt[(ve+Rt)*2+1]=G[Rt*2+1]/250,xt[ve+Rt]=1}for(let Rt of Y)Ct.push(ve+Rt);let ae=new Ne,j=(Rt,Kt,It)=>ae.setAttribute(Rt,new an(Kt,It));j("position",st,3),j("normal",bt,3),j("uv",Lt,2),j("color",Nt,3),j("bk",xt,1),ae.setIndex(Ct);let oe=new Bn(ae,g,b);return oe.customDepthMaterial=y,oe.count=0,oe.castShadow=oe.receiveShadow=!0,oe.frustumCulled=!1,i.add(oe),oe}),M="attribute vec4 ip;attribute vec4 it;varying vec2 vQ;varying vec3 vR,vF,vTn;uniform vec4 uNear;uniform vec3 uEye;uniform float uTime;",m=`vec3 f_=normalize(uEye-ip.xyz),h_=normalize(vec3(f_.x,0.,f_.z)+1e-5),r_=vec3(h_.z,0.,-h_.x),u_=normalize(mix(vec3(0.,1.,0.),cross(f_,r_),smoothstep(.35,.95,f_.y)));float in_=ip.w>1.7&&distance(ip.xz,uNear.xy)<uNear.z?0.:1.;
vec3 transformed=ip.xyz+(r_*position.x+u_*(position.y-.004))*ip.w*in_;transformed+=r_*sin(uTime*1.2+ip.x)*.05*position.y*position.y;vQ=vec2(mod(it.x,4.)+(it.w>.5?.5-position.x:.5+position.x),3.-floor(it.x/4.)+position.y)*.25;vR=it.w>.5?-r_:r_;vF=h_;vTn=vec3(it.y,it.z,1.);`,w={value:new Z},L={value:new Z},P=new $e({map:a,alphaTest:.4,side:Ye});P.customProgramCacheKey=()=>"ks-bill";let H={value:l};P.onBeforeCompile=T=>{yi(T),T.uniforms.uNear=_,T.uniforms.uEye=w,T.uniforms.uNm=H,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`+M).replace("#include <begin_vertex>",m+"vGW=transformed;"),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;varying vec3 vR,vF,vTn,vGW;uniform sampler2D uNm;
`+Ds).replace("#include <map_fragment>",`vec4 tc_=texture2D(map,vQ);float lod_=max(length(dFdx(vQ)),length(dFdy(vQ)))*${o?1024:2048}.;tc_.a*=1.+.28*log2(max(1.,lod_));diffuseColor*=vec4(tc_.rgb*vec3(1.30,1.16,.92)*vTn,tc_.a);`).replace("#include <normal_fragment_begin>","vec3 nt_=texture2D(uNm,vQ).xyz*2.-1.;vec3 wn_=normalize(vR*nt_.x+vec3(0.,nt_.y+.25,0.)+vF*nt_.z);vec3 normal=normalize((viewMatrix*vec4(wn_,0.)).xyz);vec3 nonPerturbedNormal=normal;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{vec3 V=normalize(vGW-cameraPosition);reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(.07+.55*pow(max(0.,dot(V,uSunD)),3.))*(1.-uNight*.9);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};let $=new Ks({map:a,alphaTest:.4,side:Ye});$.onBeforeCompile=T=>{T.uniforms.uNear=_,T.uniforms.uEye=L,T.uniforms.uTime=ce.time,T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
`+M).replace("#include <begin_vertex>",m),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <map_fragment>","diffuseColor*=texture2D(map,vQ);")};let R=new zn(1,1);R.translate(0,.5,0);let N=new Map,I=new Map,F=24;for(let T of t){let[W,U,K,q]=T,G=u[q],Y=r(W*.3+U),ut=s(W,U)-.08;T.y=ut,T.h=Y;let ht=K*G.size*(.92+Y*.2);T.s=ht/G.size;let st=n(W,U);N.has(st)||N.set(st,[]),N.get(st).push([W,ut,U,ht,G.tiles[Y*7.7%1*G.tiles.length|0],.86+r(W+U*.3)*.3,.88+r(U+W*.3)*.22,Y>.5?1:0]);let bt=Math.floor(W/F)+","+Math.floor(U/F);I.has(bt)||I.set(bt,[]),I.get(bt).push(T)}for(let[T,W]of N){W.sort((Y,ut)=>r(Y[0]+Y[2])-r(ut[0]+ut[2]));let U=new Zo;U.index=R.index,U.setAttribute("position",R.attributes.position),U.setAttribute("normal",R.attributes.normal),U.setAttribute("uv",R.attributes.uv),U.setAttribute("ip",new ls(new Float32Array(W.flatMap(Y=>Y.slice(0,4))),4)),U.setAttribute("it",new ls(new Float32Array(W.flatMap(Y=>Y.slice(4))),4)),U.instanceCount=W.length;let K=1e9,q=-1e9;for(let Y of W)K=Math.min(K,Y[1]),q=Math.max(q,Y[1]);U.boundingSphere=new Pi(new Z(T.x,(K+q)/2+5,T.z),200+(q-K)/2);let G=new fe(U,P);G.customDepthMaterial=$,G.castShadow=G.receiveShadow=!0,G.userData.n=W.length,G.matrixAutoUpdate=!1,i.add(G),T.wood=G}let z=new Le,Q=new qe,tt=new Z(0,1,0),nt=new Z,D=new Z,O=1e9,k=1e9,C=1e9;return(T,W)=>{if(w.value.copy(T),L.value.copy(T).addScaledVector(W,4e4),Math.hypot(T.x-O,T.z-k,T.y-C)<3)return;O=T.x,k=T.z,C=T.y;let U=T.y-s(T.x,T.z),K=[];if(U<60)for(let G=-2;G<=2;G++)for(let Y=-2;Y<=2;Y++)for(let ut of I.get(Math.floor(T.x/F)+G+","+(Math.floor(T.z/F)+Y))||[]){let ht=Math.hypot(ut[0]-T.x,ut[1]-T.z);ht<v&&ut.s*u[ut[3]].size>1.7&&K.push([ht,ut])}K.sort((G,Y)=>G[0]-Y[0]),_.value.set(T.x,T.z,K.length>b?K[b][0]:v,0),U>=60&&(_.value.z=0),K=K.slice(0,b);let q=S.map(()=>0);for(let[,G]of K){let Y=G[3];S[Y].setMatrixAt(q[Y]++,z.compose(nt.set(G[0],G.y,G[1]),Q.setFromAxisAngle(tt,G.h*6.283),D.setScalar(G.s)))}S.forEach((G,Y)=>{G.count=q[Y],G.visible=q[Y]>0,G.instanceMatrix.needsUpdate=!0})}}var Em=ui(()=>{vi();ir()});function Zy(i,t){let e=[],n=[],s=[],r=c=>{let h=cf(Yy,c),f=cf(qy,c),u=cf(Xy,c,.05),d=Math.min(.95-c*.022,u-.035),p=u-d,_=h*(.93-.2*Math.min(1,p/.5));return[p,x=>{let y=[[0,0,f],[.1,h*.8,f],[.18,h*.945,f+.06],[.27,h*.988,f+.2],[.38,h,f+(d-f)*.62],[.46,h*.985,d-.07],[.52,h*.95,d],[.69,(h*.95+_)/2+.018*Math.min(1,p*2),d+(p-.06)*.5],[.86,_,u-Math.min(.06,p*.7)],[.91,_*.9,u-Math.min(.022,p*.3)],[.96,_*.55,u],[1,0,u+.006]];for(let b=1;b<y.length;b++)if(x<=y[b][0]+1e-6){let v=(x-y[b-1][0])/(y[b][0]-y[b-1][0]);return[y[b-1][1]+(y[b][1]-y[b-1][1])*v,y[b-1][2]+(y[b][2]-y[b-1][2])*v]}}]},o=t.length,a=2*o-1;for(let c of i){let[h,f]=r(c);for(let u=0;u<a;u++){let d=u<o?t[u]:t[a-1-u],[p,_]=f(d);e.push(u<o?p:-p,_,c),n.push(d,h)}}for(let c=1;c<i.length;c++)for(let h=0;h<a-1;h++){let f=(c-1)*a+h,u=f+1,d=f+a,p=d+1;s.push(f,u,d,u,p,d)}for(let[c,h]of[[0,1],[i.length-1,-1]]){let f=e.length/3;e.push(0,(e[c*a*3+1]+e[(c*a+o-1)*3+1])/2,i[c]+(c?.02:-.02)),n.push(.3,0);for(let u=0;u<a-1;u++)h>0?s.push(f,c*a+u+1,c*a+u):s.push(f,c*a+u,c*a+u+1)}let l=new Ne;return l.setAttribute("position",new re(e,3)),l.setAttribute("ka",new re(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function $c(){let i=Zy([-2.2,-2.1,-1.95,-1.62,-1,-.1,.37,1.06,1.6,2,2.13,2.2],[0,.1,.27,.38,.52,.69,.86,.91,1]).toNonIndexed(),t=[...i.attributes.position.array],e=[...i.attributes.normal.array],n=[...i.attributes.ka.array];for(let r of[-1,1])for(let o of[-pa,pa]){let a=new mi(to,to,.22,14).toNonIndexed();a.rotateZ(Math.PI/2),a.translate(r*.775,to,o),t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array);for(let l=0;l<a.attributes.position.count;l++)n.push(-1,0)}for(let r of[-1,1]){let o=new Li(.1,6,5).toNonIndexed();o.scale(1.1,.8,.7),o.translate(r*.96,1,.72),t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let a=0;a<o.attributes.position.count;a++)n.push(.4,0)}let s=new Ne;return s.setAttribute("position",new re(t,3)),s.setAttribute("normal",new re(e,3)),s.setAttribute("ka",new re(n,2)),s}function Kc(i){let t=new $e({side:Ye});return t.onBeforeCompile=e=>{yi(e),Ky(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{mat4 I=modelMatrix;
#ifdef USE_INSTANCING
I=modelMatrix*instanceMatrix;
#endif
vGW=(I*vec4(transformed,1.)).xyz;vWN=mat3(I)*normal;}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;
`+Ds+$y).replace("#include <color_fragment>",`vec3 em_,rf_;{float g_;vec3 b_=diffuseColor.rgb;
#ifdef USE_COLOR
b_*=vColor.rgb;
#endif
vec4 q_=carPaint(b_,em_,g_);if(!gl_FrontFacing)q_=vec4(.01);diffuseColor.rgb=q_.rgb;vec3 V=normalize(vGW-cameraPosition),N=normalize(vWN);float fr=pow(1.-clamp(-dot(V,N),0.,1.),4.);vec3 R=reflect(V,N);
rf_=(skyc(R)*mix(vec3(.05+.55*fr),vec3(.13,.115,.10)+.6*fr,g_)+uSunC*pow(max(0.,dot(R,uSunD)),160.)*1.6)*(1.-q_.a*1.4)*step(-.5,vK.x);if(!gl_FrontFacing)rf_=vec3(0.);}`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=rf_+em_*${i?"1.":"0."};`)},t.customProgramCacheKey=()=>"ks-parked"+!!i,t}function wm(){let i=new pn,t=new pn,e=.94;i.add(t),t.scale.setScalar(e);let n=v=>new kr(v),s=v=>new ko(v),r=Ye,o={paint:s({color:"#a30d14",metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03,side:r}),trim:s({color:"#0a0b0d",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.05,side:r}),glass:n({color:"#06090b",roughness:.03,metalness:.1,transparent:!0,opacity:.62,side:r,depthWrite:!1}),head:n({color:"#dfe6ea",emissive:"#fff4dc",emissiveIntensity:1.2,roughness:.2}),brake:n({color:"#5a0505",emissive:"#ff1408",emissiveIntensity:.5,roughness:.25}),sign:n({color:"#5c1a06",emissive:"#ff3a10",emissiveIntensity:.15,roughness:.25}),mirror:n({color:"#ccd2d6",metalness:1,roughness:.04}),rim:n({color:"#b9bdc2",metalness:.95,roughness:.22,side:r}),rimd:n({color:"#17191b",metalness:.8,roughness:.35,side:r}),tyre:n({color:"#101112",roughness:.88}),disc:n({color:"#6b6e72",metalness:.9,roughness:.35}),cal:n({color:"#d6a400",roughness:.4}),chrome:n({color:"#c8ccd0",metalness:1,roughness:.15}),dash:n({color:"#0b1418",emissive:"#4cc3ff",emissiveIntensity:.25,roughness:.3}),leather:n({color:"#7a4a2c",roughness:.62,side:r}),seat:n({color:"#1b1c1e",roughness:.75,side:r}),black:n({color:"#0c0d0e",roughness:.6,side:r})},a=new fe($c(),Kc(!0));a.material.color.set("#8c1016"),i.add(a);let l=document.createElement("canvas");l.width=520,l.height=112;let c=l.getContext("2d");c.fillStyle="#f7c500",c.fillRect(0,0,520,112),c.strokeStyle="#111",c.lineWidth=7,c.strokeRect(5,5,510,102),c.fillStyle="#1d4ba0",c.fillRect(9,9,46,94),c.fillStyle="#fff",c.font="bold 26px Arial",c.textAlign="center",c.fillText("IL",32,92),c.fillStyle="#111",c.font="bold 78px Arial",c.fillText("KS · 8 · 90",288,84);let h=new ni(l);h.colorSpace=Ze,h.anisotropy=4,o.plate=n({map:h,roughness:.55});let f=new fe(new zn(2.9,5.2),new Tn({map:Qr(),transparent:!0,depthWrite:!1,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.renderOrder=2,i.add(f);let u=new Tn({color:0,transparent:!0,opacity:.5,depthWrite:!1,side:r,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14,stencilWrite:!0,stencilFunc:bu,stencilRef:0,stencilZPass:Mu}),d=[],p=(v,S=1)=>{let M=new fe(v,u);M.matrixAutoUpdate=!1,M.renderOrder=1,M.frustumCulled=!1,M.userData.k=S,i.add(M),d.push(M)};p(a.geometry);let _=[],g=new Z,x=new qe,y=new Le,b=.36;return i.userData={paint:o.paint,sun(v){g.copy(v).applyQuaternion(x.copy(i.quaternion).invert());let S=Math.max(.2,g.y);for(let M of d)M.matrix.set(1,-g.x/S,0,0,0,0,0,.025,0,-g.z/S,1,0,0,0,0,1).multiply(y.makeScale(M.userData.k,M.userData.k,M.userData.k))},sunOn(v){u.opacity=v},pose(v,S,M,m,w){for(let L of _)L.spin.rotation.x+=S*v/b,L.front&&(L.steer.rotation.y=M);t.rotation.set(w,0,m),a.rotation.copy(t.rotation),o.brake.emissiveIntensity=.35+ce.night.value*.8+ce.brake.value*5,o.sign.emissiveIntensity=.1+ce.brake.value*1.2,o.head.emissiveIntensity=1+ce.night.value*5,o.dash.emissiveIntensity=.2+ce.night.value},env(v){for(let S in o)o[S].envMap=v;o.paint.envMapIntensity=.85,o.glass.envMapIntensity=1.5},async load(v){let S=await v("car.bin"),M=S.getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(S.buffer,4,M))),w={},L=4+M;for(let[P,H,$,R]of m){let[N,I]=P.split(":"),F=new Int16Array(S.buffer.slice(L,L+H*6)),z=new Int8Array(S.buffer.slice(L+H*6,L+H*9));L+=H*9,L+=(4-H*9%4)%4;let Q=new(R===4?Uint32Array:Uint16Array)(S.buffer.slice(L,L+$*R));if(L+=$*R,L+=(4-$*R%4)%4,I==="lic")continue;let tt=new Ne,nt=new Float32Array(H*3),D=new Float32Array(H*3);for(let O=0;O<H*3;O++)nt[O]=F[O]/8e3,D[O]=z[O]/127;if(tt.setAttribute("position",new an(nt,3)),tt.setAttribute("normal",new an(D,3)),tt.setIndex(new an(Q,1)),N)(w[N]??=[]).push([I,tt]);else{let O=new fe(tt,o[I]);I==="glass"&&(O.renderOrder=4),t.add(O),/paint|trim|black/.test(I)&&p(tt,e)}}for(let P in w){let H=w[P].find(D=>D[0]==="tyre")[1],$=P[0]==="F";H.computeBoundingBox();let R=H.boundingBox.getCenter(new Z),N=H.attributes.position,I=0,F=0,z=0;for(let D=0;D<N.count;D++){let O=N.getX(D)-R.x,k=N.getZ(D)-R.z;I+=O*O,F+=k*k,z+=O*k}let Q=.5*Math.atan2(2*z,I-F);Q=Math.PI/2-Q,Q>Math.PI/2&&(Q-=Math.PI),Q<-Math.PI/2&&(Q+=Math.PI);let tt=new pn,nt=new pn;tt.scale.setScalar(e),tt.position.copy(R).multiplyScalar(e),tt.add(nt),b=R.y*e;for(let[D,O]of w[P])O.translate(-R.x,-R.y,-R.z),O.rotateY(-Q),(D==="cal"?tt:nt).add(new fe(O,o[D]));i.add(tt),_.push({steer:tt,spin:nt,front:$})}for(let[P,H,$,R]of[[-2,.37,Math.PI,.12],[2.4,.33,0,-.1]]){let N=new fe(new zn(.5,.11),o.plate);N.position.set(0,H,P),N.rotation.set(R,$,0,"YXZ"),t.add(N)}i.remove(a,d[0]),d.shift()}},i}var Xy,qy,Yy,lf,cf,pa,to,$y,Ky,Tm=ui(()=>{vi();ir();Xy=[[-2.2,.84],[-2.15,.96],[-2.05,1.03],[-1.62,1.4],[-1.2,1.475],[-.5,1.51],[.1,1.49],[.36,1.45],[1.08,1],[1.5,.945],[1.92,.86],[2.1,.76],[2.2,.6]],qy=[[-2.2,.36],[-2.08,.28],[-1.6,.24],[1.6,.22],[2.05,.27],[2.2,.4]],Yy=[[-2.2,.81],[-2.12,.86],[-1.8,.89],[-1.2,.905],[1.1,.9],[1.7,.875],[2,.8],[2.12,.7],[2.2,.52]],lf=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*(t-n)/(r-n)}return i[i.length-1][1]},cf=(i,t,e=.06)=>(lf(i,t-e)+lf(i,t)*2+lf(i,t+e))/4,pa=1.33,to=.335;$y=`varying vec2 vK;varying vec3 vL;
float Se(float a,float x){float f=fwidth(x)*.8+1e-4;return smoothstep(a-f,a+f,x);}
float Bd(float x,float c,float w){float f=fwidth(x)*.8+1e-4;return (1.-smoothstep(w-f,w+f,abs(x-c)))*min(1.,w/f);}
vec4 carPaint(vec3 body,out vec3 em,out float gls){em=vec3(0.);gls=0.;float k=vK.x,gh=vK.y,z=vL.z,y=vL.y,ax=abs(vL.x);
if(k<-.5){float r=length(vec2(abs(z)-${pa},y-${to})),a=atan(y-${to},abs(z)-${pa});float sp=smoothstep(.18,.34,abs(fract(a/6.2832*5.)-.5)*2.*(.55+r*2.2));vec3 c=mix(vec3(.022),mix(vec3(.05),vec3(.50,.51,.53),max(sp*step(.055,r),step(.195,r))),1.-step(.232,r));return vec4(c,.4);}
float dw=length(vec2(abs(z)-${pa},y-${to}));if(ax>.52&&dw<.385){discard;return vec4(0.);}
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
gls=max(gls,0.);return vec4(c,mix(rg,.04,gls));}`,Ky=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ka;varying vec2 vK;varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=ka;vL=position;`)}});function Rm({D:i,G:t,CS:e,NX:n,NY:s,ground:r,hit:o,cells:a,scene:l,camera:c,car:h,places:f,ribbon:u,wake:d,note:p,KIND:_,hs:g,heightOf:x,small:y,wallM:b,Buf:v,C:S,parkedGeo:M,trafficMat:m}){let w=(V,rt)=>V>t.x+3&&rt>t.z+3&&V<t.x+n*e-3&&rt<t.z+s*e-3,L=new Map,P=25,H=(V,rt)=>V*100003+rt,$=new Map,R=[],N=[],I=[],F=[],z=[],Q=(V,rt)=>{let lt=V+","+rt,X=$.get(lt);return X===void 0&&($.set(lt,X=R.length),R.push(V/10),N.push(rt/10),I.push([]),F.push([])),X},tt=i.r.map(([V,rt,lt,X,at,it,_t,dt])=>{let mt=dt.length,wt=dt[0]===dt[mt-2]&&dt[1]===dt[mt-1],Mt=0;for(let qt=2;qt<mt;qt+=2)Mt+=Math.hypot(dt[qt]-dt[qt-2],dt[qt+1]-dt[qt-1])/10;return{k:V,w:rt,one:lt,name:it||"",ref:_t||"",drive:_[V]<3&&!at&&X!==2,circle:wt&&lt&&Mt<260,walk:_[V]<2&&(it||V==="residential")&&!at,f:dt}});tt.forEach((V,rt)=>{let lt=V.f;for(let X=2;X<lt.length;X+=2){let at=lt[X-2]/10,it=lt[X-1]/10,_t=lt[X]/10,dt=lt[X+1]/10,mt=Math.hypot(_t-at,dt-it);if(!mt||!w(at,it)||!w(_t,dt))continue;let wt={ax:at,az:it,bx:_t,bz:dt,len:mt,w:V,a:-1,b:-1};if(V.drive){let qt=Q(lt[X-2],lt[X-1]),Ot=Q(lt[X],lt[X+1]),Bt=mt/(Jc(V.k)*(V.k==="service"?.55:1)/3.6);wt.a=qt,wt.b=Ot,I[qt].push({to:Ot,len:mt,c:Bt,w:V}),V.one||I[Ot].push({to:qt,len:mt,c:Bt,w:V}),F[qt].push(Ot),F[Ot].push(qt)}let Mt=9;for(let qt=Math.floor((Math.min(at,_t)-Mt)/P);qt<=(Math.max(at,_t)+Mt)/P;qt++)for(let Ot=Math.floor((Math.min(it,dt)-Mt)/P);Ot<=(Math.max(it,dt)+Mt)/P;Ot++){let Bt=H(qt,Ot),se=L.get(Bt);se||L.set(Bt,se=[]),se.push(wt)}}});let nt=(V,rt)=>L.get(H(Math.floor(V/P),Math.floor(rt/P)))||[];function D(V,rt,lt=null){let X=null,at=1e9;for(let it of nt(V,rt)){if(!it.w.drive)continue;let _t=it.bx-it.ax,dt=it.bz-it.az,mt=Oi(((V-it.ax)*_t+(rt-it.az)*dt)/(it.len*it.len),0,1),wt=it.ax+_t*mt,Mt=it.az+dt*mt,qt=Math.hypot(wt-V,Mt-rt),Ot=Math.atan2(_t,dt),Bt=qt;if(lt!==null){let se=Math.abs(eo(Ot-lt)),Me=Math.min(se,Math.PI-se);Bt+=Me*5,se>Math.PI/2&&!it.w.one&&(Ot+=Math.PI)}it.w.k==="service"&&(Bt+=1.5),Bt<at&&(at=Bt,X={s:it,d:qt,px:wt,pz:Mt,a:Ot,t:mt})}return X}let O=new Map;i.wl.forEach(([V,rt,lt,X])=>{let at=Math.ceil(Math.hypot(lt-V,X-rt)/8);for(let it=0;it<=at;it++){let _t=(V+(lt-V)*it/at)/10,dt=(rt+(X-rt)*it/at)/10,mt=H(Math.floor(_t/2),Math.floor(dt/2));O.has(mt)||O.set(mt,[]),O.get(mt).push(_t,dt)}});let k=(V,rt)=>{for(let lt=-1;lt<=1;lt++)for(let X=-1;X<=1;X++){let at=O.get(H(Math.floor(V/2)+lt,Math.floor(rt/2)+X));if(at){for(let it=0;it<at.length;it+=2)if(Math.hypot(at[it]-V,at[it+1]-rt)<.8)return!0}}return!1},C=(V,rt,lt)=>{for(let X of nt(V,rt)){let at=X.bx-X.ax,it=X.bz-X.az,_t=Oi(((V-X.ax)*at+(rt-X.az)*it)/(X.len*X.len),0,1);if(Math.hypot(X.ax+at*_t-V,X.az+it*_t-rt)<X.w.w/2+(X.w.walk?1.75:.15)+lt)return!1}return!0};function T(V){let rt=new Float64Array(R.length).fill(1e18),lt=new Int32Array(R.length).fill(-1),X=new Array(R.length),at=[],it=(dt,mt)=>{let wt=at.length;for(at.push([dt,mt]);wt;){let Mt=wt-1>>1;if(at[Mt][0]<=dt)break;at[wt]=at[Mt],wt=Mt}at[wt]=[dt,mt]},_t=()=>{let dt=at[0],mt=at.pop();if(at.length){let wt=0;for(;;){let Mt=2*wt+1;if(Mt>=at.length||(Mt+1<at.length&&at[Mt+1][0]<at[Mt][0]&&Mt++,at[Mt][0]>=mt[0]))break;at[wt]=at[Mt],wt=Mt}at[wt]=mt}return dt};for(let[dt,mt]of V)rt[dt]=mt,it(mt,dt);for(;at.length;){let[dt,mt]=_t();if(!(dt>rt[mt]))for(let wt of I[mt]){let Mt=dt+wt.c+(F[mt].length>2?1.2:0);Mt<rt[wt.to]&&(rt[wt.to]=Mt,lt[wt.to]=mt,X[wt.to]=wt,it(Mt,wt.to))}}return{cost:rt,prev:lt,via:X}}let W=null,U=new Tn({color:8015359,transparent:!0,opacity:.86,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});U.onBeforeCompile=V=>{V.uniforms.uT=K,V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;uniform float uT;`).replace("#include <color_fragment>","{float e=abs(vA.x)/vA.z,v=fract((vA.y+abs(vA.x)*1.1)/7.-uT);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.70,1.),smoothstep(.0,.04,v)*(1.-smoothstep(.16,.20,v))*step(e,.72));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.05,.42),smoothstep(.80,.88,e));}")};let K={value:0},q=null;function G(){q&&(l.remove(q),q.geometry.dispose(),q=null),W=null}function Y(V,rt){if(G(),!V)return Rt(),!0;let lt=st(),X=D(h.position.x,h.position.z,lt)||ut(h.position.x,h.position.z),at=[];if(X.s){let jt=Math.cos(eo(Math.atan2(X.s.bx-X.s.ax,X.s.bz-X.s.az)-lt))>=0;at.push([X.s.b,(1-X.t)*X.s.len/10+(jt?0:25)]),X.s.w.one||at.push([X.s.a,X.t*X.s.len/10+(jt?25:0)])}else at.push([X.n,0]);let{cost:it,prev:_t,via:dt}=T(at),mt=-1,wt=1e9;for(let jt=0;jt<R.length;jt++)if(it[jt]<1e17){let un=Math.hypot(R[jt]-V.x,N[jt]-V.z);un<wt&&(wt=un,mt=jt)}if(mt<0)return p("לא נמצאה דרך לשם מהמקום הזה."),!1;let Mt=[],qt=[];for(let jt=mt;jt>=0;jt=_t[jt])Mt.unshift(jt),qt.unshift(dt[jt]);let Ot=[[h.position.x,h.position.z],...Mt.map(jt=>[R[jt],N[jt]])],Bt=[null,...qt];Bt[1]??={w:X.s?X.s.w:tt[0],len:0};let se=[0];for(let jt=1;jt<Ot.length;jt++)se.push(se[jt-1]+Math.hypot(Ot[jt][0]-Ot[jt-1][0],Ot[jt][1]-Ot[jt-1][1]));let Me=(jt,un,hi=11)=>{let Si=jt,Un=Ot[jt];for(;Ot[Si+un]&&Math.abs(se[Si]-se[jt])<hi;)Si+=un;let Xn=Ot[Si];return un>0?Math.atan2(Xn[0]-Un[0],Xn[1]-Un[1]):Math.atan2(Un[0]-Xn[0],Un[1]-Xn[1])},Se=jt=>{for(let un=jt;un<Ot.length&&se[un]-se[jt]<90;un++)if(Bt[un]?.w.name)return Bt[un].w.name;return""},He=[];for(let jt=1;jt<Ot.length-1;jt++){let un=Mt[jt-1],hi=Bt[jt].w.circle;if(Bt[jt+1].w.circle&&!hi){let La=0,zi=jt+1;for(;zi<Ot.length-1&&(I[Mt[zi-1]].some(r0=>!r0.w.circle)&&La++,!!Bt[zi+1].w.circle);zi++);He.push({s:se[jt],t:"round",n:Math.max(1,La),a:eo(Me(Math.min(zi,Ot.length-2),1)-Me(jt,-1)),to:Se(zi+1)}),jt=zi;continue}if(new Set(F[un]).size<3)continue;let Un=eo(Me(jt,1)-Me(jt,-1));if(Math.abs(Un)<.55||Bt[jt].w.name&&Bt[jt].w.name===Bt[jt+1].w.name&&Math.abs(Un)<1.25)continue;let Xn=He[He.length-1];if(Xn&&se[jt]-Xn.s<18&&Xn.t===(Un>0?"left":"right")){Xn.to=Se(jt+1)||Xn.to,Xn.slight=!1;continue}He.push({s:se[jt],a:Un,t:Math.abs(Un)>2.7?"u":Un>0?"left":"right",slight:Math.abs(Un)<.85,to:Se(jt+1)})}He.push({s:se[se.length-1],t:"end",a:0,to:V.n});let Je=0;for(let jt=1;jt<Bt.length;jt++)Je+=(se[jt]-se[jt-1])/(Jc(Bt[jt].w.k)*.72/3.6);W={p:V,P:Ot,S:se,man:He,i:1,s:0,len:se[se.length-1],T:Je+He.length*3,off:0,said:{}};let Rn={p:[],a:[],b:[],i:[]};u(Rn,Ot,1.15,1,1,.27);let dn=new Ne;return dn.setAttribute("position",new re(Rn.p,3)),dn.setAttribute("ra",new re(Rn.a,4)),dn.setIndex(Rn.i),q=new fe(dn,U),q.renderOrder=1,l.add(q),rt||xt(`יוצאים אל ${V.n}`),Rt(),d(),!0}let ut=(V,rt)=>{let lt=0,X=1e9;for(let at=0;at<R.length;at++){let it=Math.hypot(R[at]-V,N[at]-rt);it<X&&(X=it,lt=at)}return{n:lt}},ht=new Z,st=()=>(ht.set(0,0,1).applyQuaternion(h.quaternion),Math.atan2(ht.x,ht.z)),bt=!1,Lt=()=>window.speechSynthesis?.getVoices().find(V=>/^he|^iw/i.test(V.lang)),Nt=()=>{je("#voice").hidden=!Lt()};window.speechSynthesis&&(Nt(),speechSynthesis.addEventListener?.("voiceschanged",Nt)),je("#voice").onclick=V=>{bt=!bt,V.currentTarget.setAttribute("aria-pressed",bt),bt&&xt("הקול פועל")};let xt=V=>{if(!bt)return;let rt=new SpeechSynthesisUtterance(V);rt.lang="he-IL",rt.voice=Lt()||null,speechSynthesis.cancel(),speechSynthesis.speak(rt)},Ct={};try{Ct=JSON.parse(localStorage.getItem("ks-stops")||"{}")}catch{}let zt=jy.map(([V,rt])=>({n:rt,p:f.find(lt=>V.test(lt.n))})).filter(V=>V.p),de=()=>zt.filter(V=>!Ct[V.n]);je("#sv").onclick=()=>{let rt=i.geo.k,lt=6378137*Math.asinh(Math.tan(i.geo.lat*Math.PI/180)),X=Math.atan(Math.sinh((lt-h.position.z/rt)/6378137))*180/Math.PI,at=i.geo.lon+h.position.x/(6378137*rt)*180/Math.PI,it=new Z(0,0,1).applyQuaternion(h.quaternion),_t=(Math.atan2(it.x,-it.z)*180/Math.PI+360)%360;window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${X.toFixed(6)},${at.toFixed(6)}&heading=${_t.toFixed(0)}`,"_blank","noopener")},je("#stops").onclick=()=>{let V=de();if(!V.length){Ct={};try{localStorage.removeItem("ks-stops")}catch{}Rt(),p("המסע אופס. אפשר לצאת אליו שוב.");return}V.sort((rt,lt)=>Math.hypot(rt.p.x-h.position.x,rt.p.z-h.position.z)-Math.hypot(lt.p.x-h.position.x,lt.p.z-h.position.z)),Y({...V[0].p,n:V[0].n})};let ve={left:"M34 56V34a10 10 0 0 0-10-10H12m0 0 9-9m-9 9 9 9",right:"M22 56V34a10 10 0 0 1 10-10h12m0 0-9-9m9 9-9 9",u:"M40 56V26a11 11 0 0 0-22 0v16m0 0-8-8m8 8 8-8",round:"M28 58V46m0 0a13 13 0 1 1 13-13m0 0-8-3m8 3 4-8",end:"M16 58V8h24l-5 9 5 9H16",go:"M28 58V10m0 0L16 22m12-12 12 12",sl:"M34 58V38L18 18m0 0v13m0-13h13",sr:"M22 58V38l16-20m0 0v13m0-13H25"},ae=V=>V>=1e3?(V/1e3).toFixed(1)+" ק״מ":Math.max(10,Math.round(V/10)*10)+" מ׳",j=["","ראשונה","שנייה","שלישית","רביעית","חמישית"],oe=V=>V.t==="end"?"הגעה ליעד":V.t==="u"?"פניית פרסה":V.t==="round"?`בכיכר, יציאה ${j[V.n]||V.n}`:(V.slight?"היצמדו ":"פנו ")+(V.t==="left"?"שמאלה":"ימינה");function Rt(){let V=W;je("#route").hidden=!V,je("#dest").hidden=!!V;let rt=de().length;if(je("#stops b").textContent=`${zt.length-rt}/${zt.length}`,!V)return;let lt=V.man.find(dt=>dt.s>V.s-3)||V.man[V.man.length-1],X=Math.max(0,lt.s-V.s),at=Math.max(0,V.len-V.s),it=X>600&&lt.t!=="end",_t=V.T*at/V.len;je("#arrow").setAttribute("d",it?ve.go:lt.slight?ve[lt.t==="left"?"sl":"sr"]:ve[lt.t]),je("#r-d").textContent=ae(X),je("#r-t").textContent=oe(lt),je("#r-n").textContent=lt.to,je("#r-e").textContent=`${Math.max(1,Math.round(_t/60))} דק׳ · ${ae(at)} · הגעה ${new Date(Date.now()+_t*1e3).toLocaleTimeString("he",{hour:"2-digit",minute:"2-digit"})}`;for(let dt of[160,35]){let mt=lt.s+"_"+dt;X<dt&&!V.said[mt]&&X>8&&(V.said[mt]=1,dt===35&&(V.said[lt.s+"_160"]=1),xt((dt===160?`בעוד ${Math.round(X/10)*10} מטר, `:"")+oe(lt)+(lt.to&&lt.t!=="end"?` אל ${lt.to}`:"")))}}je("#r-x").onclick=()=>Y(null);let Kt,It=(V,rt)=>{let lt=je("#banner");lt.querySelector("small").textContent=V,lt.querySelector("b").textContent=rt,lt.classList.add("on"),clearTimeout(Kt),Kt=setTimeout(()=>lt.classList.remove("on"),3600)},Ie=je("#mini"),Pt=Ie.getContext("2d");Ie.width=Ie.height=300;function he(V){let lt=.7894736842105263,X=h.position.x,at=h.position.z;Pt.setTransform(1,0,0,1,0,0),Pt.fillStyle="#e8ebe2",Pt.fillRect(0,0,300,300),Pt.translate(150,175),Pt.rotate(V+Math.PI),Pt.scale(lt,lt),Pt.lineCap="round";let it=new Set,_t=[];for(let dt=-8;dt<=8;dt++)for(let mt=-8;mt<=8;mt++)for(let wt of nt(X+dt*P,at+mt*P))wt.w.drive&&!it.has(wt)&&(it.add(wt),_t.push(wt));for(let[dt,mt]of[["#a9b3b0",5],["#ffffff",1.5]])for(let wt of[0,1]){Pt.strokeStyle=dt,Pt.beginPath();for(let Mt of _t)Mt.w.w>8==!!wt&&(Pt.moveTo(Mt.ax-X,Mt.az-at),Pt.lineTo(Mt.bx-X,Mt.bz-at));Pt.lineWidth=(wt?11:6.5)+mt,Pt.stroke()}if(W){Pt.strokeStyle="#7a4dff",Pt.lineWidth=8,Pt.beginPath(),Pt.moveTo(0,0);for(let mt=W.i;mt<W.P.length;mt++)Pt.lineTo(W.P[mt][0]-X,W.P[mt][1]-at);Pt.stroke();let dt=W.P[W.P.length-1];Pt.fillStyle="#c8472f",Pt.beginPath(),Pt.arc(dt[0]-X,dt[1]-at,11,0,7),Pt.fill()}Pt.setTransform(1,0,0,1,150,175),Pt.fillStyle="#1b7fe0",Pt.strokeStyle="#fff",Pt.lineWidth=5,Pt.beginPath(),Pt.moveTo(0,-19),Pt.lineTo(14,15),Pt.lineTo(0,7),Pt.lineTo(-14,15),Pt.closePath(),Pt.stroke(),Pt.fill()}let B=V=>{let rt=new $e(V);return rt.onBeforeCompile=lt=>{yi(lt),lt.fragmentShader=lt.fragmentShader.replace("#include <common>",`#include <common>
`+Ds).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.10+uNight*.75);`)},rt.customProgramCacheKey=()=>"ks-sign",rt},E=(V,rt,lt)=>{let X=document.createElement("canvas");X.width=V,X.height=rt;let at=X.getContext("2d");at.direction="rtl",at.textAlign="center",at.textBaseline="middle",lt(at);let it=new ni(X);return it.colorSpace=Ze,it.anisotropy=4,B({map:it})},ct='"Segoe UI",Arial,sans-serif',Et=(V,rt,lt,X)=>{do V.font=`700 ${X}px ${ct}`;while(V.measureText(rt).width>lt&&--X>12)},gt=new zn(1,1),Dt=new $e({color:7173752}),Vt=new $e({color:9147030}),yt=new mi(.045,.045,1,8),St=new Xi(1,1,1);yt.translate(0,.5,0);let Ft=[],Jt=new Map;{let V=new Map;tt.forEach(rt=>{if(!(!rt.drive||!rt.name))for(let lt=0;lt<rt.f.length;lt+=2){let X=$.get(rt.f[lt]+","+rt.f[lt+1]);if(X===void 0)continue;let at=lt+2<rt.f.length?lt+2:lt-2,it=V.get(X);it||V.set(X,it=new Map),it.has(rt.name)||it.set(rt.name,[Math.atan2(rt.f[at]-rt.f[lt],rt.f[at+1]-rt.f[lt+1]),rt.w])}});for(let[rt,lt]of V)if(lt.size>1){let X=null,at=Math.max(...[...lt.values()].map(it=>it[1]))/2;for(let it of[2.6,4,6,8]){for(let _t=0;_t<8&&!X;_t++){let dt=g(rt)*6.28+_t*.785,mt=R[rt]+Math.sin(dt)*(at+it),wt=N[rt]+Math.cos(dt)*(at+it);C(mt,wt,-1.1)&&!o(mt,wt)&&(X=[mt,wt])}if(X)break}X&&Ft.push({x:X[0],z:X[1],far:130,make:()=>{let it=new pn,_t=new fe(yt,Dt);return _t.scale.set(1,3.1,1),it.add(_t),[...lt].slice(0,3).forEach(([dt,[mt]],wt)=>{let Mt=Jt.get(dt);Mt||Jt.set(dt,Mt=E(512,104,Ot=>{Ot.fillStyle="#f4f6f4",Ot.fillRect(0,0,512,104),Ot.fillStyle="#1c4f9c",Ot.fillRect(5,5,502,94),Ot.fillStyle="#fff",Et(Ot,dt,470,58),Ot.fillText(dt,256,55)}));let qt=2.92-wt*.34;for(let Ot of[0,Math.PI]){let Bt=new fe(gt,Mt),se=mt+Math.PI/2+Ot;Bt.scale.set(1.5,.3,1),Bt.position.set(Math.sin(mt)*.8+Math.sin(se)*.012,qt,Math.cos(mt)*.8+Math.cos(se)*.012),Bt.rotation.y=se,it.add(Bt)}}),it}})}}let J=(V,rt)=>{let lt=null,X=30;for(let at=-1;at<=1;at++)for(let it=-1;it<=1;it++)for(let _t of a.get(Math.floor(V/30)+at+","+(Math.floor(rt/30)+it))||[])for(let dt=0;dt<_t.length;dt++){let mt=_t[(dt+1)%_t.length],wt=Math.hypot((_t[dt][0]+mt[0])/2-V,(_t[dt][1]+mt[1])/2-rt);wt<X&&(X=wt,lt=_t)}return lt},vt=[];for(let V of f){if(V.c==="שכונות"||/wild_swimming/.test(V.t))continue;let rt=o(V.x,V.z,!0),lt=rt>=0?(a.get(Math.floor(V.x/30)+","+Math.floor(V.z/30))||[]).find(wt=>wt.n===rt):J(V.x,V.z),X=Tt(V.x,V.z),[at,it]=Am[V.c]||["","#1f5c4a"],_t=/אוכל|קניות|בריאות|דלק/.test(V.c),dt=V.c==="תיירות וטבע",mt=(wt,Mt)=>E(wt,Mt,qt=>{qt.fillStyle=dt?"#6b3f1d":_t?it:"#f3f1ea",qt.fillRect(0,0,wt,Mt),_t||(qt.strokeStyle=dt?"#fff":it,qt.lineWidth=6,qt.strokeRect(7,7,wt-14,Mt-14)),qt.fillStyle=_t||dt?"#fff":it;let Ot=(at?at+" ":"")+V.n;Et(qt,Ot,wt-50,Mt*.56),qt.fillText(Ot,wt/2,Mt*.54)});if(lt&&X){let wt=0;for(let Ot=0;Ot<lt.length;Ot++){let Bt=lt[Ot],se=lt[(Ot+1)%lt.length];wt+=Bt[0]*se[1]-se[0]*Bt[1]}let Mt=null,qt=1e9;for(let Ot=0;Ot<lt.length;Ot++){let Bt=lt[Ot],se=lt[(Ot+1)%lt.length],Me=Math.hypot(se[0]-Bt[0],se[1]-Bt[1]);if(Me<2.4)continue;let Se=(se[0]-Bt[0])/Me,He=(se[1]-Bt[1])/Me,Je=Math.sign(wt),Rn=He*Je,dn=-Se*Je,jt=Oi((V.x-Bt[0])*Se+(V.z-Bt[1])*He,1.3,Me-1.3),un=Bt[0]+Se*jt,hi=Bt[1]+He*jt,Si=X[0]-un,Un=X[1]-hi,Xn=Math.hypot(Si,Un)||1,La=(Si*Rn+Un*dn)/Xn;if(o(un+Rn*1.2,hi+dn*1.2))continue;let zi=Math.hypot(un-V.x,hi-V.z)+Xn*.6-La*14;zi<qt&&(qt=zi,Mt={x:un,z:hi,nx:Rn,nz:dn,l:Me,u:jt,dx:Se,dz:He})}if(Mt){let Ot=i.b[lt.n],Bt=Ot?x(Ot):4,se=Math.min(Mt.l*.92,Oi(V.n.length*.36+1.2,2.6,7)),Me=se>4.5?.95:.8,Se=Math.min(3,Bt-.7);for(;vt.some(dn=>Math.hypot(dn[0]-Mt.x,dn[1]-Mt.z)<3&&Math.abs(dn[2]-Se)<.9)&&Se<14;)Se+=1;vt.push([Mt.x,Mt.z,Se]);let He=1e9,Je=-1e9;for(let dn of lt){let jt=r(dn[0],dn[1]);He=Math.min(He,jt),Je=Math.max(Je,jt)}let Rn=Math.max((He+Je)/2+Se,r(Mt.x,Mt.z)+2.5);Ft.push({x:Mt.x,z:Mt.z,far:240,place:V,make:()=>{let dn=new pn,jt=Math.atan2(Mt.nx,Mt.nz),un=new fe(St,Vt);un.scale.set(se,Me,.16),dn.add(un);let hi=new fe(gt,mt(Math.round(Oi(se/Me,2,8)*110),110));hi.scale.set(se*.985,Me*.94,1),hi.position.z=.085,dn.add(hi),dn.rotation.y=jt,dn.position.set(Mt.nx*.1,Rn-r(Mt.x,Mt.z),Mt.nz*.1);let Si=new pn;return Si.add(dn),Si}});continue}}if(X&&Math.hypot(X[0]-V.x,X[1]-V.z)<160){let wt=Math.hypot(V.x-X[0],V.z-X[1])||1,Mt=0,qt=0,Ot=!1;for(let Bt=2.2;Bt<12&&!Ot;Bt+=1)Mt=X[0]+(V.x-X[0])/wt*(X[3]/2+Bt),qt=X[1]+(V.z-X[1])/wt*(X[3]/2+Bt),Ot=C(Mt,qt,-.9)&&!o(Mt,qt);Ot&&Ft.push({x:Mt,z:qt,far:200,place:V,make:()=>{let Bt=new pn,se=mt(560,130);for(let Me of[-1,1]){let Se=new fe(yt,Dt);Se.scale.set(1.3,2.5,1.3),Se.position.set(Math.sin(X[2])*Me,0,Math.cos(X[2])*Me),Bt.add(Se)}for(let Me of[0,Math.PI]){let Se=new fe(gt,se),He=X[2]+Math.PI/2+Me;Se.scale.set(3,.72,1),Se.position.set(Math.sin(He)*.07,2.2,Math.cos(He)*.07),Se.rotation.y=He,Bt.add(Se)}return Bt}})}}function Tt(V,rt){let lt=1e9,X=null;for(let at=0;at<7&&(!X||lt>(at-1)*P);at++)for(let it=-at;it<=at;it++)for(let _t=-at;_t<=at;_t++)if(Math.max(Math.abs(it),Math.abs(_t))===at)for(let dt of nt(V+it*P,rt+_t*P)){if(!dt.w.drive)continue;let mt=dt.bx-dt.ax,wt=dt.bz-dt.az,Mt=Oi(((V-dt.ax)*mt+(rt-dt.az)*wt)/(dt.len*dt.len),0,1),qt=dt.ax+mt*Mt,Ot=dt.az+wt*Mt,Bt=Math.hypot(qt-V,Ot-rt);Bt<lt&&(lt=Bt,X=[qt,Ot,Math.atan2(mt,wt),dt.w.w,dt])}return X}for(let[V,rt]of[[2350,"ברוכים הבאים לקריית שמונה"],[-1750,"ברוכים הבאים לקריית שמונה"]]){let lt=null,X=1e9;for(let at of tt)if(/^(trunk|primary)$/.test(at.k)&&at.drive)for(let it=2;it<at.f.length;it+=2){let _t=Math.abs(at.f[it+1]/10-V)+Math.abs(at.f[it]/10+300)*.1;_t<X&&(X=_t,lt=[at.f[it]/10,at.f[it+1]/10,Math.atan2(at.f[it]-at.f[it-2],at.f[it+1]-at.f[it-1]),at.w])}!lt||X>700||(z.push(lt),Ft.push({x:lt[0],z:lt[1],far:520,make:()=>{let at=new pn,it=lt[2],_t=11,dt=new v,mt=S("#d8cdb4"),wt=S("#2d6b52"),Mt=Math.cos(it),qt=-Math.sin(it),Ot=r(lt[0],lt[1]);for(let Me of[-1,1]){let Se=Mt*_t*Me,He=qt*_t*Me,Je=r(lt[0]+Se,lt[1]+He)-Ot;dt.box(Se,Je-.5,He,1.3,8,1.3,-it,mt,[4,1]),dt.box(Se,Je+7.5,He,1.6,.3,1.6,-it,wt)}dt.box(0,6.1,0,_t*2,1.7,.35,-it,wt);let Bt=new fe(dt.geo(),b);Bt.castShadow=!0,at.add(Bt);let se=E(1400,150,Me=>{Me.fillStyle="#2d6b52",Me.fillRect(0,0,1400,150),Me.fillStyle="#f6efdc",Et(Me,rt,1200,92),Me.fillText(rt,700,80)});for(let Me of[0,Math.PI]){let Se=new fe(gt,se);Se.scale.set(15.5,1.66,1),Se.position.set(Math.sin(it+Me)*.19,6.95,Math.cos(it+Me)*.19),Se.rotation.y=it+Me,at.add(Se)}return at}}))}function Ut(){let V=h.position.x,rt=h.position.z,lt=0;for(let X of Ft){let at=Math.hypot(X.x-V,X.z-rt),it=Ae&&at<X.far;if(it&&!X.g){if(lt>3)continue;lt++,X.g=X.make(),X.g.position.x+=X.x,X.g.position.z+=X.z,X.g.position.y+=r(X.x,X.z),l.add(X.g),d()}X.g&&X.g.visible!==it&&(X.g.visible=it),X.g&&at>1500&&X.place&&(l.remove(X.g),X.g.traverse(_t=>{_t.material?.map&&(_t.material.map.dispose(),_t.material.dispose())}),X.g=null)}}let Wt=Array.from({length:7},()=>{let V=document.createElement("div");return V.className="pin",V.innerHTML="<i></i><b></b><small></small>",je("#labels").append(V),V}),Xt=new Z;function xe(V,rt){je("#banner").classList.contains("on")&&(V=!1),W&&innerWidth<760&&(rt+=120);let lt=innerWidth,X=innerHeight,at=[];if(V&&Ae)for(let dt of f){if(dt.c==="שכונות"||dt.c==="מבנים"||!dt.p)continue;let mt=Math.hypot(dt.x-h.position.x,dt.z-h.position.z),wt=W&&Math.hypot(W.p.x-dt.x,W.p.z-dt.z)<2;if((mt<55||mt>150+dt.p*55)&&!wt||(Xt.set(dt.x,dt.y+2,dt.z).project(c),Xt.z>1||Math.abs(Xt.x)>(innerWidth<760?.74:.93)))continue;let Mt=Math.max(rt+58,(1-Xt.y)*X/2);Mt>X*.62||at.push([wt?1e6:dt.p*160-mt,dt,(Xt.x+1)*lt/2,Mt,mt,wt])}at.sort((dt,mt)=>mt[0]-dt[0]);let it=[],_t=0;for(let[,dt,mt,wt,Mt,qt]of at){if(_t>=(y?3:4))break;let Ot=Math.max(26,dt.n.length*4.1);if(it.some(Se=>Math.abs(Se[0]-mt)<Se[2]+Ot&&Math.abs(Se[1]-wt)<62))continue;it.push([mt,wt,Ot]);let Bt=Wt[_t++],[se,Me]=Am[dt.c]||["","#1f5c4a"];Bt.p!==dt&&(Bt.p=dt,Bt.children[0].textContent=se||dt.n[0],Bt.children[1].textContent=dt.n),Bt.children[0].style.background=qt?"#7a4dff":Me,Bt.children[2].textContent=ae(Mt),Bt.style.opacity=qt?1:Oi((150+dt.p*55-Mt)/60,0,1),Bt.style.transform=`translate(${mt.toFixed(1)}px,${wt.toFixed(1)}px) translate(-50%,-100%)`,Bt.style.display="block"}for(;_t<7;_t++)Wt[_t].style.display="none"}let At=Qu(nm(),.38),_e=y?26:42,ee=y?1.35:.95,Yt=y?900:4200,Te=(()=>{let V=[];for(let X=0;X<3;X++){let at=X*1.047;V.push({at:new Z(0,.19,0),dir:new Z(Math.sin(at),0,Math.cos(at)),nrm:new Z(0,1,0),s:.2,w:.5,tint:1})}let rt=tf(V),lt=rt.attributes.uv;for(let X=0;X<lt.count;X++)lt.setX(X,lt.getX(X)*2);return rt})(),hn=(()=>{let V=[];for(let rt=0;rt<16;rt++){let lt=1-(rt+.5)/16,X=Math.sqrt(1-lt*lt),at=rt*2.4,it=new Z(Math.cos(at)*X,lt,Math.sin(at)*X);V.push({at:it.clone().multiplyScalar(.42).add(new Z(0,.2,0)),dir:it,nrm:it.clone().add(new Z(0,.5,0)),s:.42,roll:rt,tint:.55+lt*.4})}return tf(V)})(),wn=new Bn(Te,At,Yt),Qi=new Bn(hn,Qu(em()),130),bi=new Le,Os=new qe,Ca=new qe,Bs=new Z(0,1,0),ci=new Z,gs=new Z,ho=new Z,cr=new ue;for(let V of[wn,Qi])V.frustumCulled=!1,V.visible=!1,V.receiveShadow=!0,V.setColorAt(0,cr),l.add(V);let hr=i.a.filter(V=>/parking|water|pool|pitch|playground|track/.test(V[0])).map(V=>{let rt=V[2],lt=1e9,X=-1e9,at=1e9,it=-1e9;for(let _t=0;_t<rt.length;_t+=2)lt=Math.min(lt,rt[_t]),X=Math.max(X,rt[_t]),at=Math.min(at,rt[_t+1]),it=Math.max(it,rt[_t+1]);return{r:rt,x0:lt,x1:X,z0:at,z1:it}}),Pa=(V,rt,lt)=>{let X=!1;for(let at=0,it=V.length-2;at<V.length;it=at,at+=2)V[at+1]>lt!=V[it+1]>lt&&rt<(V[it]-V[at])*(lt-V[at+1])/(V[it+1]-V[at+1])+V[at]&&(X=!X);return X},ur=1e9,xs=1e9;function xh(){let V=h.position.x,rt=h.position.z;if(Math.hypot(V-ur,rt-xs)<5)return;ur=V,xs=rt;let lt=hr.filter(mt=>mt.x1/10>V-_e&&mt.x0/10<V+_e&&mt.z1/10>rt-_e&&mt.z0/10<rt+_e),X=0,at=0,it=Math.floor((V-_e)/ee),_t=Math.floor((rt-_e)/ee),dt=Math.ceil(2*_e/ee);for(let mt=it;mt<it+dt;mt++)for(let wt=_t;wt<_t+dt;wt++){let Mt=g(mt*1.37+wt*57.31),qt=g(mt*7.7+wt*3.1),Ot=g(Math.floor(mt/6)*3.3+Math.floor(wt/6)*9.1);if(Mt>.35+Ot*.6)continue;let Bt=(mt+qt)*ee,se=(wt+Mt*1.3%1)*ee,Me=Math.hypot(Bt-V,se-rt);if(Me>_e||!C(Bt,se,.12)||o(Bt,se)||k(Bt,se)||lt.some(Je=>Pa(Je.r,Bt*10,se*10)))continue;let Se=Math.min(1,(_e-Me)/9),He=r(Bt,se);if(qt>.986&&at<130&&C(Bt,se,.6)){let Je=(.8+Mt*1.6)*Se;Qi.setMatrixAt(at,bi.compose(ci.set(Bt,He-.1,se),Os.setFromAxisAngle(Bs,Mt*6),gs.set(Je*(.8+Mt*.7),Je*(.55+qt*Mt*.5),Je*(1.3-Mt*.5)))),Qi.setColorAt(at++,cr.setHSL(.16+Mt*.1,.22,.55+Mt*.2))}else if(X<Yt){let Je=(.32+qt*qt*.7)*Se,Rn=Ot;wn.setMatrixAt(X,bi.compose(ci.set(Bt,He-.04,se),Os.setFromAxisAngle(Bs,Mt*9),gs.set(Je,Je*(.55+Rn*.6),Je))),wn.setColorAt(X++,cr.setHSL(.065+Rn*.08+qt*.03,.3-Rn*.1,.2+Mt*.15))}}wn.count=X,Qi.count=at;for(let mt of[wn,Qi])mt.instanceMatrix.needsUpdate=!0,mt.instanceColor.needsUpdate=!0}let fr=y?8:14,ts=new Bn(M,m,fr),Ia=new zn(2.7,5.4);Ia.rotateX(-Math.PI/2);let zs=new Bn(Ia,new Tn({map:Qr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),fr);for(let V of[ts,zs])V.frustumCulled=!1,V.visible=!1,l.add(V);let _h=["#f2f2ef","#d9dbdc","#9fa5aa","#44494e","#1d2124","#9b3328","#2d4f77","#c9b99c"].map(S),_s=Array.from({length:fr},(V,rt)=>(ts.setColorAt(rt,_h[rt*5%8]),{on:!1}));function A(V,rt){let lt=h.position.x,X=h.position.z;for(let at=0;at<14;at++){let it=Math.random()*6.283,_t=(rt?45:110)+Math.random()*130,dt=nt(lt+Math.sin(it)*_t,X+Math.cos(it)*_t).filter(Mt=>Mt.w.drive&&Mt.w.k!=="service"&&Mt.len>6);if(!dt.length)continue;let mt=dt[Math.random()*dt.length|0],wt=!mt.w.one&&Math.random()<.5;if(Object.assign(V,{on:!0,a:wt?mt.b:mt.a,b:wt?mt.a:mt.b,d:Math.random()*mt.len,w:mt.w,v:7,h:null,one:mt.w.one}),et(V,1),_s.some(Mt=>Mt!==V&&Mt.on&&Math.hypot(Mt.x-V.x,Mt.z-V.z)<14)||Math.hypot(V.x-lt,V.z-X)<30){V.on=!1;continue}return}V.on=!1}function et(V,rt){let lt=R[V.b]-R[V.a],X=N[V.b]-N[V.a],at=Math.hypot(lt,X)||1,it=V.one?0:Math.min(2,V.w.w*.2),_t=R[V.a]+lt/at*V.d-X/at*it,dt=N[V.a]+X/at*V.d+lt/at*it,mt=Math.atan2(lt,X);V.h===null?(V.x=_t,V.z=dt,V.h=mt):(V.x+=(_t-V.x)*rt,V.z+=(dt-V.z)*rt,V.h+=eo(mt-V.h)*rt)}function pt(V){let rt=h.position.x,lt=h.position.z;_s.forEach((X,at)=>{if(X.on&&Math.hypot(X.x-rt,X.z-lt)>290&&(X.on=!1),!X.on&&Math.random()<.08&&A(X),!X.on){bi.makeScale(0,0,0),ts.setMatrixAt(at,bi),zs.setMatrixAt(at,bi);return}let it=Jc(X.w.k)/3.6*.72,_t=Math.sin(X.h),dt=Math.cos(X.h),mt=(qt,Ot)=>{let Bt=qt-X.x,se=Ot-X.z,Me=Bt*_t+se*dt,Se=Math.abs(Bt*dt-se*_t);Me>0&&Me<6+X.v*1.5&&Se<1.9&&(it=Math.min(it,Math.max(0,(Me-6.2)*.8)))};mt(rt,lt);for(let qt of _s)qt!==X&&qt.on&&mt(qt.x,qt.z);let wt=Math.hypot(R[X.b]-R[X.a],N[X.b]-N[X.a]);if(X.next===void 0||X.next.from!==X.b){let qt=I[X.b].filter(Bt=>Bt.to!==X.a&&Bt.w.k!=="service"),Ot=qt.length?qt[Math.random()*qt.length|0]:null;X.next={from:X.b,e:Ot,a:Ot?Math.abs(eo(Math.atan2(R[Ot.to]-R[X.b],N[Ot.to]-N[X.b])-Math.atan2(R[X.b]-R[X.a],N[X.b]-N[X.a]))):3}}if(X.next.a>.5&&(it=Math.min(it,4+Math.max(0,wt-X.d)*.35)),X.v+=Oi(it-X.v,-9*V,2.6*V),X.d+=X.v*V,X.d>=wt){let qt=X.next.e;qt?(X.d-=wt,X.a=X.b,X.b=qt.to,X.w=qt.w,X.one=qt.w.one):X.on=!1}et(X,1-Math.exp(-V*(3+X.v*.35)));let Mt=r(X.x,X.z);ho.set(r(X.x-1.5,X.z)-r(X.x+1.5,X.z),3,r(X.x,X.z-1.5)-r(X.x,X.z+1.5)).normalize(),Os.setFromUnitVectors(Bs,ho).multiply(Ca.setFromAxisAngle(Bs,X.h)),ts.setMatrixAt(at,bi.compose(ci.set(X.x,Mt+.19,X.z),Os,gs.set(1,.97+at%4*.06,1))),zs.setMatrixAt(at,bi.compose(ci.set(X.x,Mt+.22,X.z),Os,gs.set(1,1,1)))}),ts.instanceMatrix.needsUpdate=zs.instanceMatrix.needsUpdate=!0}let ot={x:0,y:0,gas:0,brake:0,touch:!1},ft=je("#zone"),kt=je("#stick"),te=je("#stick i"),Ht=null,Zt=0,le=0,me=56;ft.addEventListener("pointerdown",V=>{V.preventDefault(),Ht=V.pointerId;try{ft.setPointerCapture(Ht)}catch{}let rt=ft.getBoundingClientRect();Zt=Oi(V.clientX,rt.left+70,rt.right-60),le=Oi(V.clientY,rt.top+60,rt.bottom-64),kt.style.left=Zt-rt.left+"px",kt.style.top=le-rt.top+"px",kt.classList.add("on"),De(V)});let De=V=>{if(V.pointerId!==Ht)return;let rt=(V.clientX-Zt)/me,lt=(le-V.clientY)/me,X=Math.hypot(rt,lt);X>1&&(rt/=X,lt/=X),te.style.transform=`translate(${rt*me}px,${-lt*me}px)`;let at=(it,_t)=>Math.abs(it)<_t?0:(it-Math.sign(it)*_t)/(1-_t);ot.x=Math.sign(rt)*Math.pow(Math.abs(at(rt,.1)),1.35),ot.y=at(lt,.18),ot.touch=!0,d()},ie=V=>{V.pointerId===Ht&&(Ht=null,ot.x=ot.y=0,te.style.transform="",kt.classList.remove("on"),kt.style.left=kt.style.top="",d())};ft.addEventListener("pointermove",De);for(let V of["pointerup","pointercancel"])ft.addEventListener(V,ie);for(let[V,rt]of[["#gas","gas"],["#brk","brake"]]){let lt=je(V),X=at=>it=>{if(it.preventDefault(),at)try{lt.setPointerCapture(it.pointerId)}catch{}ot[rt]=at,lt.classList.toggle("on",!!at),ot.touch=!0,d()};lt.addEventListener("pointerdown",X(1));for(let at of["pointerup","pointercancel"])lt.addEventListener(at,X(0))}for(let V of["contextmenu","touchstart"])for(let rt of[ft,je("#gas"),je("#brk")])rt.addEventListener(V,lt=>lt.preventDefault(),{passive:!1});let Ae=!1,sn=0,Xe=0,ke=null,mn="",ne=f.filter(V=>V.c==="שכונות"&&!/^קרי?ית שמונה$/.test(V.n));function An(V,rt,lt){K.value=lt/1400%1;let X=h.position.x,at=h.position.z,it=st();if(pt(V),xh(),W){let _t=W,dt=1e9,mt=_t.i,wt=0;for(let Mt=Math.max(1,_t.i-2);Mt<Math.min(_t.P.length,_t.i+14);Mt++){let[qt,Ot]=_t.P[Mt-1],[Bt,se]=_t.P[Mt],Me=Bt-qt,Se=se-Ot,He=Me*Me+Se*Se,Je=He?Oi(((X-qt)*Me+(at-Ot)*Se)/He,0,1):0,Rn=Math.hypot(qt+Me*Je-X,Ot+Se*Je-at);Rn<dt&&(dt=Rn,mt=Mt,wt=Je)}if(_t.i=mt,_t.s=_t.S[mt-1]+(_t.S[mt]-_t.S[mt-1])*wt,_t.off=dt>20?_t.off+V:0,_t.off>1.3){let Mt=_t.p;Y(Mt,!0),W&&xt("מחשב מסלול מחדש")}else _t.len-_t.s<18&&Math.abs(rt)<14&&(It("הגעתם",_t.p.n),xt(`הגעתם אל ${_t.p.n}`),Y(null))}if(lt-sn>110&&(sn=lt,he(it),Rt()),lt-Xe>350){Xe=lt,Ut();let _t=D(X,at,it),dt=_t&&_t.d<_t.s.w.w/2+4?_t.s.w:null,mt=dt?dt.name||(dt.ref?"כביש "+dt.ref:dt.k==="service"?"דרך שירות":"רחוב ללא שם"):"מחוץ לכביש";mt!==ke&&(ke=mt,je("#street").textContent=mt);let wt=dt?Jc(dt.k):0;je("#limit").textContent=wt||"–",je("#gauge").classList.toggle("over",!!wt&&Math.abs(rt)*3.6>wt+8);let Mt=null,qt=420;for(let Ot of ne){let Bt=Math.hypot(Ot.x-X,Ot.z-at);Bt<qt&&(qt=Bt,Mt=Ot.n)}Mt&&Mt!==mn&&(mn=Mt,It("נכנסים אל",Mt));for(let Ot of zt)if(!Ct[Ot.n]&&Math.hypot(Ot.p.x-X,Ot.p.z-at)<95){Ct[Ot.n]=1;try{localStorage.setItem("ks-stops",JSON.stringify(Ct))}catch{}let Bt=zt.length-de().length;It(Bt===zt.length?"השלמתם את המסע בעיר!":`תחנה ${Bt} מתוך ${zt.length} במסע בעיר`,Ot.n),navigator.vibrate?.(60),Rt()}}}function Oe(V){Ae=V;for(let rt of[wn,Qi,ts,zs])rt.visible=V;if(q&&(q.visible=V),V)ur=1e9,mn="",_s.forEach(rt=>{rt.on=!1,A(rt,!0)}),Rt();else{Ut();for(let rt of Wt)rt.style.display="none";G(),ot.x=ot.y=ot.gas=ot.brake=0}}return{input:ot,road:D,clear:C,step:An,set:Oe,setDest:Y,drawPins:xe,signs:Ut,jobs:Ft,stops:zt,T_:_s,gates:z,get route(){return W}}}var je,Oi,eo,Jy,Jc,Am,jy,Cm=ui(()=>{vi();ir();je=i=>document.querySelector(i),Oi=(i,t,e)=>Math.max(t,Math.min(e,i)),eo=i=>Math.atan2(Math.sin(i),Math.cos(i)),Jy={trunk:80,trunk_link:60,primary:70,primary_link:50,living_street:20,service:30},Jc=i=>Jy[i]||50,Am={אוכל:["🍴","#c8472f"],קניות:["🛍️","#b0417e"],בריאות:["✚","#1f8f5c"],חינוך:["🎓","#2a64b8"],דת:["","#7a5a2e"],דלק:["⛽","#c77a12"],"שירותי ציבור":["🏛️","#33557a"],"תיירות וטבע":["⛰️","#7a4a22"],"פארקים וספורט":["🌳","#3c7a35"],תעשייה:["🏭","#5d6670"],מבנים:["🏢","#5d6670"],שכונות:["🏘️","#1f5c4a"]},jy=[[/תחנה מרכזית/,"התחנה המרכזית"],[/עיריית/,"העירייה"],[/היכל התרבות/,"היכל התרבות"],[/טגארט/,"מצודת טגארט"],[/שוק עירוני/,"השוק העירוני"],[/רכבל|מצוק רמים-אתר/,"הרכבל"],[/לתולדות העיר/,"המוזיאון לתולדות העיר"],[/האריה השואג/,"האריה השואג"]]});var XM=o0(()=>{vi();Kp();um();ir();gm();bm();Em();Tm();Cm();var Pe=window.KS,be=Pe.grid,en=be.cs,Ki=be.seg,Pn=be.nx,li=be.ny,Qt=i=>document.querySelector(i),wf=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Int16Array(e.buffer)},Ke=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},Qy=wf(Pe.h),uh=Pn*Ki+1,Tf=li*Ki+1,ps=en/Ki,fs=(i,t)=>Qy[t*uh+i]/20;function we(i,t){let e=(i-be.x)/ps,n=(t-be.z)/ps;e=Math.max(0,Math.min(uh-1.001,e)),n=Math.max(0,Math.min(Tf-1.001,n));let s=e|0,r=n|0;e-=s,n-=r;let o=fs(s+1,r),a=fs(s,r+1);if(e+n<=1){let c=fs(s,r);return c+(o-c)*e+(a-c)*n}let l=fs(s+1,r+1);return l+(a-l)*(1-e)+(o-l)*(1-n)}var xn=new Bc({antialias:!0,stencil:!0,powerPreference:"high-performance"});xn.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.6:1.25));xn.shadowMap.enabled=!0;xn.shadowMap.type=js;xn.shadowMap.autoUpdate=!1;xn.toneMapping=qn;Qt("#stage").appendChild(xn.domElement);var nn=new Ur,pe=new On(50,1,2,6e4);nn.fog=new Ro(13228258,9e3,34e3);var ih=new Wo(14674677,9078386,1.75),ai=new Yo(16773596,2.5);ai.castShadow=!0;ai.shadow.mapSize.set(...matchMedia("(pointer:coarse)").matches?[1024,1024]:[2048,2048]);ai.shadow.bias=-6e-4;ai.shadow.normalBias=.6;nn.add(ih,ai,ai.target);var gf={night:ce.night},sh=4,fn=(i=3)=>{sh=Math.max(sh,i)},ga=jp(),Af=new fe(new Li(5e4,24,14),ga);Af.frustumCulled=!1;nn.add(Af);var fh=(i,t)=>new Promise((e,n)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=n,s.src=i}),ds;async function tM(){let i=Pe.hz,t=wf(i.h),e=i.n+1,n=new Float32Array(e*e*3),s=new Float32Array(e*e*2),r=[],o=be.x+Pn*en,a=be.z+li*en,l=2*i.b/i.n;for(let p=0;p<e;p++)for(let _=0;_<e;_++){let g=p*e+_,x=-i.b+_*l,y=-i.b+p*l,b=t[g]/10;x>be.x-10&&x<o+10&&y>be.z-10&&y<a+10&&(b=we(x,y)-70),n.set([x,b,y],g*3),s.set([_/i.n,1-p/i.n],g*2),_<i.n&&p<i.n&&r.push(g,g+e,g+1,g+1,g+e,g+e+1)}let c=new Ne;c.setAttribute("position",new an(n,3)),c.setAttribute("uv",new an(s,2)),c.setIndex(r),c.computeVertexNormals();let h=new vn(await fh(i.img));h.colorSpace=Ze,h.needsUpdate=!0,nn.add(new fe(c,new $e({map:h})));let f=[],u=(p,_,g,x)=>{let y=we(p,_),b=we(g,x);f.push(p,y,_,p,y-220,_,g,b,x,g,b,x,p,y-220,_,g,b-220,x)};for(let p=0;p<uh-1;p++){let _=be.x+p*ps,g=_+ps;u(_,be.z,g,be.z),u(_,a,g,a)}for(let p=0;p<Tf-1;p++){let _=be.z+p*ps,g=_+ps;u(be.x,_,be.x,g),u(o,_,o,g)}let d=new Ne;d.setAttribute("position",new re(f,3)),d.computeVertexNormals(),nn.add(new fe(d,new $e({color:7829594,side:Ye})))}var Vn=[],eM=(i,t)=>Vn[t*Pn+i],dh=(i,t)=>eM(Math.max(0,Math.min(Pn-1,Math.floor((i-be.x)/en))),Math.max(0,Math.min(li-1,Math.floor((t-be.z)/en)))),so=4,ao=en/so,or=[],rh=(i,t)=>or[Math.max(0,Math.min(li*so-1,Math.floor((t-be.z)/ao)))*Pn*so+Math.max(0,Math.min(Pn*so-1,Math.floor((i-be.x)/ao)))];for(let i=0;i<li*so;i++)for(let t=0;t<Pn*so;t++){let e=be.x+(t+.5)*ao,n=be.z+(i+.5)*ao,s=new pn;nn.add(s),or.push({x:e,z:n,y:we(e,n),id:or.length,group:s,near:[],lit:[],tr:[]})}function nM(){let i=[],t=Ki+1;for(let n=0;n<Ki;n++)for(let s=0;s<Ki;s++){let r=n*t+s;i.push(r,r+t,r+1,r+1,r+t,r+t+1)}let e=(n,s)=>{let r=fs(Math.max(0,n-1),s),o=fs(Math.min(uh-1,n+1),s),a=fs(n,Math.max(0,s-1)),l=fs(n,Math.min(Tf-1,s+1)),c=[r-o,2*ps,a-l],h=Math.hypot(...c);return c.map(f=>f/h)};for(let n=0;n<li;n++)for(let s=0;s<Pn;s++){let r=[],o=[],a=[];for(let d=0;d<t;d++)for(let p=0;p<t;p++){let _=s*Ki+p,g=n*Ki+d;r.push(be.x+_*ps,fs(_,g),be.z+g*ps),o.push(p/Ki,1-d/Ki),a.push(...e(_,g))}let l=new Ne;l.setAttribute("position",new re(r,3)),l.setAttribute("uv",new re(o,2)),l.setAttribute("normal",new re(a,3)),l.setIndex(i);let c=Qp(),h=tm(),f=new fe(l,c);f.receiveShadow=!0,nn.add(f);let u={i:s,j:n,x:be.x+(s+.5)*en,z:be.z+(n+.5)*en,mesh:f,mat:c,rmat:h,lvl:0,want:0,group:new pn,trees:null,near:[],lit:[],id:n*Pn+s};u.y=we(u.x,u.z),nn.add(u.group),Vn.push(u),Qc(u,xf(u,128),0)}}function Qc(i,t,e){let n=new ni(t);n.colorSpace=Ze,n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=Yn;let s=i.mat.map;i.mat.map=i.rmat.map=n,i.mat.needsUpdate=i.rmat.needsUpdate=!s,s&&s.dispose(),i.lvl=e,fn()}var Mi="sat",Pm=!1,Rf=!1,Fs=matchMedia("(pointer:coarse)").matches;function xf(i,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=ds.width/Pn,r=ds.height/li;return n.imageSmoothingQuality="high",n.drawImage(ds,i.i*s,i.j*r,s,r,0,0,t,t),e}var Wm={forest:"#5d7340",wood:"#5d7340",scrub:"#7f8450",orchard:"#7d8a4c",farmland:"#a8935f",meadow:"#8f9455",grass:"#6d8a3e",park:"#66873c",recreation_ground:"#66873c",pitch:"#4f8038",track:"#a2563c",playground:"#b98d58",cemetery:"#a49c80",water:"#3f6f80",swimming_pool:"#4aa3c0",parking:"#77756f",industrial:"#98928a",retail:"#9b958b",residential:"#99885f",heath:"#8f8550"},Mw=Object.keys(Wm),Im=i=>({residential:0,industrial:1,retail:1,heath:1,farmland:1,meadow:1,forest:2,wood:2,scrub:2,orchard:2,park:3,recreation_ground:3,cemetery:3,grass:4,parking:5,pitch:6,track:5,playground:6,water:7,swimming_pool:8})[i]??0,Lm;function iM(i,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=t/en,r=be.x+i.i*en,o=be.z+i.j*en;n.imageSmoothingQuality="high",n.drawImage(ds,i.i*ds.width/Pn,i.j*ds.height/li,ds.width/Pn,ds.height/li,0,0,t,t),n.globalAlpha=.38,n.fillStyle="#958a5c",n.fillRect(0,0,t,t),Lm??=Pe.a.map(a=>{let l=1e9,c=-1e9,h=1e9,f=-1e9;for(let u=0;u<a[2].length;u+=2)l=Math.min(l,a[2][u]),c=Math.max(c,a[2][u]),h=Math.min(h,a[2][u+1]),f=Math.max(f,a[2][u+1]);return{a,x0:l/10,x1:c/10,z0:h/10,z1:f/10}}).sort((a,l)=>Im(a.a[0])-Im(l.a[0]));for(let{a,x0:l,x1:c,z0:h,z1:f}of Lm)if(!(c<r||l>r+en||f<o||h>o+en)){n.beginPath();for(let u of[a[2],...a[3]]){for(let d=0;d<u.length;d+=2)n[d?"lineTo":"moveTo"]((u[d]/10-r)*s,(u[d+1]/10-o)*s);n.closePath()}n.globalAlpha=/pitch|water|pool|parking|play|track/.test(a[0])?1:.62,n.fillStyle=Wm[a[0]],n.fill("evenodd"),a[0]==="pitch"&&(n.strokeStyle="#eef3e6",n.lineWidth=.3*s,n.stroke())}return e}var Xm=(i,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${i}/${e}/${t}`,ya=0,qm=0;async function sM(i,t){i.busy=!0,ya++;let e=Mi;try{if(e==="map"){Qc(i,iM(i,[256,512,1024,2048][t]),t);return}if(Rf){Qc(i,xf(i,512),t);return}let n=t,s=1<<n,r=xf(i,256*s),o=r.getContext("2d"),a=0;if(await Promise.all(Array.from({length:s*s},async(l,c)=>{let h=c%s,f=c/s|0;try{o.drawImage(await fh(Xm(15+n,(be.tx+i.i)*s+h,(be.ty+i.j)*s+f),!0),h*256,f*256),a++}catch{qm++}})),e!==Mi)return;a?(Pm=!1,Qc(i,r,t)):(Pm=!0,i.retry=performance.now()+2e4,co("אין חיבור לצילום המפורט. מוצג צילום Sentinel-2 ברזולוציה של 10 מטר."))}finally{i.busy=!1,ya--}}function rM(){if(ya>=6)return;let i=Sa(),t=[];for(let e of Vn){let n=Math.max(0,Math.abs(pe.position.x-e.x)-en/2),s=Math.max(0,Math.abs(pe.position.z-e.z)-en/2),r=Math.hypot(n,s,Math.max(0,pe.position.y-e.y)),o=Math.hypot(i.x-e.x,i.z-e.z),a=e.lvl?r<(Fs?60:900)?3:r<(Fs?1500:2600)?2:1:1;!e.busy&&!(e.retry>performance.now())&&(e.lvl<a||e.lvl===3&&r>(Fs?500:2200)||e.m!==Mi)&&t.push([r+o*.5+(e.lvl?5e3:0),e,a])}t.sort((e,n)=>e[0]-n[0]);for(let[,e,n]of t.slice(0,6-ya))e.m=Mi,sM(e,n)}var Hn=new $e({vertexColors:!0,side:Ye});Hn.customProgramCacheKey=()=>"ks-wall"+!!ce.fc.value;Hn.onBeforeCompile=i=>{yi(i),fa(i),ua(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
vec3 col=diffuseColor.rgb*(st<2.5||st>8.5?1.38:1.);bool win=st<2.5||st>4.5&&st<5.5||st>9.5,clad=(st>.5&&st<2.5||st>4.5&&st<5.5||st>11.5||st>9.5&&st<10.5)&&b1>.66||st>8.5&&st<9.5&&vS.y>199.;
float ly=st>3.5&&st<4.5?9.:clad||st>2.5&&st<3.5?4.:3.;vec2 tuv=wp/(ly>8.?2.7:ly>3.5?3.:2.3);vec3 t=tx(tuv,ly);vec2 tnn=tn(tuv,ly);
if(st>5.5&&st<7.5)t=vec3(1.);if(!vert&&st>8.5)t=tx(wp/2.2,6.);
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
diffuseColor.rgb=col;if(st<8.5||win||vert)nb_=normalize(N+(T*tnn.x+Bt*tnn.y)*mix(.25,.95,nr)*(1.-far));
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
reflectedLight.directDiffuse+=uSunC*spk*min(1.,reflectedLight.directDiffuse.g*4.);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gl0;`)};var Gn=class{constructor(){this.p=[],this.c=[],this.w=[],this.s=[]}tri(t,e,n,s,r,o){this.p.push(...t,...e,...n);for(let a=0;a<3;a++)this.c.push(s.r,s.g,s.b),this.w.push(...r[a]),this.s.push(...o)}quad(t,e,n,s,r,o,a,l,c,h){this.tri(t,e,n,r,[[o,a],[l,a],[l,c]],h),this.tri(t,n,s,r,[[o,a],[l,c],[o,c]],h)}box(t,e,n,s,r,o,a,l,c=[9,0]){let h=Math.cos(a),f=Math.sin(a),u=(p,_,g)=>[t+p*h*s/2-g*f*o/2,e+_*r,n+p*f*s/2+g*h*o/2],d=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let p=0;p<4;p++){let[_,g]=d[p],[x,y]=d[(p+1)%4];this.quad(u(_,0,g),u(x,0,y),u(x,1,y),u(_,1,g),l,0,0,1,1,c)}this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),l,0,0,1,1,c)}geo(){let t=new Ne;return t.setAttribute("position",new re(this.p,3)),t.setAttribute("color",new re(this.c,3)),t.setAttribute("wuv",new re(this.w,2)),t.setAttribute("wst",new re(this.s,2)),t.computeVertexNormals(),t}},tn=i=>new ue(i),xa={house:["#ece3d0","#e6d7bb","#f1ece0","#dcc9a8","#e9dccb"],apt:["#e9e2d2","#dcd0b8","#f1ede3","#d3cbbb","#e6d3b3","#d9d8d2","#eadfd0","#dfc7a6"],pub:["#e2d9c8","#d4c8b2","#e9e4da","#c9c2b4"],ind:["#d5d6d2","#c2c8c8","#dedbd0","#b9bfbd"],shed:["#bfc3bf","#a9b0ac","#cbc9c0"],hut:["#cfc6b3","#bdb6a6"]},ro={tile:["#d07a55","#c46a48","#d98a63","#b86a50","#cc7750"],flat:["#b9b4a8","#a7a298","#c9c5bb","#96928a"],metal:["#a4abae","#c3c6c4","#8f979b"]};for(let i in ro)ro[i]=ro[i].map(t=>new ue(t));for(let i in xa)xa[i]=xa[i].map(tn);var oM={house:0,apt:1,pub:2,ind:3,shed:3,hut:9},oh=tn("#eef0ee"),aM=tn("#27323c"),Ym=tn("#a8a69e"),io=new Map,Zm=0,_f=[],ar=[],ji=i=>i[4][0]+"_"+i[4][1],Wn={};try{Wn=JSON.parse(localStorage.getItem("ks-floors")||"{}")}catch{}var $m={580998228:[5,"#dbc6b2"],98094028:[5,"#cdbd9f"],838936530:[4,"#cda878"],581857754:[2,"#e8c5a0"],8923973:[4,"#ead6a4"]},ah=i=>Math.max(1,Math.round((i[1]-.6)/3.05)),lh=i=>Wn[ji(i)]?Wn[ji(i)]*3.05+.6:i[1],ch=new Set,bw=tn("#a83227"),lM=["#a83227","#c98a2b","#2f5f86","#3f6e4c"].map(tn),Dm=tn("#b9b1a2");function cM(){Vn.forEach(()=>ar.push([])),Pe.b.forEach((i,t)=>{let e=i[4],n=0,s=0;for(let h=0;h<e.length;h+=2)n+=e[h],s+=e[h+1];if(n/=e.length*5,s/=e.length*5,n<be.x||s<be.z||n>be.x+Pn*en||s>be.z+li*en||rm.some(h=>Math.hypot(h[0]-n,h[1]-s)<3.5))return;Zm++,ar[dh(n,s).id].push(t);let r=[],o=1e9,a=-1e9,l=1e9,c=-1e9;for(let h=0;h<e.length;h+=2){let f=e[h]/10,u=e[h+1]/10;r.push([f,u]),o=Math.min(o,f),a=Math.max(a,f),l=Math.min(l,u),c=Math.max(c,u)}r.n=t;for(let h=Math.floor(o/30);h<=a/30;h++)for(let f=Math.floor(l/30);f<=c/30;f++){let u=h+","+f;io.has(u)||io.set(u,[]),io.get(u).push(r)}});for(let i of Pe.pl)if(/קניות|אוכל/.test(i[1])){let t=Nn(i[2],i[3],!0);if(t<0){let e=14;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++)for(let r of io.get(Math.floor(i[2]/30)+n+","+(Math.floor(i[3]/30)+s))||[])for(let[o,a]of r){let l=Math.hypot(o-i[2],a-i[3]);l<e&&(e=l,t=r.n)}}t>=0&&/apt|pub|ind/.test(Pe.b[t][0])&&!$m[Pe.b[t][6]]&&ch.add(t)}ch.add(Pe.b.findIndex(i=>i[6]===580998191)),Vn.forEach(i=>ph(i,!0))}function ph(i,t){let e=new Gn,n={p:[],c:[]},s={p:[],uv:[],c:[]},r=new Map,o=(l,c,h,f)=>{let u=rh(c,h),d=r.get(u);d||r.set(u,d={b:[],a:[]}),d[l].push(f)};ar[i.id].forEach(l=>{let c=Pe.b[l],[h,,,f,u,d]=c,p=c[6]===581857754?6.4:qc[c[6]]?.[2]??lh(c),_=qc[c[6]]||$m[c[6]],g=[];for(let U=0;U<u.length;U+=2)g.push([u[U]/10,u[U+1]/10]);let x=0,y=0,b=1e9,v=-1e9;for(let[U,K]of g){x+=U,y+=K;let q=we(U,K);b=Math.min(b,q),v=Math.max(v,q)}x/=g.length,y/=g.length;let S=Ke(l),M=_?tn(_[1]):xa[h][S*97%xa[h].length|0],m=ch.has(l),w=[_?_[0]:m?12:oM[h],_?.[3]??S*50],L=h==="apt"&&Ke(l+.77)<.45,P=b+(v-b)*(ch.has(l)?.1:.5),H=P+p;if(nf.has(c[6])){t&&f&&_f.push([x,y,H]);return}let $=Math.max(1,Math.round(p/(h==="ind"||h==="shed"?4.5:3.05))),R=Math.abs(qi.area(g.map(U=>new Gt(...U)))),N=g.length===4,I=h==="house"&&N&&R>70&&Ke(l+.3)<.8,z=!I&&h!=="shed"&&h!=="hut"?.7:0,Q=H+z,tt=p/$,nt=Math.sign(qi.area(g.map(U=>new Gt(...U)))),D=I?ro.tile:h==="ind"||h==="shed"?ro.metal:ro.flat,O=D[S*131%D.length|0],k=!_&&(h==="apt"||h==="house"),C=(U,K)=>{for(let q=0;q<U.length;q++){let G=U[q],Y=U[(q+1)%U.length];K&&([G,Y]=[Y,G]);let ut=Math.hypot(Y[0]-G[0],Y[1]-G[1]);if(ut<.15)continue;let ht=ut<2?0:Math.max(1,Math.round(ut/3.3)),st=ut<2?[9,0]:[w[0]+Math.min(.49,ut/ht/20),w[1]+q];e.quad([G[0],b-1.5,G[1]],[Y[0],b-1.5,Y[1]],[Y[0],P,Y[1]],[G[0],P,G[1]],M,0,0,ut,P-b+1.5,[w[0]===4?4:9,0]);let bt=(Y[1]-G[1])/ut*nt,Lt=-(Y[0]-G[0])/ut*nt;if(!K&&ut>1){let Nt=Math.ceil(ut/6);for(let xt=0;xt<Nt;xt++){let Ct=Rt=>[G[0]+(Y[0]-G[0])*Rt,G[1]+(Y[1]-G[1])*Rt],zt=Ct(xt/Nt),de=Ct((xt+1)/Nt),ve=1.35,ae=(Rt,Kt,It)=>{n.p.push(Rt,Math.max(we(Rt,Kt),0)+.045,Kt),n.c.push(0,0,0,It)},j=[zt[0]+bt*ve,zt[1]+Lt*ve],oe=[de[0]+bt*ve,de[1]+Lt*ve];ae(...zt,.5),ae(...de,.5),ae(...oe,0),ae(...zt,.5),ae(...oe,0),ae(...j,0)}}if(m&&c[6]!==580998185&&ut>6&&Ke(l+q*3.1)<.55){let Nt=P+2.62,xt=lM[Ke(l+q)*4|0],Ct=1.5,zt=0;for(;zt<ut-3;){let de=Math.min(3.2+Ke(zt+l)*3,ut-zt),ve=zt/ut,ae=(zt+de-.3)/ut,j=[G[0]+(Y[0]-G[0])*ve,G[1]+(Y[1]-G[1])*ve],oe=[G[0]+(Y[0]-G[0])*ae,G[1]+(Y[1]-G[1])*ae];if(Ke(l+zt)<.75&&!Nn(j[0]+bt*2,j[1]+Lt*2)){let Rt=[j[0]+bt*Ct,Nt-.55,j[1]+Lt*Ct],Kt=[oe[0]+bt*Ct,Nt-.55,oe[1]+Lt*Ct];e.quad([j[0],Nt,j[1]],[oe[0],Nt,oe[1]],Kt,Rt,xt,0,0,1,1,[9,0]),e.quad(Rt,Kt,[Kt[0],Nt-.8,Kt[2]],[Rt[0],Nt-.8,Rt[2]],xt,0,0,1,1,[9,0])}zt+=de}}if(w[0]===4)e.quad([G[0],P,G[1]],[Y[0],P,Y[1]],[Y[0],H,Y[1]],[G[0],H,G[1]],M,0,0,ut,p,st);else if(k&&ht){let Nt=(Y[1]-G[1])/ut*nt,xt=-(Y[0]-G[0])/ut*nt,Ct=Math.atan2(Nt,xt),zt=ut/ht,de=0,ve=(ae,j,oe)=>{oe+=Math.min(.49,zt/20);let Rt=Ie=>[G[0]+(Y[0]-G[0])*Ie/ht,G[1]+(Y[1]-G[1])*Ie/ht],Kt=Rt(ae),It=Rt(j);e.quad([Kt[0],P,Kt[1]],[It[0],P,It[1]],[It[0],H,It[1]],[Kt[0],H,Kt[1]],M,ae,0,j,$-.001,[oe,st[1]])};for(let ae=0;ae<ht;ae++){let j=(ae+.5)/ht,oe=G[0]+(Y[0]-G[0])*j,Rt=G[1]+(Y[1]-G[1])*j,Kt=Ke(l*3.7+q*11.3+ae*1.9);if(h==="apt"&&ut>6&&Kt>.62&&!Nn(oe+Nt*1.7,Rt+xt*1.7))if(de<ae&&ve(de,ae,w[0]),ve(ae,ae+1,10),de=ae+1,L&&$>1){let Ie=zt*.49,Pt=(Y[0]-G[0])/ut,he=(Y[1]-G[1])/ut,B=1.25,E=P+tt,ct=(gt,Dt)=>[oe+Pt*Ie*gt+Nt*Dt,Rt+he*Ie*gt+xt*Dt],Et=[ct(-1,0),ct(-1,B),ct(1,B),ct(1,0)];e.quad([Et[1][0],E,Et[1][1]],[Et[2][0],E,Et[2][1]],[Et[2][0],H,Et[2][1]],[Et[1][0],H,Et[1][1]],M,0,1,1,$-.001,[11+Math.min(.49,zt/20),st[1]]);for(let[gt,Dt]of[[Et[0],Et[1]],[Et[2],Et[3]]])e.quad([gt[0],E,gt[1]],[Dt[0],E,Dt[1]],[Dt[0],H,Dt[1]],[gt[0],H,gt[1]],M,0,0,1,1,[9,0]);for(let gt of[E,H])e.quad([Et[0][0],gt,Et[0][1]],[Et[1][0],gt,Et[1][1]],[Et[2][0],gt,Et[2][1]],[Et[3][0],gt,Et[3][1]],Dm,0,0,1,1,[9,0]);for(let gt=1;gt<$;gt++)e.box(oe+Nt*(B/2+.03),P+gt*tt-.06,Rt+xt*(B/2+.03),zt*1.02,.13,B+.1,Math.atan2(he,Pt),Dm)}else for(let Ie=1;Ie<$;Ie++)o("b",oe,Rt,[oe,P+Ie*tt,Rt,Ct,zt*.96,Ke(l)*4|0]);else for(let Ie=0;Ie<$;Ie++)Ke(l+q*5.1+ae*2.3+Ie*9.7)<(h==="apt"?.2:.1)&&!Nn(oe+Nt*.6,Rt+xt*.6)&&o("a",oe,Rt,[oe+(Y[0]-G[0])/ut*zt*.36,P+Ie*tt+.35,Rt+(Y[1]-G[1])/ut*zt*.36,Ct])}de<ht&&ve(de,ht,w[0])}else e.quad([G[0],P,G[1]],[Y[0],P,Y[1]],[Y[0],H,Y[1]],[G[0],H,G[1]],M,0,0,ht,$-.001,st);z&&e.quad([G[0],H,G[1]],[Y[0],H,Y[1]],[Y[0],Q,Y[1]],[G[0],Q,G[1]],M,0,0,1,1,[9,0])}};C(g,!1);let T=d.map(U=>{let K=[];for(let q=0;q<U.length;q+=2)K.push([U[q]/10,U[q+1]/10]);return K});T.forEach(U=>C(U,!1));let W=(U,K,q)=>{for(let G of[U,K,q])s.p.push(...G),s.uv.push((G[0]-be.x)/en-i.i,1-((G[2]-be.z)/en-i.j)),s.c.push(O.r,O.g,O.b,I?1:0)};if(I){let U=g;Math.hypot(U[1][0]-U[0][0],U[1][1]-U[0][1])<Math.hypot(U[2][0]-U[1][0],U[2][1]-U[1][1])&&(U=[U[1],U[2],U[3],U[0]]);let K=.5,q=U.map(([xt,Ct])=>{let zt=Math.hypot(xt-x,Ct-y);return[xt+(xt-x)/zt*K,H,Ct+(Ct-y)/zt*K]}),G=Math.hypot(U[2][0]-U[1][0],U[2][1]-U[1][1]),Y=Math.hypot(U[1][0]-U[0][0],U[1][1]-U[0][1]),ut=H+G*.2,ht=Math.min(.5,G/2/Y),st=[(U[0][0]+U[3][0])/2,(U[0][1]+U[3][1])/2],bt=[(U[1][0]+U[2][0])/2,(U[1][1]+U[2][1])/2],Lt=[st[0]+(bt[0]-st[0])*ht,ut,st[1]+(bt[1]-st[1])*ht],Nt=[bt[0]+(st[0]-bt[0])*ht,ut,bt[1]+(st[1]-bt[1])*ht];W(q[0],q[1],Nt),W(q[0],Nt,Lt),W(q[2],q[3],Lt),W(q[2],Lt,Nt),W(q[1],q[2],Nt),W(q[3],q[0],Lt)}else{let U=g.map(G=>new Gt(...G)),K=T.map(G=>G.map(Y=>new Gt(...Y))),q=[...g,...T.flat()];for(let G of qi.triangulateShape(U,K)){let Y=G.map(ht=>[q[ht][0],H,q[ht][1]]);(Y[1][0]-Y[0][0])*(Y[2][2]-Y[0][2])-(Y[1][2]-Y[0][2])*(Y[2][0]-Y[0][0])>0?W(Y[0],Y[2],Y[1]):W(...Y)}}if(h==="house"||h==="apt"){let U=h==="house"?1:Math.min(6,Math.max(2,R/90|0)),K=g[1][0]-g[0][0],q=g[1][1]-g[0][1],G=Math.hypot(K,q)||1,Y=Math.min(2.6,G*.7/U),ut=I?H+.9:H;for(let ht=0;ht<U;ht++){let st=(ht-(U-1)/2)*Y,bt=x+K/G*st,Lt=y+q/G*st;e.box(bt,ut+.7,Lt-.5,1.3,.55,.55,0,oh),e.quad([bt-.8,ut+.15,Lt+1.1],[bt+.8,ut+.15,Lt+1.1],[bt+.8,ut+1,Lt-.1],[bt-.8,ut+1,Lt-.1],aM,0,0,1,1,[9,0])}h==="apt"&&R>180&&e.box(x+K/G*0,H,y-3,3.2,2.3,3.6,Math.atan2(q,K),M)}else if(h==="pub"&&R>250)for(let U=0;U<Math.min(5,R/250);U++)e.box(x+(Ke(l+U)-.5)*6,H,y+(Ke(l+U+.5)-.5)*6,1.6,1.1,1.1,0,Ym);t&&f&&_f.push([x,y,H])});for(let l of i.bm||[])i.group.remove(l),l.geometry.dispose();i.bm=[];let a=(l,c)=>{let h=new fe(l,c);h.castShadow=h.receiveShadow=!0,i.group.add(h),i.bm.push(h)};if(e.p.length&&a(e.geo(),Hn),s.p.length){let l=new Ne;l.setAttribute("position",new re(s.p,3)),l.setAttribute("uv",new re(s.uv,2)),l.setAttribute("rc",new re(s.c,4)),l.computeVertexNormals(),a(l,i.rmat)}if(i.ao&&(i.group.remove(i.ao),i.ao.geometry.dispose(),i.near=i.near.filter(l=>l[0]!==i.ao)),n.p.length){let l=new Ne;l.setAttribute("position",new re(n.p,3)),l.setAttribute("color",new re(n.c,4)),i.ao=new fe(l,hM),i.ao.renderOrder=1,i.group.add(i.ao),i.near.push([i.ao,500])}xM(i,r)}var hM=new Tn({color:16777215,vertexColors:!0,transparent:!0,depthWrite:!1,side:Ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),uM=new qe,fM=new Le,dM=new Z,pM=new Z,mM=new Z(0,1,0),gM=["#e4dccb","#d6ccb6","#efeae0","#cbbfa8"].map(tn),hf,Nm;function xM(i,t){if(!hf){let e=new Gn,n=tn("#ffffff"),s=tn("#8f8a80"),r=tn("#5a5f60");e.box(0,-.02,.6,1,.15,1.2,0,s),e.box(0,.12,1.15,1,.86,.09,0,n);for(let c of[-.485,.485])e.box(c,.12,.58,.03,.86,1.1,0,n);e.box(0,1.03,1.15,1,.045,.05,0,r),hf=e.geo();let o=new Gn,a=tn("#e9e9e4"),l=tn("#34383a");o.box(0,0,.24,.82,.56,.32,0,a),o.box(-.1,.06,.405,.46,.44,.012,0,l),o.box(-.28,-.1,.2,.04,.1,.36,0,l),o.box(.28,-.1,.2,.04,.1,.36,0,l),Nm=o.geo()}for(let[e,n]of i.dm||[])e.group.remove(n),e.near=e.near.filter(s=>s[0]!==n),n.dispose();i.dm=[];for(let[e,n]of t)for(let[s,r,o]of[["b",hf,420],["a",Nm,190]]){let a=n[s];if(!a.length)continue;let l=new Bn(r,Hn,a.length);a.forEach(([c,h,f,u,d,p],_)=>{l.setMatrixAt(_,fM.compose(dM.set(c,h,f),uM.setFromAxisAngle(mM,u),pM.set(s==="b"?d:1,1,1))),s==="b"?l.setColorAt(_,gM[p]):l.setColorAt(_,oh)}),l.computeBoundingSphere(),l.castShadow=s==="b",l.receiveShadow=!0,l.visible=!1,e.group.add(l),e.near.push([l,o]),i.dm.push([e,l])}}function Nn(i,t,e){for(let n of io.get(Math.floor(i/30)+","+Math.floor(t/30))||[]){let s=0;for(let r=0,o=n.length-1;r<n.length;o=r++)n[r][1]>t!=n[o][1]>t&&i<(n[o][0]-n[r][0])*(t-n[r][1])/(n[o][1]-n[r][1])+n[r][0]&&(s^=1);if(s)return e?n.n:!0}return e?-1:!1}var mh=new $e({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});mh.customProgramCacheKey=()=>"ks-road"+!!ce.fc.value;mh.onBeforeCompile=i=>{yi(i),fa(i),ua(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};var vf={trunk:0,trunk_link:0,primary:0,primary_link:0,secondary:0,secondary_link:0,tertiary:1,tertiary_link:1,residential:1,unclassified:1,living_street:2,service:2,construction:3,track:3,path:3,footway:4,steps:4,pedestrian:4,cycleway:4,via_ferrata:4},Um={trunk:9,primary:8,secondary:7,tertiary:6,unclassified:5,residential:5,living_street:4,service:3},Km=[];function ma(i,t,e,n,s,r,o){let a=[t[0]];for(let u=1;u<t.length;u++){let d=t[u-1],p=t[u],_=Math.hypot(p[0]-d[0],p[1]-d[1]),g=Math.max(1,Math.ceil(_/5));if(!(_<.05))for(let x=1;x<=g;x++)a.push([d[0]+(p[0]-d[0])*x/g,d[1]+(p[1]-d[1])*x/g])}let l=a.length;if(l<2)return;let c=[0];for(let u=1;u<l;u++)c.push(c[u-1]+Math.hypot(a[u][0]-a[u-1][0],a[u][1]-a[u-1][1]));let h=c[l-1],f=i.p.length/3;for(let u=0;u<l;u++){let d=a[Math.max(0,u-1)],p=a[Math.min(l-1,u+1)],_=p[0]-d[0],g=p[1]-d[1],x=Math.hypot(_,g)||1;_/=x,g/=x;let y=1;if(u&&u<l-1){let b=a[u],v=[b[0]-d[0],b[1]-d[1]],S=Math.hypot(...v)||1;y=Math.min(1.6,1/Math.max(.5,Math.abs((v[0]*_+v[1]*g)/S)))}for(let b of[-1,0,1]){let v=a[u][0]-g*b*e*y,S=a[u][1]+_*b*e*y;i.p.push(v,(o?o(c[u]/h):we(v,S))+r,S),i.a.push(b*e,c[u],e,Math.min(c[u],h-c[u])),i.b.push(n,s)}if(u){let b=f+(u-1)*3;for(let v of[0,1])i.i.push(b+v,b+v+1,b+v+3,b+v+1,b+v+4,b+v+3)}}}function _M(i,t,e,n,s,r){let o=i.p.length/3;i.p.push(t,we(t,e)+r,e),i.a.push(0,0,n,0),i.b.push(s,1);for(let a=0;a<12;a++){let l=a/12*6.2832,c=t+Math.cos(l)*n,h=e+Math.sin(l)*n;i.p.push(c,we(c,h)+r,h),i.a.push(0,0,n,0),i.b.push(s,1),i.i.push(o,o+1+(a+1)%12,o+1+a)}}function vM(){let i=new Map,t=(s,r)=>{let o=dh(s,r),a=o.j*Pn+o.i;return i.has(a)||i.set(a,{p:[],a:[],b:[],i:[]}),i.get(a)},e=new Gn,n=s=>s[0]>be.x+3&&s[1]>be.z+3&&s[0]<be.x+Pn*en-3&&s[1]<be.z+li*en-3;for(let[s,r,o,a,l,c,h,f]of Pe.r){let u=[];for(let b=0;b<f.length;b+=2){let v=[f[b]/10,f[b+1]/10];n(v)&&u.push(v)}if(u.length<2||a===2)continue;let d=u[u.length>>1],p=t(...d),_=l?3:vf[s],g=s.replace("_link",""),x=Um[g]||1,y=.1+x*.014;if(vf[s]<2&&(c||s==="residential")&&!l&&ma(p,u,r/2+1.7,5,g==="tertiary"||g==="secondary"||Ke(f[0])<.22?2:1,.08),a===1){let b=u[0],v=u[u.length-1],S=we(...b),M=we(...v),m=Math.hypot(v[0]-b[0],v[1]-b[1]),w=H=>Math.max(S+(M-S)*H);ma(p,u,r/2,_,o,.3,w);let L=-(v[1]-b[1])/m*r/2,P=(v[0]-b[0])/m*r/2;for(let H of[-1,1])for(let[$,R]of[[-.9,1.1]])e.quad([b[0]+L*H,S+$,b[1]+P*H],[v[0]+L*H,M+$,v[1]+P*H],[v[0]+L*H,M+R,v[1]+P*H],[b[0]+L*H,S+R,b[1]+P*H],Ym,0,0,1,1,[9,0]);continue}if(ma(p,u,r/2,_,o,y),_<3)for(let b of[u[0],u[u.length-1]])_M(p,...b,r/2,2,y-.012);Um[g]>4&&Km.push(u)}for(let[s,,r]of Pe.st){let o=[];for(let a=0;a<r.length;a+=2){let l=[r[a]/10,r[a+1]/10];n(l)&&o.push(l)}o.length>1&&ma(t(...o[o.length>>1]),o,s==="river"?3.5:s==="canal"?1.6:.8,6,1,.07)}for(let[s,r]of i){let o=new Ne;o.setAttribute("position",new re(r.p,3)),o.setAttribute("ra",new re(r.a,4)),o.setAttribute("rb",new re(r.b,2)),o.setIndex(r.i),o.computeVertexNormals();let a=new fe(o,mh);a.receiveShadow=!0,Vn[s].group.add(a)}e.p.length&&nn.add(new fe(e.geo(),Hn))}var yM=(i,t)=>{let n=Pe.geo.k,s=r=>6378137*Math.asinh(Math.tan(r*Math.PI/180));return[(i-Pe.geo.lon)*Math.PI/180*6378137*n,-(s(t)-s(Pe.geo.lat))*n]};function MM(){let i=[];for(let[e,,n]of Pe.a){if(e!=="water"&&e!=="swimming_pool")continue;let s=[],r=1e9;for(let o=0;o<n.length;o+=2)s.push(new Gt(n[o]/10,n[o+1]/10)),r=Math.min(r,we(n[o]/10,n[o+1]/10));for(let o of qi.triangulateShape(s,[])){let a=o.map(c=>s[c]);(a[1].x-a[0].x)*(a[2].y-a[0].y)-(a[1].y-a[0].y)*(a[2].x-a[0].x)>0&&a.reverse();for(let c of a)i.push(c.x,Math.max(r,we(c.x,c.y))+.15,c.y)}}let t=new Ne;t.setAttribute("position",new re(i,3)),t.computeVertexNormals(),nn.add(new fe(t,new Ho({color:4026758,specular:10070715,shininess:60,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})))}var Jm=null,_a=[];function bM(){let i=wf(Pe.t),t=(e,n,s,r)=>_a.push([e,n,s,r]);for(let e=0;e<i.length;e+=4){let n=i[e]/4,s=i[e+1]/4,r=i[e+2]/100,o=Ke(n*1.3+s*.7),a=i[e+3],l=n<-1500;t(n,s,r*(a?1:.95),a===1?o<.7?3:6:a===2?o<.55?7:8:l?o<.5?3:o<.8?4:1:o<.34?0:o<.58?1:o<.7?2:o<.86?4:3)}ar.forEach(e=>e.forEach(n=>{let s=Pe.b[n];if(!/house|apt|pub/.test(s[0]))return;let r=s[4],o=s[0]==="house"?5:10;for(let a=0;a<o;a++){let l=(Ke(n+a*7.1)*r.length/2|0)*2,c=(l+2)%r.length,h=Ke(n*1.7+a),f=a>=o*.45,u=f?1.5+Ke(n+a*3.3)*2.2:3.4+Ke(n+a*3.3)*4,d=r[l]/10,p=r[l+1]/10,_=r[c]/10-d,g=r[c+1]/10-p,x=Math.hypot(_,g)||1,y=Ke(n+a)<.5?-1:1,b=d+_*h+g/x*u*y,v=p+g*h-_/x*u*y,S=f?.9:2.3;if(Ke(n*2.3+a)<.25||Nn(b,v)||Nn(b+S,v)||Nn(b-S,v)||Nn(b,v+S)||Nn(b,v-S)||!Jn.clear(b,v,f?.3:.5))continue;let M=Ke(n*5.1+a);t(b,v,f?.55+M*.6:.62+Ke(n+a*9)*.45,f?5:M<.1?6:M<.16?7:M<.23?8:M<.5?0:M<.74?1:M<.9?4:2)}}))}async function SM(){let[i,t,e,n]=await Promise.all([sr("tr.webp",!0,Fs?1024:2048),sr("tm.webp",!1),sr("lf.webp",!0,Fs?768:1536),af("trees.bin")]);Jm=Sm({scene:nn,wood:_a,tiles:or,cellOf:rh,ground:we,hs:Ke,small:Fs,tr:i,tm:t,lf:e,bin:n}),lr="",fn()}var Ma=[];function EM(){let i=new Gn,t=tn("#cfc3a8"),e=tn("#7d8588"),n=tn("#3a4043"),s=tn("#a9412f");for(let[a,l,c]of Pe.pt){let h=we(l,c);if(a==="street_lamp")i.box(l,h,c,.14,7,.14,0,e),i.box(l+.6,h+6.9,c,1.3,.12,.25,0,e);else if(a==="bus_stop"){let f=Ke(l);i.box(l,h+2.4,c,3.6,.15,1.6,f,n),i.box(l-1.6,h,c,.1,2.4,.1,f,e),i.box(l+1.6,h,c,.1,2.4,.1,f,e)}else a==="traffic_signals"?(i.box(l+4,h,c,.16,4.2,.16,0,e),i.box(l+4,h+3.2,c,.4,1.1,.35,0,n)):a==="pylon"?(i.box(l,h,c,1.1,14,1.1,0,e),i.box(l,h+14,c,.7,.5,6.4,0,e)):a==="tower"?(i.box(l,h,c,1.6,22,1.6,0,e),i.box(l,h+18,c,9,.4,.4,.4,e)):a==="antenna"?i.box(l,h,c,.7,28,.7,0,s):a==="storage_tank"&&i.box(l,h,c,9,6,9,.3,oh)}for(let a of Pe.pl)if(a[4]==="fuel"){let l=we(a[2],a[3]);i.box(a[2],l+5,a[3],16,.8,9,.15,oh);for(let c of[-5,5])i.box(a[2]+c,l,a[3],.5,5,.5,.15,e)}let r=new fe(i.geo(),Hn);r.castShadow=!0,nn.add(r);let o=pm(Gn,tn);for(let a of Pe.cb){let l=[];for(let d=0;d<a.length;d+=2){let p=a[d]/10,_=a[d+1]/10;l.push(new Z(p,we(p,_)+(d&&d<a.length-2?14:5),_))}if(l.length<2)continue;let c=l[0],h=l[l.length-1],f=new Z(h.z-c.z,0,c.x-h.x).normalize().multiplyScalar(2.8);for(let d of[-1,1]){let p=[];for(let v=1;v<l.length;v++)for(let S=0;S<=12;S++){let M=S/12,m=l[v-1].clone().lerp(l[v],M);m.y-=Math.sin(M*Math.PI)*l[v-1].distanceTo(l[v])*.018,m.addScaledVector(f,d),m.y=Math.max(m.y,we(m.x,m.z)+4),p.push(m)}nn.add(new Ys(new Ne().setFromPoints(p),new ws({color:2238506})));let _=new Uo;for(let v=1;v<p.length;v++)p[v].distanceTo(p[v-1])>.01&&_.add(new Br(p[v-1],p[v]));let g=_.getLength(),x=Math.max(2,g/240|0),y=new Bn(o,Hn,x*3),b=Math.atan2(h.z-c.z,h.x-c.x);y.frustumCulled=!1,nn.add(y);for(let v=0;v<x*3;v++){let S=new Cn;S.rotation.y=-b,Ma.push({c:S,cv:_,L:g,im:y,i:v,t:((v/3|0)/x+v%3*6.5/g)%1,s:d})}}let u=new Gn;for(let d=1;d<l.length-1;d++)mm(u,tn,l[d].x,we(l[d].x,l[d].z),l[d].z,Math.atan2(h.z-c.z,h.x-c.x));if(u.p.length){let d=new fe(u.geo(),Hn);d.castShadow=!0,nn.add(d)}}for(let a of Pe.pw){let l=[];for(let c=0;c<a.length;c+=2){let h=a[c]/10,f=a[c+1]/10;Math.abs(h)<4600&&Math.abs(f)<4600&&l.push(new Z(h,we(h,f)+18,f))}l.length>1&&nn.add(new Ys(new Ne().setFromPoints(l),new ws({color:4870226,transparent:!0,opacity:.6})))}}function jm(i){for(let t of Ma)i&&(t.t=(t.t+i*5/t.L*t.s+1)%1),t.cv.getPoint(Math.min(.9999,Math.max(1e-4,t.t)),t.c.position),t.c.position.y-=1.75,t.c.updateMatrix(),t.im.setMatrixAt(t.i,t.c.matrix),t.im.instanceMatrix.needsUpdate=!0}var wM={day:{el:48.2,az:215,u0:.5947,sun:16774112,si:2.6,hc:14674677,gc:11576460,hi:2.15,top:4160703,bot:12835046,n:0,sc:16774368},dusk:{el:8.6,az:262,u0:.6064,sun:16753500,si:2.7,hc:13223132,gc:10849656,hi:1.75,top:4612239,bot:15777164,n:.35,sc:16756838},night:{el:40,az:150,sun:10335456,si:.75,hc:7373997,gc:3817289,hi:.85,top:660006,bot:2437708,n:1,sc:9414352}},TM={day:[4.9,1.75,.74],dusk:[4.8,2.1,.9],night:[.95,.72,1.15]},Qe,uf,AM=new $r(xn);function Cf(){let i=Mi==="map",[t,e,n]=TM[ba];ce.map.value=i?1:0,ai.intensity=i?t:Qe.si,ih.intensity=i?e:Qe.hi,ih.groundColor.set(i&&ba!=="night"?9077880:Qe.gc),xn.toneMapping=i?jo:qn,xn.toneMappingExposure=n;let s=jn==="drive";nn.fog.near=s?120:9e3,nn.fog.far=s?Qe.n===1?5200:9500:34e3,fn()}function yf(){ga.uniforms.hd.value=1;let i=new Ur,t=new fe(new Li(40,32,20),ga),e=new fe(new Zs(39,24),new Tn({color:Qe.n===1?723982:4867646}));e.rotation.x=-Math.PI/2,e.position.y=-1.2;let n=new fe(new mi(37,37,5.5,40,1,!0),new Tn({color:Qe.n===1?526603:5921352,side:yn}));n.position.y=1,i.add(t,e,n);let s=xn.toneMapping;xn.toneMapping=qn;let r=uf;uf=AM.fromScene(i,.01,.1,100),xn.toneMapping=s,ga.uniforms.hd.value=0,Ue.userData.env(uf.texture),r?.dispose()}function Mf(i){ba=i,Qe=wM[i],ai.color.set(Qe.sun),ih.color.set(Qe.hc),ce.top.value.set(Qe.top),ce.bot.value.set(Qe.bot),ce.sunC.value.set(Qe.sc),nn.fog.color.set(Qe.bot),gf.night.value=Qe.n;let t=Qe.el*Math.PI/180,e=Qe.az*Math.PI/180;Qe.d=new Z(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),ce.sunD.value.copy(Qe.d),lr="",Ea("time",i),Cf(),yf(),Ue.userData.sunOn(Qe.n===1?.16:.5),ce.sk.value=0,Qe.u0&&Mm(i).then(n=>{ba===i&&(ce.sky.value=n,ce.su.value=Qe.u0-Qe.az/360,ce.sk.value=1,yf(),fn())}).catch(()=>{}),fn()}var lr="",ba="day",RM=i=>Math.hypot(Math.max(0,Math.abs(pe.position.x-i.x)-en/2),Math.max(0,Math.abs(pe.position.z-i.z)-en/2),Math.max(0,pe.position.y-i.y-60)),CM=new Z;function PM(){let i=jn==="drive"?CM.set(Ue.position.x+Math.sin(We)*42,0,Ue.position.z+Math.cos(We)*42):Sa(),t=jn==="drive"?88:Math.min(1500,Math.max(90,pe.position.distanceTo(i)*.9)),e=Math.pow(2,Math.ceil(Math.log2(t)*2)/2),n=e/6,s=[Math.round(i.x/n),Math.round(i.z/n),e|0].join();if(s===lr)return;lr=s;let r=ai.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=10,r.far=6e3,r.updateProjectionMatrix(),ai.target.position.set(Math.round(i.x/n)*n,we(i.x,i.z),Math.round(i.z/n)*n),ai.position.copy(ai.target.position).addScaledVector(Qe.d,3e3),ai.shadow.normalBias=e/700,xn.shadowMap.needsUpdate=!0}var on=new Wc(pe,xn.domElement);on.enableDamping=!0;on.dampingFactor=.09;on.maxPolarAngle=1.5;on.minDistance=25;on.maxDistance=14e3;on.zoomToCursor=!0;on.addEventListener("change",()=>fn(2));on.addEventListener("start",()=>{oi=null,lo()});var jn="fly",oi=null,Sa=()=>jn==="drive"?Ue.position:on.target;function Ta(i,t,e=260,n=32,s=null,r=1900){jn==="drive"&&Aa("fly");let o=s===null?Math.atan2(pe.position.x-on.target.x,pe.position.z-on.target.z):s*Math.PI/180,a=n*Math.PI/180,l=new Z(i,we(i,t)+5,t);oi={t0:performance.now(),ms:matchMedia("(prefers-reduced-motion: reduce)").matches?1:r,a:pe.position.clone(),b:l.clone().add(new Z(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(e)),c:on.target.clone(),d:l},fn()}var Ue=wm(),Ve=0,We=0,no=0,ff=0,df=0,Jn=null,Kn={};Ue.visible=!1;nn.add(Ue);var th=new Map;function IM(){for(let i of Pe.cr){let t=Jn.road(i[0]/10,i[1]/10,i[2]/100);if(!t||t.s.w.k==="service"||t.d<.6||t.d>t.s.w.w/2)continue;let e=(t.s.w.w/2+.42)/t.d;i[0]=Math.round((t.px+(i[0]/10-t.px)*e)*10),i[1]=Math.round((t.pz+(i[1]/10-t.pz)*e)*10)}for(let[i,t,e]of Pe.cr){let n=Math.floor(i/80)+","+Math.floor(t/80);th.has(n)||th.set(n,[]),th.get(n).push([i/10,t/10,e/100])}}function LM(i,t){let e=1e9,n=[i,t,0];for(let s of Km)for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=l-o,f=c-a,u=h*h+f*f;if(!u)continue;let d=Math.max(0,Math.min(1,((i-o)*h+(t-a)*f)/u)),p=o+h*d,_=a+f*d,g=Math.hypot(p-i,_-t);g<e&&(e=g,n=[p,_,Math.atan2(h,f)])}return n}function Aa(i){if(i!==jn){if(i==="drive"&&gh&&Lf(!1),jn=i,Ea("nav",i),document.body.classList.toggle("drive",i==="drive"),document.body.classList.toggle("open",i!=="drive"&&innerWidth>=760),wa(),oi=null,lo(),i==="drive"){let[t,e,n]=LM(on.target.x,on.target.z),s=Jn.road(t,e,n);if(s&&!s.s.w.one){let r=Math.min(2,s.s.w.w*.2);t-=Math.cos(n)*r,e+=Math.sin(n)*r}Ue.position.set(t,we(t,e)+.2,e),We=n,Ve=0,Ue.visible=!0,on.enabled=!1,pe.position.set(t-Math.sin(n)*9,we(t,e)+4,e-Math.cos(n)*9),no=0,Ue.quaternion.setFromAxisAngle(bf,n),Qt("#info").hidden=!0,xn.domElement.focus?.(),document.activeElement?.blur?.()}else Ue.visible=!1,on.enabled=!0,on.target.copy(Ue.position),pe.position.set(Ue.position.x-Math.sin(We)*160,Ue.position.y+110,Ue.position.z-Math.cos(We)*160);Jn.set(i==="drive"),Cf(),wa(),lr="",fn()}}var Fm=new Z,bf=new Z(0,1,0),DM=new qe,NM=new qe;function UM(i,t){let e=Jn.input,n=Math.max(Kn.ArrowUp||Kn.KeyW?1:0,e.gas,e.brake?0:e.y),s=Math.max(Kn.ArrowDown||Kn.KeyS?1:0,e.brake,e.gas?0:-e.y),r=Kn.Space?1:0,o=n-s,a=FM((Kn.ArrowLeft||Kn.KeyA?1:0)-(Kn.ArrowRight||Kn.KeyD?1:0)-e.x),l=Math.abs(Ve),c=Math.sign(Ve)||1,h=Ve;Ve+=o*(o*Ve<0?13:o>0?6.2/(1+l/26):3.4)*i,o||(Ve-=Math.sign(Ve)*Math.min(l,(1.1+l*.05)*i)),r&&(Ve-=Math.sign(Ve)*Math.min(Math.abs(Ve),11*i)),Ve=Math.max(-6,Math.min(34,Ve));let f=.58/(1+l*l*.022),u=a*f;if(Math.abs(a)<.05&&Ve>1.5){let L=3+Ve*.45,P=Jn.road(Ue.position.x+Math.sin(We)*L,Ue.position.z+Math.cos(We)*L,We);if(P&&P.d<P.s.w.w/2+2.5&&P.s.w.k!=="service"){let H=Math.atan2(Math.sin(P.a-We),Math.cos(P.a-We)),$=P.s.w.one?0:Math.min(2,P.s.w.w*.2),R=Ue.position.x+Math.sin(We)*L-P.px,N=Ue.position.z+Math.cos(We)*L-P.pz,I=-Math.cos(P.a)*R+Math.sin(P.a)*N;Math.abs(H)<.75&&(u=Math.max(-f,Math.min(f,H*.5+(I-$)*1.1/L*.55)))}}no+=(u-no)*(1-Math.exp(-i*(a?7:5))),We+=Ve/2.66*Math.tan(no)*i;let d=Ue.position.x+Math.sin(We)*Ve*i,p=Ue.position.z+Math.cos(We)*Ve*i,_=c*2.1;(Nn(d+Math.sin(We)*_,p+Math.cos(We)*_)||d<be.x+20||p<be.z+20||d>be.x+Pn*en-20||p>be.z+li*en-20)&&(Math.abs(Ve)>4&&navigator.vibrate?.(40),Ve=0,d=Ue.position.x,p=Ue.position.z);for(let L=-1;L<=1;L++)for(let P=-1;P<=1;P++)for(let[H,$,R]of th.get(Math.floor(d/8)+L+","+(Math.floor(p/8)+P))||[])if(!(Math.abs(H-d)>5.5||Math.abs($-p)>5.5))for(let N of[-1.2,1.2])for(let I of[-1.2,1.2]){let F=d+Math.sin(We)*N-H-Math.sin(R)*I,z=p+Math.cos(We)*N-$-Math.cos(R)*I,Q=Math.hypot(F,z)||1;Q<1.82&&(d+=F/Q*(1.82-Q),p+=z/Q*(1.82-Q),Ve*=Math.exp(-5*i))}Ue.position.x=d,Ue.position.z=p;let g=d,x=p;Ue.position.y=we(g,x)+.19,Fm.set(we(g-1.5,x)-we(g+1.5,x),3,we(g,x-1.5)-we(g,x+1.5)).normalize(),Ue.quaternion.copy(DM.setFromUnitVectors(bf,Fm)).multiply(NM.setFromAxisAngle(bf,We));let y=(Ve-h)/Math.max(i,.004);df+=(Math.max(-.035,Math.min(.03,y*-.0032))-df)*(1-Math.exp(-6*i)),ff+=(Math.max(-.05,Math.min(.05,Ve*Ve*Math.tan(no)/2.66*.007))-ff)*(1-Math.exp(-6*i)),Ue.userData.pose(i,Ve,no,ff,df),Ue.userData.sun(Qe.d),ce.brake.value=s>.05&&Ve>.2||r?1:0,ce.hp.value.set(g,x,Math.sin(We),Math.cos(We)),ce.hy.value=Ue.position.y;let b=innerHeight>innerWidth,v=(b?8.4:6.9)+l*.055;for(;v>3&&Nn(g-Math.sin(We)*v,x-Math.cos(We)*v);)v-=.6;let S=1-Math.exp(-(5+l*.25)*i),M=g-Math.sin(We)*v,m=x-Math.cos(We)*v;pe.position.x+=(M-pe.position.x)*S,pe.position.z+=(m-pe.position.z)*S,pe.position.y=Math.max(we(pe.position.x,pe.position.z)+1.3,pe.position.y+(Ue.position.y+2.55-pe.position.y)*S),pe.lookAt(g+Math.sin(We)*5,Ue.position.y+(b?.9:1.35),x+Math.cos(We)*5),Jn.step(i,Ve,t),fn(2);let w=Math.round(Math.abs(Ve)*3.6);w!==Om&&(Qt("#speed").textContent=Om=w)}var Om=0,FM=i=>Math.max(-1,Math.min(1,i));addEventListener("keydown",i=>{/INPUT|SELECT/.test(i.target.tagName)||(Kn[i.code]=1,jn==="drive"&&/Arrow|Space/.test(i.code)&&i.preventDefault(),fn())});addEventListener("keyup",i=>{Kn[i.code]=0});addEventListener("blur",()=>{for(let i in Kn)Kn[i]=0});var Qm=[...new Set(Pe.pl.map(i=>i[1]))],rr=new Set(Qm.filter(i=>i!=="אוכל"&&i!=="מבנים")),OM=Qt("#labels"),Ns=null,va=!0,BM={שכונות:5,"שירותי ציבור":4,"תיירות וטבע":4,קניות:2,תעשייה:3,חינוך:2,"פארקים וספורט":2},Bi=Pe.pl.map(([i,t,e,n,s])=>({n:i,c:t,x:e,z:n,t:s,y:0,p:(BM[t]||1)+(/bus_station|townhall|mall|museum/.test(s)?4:0)}));function zM(){for(let t of Bi){let e=5;for(let s of _f)Math.hypot(s[0]-t.x,s[1]-t.z)<45&&(e=Math.max(e,s[2]-we(t.x,t.z)+3));t.y=we(t.x,t.z)+e;let n=t.e=document.createElement("button");n.className="lb",n.textContent=t.n,n.tabIndex=-1,n.onclick=()=>Pf(t),OM.append(n)}let i=Qt("#cats");for(let t of Qm){let e=document.createElement("button");e.className="chip",e.append(t,Object.assign(document.createElement("i"),{textContent:Bi.filter(n=>n.c===t).length})),e.setAttribute("aria-pressed",rr.has(t)),e.onclick=()=>{rr.has(t)?rr.delete(t):rr.add(t),e.setAttribute("aria-pressed",rr.has(t)),Sf(),fn()},i.append(e)}Sf()}function Pf(i){if(jn==="drive"){Jn.setDest(i),document.body.classList.remove("open"),Qt("#q").blur();return}Ns=i,Ta(i.x,i.z,i.c==="שכונות"?700:230),Qt("#info").hidden=!1,Qt("#info b").textContent=i.n,Qt("#info span").textContent=i.c,innerWidth<760&&document.body.classList.remove("open")}var pf=i=>i.replace(/["'״׳\-־]/g,"").replace(/קריית/g,"קרית").toLowerCase();function Sf(){let i=pf(Qt("#q").value.trim()),t=Qt("#list");t.textContent="";let e=Bi.filter(n=>i?pf(n.n).includes(i):rr.has(n.c)).sort((n,s)=>s.p-n.p||n.n.localeCompare(s.n,"he"));i&&(e=e.concat(Pe.sr.filter(n=>pf(n[0]).includes(i)).map(([n,s,r])=>({n,c:"רחוב",x:s,z:r}))));for(let n of e.slice(0,250)){let s=document.createElement("button");s.append(Object.assign(document.createElement("span"),{textContent:n.n}),Object.assign(document.createElement("small"),{textContent:n.c})),s.onclick=()=>Pf(n);let r=document.createElement("li");r.append(s),t.append(r)}e.length||(t.innerHTML='<li class="none">לא נמצא מקום או רחוב בשם הזה במפה.</li>')}var us=new Z,mf=[];function kM(){mf.length=0;let i=innerWidth,t=innerHeight,e=[],n=n0+26;if(jn==="drive"){for(let r of Bi)r.s&&(r.e.style.display="none",r.s=r.v=!1);Jn.drawPins(va,n);return}if(va)for(let r of Bi){if(r.v=!1,!rr.has(r.c)&&r!==Ns)continue;us.set(r.x,r.y,r.z);let o=us.distanceTo(pe.position);o>1500+r.p*900&&r!==Ns||(us.project(pe),!(us.z>1||Math.abs(us.x)>1||Math.abs(us.y)>1||(1-us.y)*t/2<n)&&e.push([r===Ns?1e9:r.p*1e3-o,r,(us.x+1)*i/2,(1-us.y)*t/2]))}else for(let r of Bi)r.v=!1;e.sort((r,o)=>o[0]-r[0]);let s=0;for(let[,r,o,a]of e){if(s>45)break;let l=r.n.length*3.6+12;mf.some(c=>Math.abs(c[0]-o)<c[2]+l&&Math.abs(c[1]-a)<25)||(mf.push([o,a,l]),s++,r.v=!0,r.e.style.transform=`translate(${o.toFixed(1)}px,${a.toFixed(1)}px) translate(-50%,-100%)`,r.e.classList.toggle("on",r===Ns))}for(let r of Bi)r.s!==r.v&&(r.e.style.display=r.v?"block":"none",r.s=r.v)}var gh=!1,ms=null,jc=new Js,Us=new Po(new Ne,new ws({color:16734774,depthTest:!1}));Us.visible=!1;Us.frustumCulled=!1;nn.add(Us);function HM(i){let t=i[4],e=[],n=1e9,s=-1e9;for(let a=0;a<t.length;a+=2){let l=we(t[a]/10,t[a+1]/10);n=Math.min(n,l),s=Math.max(s,l)}let r=(n+s)/2,o=r+lh(i)+.8;for(let a=0;a<t.length;a+=2){let l=(a+2)%t.length,c=[t[a]/10,t[a+1]/10],h=[t[l]/10,t[l+1]/10];for(let f of[r,o])e.push(c[0],f,c[1],h[0],f,h[1]);e.push(c[0],r,c[1],c[0],o,c[1])}Us.geometry.dispose(),Us.geometry=new Ne,Us.geometry.setAttribute("position",new re(e,3)),Us.visible=!0,fn()}function Ra(){let i=ms===null?null:Pe.b[ms];Qt("#ed-pick").hidden=!!i,Qt("#ed-row").hidden=!i;let t=Object.keys(Wn).length;if(Qt("#ed-n").textContent=t?`${t===1?"תיקון אחד שמור":t+" תיקונים שמורים"} בדפדפן`:"עוד אין תיקונים",Qt("#ed-save").disabled=Qt("#ed-reset").disabled=!t,i){Qt("#fl").textContent=Wn[ji(i)]||ah(i),Qt("#ed-src").textContent=Wn[ji(i)]?"תוקן על ידך":["הערכה","גובה ידוע מהמפה","לפי בניין זהה בעיר"][i[2]];let e=t0().length,n=Qt("#ed-all");n.hidden=!Ji&&!e,n.textContent=Ji?`ביטול השינוי ב־${Ji.length} הבניינים`:e===1?"להחיל גם על בניין דומה בסביבה":`להחיל גם על ${e} בניינים דומים בסביבה`,HM(i)}else Us.visible=!1,fn()}function If(i){Ji=null;let t=Pe.b[ms];if(nf.has(t[6])||qc[t[6]])return co("המבנה הזה עוצב לפי תמונה, ולכן הגובה שלו קבוע.");i=Math.max(1,Math.min(25,i)),i===ah(t)?delete Wn[ji(t)]:Wn[ji(t)]=i,hh(),ph(dh(t[4][0]/10,t[4][1]/10).bm&&Vn.find(e=>ar[e.id].includes(ms))),lr="",Ra()}var Bm=i=>{let t=i[4],e=0;for(let n=0,s=t.length-2;n<t.length;s=n,n+=2)e+=t[s]*t[n+1]-t[n]*t[s+1];return Math.abs(e)/200},zm=i=>{let t=i[4],e=0,n=0;for(let s=0;s<t.length;s+=2)e+=t[s],n+=t[s+1];return[e/t.length/5,n/t.length/5]},Ji=null;function t0(){let i=Pe.b[ms],t=Bm(i),[e,n]=zm(i),s=Wn[ji(i)]||ah(i),r=[];for(let o of ar)for(let a of o){let l=Pe.b[a];if(a===ms||l[2]||l[0]!==i[0]||Wn[ji(l)]||ah(l)===s)continue;let c=Bm(l),[h,f]=zm(l);c>t*.7&&c<t*1.4&&Math.hypot(h-e,f-n)<250&&r.push(a)}return r}function km(i){let t=new Set(i);Vn.forEach(e=>{ar[e.id].some(n=>t.has(n))&&ph(e)}),lr=""}function hh(){try{localStorage.setItem("ks-floors",JSON.stringify(Wn))}catch{co("הדפדפן לא מאפשר לשמור תיקונים. אפשר להעתיק אותם.")}}function Lf(i){gh=i,i&&(Aa("fly"),lo(),Qt("#info").hidden=!0,Ns=null),ms=null,Qt("#edit").setAttribute("aria-pressed",i),Qt("#editor").hidden=!i,Ra()}var eh=null;xn.domElement.addEventListener("pointerdown",i=>{eh=[i.clientX,i.clientY]});xn.domElement.addEventListener("pointerup",i=>{if(!gh||!eh||Math.hypot(i.clientX-eh[0],i.clientY-eh[1])>6)return;jc.setFromCamera(new Gt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),pe),jc.far=6e3;let t=jc.intersectObjects(Vn.flatMap(s=>s.bm||[]),!1)[0];if(!t)return;let e=jc.ray.direction,n=-1;for(let s of[.05,.3,.7,1.2])if((n=Nn(t.point.x+e.x*s,t.point.z+e.z*s,!0))>=0)break;n>=0&&(ms=n,Ji=null,Ra())});Qt("#edit").onclick=()=>Lf(!gh);Qt("#ed-x").onclick=()=>Lf(!1);Qt("#up").onclick=()=>If(+Qt("#fl").textContent+1);Qt("#dn").onclick=()=>If(+Qt("#fl").textContent-1);Qt("#ed-all").onclick=()=>{if(Ji){let i=Ji;Ji=null;for(let t of i)delete Wn[ji(Pe.b[t])];hh(),km(i)}else{let i=t0(),t=+Qt("#fl").textContent;for(let e of i)Wn[ji(Pe.b[e])]=t;hh(),km(i),Ji=i}Ra()};Qt("#ed-reset").onclick=()=>{let i=Qt("#ed-reset");if(!i.dataset.sure){i.dataset.sure=1,i.textContent="למחוק הכול? לחצו שוב",setTimeout(()=>{delete i.dataset.sure,i.textContent="מחיקת הכול"},4e3);return}Wn={},Ji=null,hh(),Vn.forEach(t=>ph(t)),Ra()};Qt("#ed-save").onclick=async()=>{try{await navigator.clipboard.writeText("תיקוני גובה לקריית שמונה: "+JSON.stringify(Wn)),co("התיקונים הועתקו. אפשר להדביק אותם בשיחה עם Claude.")}catch{co("הדפדפן לא אפשר להעתיק.")}};var oo=null,lo=()=>{oo&&(clearTimeout(oo),oo=null,Qt("#tour").setAttribute("aria-pressed",!1),Qt("#tour").textContent="סיור אוטומטי")};function GM(){if(oo)return lo();Aa("fly");let t=[/תחנה מרכזית/,/עיריית/,/היכל התרבות/,/טגארט/,/שוק עירוני/,/הזהב/,/דנציגר/,/ביג/,/רכבל|מצוק רמים-אתר/,/אזור תעשיה צפוני/,/אצטדיון/,/לתולדות העיר/,/מוזיאון תל חי/,/האריה השואג/].map(s=>Bi.find(r=>s.test(r.n))).filter(Boolean),e=0;Qt("#tour").setAttribute("aria-pressed",!0),Qt("#tour").textContent="עצירת הסיור";let n=()=>{if(e>=t.length)return lo();let s=t[e++];Ns=s,Qt("#info").hidden=!1,Qt("#info b").textContent=s.n,Qt("#info span").textContent=s.c,Ta(s.x,s.z,290,30,20+e*47,3600),oo=setTimeout(n,6800)};oo=1,n()}function Ea(i,t){document.querySelectorAll(`[data-${i}]`).forEach(e=>e.setAttribute("aria-pressed",e.dataset[i]===t))}var Hm;function co(i){let t=Qt("#note");t.textContent=i,t.hidden=!1,clearTimeout(Hm),Hm=setTimeout(()=>t.hidden=!0,7e3)}document.querySelectorAll("[data-time]").forEach(i=>i.onclick=()=>Mf(i.dataset.time));document.querySelectorAll("[data-nav]").forEach(i=>i.onclick=()=>Aa(i.dataset.nav));document.querySelectorAll("[data-ground]").forEach(i=>i.onclick=()=>{Mi=i.dataset.ground,Ea("ground",Mi),Qt("#esri").hidden=Mi!=="sat"||Rf;for(let t of Vn)t.retry=0;Cf()});Qt("#q").oninput=Sf;Qt("#tour").onclick=GM;Qt("#lbl").onclick=i=>{va=!va,i.currentTarget.setAttribute("aria-pressed",va),fn()};Qt("#home").onclick=()=>{lo(),e0(1800)};Qt("#x").onclick=()=>{Ns=null,Qt("#info").hidden=!0,fn()};Qt("#menu").onclick=()=>{let i=document.body.classList.toggle("open");Qt("#menu").setAttribute("aria-expanded",i)};Qt("#about").onclick=()=>Qt("#dlg").showModal();Qt("#north").onclick=()=>{if(jn==="fly"){let i=pe.position.distanceTo(on.target);Ta(on.target.x,on.target.z,i,45,0,700)}};var e0=i=>Ta(-600,-100,3300,27,118,i),n0=100;function wa(){n0=Qt("#bar").getBoundingClientRect().bottom,xn.setSize(innerWidth,innerHeight),pe.aspect=innerWidth/innerHeight,pe.fov=jn==="drive"?innerHeight>innerWidth?66:55:50;let i=innerWidth>=760&&document.body.classList.contains("open")?166:0;i?pe.setViewOffset(innerWidth,innerHeight,i,0,innerWidth,innerHeight):pe.clearViewOffset(),pe.updateProjectionMatrix(),fn()}addEventListener("resize",wa);var Gm=0,Vm=0,Ef={frames:0,ms:0};function i0(i){requestAnimationFrame(i0),s0(i)}function s0(i){let t=Math.min(.05,(i-Gm)/1e3||.016);if(Gm=i,oi){let a=Math.min(1,(i-oi.t0)/oi.ms),l=a<.5?4*a**3:1-(-2*a+2)**3/2;pe.position.lerpVectors(oi.a,oi.b,l),on.target.lerpVectors(oi.c,oi.d,l),pe.position.y+=Math.sin(l*Math.PI)*Math.min(500,oi.a.distanceTo(oi.b)*.12),a>=1&&(oi=null),fn()}if(jn==="drive")UM(t,i);else{let a=we(pe.position.x,pe.position.z)+4;on.update(),pe.position.y<a&&(pe.position.y=a)}if(i-Vm>180&&(Vm=i,rM()),Ma.length&&pe.position.distanceTo(Ma[0].c.position)<2600&&(jm(t),fn(1)),sh<=0)return;sh--;let n=pe.position.y-we(pe.position.x,pe.position.z);pe.near=Math.max(.6,Math.min(30,n*.06)),pe.updateProjectionMatrix(),Af.position.copy(pe.position),ga.uniforms.tm.value=ce.time.value=i/1e3;let s=(jn==="drive"?.5:1)*(Fs?.65:1),r=pe.position;for(let a of Vn){let l=RM(a),c=Math.hypot(r.x-a.x,r.z-a.z,r.y-a.y);for(let[h,f]of a.near)h.visible=l<f*s;for(let h of a.lit)h.visible=h.visible&&Qe.n>.2}for(let a of or){let l=Math.hypot(Math.max(0,Math.abs(r.x-a.x)-ao/2),Math.max(0,Math.abs(r.z-a.z)-ao/2),Math.max(0,r.y-a.y-30));if(a.group.visible=l<2400,a.wood){let c=a.wood;c.visible=l<6500*s,c.geometry.instanceCount=Math.ceil(c.userData.n*(l<1e3*s?1:l<2600*s?.6:.35)),c.castShadow=l<260}if(a.group.visible)for(let[c,h]of a.near)c.visible=l<h*s}Jm?.(r,Qe.d),PM();let o=performance.now();xn.render(nn,pe),Ef.ms=performance.now()-o,Ef.frames++,kM(),Qt("#north i").style.transform=`rotate(${Math.atan2(pe.position.x-Sa().x,pe.position.z-Sa().z)}rad)`}var VM=Promise.race([fh(Xm(15,be.tx+4,be.ty+4),!0).then(()=>!0,()=>!1),new Promise(i=>setTimeout(i,6e3,!1))]),nh=self.claude?.hot,WM=new Promise(i=>{nh?.ready?nh.ready(t=>i(t||{})):i(nh?.data||{}),setTimeout(i,1500,{})});(async()=>{let i=async n=>{Qt("#load span").textContent=n,await new Promise(s=>setTimeout(s,20))};await i("פורש את השטח"),ds=await fh(Pe.s2),nM(),await tM(),await i("סולל רחובות"),vM(),MM(),await i("מקים מבנים"),cM(),Jn=Rm({D:Pe,G:be,CS:en,NX:Pn,NY:li,ground:we,hit:Nn,cells:io,scene:nn,camera:pe,car:Ue,places:Bi,ribbon:ma,wake:fn,note:co,KIND:vf,hs:Ke,heightOf:lh,small:Fs,wallM:Hn,Buf:Gn,C:tn,parkedGeo:$c(),trafficMat:Kc(!0)}),await i("שותל עצים"),bM(),EM(),om({Buf:Gn,C:tn,ground:we,scene:nn,wallM:Hn,geo:yM,U:gf}),dm({D:Pe,Buf:Gn,C:tn,ground:we,scene:nn,wallM:Hn,wood:_a,hit:Nn,clear:Jn.clear}),hm({D:Pe,Buf:Gn,C:tn,ground:we,scene:nn,wallM:Hn,wood:_a,hit:Nn,clear:Jn.clear}),cm({D:Pe,Buf:Gn,C:tn,ground:we,hs:Ke,wood:_a,tiles:or,cellOf:rh,wallM:Hn,clear:Jn.clear}),await i("מסדר רחובות"),IM(),am({D:Pe,Buf:Gn,C:tn,ground:we,chunks:Vn,chunkOf:dh,cells:or,cellOf:rh,wallM:Hn,U:gf,hs:Ke,parkedGeo:$c(),parkedMat:Kc(!1)}),jm(0),zM(),Qt("#dest").onclick=()=>{document.body.classList.add("open"),Qt("#q").focus()},Qt("#more").onclick=n=>n.currentTarget.setAttribute("aria-expanded",document.body.classList.toggle("more")),Qt("#p-x").onclick=()=>document.body.classList.remove("open"),Qt("#stats").textContent=`${Zm.toLocaleString("he")} מבנים, ${Pe.sr.length} רחובות ו־${Bi.length} מקומות`,Qt("#date").textContent=Pe.date.slice(0,10).split("-").reverse().join("."),await VM||(Rf=!0,Mi="map",Qt("#esri").hidden=!0,Qt("[data-ground=sat]").textContent="צילום כללי",Qt("#nosat").hidden=!1);let t=await WM;(t.mode==="sat"||t.mode==="map")&&(Mi=t.mode),Mf(t.time||"day"),Ea("nav","fly"),Ea("ground",Mi),wa(),on.target.set(-600,100,-100),pe.position.set(3500,2600,1500),t.cam?(pe.position.fromArray(t.cam),on.target.fromArray(t.at),fn()):e0(1),innerWidth>=760&&document.body.classList.add("open"),wa(),nh?.snapshot?.(()=>({cam:pe.position.toArray(),at:Sa().toArray(),time:ba,mode:Mi})),Qt("#load").remove(),requestAnimationFrame(i0);let e=[ym().then(()=>{Jp();for(let n of[Hn,mh,...Vn.flatMap(s=>[s.mat,s.rmat])])n.needsUpdate=!0;fn(4)}).catch(n=>console.warn("materials",n)),Ue.userData.load(af).then(()=>{yf(),fn()}).catch(n=>console.warn("car",n))];Promise.allSettled(e).then(SM).catch(n=>console.warn("trees",n)),window.KSV={D:Pe,cabins:Ma,get drv(){return Jn},put(n,s,r){Ue.position.x=n,Ue.position.z=s,r!==void 0&&(We=r),Ve=0},get head(){return We},get spd(){return Ve},setFloors:If,get cur(){return ms},heightOf:lh,camera:pe,ctl:on,renderer:xn,chunks:Vn,goTo:Ta,setNav:Aa,setTime:Mf,tick:s0,stat:Ef,car:Ue,keys:Kn,places:Bi,pick:Pf,ground:we,hit:Nn,get jobs(){return ya},get fails(){return qm}}})().catch(i=>{console.error(i),Qt("#load span").textContent="ההדמיה לא נטענה: "+i.message})});XM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
