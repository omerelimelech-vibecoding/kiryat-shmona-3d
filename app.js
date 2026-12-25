(()=>{var $i=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Pm=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Im(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){let i=wo("canvas");return i.style.display="block",i}function _u(...i){let t="THREE."+i.shift();wr?wr("log",t,...i):console.log(t,...i)}function Hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=Hd(i);let t="THREE."+i.shift();if(wr)wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Hd(i);let t="THREE."+i.shift();if(wr)wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in vf||(vf[t]=!0,re(...i))}function Gd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function vu(i,t){return(i%t+t)%t}function Nm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Um(i,t,e){return i!==t?(e-i)/(t-i):0}function vo(i,t,e){return(1-e)*i+e*t}function Fm(i,t,e,n){return vo(i,t,1-Math.exp(-e*n))}function Om(i,t=1){return t-Math.abs(vu(i,t*2)-t)}function Bm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function km(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hm(i,t){return i+Math.random()*(t-i)}function Gm(i){return i*(.5-Math.random())}function Vm(i){i!==void 0&&(yf=i);let t=yf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(i){return i*_o}function Xm(i){return i*Tr}function qm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ym(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Jm(){let i={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[So]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}function xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function wh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function fg(i,t,e,n,s,r,o,a){let l;if(t.side===Pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===As,a),l===null)return null;Za.copy(a),Za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Za);return c<e.near||c>e.far?null:{distance:c,point:Za.clone(),object:i}}function Ja(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ha),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va);let h=fg(i,t,e,n,Ha,Ga,Va,Of);if(h){let f=new F;Ro.getBarycoord(Of,Ha,Ga,Va,f),s&&(i.getVertexAttribute("uv",a,Wa),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),h.uv=new Et().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),r&&(i.getVertexAttribute("uv1",a,Wa),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),h.uv1=new Et().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),o&&(i.getVertexAttribute("normal",a,Nf),i.getVertexAttribute("normal",l,Uf),i.getVertexAttribute("normal",c,Ff),h.normal=new F().addScaledVector(Nf,f.x).addScaledVector(Uf,f.y).addScaledVector(Ff,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Ro.getNormal(Ha,Ga,Va,u.normal),h.face=u,h.barycoord=f}return h}function Qa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ml.fromBufferAttribute(a,s),bl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ml,bl,Ih,Gf)>n)return;Ih.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ih);if(!(c<t.near||c>t.far))return{distance:c,point:Gf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Mu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Yf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function mg(i,t){let e=1-i;return e*e*t}function gg(i,t){return 2*(1-i)*i*t}function xg(i,t){return i*i*t}function yo(i,t,e,n){return mg(i,t)+gg(i,e)+xg(i,n)}function _g(i,t){let e=1-i;return e*e*e*t}function vg(i,t){let e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function Mg(i,t){return i*i*i*t}function Mo(i,t,e,n,s){return _g(i,t)+vg(i,e)+yg(i,n)+Mg(i,s)}function bg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Fo(r,o,e,a,l,c,0),o}function Yd(i,t,e,n,s){let r;if(s===Bg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jf(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(Bo(r),r=r.next),r}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||tn(e.prev,e,e.next)===0)){if(Bo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Eg(i,n,s,r):Sg(i)){t.push(l.i,i.i,c.i),Bo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wg(Ws(i),t),Fo(i,t,e,n,s,r,2)):o===2&&Tg(i,t,e,n,s,r):Fo(Ws(i),t,e,n,s,r,1);break}}}function Sg(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&xo(s,a,r,l,o,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Eg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),_=Math.max(a,l,c),m=Math.max(h,f,u),g=kh(d,p,t,e,n),v=kh(_,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&xo(a,h,l,f,c,u,b.x,b.y)&&tn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&xo(a,h,l,f,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&xo(a,h,l,f,c,u,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&xo(a,h,l,f,c,u,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ur(n,s)&&Jd(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),Bo(e),Bo(e.next),e=i=s),e=e.next}while(e!==i);return Ws(e)}function Tg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ug(o,a)){let l=$d(o,a);o=Ws(o,o.next),l=Ws(l,l.next),Fo(o,t,e,n,s,r,0),Fo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ag(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Yd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ng(c))}s.sort(Rg);for(let r=0;r<s.length;r++)e=Cg(s[r],e);return e}function Rg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Cg(i,t){let e=Pg(i,t);if(!e)return t;let n=$d(e,i);return Ws(n,n.next),Ws(e,e.next)}function Pg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,e))return e;do{if(Ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ig(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ig(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Lg(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ng(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Zd(i,t,e,n,s,r,o,a)}function Ug(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fg(i,t)&&(Oo(i,t)&&Oo(t,i)&&Og(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Ur(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Jd(i,t,e,n){let s=el(tn(i,t,e)),r=el(tn(i,t,n)),o=el(tn(e,n,i)),a=el(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&tl(i,e,t)||r===0&&tl(i,n,t)||o===0&&tl(e,i,n)||a===0&&tl(e,t,n))}function tl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function el(i){return i>0?1:i<0?-1:0}function Fg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Og(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $d(i,t){let e=Hh(i.i,i.x,i.y),n=Hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jf(i,t,e,n){let s=Hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function $f(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(jf(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function jf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function _r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=jd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Gg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Qf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function od(i,t){return i.distance-t.distance}function Xh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xh(r[o],t,e,!0)}}function wu(i,t,e,n){let s=jg(n);switch(e){case hu:return i*t;case Kl:return i*t/s.components*s.byteLength;case jl:return i*t/s.components*s.byteLength;case Cs:return i*t*2/s.components*s.byteLength;case Ql:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case oc:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:case ia:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(i){switch(i){case Xn:case ou:return{byteLength:1,components:1};case Gr:case au:case Ai:return{byteLength:2,components:1};case Jl:case $l:return{byteLength:2,components:4};case Ti:case Zl:case Hn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var ui,Ei,ad,Yh,ld,Ys,cd,kr,As,Pn,nn,Zs,Hr,Zo,Zh,Jh,hd,Js,ud,fd,dd,pd,md,gd,xd,_d,$h,Kh,vd,yd,Md,bd,Sd,Ed,wd,Td,Ad,ll,cl,hl,br,ul,fl,dl,pl,Jo,Rd,Cd,Wn,jh,Qh,tu,$o,eu,nu,iu,su,rs,Rs,Ko,jo,Sr,Ui,ml,en,Yl,ru,Tn,Pd,wi,Xn,ou,au,Gr,Zl,Ti,Hn,Ai,Jl,$l,$s,lu,cu,hu,uu,Ri,Fi,zi,Kl,jl,Cs,Ql,tc,Qo,ta,ea,na,ec,nc,ic,sc,rc,oc,ac,lc,cc,ia,hc,uc,fc,dc,pc,mc,gc,xc,_c,vc,yc,Mc,bc,Sc,Ec,wc,Tc,Ac,Rc,Cc,sa,Pc,bo,gl,ol,Fh,Oh,Bh,zh,Id,Vr,Ld,os,ln,So,Eo,Oe,al,fu,du,Dd,Nd,Ud,Fd,pu,Od,Bd,mu,gu,zd,xu,ai,Er,Lm,vf,wr,Vd,yi,In,yf,_o,Tr,Ic,Et,Ve,F,hh,Mf,pe,uh,bf,Sf,we,ar,xl,$m,Ar,Km,dh,An,He,_l,Kn,To,vl,Ee,lr,gi,jm,Qm,gs,Pa,Jn,Ef,wf,Mi,Rr,tg,Tf,cr,Ki,Ia,co,eg,ng,Af,Rf,Cf,Pf,ig,hr,ph,mh,gh,Bn,hn,sg,Cr,qd,xi,Os,ee,Ln,Ao,Pr,_i,ji,_h,Qi,ur,fr,If,vh,yh,Mh,bh,Sh,Eh,Ro,Oi,ts,vi,La,dr,pr,mr,xs,_s,Bs,ho,Da,Na,zs,rg,mn,Ua,og,un,Ir,Lr,$t,ag,uo,Th,is,lg,oi,Ah,gr,$n,fo,Di,Fa,Oa,Te,Rh,cg,hg,Fn,ug,bi,es,Ch,Ba,za,ys,Rn,Lf,ks,ka,Df,Ha,Ga,Va,Nf,Uf,Ff,Wa,Xa,qa,Ph,Ya,Of,Za,ne,Gs,Dr,xr,Bf,$a,zf,dg,po,mo,jn,Hs,pg,Ka,Ms,kf,yl,bs,Ml,bl,Hf,go,ja,Ih,Gf,Vs,Vf,Wf,Co,Po,Si,ss,Io,Lo,zn,Bi,Cn,Do,Sl,Qn,No,El,Xf,qf,Lh,Dh,Nh,wl,Tl,Al,Rl,Nr,Cl,Pl,Il,Zf,Uo,Gh,Ss,Xs,Fr,kn,ci,Kd,kg,Hg,hi,Ll,Or,zo,ko,je,Dl,Nl,Es,Ul,Fl,Ol,Bl,ti,ws,zl,kl,Hl,Ho,Ts,Gl,Vl,Qd,Wl,Go,Vo,Uh,ed,nd,Xl,il,sl,Ni,Wo,vs,id,sd,On,Xo,Vh,qo,vr,yr,Br,ql,Su,Wg,Eu,Xg,qg,Yg,Zg,Jg,$g,Kg,rl,Wh,Je,o1,rd,qs,zr,qh,Yo,Tu=$i(()=>{ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ad=0,Yh=1,ld=2,Ys=1,cd=2,kr=3,As=0,Pn=1,nn=2,Zs=0,Hr=1,Zo=2,Zh=3,Jh=4,hd=5,Js=100,ud=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,_d=203,$h=204,Kh=205,vd=206,yd=207,Md=208,bd=209,Sd=210,Ed=211,wd=212,Td=213,Ad=214,ll=0,cl=1,hl=2,br=3,ul=4,fl=5,dl=6,pl=7,Jo=0,Rd=1,Cd=2,Wn=0,jh=1,Qh=2,tu=3,$o=4,eu=5,nu=6,iu=7,su=300,rs=301,Rs=302,Ko=303,jo=304,Sr=1e3,Ui=1001,ml=1002,en=1003,Yl=1004,ru=1005,Tn=1006,Pd=1007,wi=1008,Xn=1009,ou=1010,au=1011,Gr=1012,Zl=1013,Ti=1014,Hn=1015,Ai=1016,Jl=1017,$l=1018,$s=1020,lu=35902,cu=35899,hu=1021,uu=1022,Ri=1023,Fi=1026,zi=1027,Kl=1028,jl=1029,Cs=1030,Ql=1031,tc=1033,Qo=33776,ta=33777,ea=33778,na=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37488,cc=37489,ia=37490,hc=37491,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,xc=37814,_c=37815,vc=37816,yc=37817,Mc=37818,bc=37819,Sc=37820,Ec=37821,wc=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,sa=36285,Pc=36286,bo=2300,gl=2301,ol=2302,Fh=2303,Oh=2400,Bh=2401,zh=2402,Id=3200,Vr=0,Ld=1,os="",ln="srgb",So="srgb-linear",Eo="linear",Oe="srgb",al=7680,fu=7682,du=514,Dd=519,Nd=512,Ud=513,Fd=514,pu=515,Od=516,Bd=517,mu=518,gu=519,zd=35044,xu="300 es",ai=2e3,Er=2001;Lm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lm.Float16Array=Float16Array);vf={},wr=null;Vd={[ll]:ll,[hl]:dl,[ul]:ul,[br]:fl,[cl]:cl,[dl]:hl,[pl]:pl,[fl]:br},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,_o=Math.PI/180,Tr=180/Math.PI;Ic={DEG2RAD:_o,RAD2DEG:Tr,generateUUID:Wr,clamp:me,euclideanModulo:vu,mapLinear:Nm,inverseLerp:Um,lerp:vo,damp:Fm,pingpong:Om,smoothstep:Bm,smootherstep:zm,randInt:km,randFloat:Hm,randFloatSpread:Gm,seededRandom:Vm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:ra,setQuaternionFromProperEuler:Zm,normalize:Xd,denormalize:Wd},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+_*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hh=new F,Mf=new Ve,pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],v=s[1],b=s[4],y=s[7],T=s[2],M=s[5],x=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*m+a*b+l*M,r[6]=o*g+a*y+l*x,r[1]=c*_+h*v+f*T,r[4]=c*m+h*b+f*M,r[7]=c*g+h*y+f*x,r[2]=u*_+d*v+p*T,r[5]=u*m+d*b+p*M,r[8]=u*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new pe,bf=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we=Jm();xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=wo("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$m=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fh(s[o].image)):r.push(fh(s[o]))}else r=fh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Km=0,dh=new F,An=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=Tn,o=wi,a=Ri,l=Xn,c=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Wr(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=su;An.DEFAULT_ANISOTROPY=1;He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,T=(g+1)/2,M=(h+u)/4,x=(f+_)/4,S=(p+m)/4;return b>y&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=x/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},To=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},vl=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u+_*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),gs.crossVectors(n,Jn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),gs.crossVectors(n,Jn)),gs.normalize(),Pa.crossVectors(Jn,gs),s[0]=gs.x,s[4]=Pa.x,s[8]=Jn.x,s[1]=gs.y,s[5]=Pa.y,s[9]=Jn.y,s[2]=gs.z,s[6]=Pa.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],b=n[7],y=n[11],T=n[15],M=s[0],x=s[4],S=s[8],L=s[12],A=s[1],k=s[5],V=s[9],R=s[13],N=s[2],U=s[6],B=s[10],z=s[14],X=s[3],W=s[7],et=s[11],xt=s[15];return r[0]=o*M+a*A+l*N+c*X,r[4]=o*x+a*k+l*U+c*W,r[8]=o*S+a*V+l*B+c*et,r[12]=o*L+a*R+l*z+c*xt,r[1]=h*M+f*A+u*N+d*X,r[5]=h*x+f*k+u*U+d*W,r[9]=h*S+f*V+u*B+d*et,r[13]=h*L+f*R+u*z+d*xt,r[2]=p*M+_*A+m*N+g*X,r[6]=p*x+_*k+m*U+g*W,r[10]=p*S+_*V+m*B+g*et,r[14]=p*L+_*R+m*z+g*xt,r[3]=v*M+b*A+y*N+T*X,r[7]=v*x+b*k+y*U+T*W,r[11]=v*S+b*V+y*B+T*et,r[15]=v*L+b*R+y*z+T*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*d-c*u,b=a*d-c*f,y=a*u-l*f,T=o*d-c*h,M=o*u-l*h,x=o*f-a*h;return e*(_*v-m*b+g*y)-n*(p*v-m*T+g*M)+s*(p*b-_*T+g*x)-r*(p*y-_*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*a-n*o,b=e*l-s*o,y=e*c-r*o,T=n*l-s*a,M=n*c-r*a,x=s*c-r*l,S=h*_-f*p,L=h*m-u*p,A=h*g-d*p,k=f*m-u*_,V=f*g-d*_,R=u*g-d*m,N=v*R-b*V+y*k+T*A-M*L+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(a*R-l*V+c*k)*U,t[1]=(s*V-n*R-r*k)*U,t[2]=(_*x-m*M+g*T)*U,t[3]=(u*M-f*x-d*T)*U,t[4]=(l*A-o*R-c*L)*U,t[5]=(e*R-s*A+r*L)*U,t[6]=(m*y-p*x-g*b)*U,t[7]=(h*x-u*y+d*b)*U,t[8]=(o*V-a*A+c*S)*U,t[9]=(n*A-e*V-r*S)*U,t[10]=(p*M-_*y+g*v)*U,t[11]=(f*y-h*M-d*v)*U,t[12]=(a*L-o*k-l*S)*U,t[13]=(e*k-n*L+s*S)*U,t[14]=(_*b-p*T-m*v)*U,t[15]=(h*T-f*b+u*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,_=o*h,m=o*f,g=a*f,v=l*c,b=l*h,y=l*f,T=n.x,M=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(d+y)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(u+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+b)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=lr.set(s[0],s[1],s[2]).length(),a=lr.set(s[4],s[5],s[6]).length(),l=lr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Er)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Er)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},lr=new F,gi=new Ee,jm=new F(0,0,0),Qm=new F(1,1,1),gs=new F,Pa=new F,Jn=new F,Ef=new Ee,wf=new Ve,Mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,Tf=new F,cr=new Ve,Ki=new Ee,Ia=new F,co=new F,eg=new F,ng=new Ve,Af=new F(1,0,0),Rf=new F(0,1,0),Cf=new F(0,0,1),Pf={type:"added"},ig={type:"removed"},hr={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,Bn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Mi,n=new Ve,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new pe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Rf,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Rf,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(co,Ia,this.up):Ki.lookAt(Ia,co,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(Ki),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pf),hr.child=t,this.dispatchEvent(hr),hr.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pf),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=t}};Bn.DEFAULT_UP=new F(0,1,0);hn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Os={h:0,s:0,l:0};ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=vu(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xh(o,r,t+1/3),this.g=xh(o,r,t),this.b=xh(o,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return we.workingToColorSpace(Ln.copy(this),t),Math.round(me(Ln.r*255,0,255))*65536+Math.round(me(Ln.g*255,0,255))*256+Math.round(me(Ln.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=ln){we.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Os),xi.s===0&&(xi.h=Os.h),Os.s===0&&(Os.h=xi.h);let n=vo(xi.h,Os.h,e),s=vo(xi.s,Os.s,e),r=vo(xi.l,Os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ee;ee.NAMES=qd;Ao=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new F,ji=new F,_h=new F,Qi=new F,ur=new F,fr=new F,If=new F,vh=new F,yh=new F,Mh=new F,bh=new He,Sh=new He,Eh=new He,Ro=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),ji.subVectors(n,e),_h.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(ji),l=_i.dot(_h),c=ji.dot(ji),h=ji.dot(_h),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),ji.subVectors(t,e),_i.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),vh.subVectors(t,n);let l=ur.dot(vh),c=fr.dot(vh);if(l<=0&&c<=0)return e.copy(n);yh.subVectors(t,s);let h=ur.dot(yh),f=fr.dot(yh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);Mh.subVectors(t,r);let d=ur.dot(Mh),p=fr.dot(Mh);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(fr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return If.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(If,a);let g=1/(m+_+u);return o=_*g,a=u*g,e.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ho),Da.subVectors(this.max,ho),dr.subVectors(t.a,ho),pr.subVectors(t.b,ho),mr.subVectors(t.c,ho),!wh(rg,dr,pr,mr,Da)))return!1;xs.subVectors(pr,dr),_s.subVectors(mr,pr),Bs.subVectors(dr,mr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Bs.z,Bs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Bs.z,0,-Bs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Bs.y,Bs.x,0];return wh(e,dr,pr,mr,Da)?(Na.crossVectors(xs,_s),e=[Na.x,Na.y,Na.z],wh(e,dr,pr,mr,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new F,new F,new F,new F,new F,new F,new F,new F],vi=new F,La=new Oi,dr=new F,pr=new F,mr=new F,xs=new F,_s=new F,Bs=new F,ho=new F,Da=new F,Na=new F,zs=new F,rg=[1,0,0,0,1,0,0,0,1];mn=new F,Ua=new Et,og=0,un=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xd(t,this.array)}},Ir=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Lr=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}},$t=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},ag=new Oi,uo=new F,Th=new F,is=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ag.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;uo.subVectors(t,this.center);let e=uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(uo.copy(t.center).add(Th)),this.expandByPoint(uo.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lg=0,oi=new Ee,Ah=new Bn,gr=new F,$n=new Oi,fo=new Oi,Di=new F,Fa=new F,Oa=new F,Te=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Im(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,$n.min),Oa.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Oa)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Fa.addVectors($n.min,fo.min),Oa.addVectors($n.max,fo.max),$n.expandByPoint(Fa),$n.expandByPoint(Oa)):($n.expandByPoint(fo.min),$n.expandByPoint(fo.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Di.fromBufferAttribute(a,c),l&&(gr.fromBufferAttribute(t,c),Di.add(gr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new F,l[L]=new F;let h=new F,f=new F,u=new F,d=new Et,p=new Et,_=new Et,m=new F,g=new F;function v(L,A,k){c[L]=c[A]=c[k]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,k),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,k),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let V=1/(p.x*_.y-_.x*p.y);isFinite(V)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(V),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(V),a[L].add(m),a[A].add(m),a[k].add(m),l[L].add(g),l[A].add(g),l[k].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,A=b.length;L<A;++L){let k=b[L],V=k.start,R=k.count;for(let N=V,U=Math.min(t.count,V+R);N<U;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new F,T=new F,M=new F,x=new F;function S(L){M.fromBufferAttribute(s,L),x.copy(M);let A=a[L];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,A);let V=T.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,V)}for(let L=0,A=n.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new un(u,h,f)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rh=new F,cg=new F,hg=new pe,Fn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rh.subVectors(n,e).cross(cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hg.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ug=0,bi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Hr,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Kh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},es=new F,Ch=new F,Ba=new F,za=new F,ys=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ch.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Ch);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(Ba,u),d}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,S,L,A,k,V,R,N,U,B,z,X;if(y>=T&&y>=M?(L=l,V=f,U=p,X=g,l>=0?(x=c,S=h,A=u,k=d,R=_,N=m,B=v,z=b):(x=h,S=c,A=d,k=u,R=m,N=_,B=b,z=v)):T>=M?(L=c,V=u,U=_,X=v,c>=0?(x=h,S=l,A=d,k=f,R=m,N=p,B=b,z=g):(x=l,S=h,A=f,k=d,R=p,N=m,B=g,z=b)):(L=h,V=d,U=m,X=b,h>=0?(x=l,S=c,A=f,k=u,R=p,N=_,B=g,z=v):(x=c,S=l,A=u,k=f,R=_,N=p,B=v,z=g)),L===0)return null;let W=x/L,et=S/L,xt=1/L,pt=A-W*V,at=k-et*V,I=R-W*U,K=N-et*U,tt=B-W*X,ot=z-et*X,nt=tt*K-ot*I,mt=pt*ot-at*tt,_t=I*at-K*pt;if(s){if(nt<0||mt<0||_t<0)return null}else if((nt<0||mt<0||_t<0)&&(nt>0||mt>0||_t>0))return null;let vt=nt+mt+_t;if(vt===0)return null;let It=xt*(nt*V+mt*U+_t*X);return(vt>0?It<0:It>0)?null:this.at(It/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rn=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lf=new Ee,ks=new ys,ka=new is,Df=new F,Ha=new F,Ga=new F,Va=new F,Nf=new F,Uf=new F,Ff=new F,Wa=new Et,Xa=new Et,qa=new Et,Ph=new He,Ya=new He,Of=new F,Za=new F,ne=class extends Bn{constructor(t=new Te,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Ph.fromBufferAttribute(o[c],e),a?Ya.addScaledVector(Ph,f):Ya.addScaledVector(Ph.sub(n),f))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(ka.containsPoint(ks.origin)===!1&&(ks.intersectSphere(ka,Df)===null||ks.origin.distanceToSquared(Df)>(t.far-t.near)**2))&&(Lf.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=b;y<T;y+=3){let M=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=Ja(this,g,t,n,c,h,f,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Ja(this,o,t,n,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=b;y<T;y+=3){let M=y,x=y+1,S=y+2;s=Ja(this,g,t,n,c,h,f,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,b=m+1,y=m+2;s=Ja(this,o,t,n,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Gs=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dr=class extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Ee,Bf=new Ee,$a=[],zf=new Oi,dg=new Ee,po=new ne,mo=new is,jn=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),zf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),mo.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(n),t.ray.intersectsSphere(mo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Bf.multiplyMatrices(n,xr),po.matrixWorld=Bf,po.raycast(t,$a);for(let o=0,a=$a.length;o<a;o++){let l=$a[o];l.instanceId=r,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,Kl,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new is,pg=new Et(.5,.5),Ka=new F,Ms=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],v=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,g-p,T-v).normalize(),s[1].setComponents(c+o,d+h,g+p,T+v).normalize(),s[2].setComponents(c+a,d+f,g+_,T+b).normalize(),s[3].setComponents(c-a,d-f,g-_,T-b).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,g-m,T-y).normalize();else if(s[4].setComponents(c-l,d-u,g-m,T-y).normalize(),e===ai)s[5].setComponents(c+l,d+u,g+m,T+y).normalize();else if(e===Er)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=pg.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kf=new Ee,yl=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(kf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},bs=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ml=new F,bl=new F,Hf=new Ee,go=new ys,ja=new is,Ih=new F,Gf=new F,Vs=class extends Bn{constructor(t=new Te,e=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ml.fromBufferAttribute(e,s-1),bl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(bl);t.setAttribute("lineDistance",new $t(n,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;Hf.copy(s).invert(),go.copy(t.ray).applyMatrix4(Hf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=h.getX(_),v=h.getX(_+1),b=Qa(this,t,go,l,g,v,_);b&&e.push(b)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(d),g=Qa(this,t,go,l,_,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let g=Qa(this,t,go,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Qa(this,t,go,l,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Vf=new F,Wf=new F,Co=class extends Vs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vf.fromBufferAttribute(e,s),Wf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vf.distanceTo(Wf);t.setAttribute("lineDistance",new $t(n,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends An{constructor(t=[],e=rs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Si=class extends An{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends An{constructor(t,e,n=Ti,s,r,o,a=en,l=en,c,h=Fi,f=1){if(h!==Fi&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Io=class extends ss{constructor(t,e=Ti,n=rs,s,r,o=en,a=en,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lo=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function p(_,m,g,v,b,y,T,M,x,S,L){let A=y/x,k=T/S,V=y/2,R=T/2,N=M/2,U=x+1,B=S+1,z=0,X=0,W=new F;for(let et=0;et<B;et++){let xt=et*k-R;for(let pt=0;pt<U;pt++){let at=pt*A-V;W[_]=at*v,W[m]=xt*b,W[g]=N,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),f.push(pt/x),f.push(1-et/S),z+=1}}for(let et=0;et<S;et++)for(let xt=0;xt<x;xt++){let pt=u+xt+U*et,at=u+xt+U*(et+1),I=u+(xt+1)+U*(et+1),K=u+(xt+1)+U*et;l.push(pt,at,K),l.push(at,I,K),X+=6}a.addGroup(d,X,L),d+=X,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bi=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function v(){let y=new F,T=new F,M=0,x=(e-t)/n;for(let S=0;S<=r;S++){let L=[],A=S/r,k=A*(e-t)+t;for(let V=0;V<=s;V++){let R=V/s,N=R*l+a,U=Math.sin(N),B=Math.cos(N);T.x=k*U,T.y=-A*n+m,T.z=k*B,f.push(T.x,T.y,T.z),y.set(U,x,B).normalize(),u.push(y.x,y.y,y.z),d.push(R,1-A),L.push(p++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let A=_[L][S],k=_[L+1][S],V=_[L+1][S+1],R=_[L][S+1];(t>0||L!==0)&&(h.push(A,k,R),M+=3),(e>0||L!==r-1)&&(h.push(k,V,R),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let T=p,M=new Et,x=new F,S=0,L=y===!0?t:e,A=y===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;let k=p;for(let V=0;V<=s;V++){let N=V/s*l+a,U=Math.cos(N),B=Math.sin(N);x.x=L*B,x.y=m*A,x.z=L*U,f.push(x.x,x.y,x.z),u.push(0,A,0),M.x=U*.5+.5,M.y=B*.5*A+.5,d.push(M.x,M.y),p++}for(let V=0;V<s;V++){let R=T+V,N=k+V;y===!0?h.push(N,N+1,R):h.push(N+1,N,R),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends Cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sl=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new F,y=new F,T=new F;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],y),d(e[M+2],T),l(b,y,T,v)}function l(v,b,y,T){let M=T+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let L=v.clone().lerp(y,S/M),A=b.clone().lerp(y,S/M),k=M-S;for(let V=0;V<=k;V++)V===0&&S===M?x[S][V]=L:x[S][V]=L.clone().lerp(A,V/k)}for(let S=0;S<M;S++)for(let L=0;L<2*(M-S)-1;L++){let A=Math.floor(L/2);L%2===0?(u(x[S][A+1]),u(x[S+1][A]),u(x[S][A])):(u(x[S][A+1]),u(x[S+1][A+1]),u(x[S+1][A]))}}function c(v){let b=new F;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new F;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;o.push(y,1-T)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let b=o[v+0],y=o[v+2],T=o[v+4],M=Math.max(b,y,T),x=Math.min(b,y,T);M>.9&&x<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let v=new F,b=new F,y=new F,T=new F,M=new Et,x=new Et,S=new Et;for(let L=0,A=0;L<r.length;L+=9,A+=6){v.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),T.copy(v).add(b).add(y).divideScalar(3);let k=m(T);_(M,A+0,v,k),_(x,A+2,b,k),_(S,A+4,y,k)}}function _(v,b,y,T){T<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Ee;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},No=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends No{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Xf=new F,qf=new F,Lh=new Mu,Dh=new Mu,Nh=new Mu,wl=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qf.subVectors(s[0],s[1]).add(s[0]),c=qf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Lh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),Dh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),Nh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Dh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Nh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Lh.calc(l),Dh.calc(l),Nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Tl=class extends Qn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Qn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y),Mo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends Qn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends Qn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Qn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends Qn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(yo(t,s.x,r.x,o.x),yo(t,s.y,r.y,o.y),yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Yf(a,l.x,c.x,h.x,f.x),Yf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:wl,CubicBezierCurve:Tl,CubicBezierCurve3:Al,EllipseCurve:No,LineCurve:Rl,LineCurve3:Nr,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Pl,SplineCurve:Il}),Uo=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};Gh=class{static triangulate(t,e,n=2){return bg(t,e,n)}},Ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$f(t),Kf(n,t);let o=t.length;e.forEach($f);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kf(n,e[l]);let a=Gh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Xs=class i extends Sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fr=class i extends Te{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new F,u=new Et,d=new F,p=new F,_=new F,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*s,y=Math.sin(b),T=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*T,o.push(f.x,f.y,f.z),u.x=v/e,u.y=M/(t.length-1),a.push(u.x,u.y);let x=l[3*M+0]*y,S=l[3*M+1],L=l[3*M+0]*T;c.push(x,S,L)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,T=y,M=y+t.length,x=y+t.length+1,S=y+1;r.push(T,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},kn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let b=0;b<c;b++){let y=b*f-r;p.push(y,-v,0),_.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),M=v+1+c*g;d.push(b,y,M),d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ci=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new F,u=new F,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,y=o+b*a,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let L=S/e,A=s+L*r;f.x=-M*Math.cos(A),f.y=T,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(L+x,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],T=h[g+1][v],M=h[g+1][v+1];(g!==0||o>0)&&d.push(b,y,M),(g!==n-1||l<Math.PI)&&d.push(y,T,M)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Kd={clone:Ks,merge:Dn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ll=class extends hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Or=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends Or{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){li('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ko=class extends bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ee(16777215),this.specular=new ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},je=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dl=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,l=2*n-e;break;case zh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+v*o[c+T]+b*o[l+T]+y*o[f+T];return r}},Fl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ol=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bl=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*u+p*2,v=f[g],b=f[g+1],y=t*u+p*2,T=h[y],M=h[y+1],x=Vg(n,e,v,T,s);r[p]=jd(x,_,b,M,m)}return r}};ti=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nl(t.settings)&&(n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bo:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break;case Fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nl(this.settings)&&(Qf(this.settings.inTangents,t),Qf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nl(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=gl;ws=class extends ti{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=bo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;zl=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="color";kl=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="number";Hl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ho=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;Ts=class extends ti{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=bo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;Gl=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}};Gl.prototype.ValueTypeName="vector";Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qd=new Vl,Wl=class{constructor(t){this.manager=t!==void 0?t:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";Go=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vo=class extends Go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uh=new Ee,ed=new F,nd=new F,Xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new F,sl=new Ve,Ni=new F,Wo=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,sl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(il,sl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new F,id=new Et,sd=new Et,On=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_o*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xo=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Xl{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new Vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},vr=-90,yr=1,Br=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(vr,yr,t,e);s.layers=this.layers,this.add(s);let r=new On(vr,yr,t,e);r.layers=this.layers,this.add(r);let o=new On(vr,yr,t,e);o.layers=this.layers,this.add(o);let a=new On(vr,yr,t,e);a.layers=this.layers,this.add(a);let l=new On(vr,yr,t,e);l.layers=this.layers,this.add(l);let c=new On(vr,yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ql=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Su="\\[\\]\\.:\\/",Wg=new RegExp("["+Su+"]","g"),Eu="[^"+Su+"]",Xg="[^"+Su.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Eu),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),$g=new RegExp("^"+qg+Yg+Zg+Jg+"$"),Kg=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],Wh=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(e.objectIndex)||rl.includes(s)||rl.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Wh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];o1=new Float32Array(1),rd=new Ee,qs=class{constructor(t,e,n=0,s=1/0){this.ray=new ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,n=[]){return Xh(t,this,n,e),n.sort(od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xh(t[s],this,n,e);return n.sort(od),n}};zr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Yo=class extends yi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Mp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function r0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Uc(i,t,e){return new la(i,{minFilter:wi,generateMipmaps:t,type:Ai,colorSpace:So,depthBuffer:e})}function Yr(i,t,e){return new hi({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Pn,blending:Zs,depthTest:!1,depthWrite:!1})}function tp(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ep(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function H_(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function V_(i,t,e,n,s,r){let o=new ee(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===rs||x===Rs||x===Ko||x===jo)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Cu(i)),x.renderTarget=p.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let M=!1,x=_(T);x===null?b(o,a):x&&x.isColor&&(b(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new ne(new zn(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Ks(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=we.getTransfer(x.colorSpace)!==Oe,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ne(new kn(2,2),new hi({name:"BackgroundMaterial",uniforms:Ks(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=we.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,M){T.getRGB(Lc,bu(i)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:g,addToRenderList:v,dispose:y}}function W_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(k,V,R,N,U){let B=!1,z=f(k,N,R,V);r!==z&&(r=z,c(r.object)),B=d(k,N,R,U),B&&p(k,N,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(k,V,R,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function f(k,V,R,N){let U=N.wireframe===!0,B=n[V.id];B===void 0&&(B={},n[V.id]=B);let z=k.isInstancedMesh===!0?k.id:0,X=B[z];X===void 0&&(X={},B[z]=X);let W=X[R.id];W===void 0&&(W={},X[R.id]=W);let et=W[U];return et===void 0&&(et=u(l()),W[U]=et),et}function u(k){let V=[],R=[],N=[];for(let U=0;U<e;U++)V[U]=0,R[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:R,attributeDivisors:N,object:k,attributes:{},index:null}}function d(k,V,R,N){let U=r.attributes,B=V.attributes,z=0,X=R.getAttributes();for(let W in X)if(X[W].location>=0){let xt=U[W],pt=B[W];if(pt===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(pt=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(pt=k.instanceColor)),xt===void 0||xt.attribute!==pt||pt&&xt.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function p(k,V,R,N){let U={},B=V.attributes,z=0,X=R.getAttributes();for(let W in X)if(X[W].location>=0){let xt=B[W];xt===void 0&&(W==="instanceMatrix"&&k.instanceMatrix&&(xt=k.instanceMatrix),W==="instanceColor"&&k.instanceColor&&(xt=k.instanceColor));let pt={};pt.attribute=xt,xt&&xt.data&&(pt.data=xt.data),U[W]=pt,z++}r.attributes=U,r.attributesNum=z,r.index=N}function _(){let k=r.newAttributes;for(let V=0,R=k.length;V<R;V++)k[V]=0}function m(k){g(k,0)}function g(k,V){let R=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;R[k]=1,N[k]===0&&(i.enableVertexAttribArray(k),N[k]=1),U[k]!==V&&(i.vertexAttribDivisor(k,V),U[k]=V)}function v(){let k=r.newAttributes,V=r.enabledAttributes;for(let R=0,N=V.length;R<N;R++)V[R]!==k[R]&&(i.disableVertexAttribArray(R),V[R]=0)}function b(k,V,R,N,U,B,z){z===!0?i.vertexAttribIPointer(k,V,R,U,B):i.vertexAttribPointer(k,V,R,N,U,B)}function y(k,V,R,N){_();let U=N.attributes,B=R.getAttributes(),z=V.defaultAttributeValues;for(let X in B){let W=B[X];if(W.location>=0){let et=U[X];if(et===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(et=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(et=k.instanceColor)),et!==void 0){let xt=et.normalized,pt=et.itemSize,at=t.get(et);if(at===void 0)continue;let I=at.buffer,K=at.type,tt=at.bytesPerElement,ot=K===i.INT||K===i.UNSIGNED_INT||et.gpuType===Zl;if(et.isInterleavedBufferAttribute){let nt=et.data,mt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,_t=et.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)g(W.location+vt,nt.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,I);for(let vt=0;vt<W.locationSize;vt++)b(W.location+vt,pt/W.locationSize,K,xt,mt*tt,(_t+pt/W.locationSize*vt)*tt,ot)}else{if(et.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt,et.meshPerAttribute);k.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let nt=0;nt<W.locationSize;nt++)m(W.location+nt);i.bindBuffer(i.ARRAY_BUFFER,I);for(let nt=0;nt<W.locationSize;nt++)b(W.location+nt,pt/W.locationSize,K,xt,pt*tt,pt/W.locationSize*nt*tt,ot)}}else if(z!==void 0){let xt=z[X];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(W.location,xt);break;case 3:i.vertexAttrib3fv(W.location,xt);break;case 4:i.vertexAttrib4fv(W.location,xt);break;default:i.vertexAttrib1fv(W.location,xt)}}}}v()}function T(){L();for(let k in n){let V=n[k];for(let R in V){let N=V[R];for(let U in N){let B=N[U];for(let z in B)h(B[z].object),delete B[z];delete N[U]}}delete n[k]}}function M(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let R in V){let N=V[R];for(let U in N){let B=N[U];for(let z in B)h(B[z].object),delete B[z];delete N[U]}}delete n[k.id]}function x(k){for(let V in n){let R=n[V];for(let N in R){let U=R[N];if(U[k.id]===void 0)continue;let B=U[k.id];for(let z in B)h(B[z].object),delete B[z];delete U[k.id]}}}function S(k){for(let V in n){let R=n[V],N=k.isInstancedMesh===!0?k.id:0,U=R[N];if(U!==void 0){for(let B in U){let z=U[B];for(let X in z)h(z[X].object),delete z[X];delete U[B]}delete R[N],Object.keys(R).length===0&&delete n[V]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function X_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==Hn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:M}}function Y_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,b,d);for(let T=0;T!==b;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Q_(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function tv(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function ev(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J_}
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
	`)}function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ko||d===jo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new la(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ko||d===jo,_=d===rs||d===Rs;if(p||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new qr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new qr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Ko?u.mapping=rs:d===jo&&(u.mapping=Rs),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,b=m.count>=65535?Lr:Ir,y=new b(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,L=0;S<v;S+=3){let A=x[S+0],k=x[S+1],V=x[S+2];T[L++]=A,T[L++]=k,T[L++]=k,T[L++]=V,T[L++]=V,T[L++]=A}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let L=x+0,A=x+1,k=x+2;T[S++]=L,T[S++]=A,T[S++]=A,T[S++]=k,T[S++]=k,T[S++]=L}}y.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function rv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ov(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function av(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*f),x=new To(M,y,T,f);x.type=Hn,x.needsUpdate=!0;let S=b*4;for(let A=0;A<f;A++){let k=m[A],V=g[A],R=v[A],N=y*T*4*A;for(let U=0;U<k.count;U++){let B=U*S;d===!0&&(s.fromBufferAttribute(k,U),M[N+B+0]=s.x,M[N+B+1]=s.y,M[N+B+2]=s.z,M[N+B+3]=0),p===!0&&(s.fromBufferAttribute(V,U),M[N+B+4]=s.x,M[N+B+5]=s.y,M[N+B+6]=s.z,M[N+B+7]=0),_===!0&&(s.fromBufferAttribute(R,U),M[N+B+8]=s.x,M[N+B+9]=s.y,M[N+B+10]=s.z,M[N+B+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Et(y,T)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function hv(i,t,e,n,s,r){let o=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new Ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ne(h,f),d=new Xo(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,b=[],y=!1,T=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<b.length;S++){let L=b[S];L.setSize&&L.setSize(M,x)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let x=o.width,S=o.height;b.length>0&&a===null&&(a=new Kn(x,S,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(x,S,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&b.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new ss(x,S),r===!0&&(c.format=zi,c.type=$s)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<b.length;A++){let k=b[A];k.setSize&&k.setSize(x,S),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Wn&&b.length===0)return!1;if(v=x,x!==null){let S=x.width,L=x.height;(o.width!==S||o.height!==L)&&this.setSize(S,L)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Wn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let L=o,A=a;for(let k=0;k<b.length;k++){let V=b[k];V.enabled!==!1&&(V.render(M,A,L,S),V.needsSwap!==!1&&(L=A,A=A===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},we.getTransfer(p)===Oe&&(f.defines.SRGB_TRANSFER="");let k=cv[_];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oc(i,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;lp.set(n),i.uniformMatrix2fv(this.addr,!1,lp),_n(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;ap.set(n),i.uniformMatrix3fv(this.addr,!1,ap),_n(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),_n(e,n)}}function _v(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Bc(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(Tp):r=wp,e.setTexture2D(t||r,s)}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cp,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(Ap):r=Pp,e.setTextureCube(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rp,s)}function Pv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Sv;case 36295:return Ev;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Iv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function Uv(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function Hv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Vv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bc(Tp):o=wp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yv(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cp,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bc(Ap):o=Pp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Jv(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rp,r[o])}function $v(i){switch(i){case 5126:return Iv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}function cp(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(e,c===void 0?new Pu(a,i,t):new Iu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Lu(a),cp(e,f)),e=f}}}function hp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function ty(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function ey(i){we._getMatrix(up,we.workingColorSpace,i);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ty(i.getShaderSource(t),a)}else return r}function ny(i,t){let e=ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function sy(i,t){let e=iy[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ry(){we.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function ay(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function aa(i){return i!==""}function dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Du(i){return i.replace(cy,hy)}function hy(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Du(e)}function mp(i){return i.replace(uy,fy)}function fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function py(i){return dy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function gy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":my[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function _y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xy[i.combine]||"ENVMAP_BLENDING_NONE"}function vy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=py(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gy(e),f=_y(e),u=oy(e),d=ay(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(aa).join(`
`),m.length>0&&(m+=`
`)):(_=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),m=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?ye.tonemapping_pars_fragment:"",e.toneMapping!==Wn?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,ny("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),o=Du(o),o=dp(o,e),o=pp(o,e),a=Du(a),a=dp(a,e),a=pp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,b=g+m+a,y=hp(s,s.VERTEX_SHADER,v),T=hp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(T)||"",N=k.trim(),U=V.trim(),B=R.trim(),z=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let W=fp(s,y,"vertex"),et=fp(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+W+`
`+et)}else N!==""?re("WebGLProgram: Program Info Log:",N):(U===""||B==="")&&(X=!1);X&&(A.diagnostics={runnable:z,programLog:N,vertexShader:{log:U,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(y),s.deleteShader(T),x=new Xr(s,p),S=ly(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,jv)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function My(i){return i===Cs||i===ia||i===sa}function by(i,t,e,n,s,r){let o=new Rr,a=new Nu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,L,A,k,V){let R=A.fog,N=k.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||U,B),X=u[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&re("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,xt=et!==void 0?et.length:0,pt=0;N.morphAttributes.position!==void 0&&(pt=1),N.morphAttributes.normal!==void 0&&(pt=2),N.morphAttributes.color!==void 0&&(pt=3);let at,I,K,tt;if(X){let Bt=Hi[X];at=Bt.vertexShader,I=Bt.fragmentShader}else{at=x.vertexShader,I=x.fragmentShader;let Bt=a.getVertexShaderStage(x),ge=a.getFragmentShaderStage(x);a.update(x,Bt,ge),K=Bt.id,tt=ge.id}let ot=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),mt=k.isInstancedMesh===!0,_t=k.isBatchedMesh===!0,vt=!!x.map,It=!!x.matcap,Xt=!!z,Ht=Xt&&z.isPMREMTexture===!0,Jt=!!x.aoMap,oe=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,Kt=!!x.normalMap,_e=!!x.displacementMap,ve=!!x.emissiveMap,Pe=!!x.metalnessMap,We=!!x.roughnessMap,De=x.anisotropy>0,H=x.clearcoat>0,rn=x.diffuseRoughness>0,Se=x.dispersion>0,Ce=x.retroreflectivity>0,Lt=x.iridescence>0,Qe=x.sheen>0,Dt=x.transmission>0,ue=De&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,E=H&&!!x.clearcoatNormalMap,j=H&&!!x.clearcoatRoughnessMap,yt=rn&&!!x.diffuseRoughnessMap,dt=Lt&&!!x.iridescenceMap,Ct=Lt&&!!x.iridescenceThicknessMap,Nt=Qe&&!!x.sheenColorMap,ht=Qe&&!!x.sheenRoughnessMap,ft=!!x.specularMap,wt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,O=Dt&&!!x.transmissionMap,lt=Dt&&!!x.thicknessMap,Mt=!!x.gradientMap,St=!!x.alphaMap,Ut=x.alphaTest>0,Ft=!!x.alphaHash,ae=!!x.extensions,bt=Wn;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(bt=i.toneMapping);let le=Ht?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:I,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:_t,batchingColor:_t&&k._colorsTexture!==null,instancing:mt,instancingColor:mt&&k.instanceColor!==null,instancingMorph:mt&&k.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:It,envMap:Xt,envMapMode:Xt&&z.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?le.length-1:null,envMapSize:Ht?le[0].width:null,aoMap:Jt,lightMap:oe,bumpMap:Le,normalMap:Kt,displacementMap:_e,emissiveMap:ve,normalMapObjectSpace:Kt&&x.normalMapType===Ld,normalMapTangentSpace:Kt&&x.normalMapType===Vr,packedNormalMap:Kt&&x.normalMapType===Vr&&My(x.normalMap.format),metalnessMap:Pe,roughnessMap:We,anisotropy:De,anisotropyMap:ue,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:rn,diffuseRoughnessMap:yt,dispersion:Se,retroreflection:Ce,iridescence:Lt,iridescenceMap:dt,iridescenceThicknessMap:Ct,sheen:Qe,sheenColorMap:Nt,sheenRoughnessMap:ht,specularMap:ft,specularColorMap:wt,specularIntensityMap:Gt,transmission:Dt,transmissionMap:O,thicknessMap:lt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===Hr&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Ut,alphaHash:Ft,combine:x.combine,mapUv:vt&&d(x.map.channel),aoMapUv:Jt&&d(x.aoMap.channel),lightMapUv:oe&&d(x.lightMap.channel),bumpMapUv:Le&&d(x.bumpMap.channel),normalMapUv:Kt&&d(x.normalMap.channel),displacementMapUv:_e&&d(x.displacementMap.channel),emissiveMapUv:ve&&d(x.emissiveMap.channel),metalnessMapUv:Pe&&d(x.metalnessMap.channel),roughnessMapUv:We&&d(x.roughnessMap.channel),anisotropyMapUv:ue&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(x.sheenRoughnessMap.channel),specularMapUv:ft&&d(x.specularMap.channel),specularColorMapUv:wt&&d(x.specularColorMap.channel),specularIntensityMapUv:Gt&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:lt&&d(x.thicknessMap.channel),alphaMapUv:St&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Kt||De),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(vt||St),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Kt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&we.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&we.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===nn,flipSided:x.side===Pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=u[x.type],L;if(S){let A=Hi[S];L=Kd.clone(A.uniforms)}else L=x.uniforms;return L}function b(x,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new vy(i,S,x,s),c.push(L),h.set(S,L)),L}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function Sy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ey(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _p(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,_,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let b=a(u,d,p,_,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,d,p,_,m,g){let v=a(u,d,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||Ey),n.length>1&&n.sort(d||xp),s.length>1&&s.sort(d||xp)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function wy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _p,i.set(n,[o])):s>=r.length?(o=new _p,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ee};break;case"SpotLight":e={position:new F,direction:new F,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Py(i){let t=new Ty,e=Ay(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Ee,o=new Ee;function a(c){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,g=0,v=0,b=0,y=0,T=0,M=0,x=0,S=0,L=0;c.sort(Cy);for(let k=0,V=c.length;k<V;k++){let R=c[k],N=R.color,U=R.intensity,B=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Cs?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=N.r*U,f+=N.g*U,u+=N.b*U;else if(R.isSunLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,et=e.get(R);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=z;let xt=W.getViewportCount();for(let pt=0;pt<xt;pt++)n.sunShadowMatrix[_+pt]=W.getMatrix(pt),n.sunShadowCascade[_+pt]=W._cascadeData[pt];_+=xt,p++}n.sun[d]=X,d++}else if(R.isDirectionalLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,et=e.get(R);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,T++}n.directional[m]=X,m++}else if(R.isSpotLight){let X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(N).multiplyScalar(U),X.distance=B,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[v]=X;let W=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,W.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[v]=W.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=z,x++}v++}else if(R.isRectAreaLight){let X=t.get(R);X.color.copy(N).multiplyScalar(U),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=X,b++}else if(R.isPointLight){let X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){let W=R.shadow,et=e.get(R);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,et.shadowCameraNear=W.camera.near,et.shadowCameraFar=W.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=X,g++}else if(R.isHemisphereLight){let X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(U),X.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[y]=X,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=S,n.version=Ry++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function vp(i){let t=new Py(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Iy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vp(i),t.set(s,[a])):r>=o.length?(a=new vp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Fy(i,t,e){let n=new Ms,s=new Et,r=new Et,o=new He,a=new Dl,l=new Nl,c={},h=e.maxTextureSize,f={[As]:Pn,[Pn]:As,[nn]:nn},u=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===cd&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Zs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=M.length;N<U;N++){let B=M[N],z=B.shadow;if(z===void 0){re("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===kr){if(B.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kn(s.x,s.y,{format:Cs,type:Ai,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ss(s.x,s.y,Hn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en}else B.isPointLight?(z.map=new la(s.x),z.map.depthTexture=new Io(s.x,Ti)):(z.map=new Kn(s.x,s.y),z.map.depthTexture=new ss(s.x,s.y,Ti)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===Ys?(z.map.depthTexture.compareFunction=W?mu:pu,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,S);let xt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let pt=0;pt<et;pt++){let at=z.getCamera(pt);if(B.isPointLight){let I=z.camera,K=z.matrix,tt=B.distance||I.far;tt!==I.far&&(I.far=tt,I.updateProjectionMatrix()),oa.setFromMatrixPosition(B.matrixWorld),I.position.copy(oa),Ru.copy(I.position),Ru.add(Ny[pt]),I.up.copy(Uy[pt]),I.lookAt(Ru),I.updateMatrixWorld(),K.makeTranslation(-oa.x,-oa.y,-oa.z),yp.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),z._frustum.setFromProjectionMatrix(yp,I.coordinateSystem,I.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(z.map),i.clear());let I=z.getViewport(pt);o.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),V.viewport(o)}n=z.getFrustum(pt),y(x,S,at,B,xt,this.type)}z.isPointLightShadow!==!0&&this.type===kr&&v(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,A,k)};function v(M,x){let S=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Kn(s.x,s.y,{format:Cs,type:Ai}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,d,_,null)}function b(M,x,S,L){let A=null,k=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)A=k;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=A.uuid,R=x.uuid,N=c[V];N===void 0&&(N={},c[V]=N);let U=N[R];U===void 0&&(U=A.clone(),N[R]=U,x.addEventListener("dispose",T)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,L===kr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let V=i.properties.get(A);V.light=S}return A}function y(M,x,S,L,A,k){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===kr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let N=t.update(M),U=M.material;if(Array.isArray(U)){let B=N.groups;for(let z=0,X=B.length;z<X;z++){let W=B[z],et=U[W.materialIndex];if(et&&et.visible){let xt=b(M,et,L,k);M.onBeforeShadow(i,M,x,S,N,xt,W),i.renderBufferDirect(S,null,N,xt,M,W),M.onAfterShadow(i,M,x,S,N,xt,W)}}}else if(U.visible){let B=b(M,U,L,k);M.onBeforeShadow(i,M,x,S,N,B,null),i.renderBufferDirect(S,null,N,B,M,null),M.onAfterShadow(i,M,x,S,N,B,null)}}let R=M.children;for(let N=0,U=R.length;N<U;N++)y(R[N],x,S,L,A,k)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function Oy(i,t){function e(){let O=!1,lt=new He,Mt=null,St=new He(0,0,0,0);return{setMask:function(Ut){Mt!==Ut&&!O&&(i.colorMask(Ut,Ut,Ut,Ut),Mt=Ut)},setLocked:function(Ut){O=Ut},setClear:function(Ut,Ft,ae,bt,le){le===!0&&(Ut*=bt,Ft*=bt,ae*=bt),lt.set(Ut,Ft,ae,bt),St.equals(lt)===!1&&(i.clearColor(Ut,Ft,ae,bt),St.copy(lt))},reset:function(){O=!1,Mt=null,St.set(-1,0,0,0)}}}function n(){let O=!1,lt=!1,Mt=null,St=null,Ut=null;return{setReversed:function(Ft){if(lt!==Ft){let ae=t.get("EXT_clip_control");Ft?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),lt=Ft;let bt=Ut;Ut=null,this.setClear(bt)}},getReversed:function(){return lt},setTest:function(Ft){Ft?nt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Ft){Mt!==Ft&&!O&&(i.depthMask(Ft),Mt=Ft)},setFunc:function(Ft){if(lt&&(Ft=Vd[Ft]),St!==Ft){switch(Ft){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Ft}},setLocked:function(Ft){O=Ft},setClear:function(Ft){Ut!==Ft&&(Ut=Ft,lt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){O=!1,Mt=null,St=null,Ut=null,lt=!1}}}function s(){let O=!1,lt=null,Mt=null,St=null,Ut=null,Ft=null,ae=null,bt=null,le=null;return{setTest:function(Yt){O||(Yt?nt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Yt){lt!==Yt&&!O&&(i.stencilMask(Yt),lt=Yt)},setFunc:function(Yt,Bt,ge){(Mt!==Yt||St!==Bt||Ut!==ge)&&(i.stencilFunc(Yt,Bt,ge),Mt=Yt,St=Bt,Ut=ge)},setOp:function(Yt,Bt,ge){(Ft!==Yt||ae!==Bt||bt!==ge)&&(i.stencilOp(Yt,Bt,ge),Ft=Yt,ae=Bt,bt=ge)},setLocked:function(Yt){O=Yt},setClear:function(Yt){le!==Yt&&(i.clearStencil(Yt),le=Yt)},reset:function(){O=!1,lt=null,Mt=null,St=null,Ut=null,Ft=null,ae=null,bt=null,le=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,b=null,y=null,T=null,M=null,x=null,S=new ee(0,0,0),L=0,A=!1,k=null,V=null,R=null,N=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=X>=2);let et=null,xt={},pt=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),I=new He().fromArray(pt),K=new He().fromArray(at);function tt(O,lt,Mt,St){let Ut=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(O,Ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<Mt;ae++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(lt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Ft}let ot={};ot[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(br),Kt(!1),_e(Yh),nt(i.CULL_FACE),oe(Zs);function nt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function mt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function _t(O,lt){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===lt&&u[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),u[i.DRAW_FRAMEBUFFER]=lt,u[i.READ_FRAMEBUFFER]=lt,!0):u[O]===lt?!1:(i.bindFramebuffer(O,lt),u[O]=lt,!0)}function vt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function It(O,lt){let Mt=p,St=!1;if(O){Mt=d.get(lt),Mt===void 0&&(Mt=[],d.set(lt,Mt));let Ut=O.textures;if(Mt.length!==Ut.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ae=Ut.length;Ft<ae;Ft++)Mt[Ft]=i.COLOR_ATTACHMENT0+Ft;Mt.length=Ut.length,St=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,St=!0);St&&i.drawBuffers(Mt)}function Xt(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Ht={[Js]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};Ht[dd]=i.MIN,Ht[pd]=i.MAX;let Jt={[md]:i.ZERO,[gd]:i.ONE,[xd]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[vd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[Kh]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(O,lt,Mt,St,Ut,Ft,ae,bt,le,Yt){if(O===Zs){m===!0&&(mt(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),O!==hd){if(O!==g||Yt!==A){if((v!==Js||T!==Js)&&(i.blendEquation(i.FUNC_ADD),v=Js,T=Js),Yt)switch(O){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",O);break}else switch(O){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",O);break}b=null,y=null,M=null,x=null,S.set(0,0,0),L=0,g=O,A=Yt}return}Ut=Ut||lt,Ft=Ft||Mt,ae=ae||St,(lt!==v||Ut!==T)&&(i.blendEquationSeparate(Ht[lt],Ht[Ut]),v=lt,T=Ut),(Mt!==b||St!==y||Ft!==M||ae!==x)&&(i.blendFuncSeparate(Jt[Mt],Jt[St],Jt[Ft],Jt[ae]),b=Mt,y=St,M=Ft,x=ae),(bt.equals(S)===!1||le!==L)&&(i.blendColor(bt.r,bt.g,bt.b,le),S.copy(bt),L=le),g=O,A=!1}function Le(O,lt){O.side===nn?mt(i.CULL_FACE):nt(i.CULL_FACE);let Mt=O.side===Pn;lt&&(Mt=!Mt),Kt(Mt),O.blending===Hr&&O.transparent===!1?oe(Zs):oe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let St=O.stencilWrite;a.setTest(St),St&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Pe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(O){k!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),k=O)}function _e(O){O!==ad?(nt(i.CULL_FACE),O!==V&&(O===Yh?i.cullFace(i.BACK):O===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),V=O}function ve(O){O!==R&&(z&&i.lineWidth(O),R=O)}function Pe(O,lt,Mt){O?(nt(i.POLYGON_OFFSET_FILL),(N!==lt||U!==Mt)&&(N=lt,U=Mt,o.getReversed()&&(lt=-lt,Mt=-Mt),i.polygonOffset(lt,Mt))):mt(i.POLYGON_OFFSET_FILL)}function We(O){O?nt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function De(O){O===void 0&&(O=i.TEXTURE0+B-1),et!==O&&(i.activeTexture(O),et=O)}function H(O,lt,Mt){Mt===void 0&&(et===null?Mt=i.TEXTURE0+B-1:Mt=et);let St=xt[Mt];St===void 0&&(St={type:void 0,texture:void 0},xt[Mt]=St),(St.type!==O||St.texture!==lt)&&(et!==Mt&&(i.activeTexture(Mt),et=Mt),i.bindTexture(O,lt||ot[O]),St.type=O,St.texture=lt)}function rn(){let O=xt[et];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function C(){try{i.texStorage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function E(){try{i.texStorage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function j(){try{i.texImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function yt(){try{i.texImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function dt(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function Ct(O,lt){f[O]!==lt&&(i.pixelStorei(O,lt),f[O]=lt)}function Nt(O){I.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),I.copy(O))}function ht(O){K.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function ft(O,lt){let Mt=c.get(lt);Mt===void 0&&(Mt=new WeakMap,c.set(lt,Mt));let St=Mt.get(O);St===void 0&&(St=i.getUniformBlockIndex(lt,O.name),i.uniformBlockBinding(lt,St,St),Mt.set(O,St))}function wt(O,lt,Mt){let Ut=c.get(lt).get(O);l[Ut]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,Mt),l[Ut]=Mt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},et=null,xt={},u={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,b=null,y=null,T=null,M=null,x=null,S=new ee(0,0,0),L=0,A=!1,k=null,V=null,R=null,N=null,U=null,I.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:mt,bindFramebuffer:_t,getBoundFramebuffer:vt,drawBuffers:It,useProgram:Xt,setBlending:oe,setMaterial:Le,setFlipSided:Kt,setCullFace:_e,setLineWidth:ve,setPolygonOffset:Pe,setScissorTest:We,activeTexture:De,bindTexture:H,unbindTexture:rn,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:j,texImage3D:yt,pixelStorei:Ct,getParameter:dt,updateUBOMapping:ft,uniformBlockBinding:wt,texStorage2D:C,texStorage3D:E,texSubImage2D:Lt,texSubImage3D:Qe,compressedTexSubImage2D:Dt,compressedTexSubImage3D:ue,scissor:Nt,viewport:ht,reset:Gt}}function By(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):wo("canvas")}function v(C,E,j){let yt=1,dt=ue(C);if((dt.width>j||dt.height>j)&&(yt=j/Math.max(dt.width,dt.height)),yt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ct=Math.floor(yt*dt.width),Nt=Math.floor(yt*dt.height);u===void 0&&(u=g(Ct,Nt));let ht=E?g(Ct,Nt):u;return ht.width=Ct,ht.height=Nt,ht.getContext("2d").drawImage(C,0,0,Ct,Nt),re("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Ct+"x"+Nt+")."),ht}else return"data"in C&&re("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),C;return C}function b(C){return C.type===Hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,j,yt,dt,Ct=!1){if(C!==null){if(i[C]!==void 0)return i[C];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Nt;yt&&(Nt=t.get("EXT_texture_norm16"),Nt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=E;if(E===i.RED&&(j===i.FLOAT&&(ht=i.R32F),j===i.HALF_FLOAT&&(ht=i.R16F),j===i.UNSIGNED_BYTE&&(ht=i.R8),j===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.R16_EXT),j===i.SHORT&&Nt&&(ht=Nt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.R8UI),j===i.UNSIGNED_SHORT&&(ht=i.R16UI),j===i.UNSIGNED_INT&&(ht=i.R32UI),j===i.BYTE&&(ht=i.R8I),j===i.SHORT&&(ht=i.R16I),j===i.INT&&(ht=i.R32I)),E===i.RG&&(j===i.FLOAT&&(ht=i.RG32F),j===i.HALF_FLOAT&&(ht=i.RG16F),j===i.UNSIGNED_BYTE&&(ht=i.RG8),j===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.RG16_EXT),j===i.SHORT&&Nt&&(ht=Nt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.RG8UI),j===i.UNSIGNED_SHORT&&(ht=i.RG16UI),j===i.UNSIGNED_INT&&(ht=i.RG32UI),j===i.BYTE&&(ht=i.RG8I),j===i.SHORT&&(ht=i.RG16I),j===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),j===i.UNSIGNED_INT&&(ht=i.RGB32UI),j===i.BYTE&&(ht=i.RGB8I),j===i.SHORT&&(ht=i.RGB16I),j===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),j===i.UNSIGNED_INT&&(ht=i.RGBA32UI),j===i.BYTE&&(ht=i.RGBA8I),j===i.SHORT&&(ht=i.RGBA16I),j===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.RGB16_EXT),j===i.SHORT&&Nt&&(ht=Nt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),E===i.RGBA){let ft=Ct?Eo:we.getTransfer(dt);j===i.FLOAT&&(ht=i.RGBA32F),j===i.HALF_FLOAT&&(ht=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ht=ft===Oe?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Nt&&(ht=Nt.RGBA16_EXT),j===i.SHORT&&Nt&&(ht=Nt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function x(C,E){let j;return C?E===null||E===Ti||E===$s?j=i.DEPTH24_STENCIL8:E===Hn?j=i.DEPTH32F_STENCIL8:E===Gr&&(j=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ti||E===$s?j=i.DEPTH_COMPONENT24:E===Hn?j=i.DEPTH_COMPONENT32F:E===Gr&&(j=i.DEPTH_COMPONENT16),j}function S(C,E){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==en&&C.minFilter!==Tn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function L(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function k(C){R(C.target)}function V(C){N(C.target)}function R(C){C.removeEventListener("dispose",k),A(C),B(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function N(C){C.removeEventListener("dispose",V),A(C),X(C)}function U(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):R(E))}p.clear(),f.clear()}function B(C){let E=n.get(C);if(E.__webglInit===void 0)return;let j=C.source,yt=d.get(j);if(yt){let dt=yt[E.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&z(C),Object.keys(yt).length===0&&d.delete(j)}n.remove(C)}function z(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let j=C.source,yt=d.get(j);delete yt[E.__cacheKey],o.memory.textures--}function X(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&R(j),C.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(E.__webglFramebuffer[dt]))for(let Ct=0;Ct<E.__webglFramebuffer[dt].length;Ct++)i.deleteFramebuffer(E.__webglFramebuffer[dt][Ct]);else i.deleteFramebuffer(E.__webglFramebuffer[dt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[dt])}else{if(Array.isArray(E.__webglFramebuffer))for(let dt=0;dt<E.__webglFramebuffer.length;dt++)i.deleteFramebuffer(E.__webglFramebuffer[dt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let dt=0;dt<E.__webglColorRenderbuffer.length;dt++)E.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[dt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let yt=C.textures;for(let dt=0,Ct=yt.length;dt<Ct;dt++){let Nt=n.get(yt[dt]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),o.memory.textures--),n.remove(yt[dt])}n.remove(C)}let W=0;function et(){W=0}function xt(){return W}function pt(C){W=C}function at(){let C=W;return C>=s.maxTextures&&re("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function I(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function K(C,E){let j=n.get(C);if(C.isVideoTexture&&Qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let yt=C.image;if(yt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(j,C,E);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function tt(C,E){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){oe(j,C,E);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function ot(C,E){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){oe(j,C,E);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function nt(C,E){let j=n.get(C);if(C.version>0&&j.__version!==C.version){Le(j,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let mt={[Sr]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},_t={[en]:i.NEAREST,[Yl]:i.NEAREST_MIPMAP_NEAREST,[ru]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Pd]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},vt={[Nd]:i.NEVER,[gu]:i.ALWAYS,[Ud]:i.LESS,[pu]:i.LEQUAL,[Fd]:i.EQUAL,[mu]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function It(C,E){let j=E.magFilter,yt=E.minFilter;if(E.type===Hn&&E.format!==Fi&&E.format!==zi&&t.has("OES_texture_float_linear")===!1&&((j!==en||yt!==en&&yt!==Yl)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=en,yt=yt!==en&&yt!==Tn&&E.mipmaps.length>0?Yl:en),i.texParameteri(C,i.TEXTURE_WRAP_S,mt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,mt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,mt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[j]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[yt]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==ru&&E.minFilter!==wi||E.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Xt(C,E){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",k),L(E));let yt=E.source,dt=d.get(yt);dt===void 0&&(dt={},d.set(yt,dt));let Ct=I(E);if(Ct!==C.__cacheKey){dt[Ct]===void 0&&(dt[Ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),dt[Ct].usedTimes++;let Nt=dt[C.__cacheKey];Nt!==void 0&&(dt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&z(E)),C.__cacheKey=Ct,C.__webglTexture=dt[Ct].texture}return j}function Ht(C,E,j){return Math.floor(Math.floor(C/j)/E)}function Jt(C,E,j,yt){let Ct=C.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,yt,E.data);else{Ct.sort((Gt,O)=>Gt.start-O.start);let Nt=0;for(let Gt=1;Gt<Ct.length;Gt++){let O=Ct[Nt],lt=Ct[Gt],Mt=O.start+O.count,St=Ht(lt.start,E.width,4),Ut=Ht(O.start,E.width,4);lt.start<=Mt+1&&St===Ut&&Ht(lt.start+lt.count-1,E.width,4)===St?O.count=Math.max(O.count,lt.start+lt.count-O.start):(++Nt,Ct[Nt]=lt)}Ct.length=Nt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Gt=0,O=Ct.length;Gt<O;Gt++){let lt=Ct[Gt],Mt=Math.floor(lt.start/4),St=Math.ceil(lt.count/4),Ut=Mt%E.width,Ft=Math.floor(Mt/E.width),ae=St,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Ft,ae,bt,j,yt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function oe(C,E,j){let yt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=i.TEXTURE_3D);let dt=Xt(C,E),Ct=E.source;e.bindTexture(yt,C.__webglTexture,i.TEXTURE0+j);let Nt=n.get(Ct);if(Ct.version!==Nt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let bt=we.getPrimaries(we.workingColorSpace),le=E.colorSpace===os?null:we.getPrimaries(E.colorSpace),Yt=E.colorSpace===os||bt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ft=v(E.image,!1,s.maxTextureSize);ft=Dt(E,ft);let wt=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),O=M(E.internalFormat,wt,Gt,E.normalized,E.colorSpace,E.isVideoTexture);It(yt,E);let lt,Mt=E.mipmaps,St=E.isVideoTexture!==!0,Ut=Nt.__version===void 0||dt===!0,Ft=Ct.dataReady,ae=S(E,ft);if(E.isDepthTexture)O=x(E.format===zi,E.type),Ut&&(St?e.texStorage2D(i.TEXTURE_2D,1,O,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,O,ft.width,ft.height,0,wt,Gt,null));else if(E.isDataTexture)if(Mt.length>0){St&&Ut&&e.texStorage2D(i.TEXTURE_2D,ae,O,Mt[0].width,Mt[0].height);for(let bt=0,le=Mt.length;bt<le;bt++)lt=Mt[bt],St?Ft&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,lt.width,lt.height,wt,Gt,lt.data):e.texImage2D(i.TEXTURE_2D,bt,O,lt.width,lt.height,0,wt,Gt,lt.data);E.generateMipmaps=!1}else St?(Ut&&e.texStorage2D(i.TEXTURE_2D,ae,O,ft.width,ft.height),Ft&&Jt(E,ft,wt,Gt)):e.texImage2D(i.TEXTURE_2D,0,O,ft.width,ft.height,0,wt,Gt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){St&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,O,Mt[0].width,Mt[0].height,ft.depth);for(let bt=0,le=Mt.length;bt<le;bt++)if(lt=Mt[bt],E.format!==Ri)if(wt!==null)if(St){if(Ft)if(E.layerUpdates.size>0){let Yt=wu(lt.width,lt.height,E.format,E.type);for(let Bt of E.layerUpdates){let ge=lt.data.subarray(Bt*Yt/lt.data.BYTES_PER_ELEMENT,(Bt+1)*Yt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Bt,lt.width,lt.height,1,wt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,lt.width,lt.height,ft.depth,wt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,O,lt.width,lt.height,ft.depth,0,lt.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,lt.width,lt.height,ft.depth,wt,Gt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,O,lt.width,lt.height,ft.depth,0,wt,Gt,lt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{St&&Ut&&e.texStorage2D(i.TEXTURE_2D,ae,O,Mt[0].width,Mt[0].height);for(let bt=0,le=Mt.length;bt<le;bt++)lt=Mt[bt],E.format!==Ri?wt!==null?St?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,lt.width,lt.height,wt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,O,lt.width,lt.height,0,lt.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Ft&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,lt.width,lt.height,wt,Gt,lt.data):e.texImage2D(i.TEXTURE_2D,bt,O,lt.width,lt.height,0,wt,Gt,lt.data)}else if(E.isDataArrayTexture)if(St){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ae,O,ft.width,ft.height,ft.depth),Ft)if(E.layerUpdates.size>0){let bt=wu(ft.width,ft.height,E.format,E.type);for(let le of E.layerUpdates){let Yt=ft.data.subarray(le*bt/ft.data.BYTES_PER_ELEMENT,(le+1)*bt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ft.width,ft.height,1,wt,Gt,Yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,wt,Gt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ft.width,ft.height,ft.depth,0,wt,Gt,ft.data);else if(E.isData3DTexture)St?(Ut&&e.texStorage3D(i.TEXTURE_3D,ae,O,ft.width,ft.height,ft.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,wt,Gt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,O,ft.width,ft.height,ft.depth,0,wt,Gt,ft.data);else if(E.isFramebufferTexture){if(Ut)if(St)e.texStorage2D(i.TEXTURE_2D,ae,O,ft.width,ft.height);else{let bt=ft.width,le=ft.height;for(let Yt=0;Yt<ae;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,O,bt,le,0,wt,Gt,null),bt>>=1,le>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==bt){bt.appendChild(ft),f.add(E),bt.onpaint=ge=>{let on=ge.changedElements;for(let Mn of f)on.includes(Mn.image)&&(Mn.needsUpdate=!0)},bt.requestPaint();return}let le;try{le=bt.getElementImageDefaultSize(ft)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;bt.requestPaint();return}let Yt=Math.ceil(le.width),Bt=Math.ceil(le.height);if(Yt===0||Bt===0)return;(Ut||C.__width!==Yt||C.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Yt,C.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:Yt,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(St&&Ut){let bt=ue(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ae,O,bt.width,bt.height)}for(let bt=0,le=Mt.length;bt<le;bt++)lt=Mt[bt],St?Ft&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,wt,Gt,lt):e.texImage2D(i.TEXTURE_2D,bt,O,wt,Gt,lt);E.generateMipmaps=!1}else if(St){if(Ut){let bt=ue(ft);e.texStorage2D(i.TEXTURE_2D,ae,O,bt.width,bt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Gt,ft)}else e.texImage2D(i.TEXTURE_2D,0,O,wt,Gt,ft);b(E)&&E.mipmapsAutoUpdate===!0&&y(yt),Nt.__version=Ct.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Le(C,E,j){if(E.image.length!==6)return;let yt=Xt(C,E),dt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let Ct=n.get(dt);if(dt.version!==Ct.__version||yt===!0){e.activeTexture(i.TEXTURE0+j);let Nt=we.getPrimaries(we.workingColorSpace),ht=E.colorSpace===os?null:we.getPrimaries(E.colorSpace),ft=E.colorSpace===os||Nt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,Gt=E.image[0]&&E.image[0].isDataTexture,O=[];for(let Bt=0;Bt<6;Bt++)!wt&&!Gt?O[Bt]=v(E.image[Bt],!0,s.maxCubemapSize):O[Bt]=Gt?E.image[Bt].image:E.image[Bt],O[Bt]=Dt(E,O[Bt]);let lt=O[0],Mt=r.convert(E.format,E.colorSpace),St=r.convert(E.type),Ut=M(E.internalFormat,Mt,St,E.normalized,E.colorSpace),Ft=E.isVideoTexture!==!0,ae=Ct.__version===void 0||yt===!0,bt=dt.dataReady,le=S(E,lt);It(i.TEXTURE_CUBE_MAP,E);let Yt;if(E.isDepthTexture){if(Ut=x(E.format===zi,E.type),ae)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,lt.width,lt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,lt.width,lt.height,0,Mt,St,null)}else if(wt){Ft&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ut,lt.width,lt.height);for(let Bt=0;Bt<6;Bt++){Yt=O[Bt].mipmaps;for(let ge=0;ge<Yt.length;ge++){let on=Yt[ge];E.format!==Ri?Mt!==null?Ft?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge,0,0,on.width,on.height,Mt,on.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge,Ut,on.width,on.height,0,on.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge,0,0,on.width,on.height,Mt,St,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge,Ut,on.width,on.height,0,Mt,St,on.data)}}}else{if(Yt=E.mipmaps,Ft&&ae){Yt.length>0&&le++;let Bt=ue(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Ut,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Gt){Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,O[Bt].width,O[Bt].height,Mt,St,O[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,O[Bt].width,O[Bt].height,0,Mt,St,O[Bt].data);for(let ge=0;ge<Yt.length;ge++){let Mn=Yt[ge].image[Bt].image;Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge+1,0,0,Mn.width,Mn.height,Mt,St,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge+1,Ut,Mn.width,Mn.height,0,Mt,St,Mn.data)}}else{Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Mt,St,O[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,Mt,St,O[Bt]);for(let ge=0;ge<Yt.length;ge++){let on=Yt[ge];Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge+1,0,0,Mt,St,on.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ge+1,Ut,Mt,St,on.image[Bt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ct.__version=dt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Kt(C,E,j,yt,dt,Ct){let Nt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),ft=M(j.internalFormat,Nt,ht,j.normalized,j.colorSpace),wt=n.get(E),Gt=n.get(j);if(Gt.__renderTarget=E,!wt.__hasExternalTextures){let O=Math.max(1,E.width>>Ct),lt=Math.max(1,E.height>>Ct);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Ct,ft,O,lt,E.depth,0,Nt,ht,null):e.texImage2D(dt,Ct,ft,O,lt,0,Nt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,dt,Gt.__webglTexture,0,Ce(E)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,dt,Gt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(C,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let yt=E.depthTexture,dt=yt&&yt.isDepthTexture?yt.type:null,Ct=x(E.stencilBuffer,dt),Nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),Ct,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),Ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,C)}else{let yt=E.textures;for(let dt=0;dt<yt.length;dt++){let Ct=yt[dt],Nt=r.convert(Ct.format,Ct.colorSpace),ht=r.convert(Ct.type),ft=M(Ct.internalFormat,Nt,ht,Ct.normalized,Ct.colorSpace);Lt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(E),ft,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(E),ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(C,E,j){let yt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(E.depthTexture);dt.__renderTarget=E;let Ct=yt?E.depthTexture.image[0]:E.depthTexture.image;(!dt.__webglTexture||Ct.width!==E.width||Ct.height!==E.height)&&(Ct.width=E.width,Ct.height=E.height,E.depthTexture.needsUpdate=!0),yt?nt(E.depthTexture,0):K(E.depthTexture,0);let Nt=dt.__webglTexture,ht=Ce(E),ft=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,wt=E.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Fi)Lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ft,Nt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,wt,ft,Nt,0);else if(E.depthTexture.format===zi)Lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,ft,Nt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,wt,ft,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(C){let E=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let yt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),yt){let dt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,yt.removeEventListener("dispose",dt)};yt.addEventListener("dispose",dt),E.__depthDisposeCallback=dt}E.__boundDepthTexture=yt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let yt=0;yt<6;yt++)ve(E.__webglFramebuffer[yt],C,yt);else C.texture.mipmaps.length>0?ve(E.__webglFramebuffer[0],C,0):ve(E.__webglFramebuffer,C,0);else if(j){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]===void 0)E.__webglDepthbuffer[yt]=i.createRenderbuffer(),_e(E.__webglDepthbuffer[yt],C,!1);else{let dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=E.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),_e(E.__webglDepthbuffer,C,!1);else{let dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(C,E,j){let yt=n.get(C);E!==void 0&&Kt(yt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Pe(C)}function De(C){let E=C.texture,j=n.get(C),yt=n.get(E);C.addEventListener("dispose",V),L(C);let dt=C.textures,Ct=C.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=E.version,o.memory.textures++),Ct){j.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0){j.__webglFramebuffer[ht]=[];for(let ft=0;ft<E.mipmaps.length;ft++)j.__webglFramebuffer[ht][ft]=i.createFramebuffer()}else j.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)j.__webglFramebuffer[ht]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let ht=0,ft=dt.length;ht<ft;ht++){let wt=n.get(dt[ht]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Lt(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ht=0;ht<dt.length;ht++){let ft=dt[ht];j.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ht]);let wt=r.convert(ft.format,ft.colorSpace),Gt=r.convert(ft.type),O=M(ft.internalFormat,wt,Gt,ft.normalized,ft.colorSpace,C.isXRRenderTarget===!0),lt=Ce(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,O,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,j.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(j.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),It(i.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Kt(j.__webglFramebuffer[ht][ft],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else Kt(j.__webglFramebuffer[ht],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);b(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let ht=0,ft=dt.length;ht<ft;ht++){let wt=dt[ht],Gt=n.get(wt),O=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Gt.__webglTexture),It(O,wt),Kt(j.__webglFramebuffer,C,wt,i.COLOR_ATTACHMENT0+ht,O,0),b(wt)&&y(O)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),It(ht,E),E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Kt(j.__webglFramebuffer[ft],C,E,i.COLOR_ATTACHMENT0,ht,ft);else Kt(j.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,ht,0);b(E)?y(ht):E.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Pe(C)}function H(C){let E=C.textures;for(let j=0,yt=E.length;j<yt;j++){let dt=E[j];if(b(dt)&&dt.mipmapsAutoUpdate===!0){let Ct=T(C),Nt=n.get(dt).__webglTexture;e.bindTexture(Ct,Nt),y(Ct),e.unbindTexture()}}}let rn=[];function Se(C){if(C.samples>0){if(Lt(C)===!1){let E=C.textures,j=C.width,yt=C.height,dt=i.COLOR_BUFFER_BIT,Ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(C),ht=E.length>1;if(ht)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let Gt=n.get(E[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,j,yt,0,0,j,yt,dt,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&rn.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[wt]);let Gt=n.get(E[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function Lt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qe(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Dt(C,E){let j=C.colorSpace,yt=C.format,dt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==So&&j!==os&&(we.getTransfer(j)===Oe?(yt!==Ri||dt!==Xn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",j)),E}function ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=et,this.getTextureUnits=xt,this.setTextureUnits=pt,this.setTexture2D=K,this.setTexture2DArray=tt,this.setTexture3D=ot,this.setTextureCube=nt,this.rebindTextures=We,this.setupRenderTarget=De,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=Lt,this.dispose=U}function zy(i,t){function e(n,s=os){let r,o=we.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Ri)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Kl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Ql)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===ia||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===sa||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Vy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ip),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wy(i,t,e,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)h(S[L],M,L,T);else h(S,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,y,T){if(u(v,b,y,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let L=0;L<x.length;L++){let A=x[L],k=_(A,!0);f(A,v.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function f(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,T){let M=v.value,x=b+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let S=T[x],L=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(L=!0);return L}return d(M,T,x)}function d(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let T=b[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let b=v.uniforms,y=0,T=16;for(let x=0,S=b.length;x<S;x++){let L=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,k=L.length;A<k;A++){let V=L[A],R=Array.isArray(V.value)?V.value:[V.value],N=Array.isArray(b[x])||Array.isArray(V.value),U=y;for(let z=0,X=R.length;z<X;z++){let W=R[z],et=_(W,N),xt=y%T,pt=xt%et.boundary,at=xt+pt;y+=pt,at!==0&&T-at<et.storage&&(y+=T-at),z===0&&(U=y),y+=et.storage}let B=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new B((y-U)/Float32Array.BYTES_PER_ELEMENT),V.__offset=U}}let M=y%T;return M>0&&(y+=T-M),v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):re("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}function qy(){return ki===null&&(ki=new Gs(Xy,16,16,Cs,Ai),ki.name="DFG_LUT",ki.minFilter=Tn,ki.magFilter=Tn,ki.wrapS=Ui,ki.wrapT=Ui,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,v0,y0,M0,b0,S0,E0,w0,T0,A0,R0,C0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,k0,H0,G0,V0,W0,X0,q0,Y0,Z0,J0,$0,K0,j0,Q0,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,vx,yx,Mx,bx,Sx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Hx,Gx,Vx,Wx,Xx,qx,Yx,Zx,Jx,$x,Kx,jx,Qx,t_,e_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,ye,la,Nc,z_,np,k_,Cu,kt,Hi,Lc,G_,bp,ip,Z_,J_,Sp,Ep,$_,K_,j_,qr,cv,wp,Tp,Ap,Rp,Cp,Pp,sp,rp,op,ap,lp,Pu,Iu,Lu,Au,Xr,jv,Qv,up,iy,Dc,cy,uy,dy,my,xy,yy,Nu,Uu,Ry,Ly,Dy,Ny,Uy,yp,oa,Ru,ky,Hy,Fu,Ou,Gy,Ip,Xy,ki,Fc,as=$i(()=>{Tu();Tu();o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,j0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`uniform sampler2D dfgLUT;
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,Xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,d_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,b_=`#define LAMBERT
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
}`,S_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,w_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:E0,color_fragment:w0,color_pars_fragment:T0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:P0,displacementmap_pars_vertex:I0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:K0,envmap_vertex:H0,fog_vertex:G0,fog_pars_vertex:V0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:$0,lights_toon_fragment:j0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,lightprobes_pars_fragment:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:_x,morphcolor_vertex:vx,morphnormal_vertex:yx,morphtarget_pars_vertex:Mx,morphtarget_vertex:bx,normal_fragment_begin:Sx,normal_fragment_maps:Ex,normal_pars_fragment:wx,normal_pars_vertex:Tx,normal_vertex:Ax,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Ix,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Nx,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Hx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Wx,skinbase_vertex:Xx,skinning_pars_vertex:qx,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:$x,tonemapping_fragment:Kx,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distance_vert:d_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:x_,linedashed_frag:__,meshbasic_vert:v_,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:E_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},la=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Zs});r.uniforms.tEquirect.value=e;let o=new ne(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=Tn),new Br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Br(1,10,null),this._boxMesh=new ne(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===rs||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};z_=256,np=256,k_=512,Cu=class{constructor(t){this._cubeMapGenerator=new Nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ra(6/r),16),z_),a=Math.min(2*o,np),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Uc(o,!1,!1),n.texture.minFilter=Tn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=H_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===rs||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ra(s),np),k_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};kt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hi={basic:{uniforms:Dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Dn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Dn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Dn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Dn([kt.points,kt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Dn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Dn([kt.common,kt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Dn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Dn([kt.sprite,kt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Dn([kt.common,kt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Dn([kt.lights,kt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Hi.physical={uniforms:Dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};Lc={r:0,b:0,g:0},G_=new Ee,bp=new pe;bp.set(-1,0,0,0,1,0,0,0,1);ip=256,Z_=3,J_=20,Sp=256,Ep=16,$_=3,K_=new F,j_=new ee,qr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=K_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(j_));let m=new Br(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ip,ra(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Rs?this._setSize(t.image.length===0?ip:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Uc(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ep);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};cv={[jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};wp=new An,Tp=new ss(1,1),Ap=new Io(1),Rp=new To,Cp=new vl,Pp=new Po,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};jv=37297,Qv=0;up=new pe;iy={[jh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[$o]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[eu]:"Custom"};Dc=new F;cy=/^[ \t]*#include +<([\w\d./]+)>/gm;uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;dy={[Ys]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};my={[Rs]:"ENVMAP_MODE_REFRACTION"};xy={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};yy=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uu(t),e.set(t,n)),n}},Uu=class{constructor(t){this.id=yy++,this.code=t,this.usedTimes=0}};Ry=0;Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`,Ny=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Uy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],yp=new Ee,oa=new F,Ru=new F;ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,Fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hi({vertexShader:ky,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Fu,g={},v=e.getContextAttributes(),b=null,y=null,T=[],M=[],x=new Et,S=null,L=null,A=new On;A.viewport=new He;let k=new On;k.viewport=new He;let V=[A,k],R=new ql,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let K=T[I];return K===void 0&&(K=new Cr,T[I]=K),K.getTargetRaySpace()},this.getControllerGrip=function(I){let K=T[I];return K===void 0&&(K=new Cr,T[I]=K),K.getGripSpace()},this.getHand=function(I){let K=T[I];return K===void 0&&(K=new Cr,T[I]=K),K.getHandSpace()};function B(I){let K=M.indexOf(I.inputSource);if(K===-1)return;let tt=T[K];tt!==void 0&&(tt.update(I.inputSource,I.frame,c||o),tt.dispatchEvent({type:I.type,data:I.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let I=0;I<T.length;I++){let K=M[I];K!==null&&(M[I]=null,T[I].disconnect(K))}N=null,U=null,m.reset();for(let I in g)delete g[I];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,y=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),L!==null){let I=L.camera;I.fov=L.fov,I.zoom=L.zoom,I.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){a=I,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ot=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?zi:Fi,ot=v.stencil?$s:Ti);let mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Kn(u.textureWidth,u.textureHeight,{format:Ri,type:Xn,depthTexture:new ss(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Kn(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(I){for(let K=0;K<I.removed.length;K++){let tt=I.removed[K],ot=M.indexOf(tt);ot>=0&&(M[ot]=null,T[ot].disconnect(tt))}for(let K=0;K<I.added.length;K++){let tt=I.added[K],ot=M.indexOf(tt);if(ot===-1){for(let mt=0;mt<T.length;mt++)if(mt>=M.length){M.push(tt),ot=mt;break}else if(M[mt]===null){M[mt]=tt,ot=mt;break}if(ot===-1)break}let nt=T[ot];nt&&nt.connect(tt)}}function W(I,K){K===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(K.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let K=I.near,tt=I.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),R.near=k.near=A.near=K,R.far=k.far=A.far=tt,(N!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,U=R.far),R.layers.mask=I.layers.mask|6,A.layers.mask=R.layers.mask&-5,k.layers.mask=R.layers.mask&-3;let ot=I.parent,nt=R.cameras;W(R,ot);for(let mt=0;mt<nt.length;mt++)W(nt[mt],ot);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&I.isPerspectiveCamera&&(L={camera:I,fov:I.fov,zoom:I.zoom}),et(I,R,ot)};function et(I,K,tt){tt===null?I.matrix.copy(K.matrixWorld):(I.matrix.copy(tt.matrixWorld),I.matrix.invert(),I.matrix.multiply(K.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(K.projectionMatrix),I.projectionMatrixInverse.copy(K.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Tr*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(I){l=I,u!==null&&(u.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(I){return g[I]};let xt=null;function pt(I,K){if(h=K.getViewerPose(c||o),p=K,h!==null){let tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ot=!1;tt.length!==R.cameras.length&&(R.cameras.length=0,ot=!0);for(let vt=0;vt<tt.length;vt++){let It=tt[vt],Xt=null;if(d!==null)Xt=d.getViewport(It);else{let Jt=f.getViewSubImage(u,It);Xt=Jt.viewport,vt===0&&(t.setRenderTargetTextures(y,Jt.colorTexture,Jt.depthStencilTexture),t.setRenderTarget(y))}let Ht=V[vt];Ht===void 0&&(Ht=new On,Ht.layers.enable(vt),Ht.viewport=new He,V[vt]=Ht),Ht.matrix.fromArray(It.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(It.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),vt===0&&(R.matrix.copy(Ht.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ot===!0&&R.cameras.push(Ht)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let vt=f.getDepthInformation(tt[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(nt&&nt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let vt=0;vt<tt.length;vt++){let It=tt[vt].camera;if(It){let Xt=g[It];Xt||(Xt=new Lo,g[It]=Xt);let Ht=f.getCameraImage(It);Xt.sourceTexture=Ht}}}}for(let tt=0;tt<T.length;tt++){let ot=M[tt],nt=T[tt];ot!==null&&nt!==void 0&&nt.update(ot,K,c||o)}xt&&xt(I,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let at=new Mp;at.setAnimationLoop(pt),this.setAnimationLoop=function(I){xt=I},this.dispose=function(){}}},Gy=new Ee,Ip=new pe;Ip.set(-1,0,0,0,1,0,0,0,1);Xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;Fc=class{constructor(t={}){let{canvas:e=kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([tc,Ql,jl]),g=new Set([Xn,Ti,Gr,$s,Jl,$l]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,k=!1,V=null,R=null,N=null,U=null;this._outputColorSpace=ln;let B=0,z=0,X=null,W=-1,et=null,xt=new He,pt=new He,at=null,I=new ee(0),K=0,tt=e.width,ot=e.height,nt=1,mt=null,_t=null,vt=new He(0,0,tt,ot),It=new He(0,0,tt,ot),Xt=!1,Ht=new Ms,Jt=new yl,oe=!1,Le=!1,Kt=new Ee,_e=new F,ve=new He,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function De(){return X===null?nt:1}let H=n;function rn(w,G){return e.getContext(w,G)}let Se,Ce,Lt,Qe,Dt,ue,C,E,j,yt,dt,Ct,Nt,ht,ft,wt,Gt,O,lt,Mt,St,Ut,Ft;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),H===null){let G="webgl2";if(H=rn(G,w),H===null)throw rn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(w){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),ce("WebGLRenderer: "+w.message),w}function ae(){Se=new iv(H),Se.init(),St=new zy(H,Se),Ce=new q_(H,Se,t,St),Lt=new Oy(H,Se),Ce.reversedDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),R=H.createFramebuffer(),N=H.createFramebuffer(),U=H.createFramebuffer(),Qe=new ov(H),Dt=new Sy,ue=new By(H,Se,Lt,Dt,Ce,St,Qe),C=new nv(A),E=new r0(H),Ut=new W_(H,E),j=new sv(H,E,Qe,Ut),yt=new lv(H,j,E,Ut,Qe),O=new av(H,Ce,ue),ft=new Y_(Dt),dt=new by(A,C,Se,Ce,Ut,ft),Ct=new Vy(A,Dt),Nt=new wy,ht=new Iy(Se),Gt=new V_(A,C,Lt,yt,p,l),wt=new Fy(A,yt,Ce),Ft=new Wy(H,Qe,Ce,Lt),lt=new X_(H,Se,Qe),Mt=new rv(H,Se,Qe),Qe.programs=dt.programs,A.capabilities=Ce,A.extensions=Se,A.properties=Dt,A.renderLists=Nt,A.shadowMap=wt,A.state=Lt,A.info=Qe}_!==Xn&&(L=new hv(_,e.width,e.height,a,s,r));let bt=new Ou(A,H);this.xr=bt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=Se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w===void 0||w===nt||(nt=w,this.setSize(tt,ot,!1))},this.getSize=function(w){return w.set(tt,ot)},this.setSize=function(w,G,st=!0){if(bt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,ot=G,e.width=Math.floor(w*nt),e.height=Math.floor(G*nt),st===!0&&(e.style.width=w+"px",e.style.height=G+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(tt*nt,ot*nt).floor()},this.setDrawingBufferSize=function(w,G,st){tt=w,ot=G,nt=st,e.width=Math.floor(w*st),e.height=Math.floor(G*st),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,G)},this.setEffects=function(w){if(_===Xn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let G=0;G<w.length;G++)if(w[G].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(xt)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,G,st,Y){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,G,st,Y),Lt.viewport(xt.copy(vt).multiplyScalar(De()).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,G,st,Y){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,G,st,Y),Lt.scissor(pt.copy(It).multiplyScalar(De()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(w){Lt.setScissorTest(Xt=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,st=!0){let Y=0;if(w){let Q=!1;if(X!==null){let Rt=X.texture.format;Q=m.has(Rt)}if(Q){let Rt=X.texture.type,qt=g.has(Rt),Pt=Gt.getClearColor(),zt=Gt.getClearAlpha(),te=Pt.r,se=Pt.g,Me=Pt.b;qt?(v[0]=te,v[1]=se,v[2]=Me,v[3]=zt,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=te,b[1]=se,b[2]=Me,b[3]=zt,H.clearBufferiv(H.COLOR,0,b))}else Y|=H.COLOR_BUFFER_BIT}G&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),L!==null&&L.dispose(),Gt.dispose(),Nt.dispose(),ht.dispose(),ue.dispose(),Dt.dispose(),C.dispose(),yt.dispose(),j.dispose(),Ut.dispose(),Ft.dispose(),dt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Ta),bt.removeEventListener("sessionend",Us),si.stop()};function le(w){w.preventDefault(),_u("WebGLRenderer: Context Lost."),k=!0}function Yt(){_u("WebGLRenderer: Context Restored."),k=!1;let w=Qe.autoReset,G=wt.enabled,st=wt.autoUpdate,Y=wt.needsUpdate,Q=wt.type;ae(),Qe.autoReset=w,wt.enabled=G,wt.autoUpdate=st,wt.needsUpdate=Y,wt.type=Q}function Bt(w){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let G=w.target;G.removeEventListener("dispose",ge),on(G)}function on(w){Mn(w),Dt.remove(w)}function Mn(w){let G=Dt.get(w).programs;G!==void 0&&(G.forEach(function(st){dt.releaseProgram(st)}),(w.isShaderMaterial||w.isNodeMaterial)&&dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,st,Y,Q,Rt){G===null&&(G=Pe);let qt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pt=Ra(w,G,st,Y,Q);Lt.setMaterial(Y,qt);let zt=st.index,te=1;if(Y.wireframe===!0){if(zt=j.getWireframeAttribute(st),zt===void 0)return;te=2}let se=st.drawRange,Me=st.attributes.position,jt=se.start*te,xe=(se.start+se.count)*te;Rt!==null&&(jt=Math.max(jt,Rt.start*te),xe=Math.min(xe,(Rt.start+Rt.count)*te)),zt!==null?(jt=Math.max(jt,0),xe=Math.min(xe,zt.count)):Me!=null&&(jt=Math.max(jt,0),xe=Math.min(xe,Me.count));let Ze=xe-jt;if(Ze<0||Ze===1/0)return;Ut.setup(Q,Y,Pt,st,zt);let ke,Ue=lt;if(zt!==null&&(ke=E.get(zt),Ue=Mt,Ue.setIndex(ke)),Q.isMesh)Y.wireframe===!0?(Lt.setLineWidth(Y.wireframeLinewidth*De()),Ue.setMode(H.LINES)):Ue.setMode(H.TRIANGLES);else if(Q.isLine){let pn=Y.linewidth;pn===void 0&&(pn=1),Lt.setLineWidth(pn*De()),Q.isLineSegments?Ue.setMode(H.LINES):Q.isLineLoop?Ue.setMode(H.LINE_LOOP):Ue.setMode(H.LINE_STRIP)}else Q.isPoints?Ue.setMode(H.POINTS):Q.isSprite&&Ue.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ue.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let pn=Q._multiDrawStarts,Zt=Q._multiDrawCounts,En=Q._multiDrawCount,Ie=zt?E.get(zt).bytesPerElement:1,P=Dt.get(Y).currentProgram.getUniforms();for(let Z=0;Z<En;Z++)P.setValue(H,"_gl_DrawID",Z),Ue.render(pn[Z]/Ie,Zt[Z])}else if(Q.isInstancedMesh)Ue.renderInstances(jt,Ze,Q.count);else if(st.isInstancedBufferGeometry){let pn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Zt=Math.min(st.instanceCount,pn);Ue.renderInstances(jt,Ze,Zt)}else Ue.render(jt,Ze)};function Zi(w,G,st,Y){V!==null&&w.isNodeMaterial&&V.setObject(Y,w),oe===!0&&ft.setState(w,st,!1),w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,ps(w,G,Y),w.side=As,w.needsUpdate=!0,ps(w,G,Y),w.side=nn):ps(w,G,Y)}this.compile=function(w,G,st=null){st===null&&(st=w),V!==null&&V.renderStart(w,G,st),M=ht.get(st),M.init(G),S.push(M),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),w!==st&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),V!==null&&V.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,oe=ft.init(this.clippingPlanes,Le),oe===!0&&ft.setGlobalState(this.clippingPlanes,G),V!==null&&wt.render(M.state.shadowsArray,st,G);let Y=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Rt=Q.material;if(Rt)if(Array.isArray(Rt))for(let qt=0;qt<Rt.length;qt++){let Pt=Rt[qt];Zi(Pt,st,G,Q),Y.add(Pt)}else Zi(Rt,st,G,Q),Y.add(Rt)}),M=S.pop(),V!==null&&V.renderEnd(),Y},this.compileAsync=function(w,G,st=null){let Y=this.compile(w,G,st);return new Promise(Q=>{function Rt(){if(Y.forEach(function(qt){let zt=Dt.get(qt).currentProgram;(zt===void 0||zt.isReady())&&Y.delete(qt)}),Y.size===0){Q(w);return}setTimeout(Rt,10)}Se.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let pi=null;function Ns(w){pi&&pi(w)}function Ta(){si.stop()}function Us(){si.start()}let si=new Mp;si.setAnimationLoop(Ns),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(w){pi=w,bt.setAnimationLoop(w),w===null?si.stop():si.start()},bt.addEventListener("sessionstart",Ta),bt.addEventListener("sessionend",Us),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(w,G);let st=bt.enabled===!0&&bt.isPresenting===!0,Y=L!==null&&(X===null||st)&&L.begin(A,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(G),G=bt.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,G,X),M=ht.get(w,S.length),M.init(G),M.state.textureUnits=ue.getTextureUnits(),S.push(M),Kt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Jt.setFromArrayCamera(G):Ht.setFromProjectionMatrix(Kt,ai,G.reversedDepth),Le=this.localClippingEnabled,oe=ft.init(this.clippingPlanes,Le),T=Nt.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let qt=A.xr.getDepthSensingMesh();qt!==null&&ds(qt,G,-1/0,A.sortObjects)}ds(w,G,0,A.sortObjects),T.finish(),V!==null&&V.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(mt,_t),We=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,We&&Gt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),oe===!0&&ft.beginShadows();let Q=M.state.shadowsArray;if(wt.render(Q,w,G),oe===!0&&ft.endShadows(),(Y&&L.hasRenderPass())===!1){let qt=T.opaque,Pt=T.transmissive;if(M.setupLights(),G.isArrayCamera){let zt=G.cameras;if(Pt.length>0)for(let te=0,se=zt.length;te<se;te++){let Me=zt[te];ir(qt,Pt,w,Me)}We&&Gt.render(w);for(let te=0,se=zt.length;te<se;te++){let Me=zt[te];lo(T,w,Me,Me.viewport)}}else Pt.length>0&&ir(qt,Pt,w,G),We&&Gt.render(w),lo(T,w,G)}X!==null&&z===0&&(ue.updateMultisampleRenderTarget(X),ue.updateRenderTargetMipmap(X)),Y&&L.end(A),w.isScene===!0&&w.onAfterRender(A,w,G),Ut.resetDefaultState(),W=-1,et=null,S.pop(),S.length>0?(M=S[S.length-1],ue.setTextureUnits(M.state.textureUnits),oe===!0&&ft.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,V!==null&&V.renderEnd()};function ds(w,G,st,Y){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)st=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let qt=G.isArrayCamera?Jt:Ht;if(!w.frustumCulled||w.intersectsFrustum(qt)){Y&&ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Kt);let Pt=yt.update(w),zt=w.material;zt.visible&&T.push(w,Pt,zt,st,ve.z,null,G)}}else if(w.isMesh||w.isLine||w.isPoints){let qt=G.isArrayCamera?Jt:Ht;if(!w.frustumCulled||w.intersectsFrustum(qt)){let Pt=yt.update(w),zt=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ve.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ve.copy(Pt.boundingSphere.center)),ve.applyMatrix4(w.matrixWorld).applyMatrix4(Kt)),Array.isArray(zt)){let te=Pt.groups;for(let se=0,Me=te.length;se<Me;se++){let jt=te[se],xe=zt[jt.materialIndex];xe&&xe.visible&&T.push(w,Pt,xe,st,ve.z,jt,G)}}else zt.visible&&T.push(w,Pt,zt,st,ve.z,null,G)}}}let Rt=w.children;for(let qt=0,Pt=Rt.length;qt<Pt;qt++)ds(Rt[qt],G,st,Y)}function lo(w,G,st,Y){let{opaque:Q,transmissive:Rt,transparent:qt}=w;M.setupLightsView(st),oe===!0&&ft.setGlobalState(A.clippingPlanes,st),Y&&Lt.viewport(xt.copy(Y)),Q.length>0&&sr(Q,G,st),Rt.length>0&&sr(Rt,G,st),qt.length>0&&sr(qt,G,st),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ir(w,G,st,Y){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let jt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Kn(1,1,{generateMipmaps:!0,type:jt?Ai:Xn,minFilter:wi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[Y.id],qt=Y.viewport||xt;Rt.setSize(qt.z*A.transmissionResolutionScale,qt.w*A.transmissionResolutionScale);let Pt=A.getRenderTarget(),zt=A.getActiveCubeFace(),te=A.getActiveMipmapLevel();A.setRenderTarget(Rt),A.getClearColor(I),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),We&&Gt.render(st);let se=A.toneMapping;A.toneMapping=Wn;let Me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),oe===!0&&ft.setGlobalState(A.clippingPlanes,Y),sr(w,st,Y),ue.updateMultisampleRenderTarget(Rt),ue.updateRenderTargetMipmap(Rt),Se.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let xe=0,Ze=G.length;xe<Ze;xe++){let ke=G[xe],{object:Ue,geometry:pn,material:Zt,group:En}=ke;if(Zt.side===nn&&Ue.layers.test(Y.layers)){let Ie=Zt.side;Zt.side=Pn,Zt.needsUpdate=!0,Aa(Ue,st,Y,pn,Zt,En),Zt.side=Ie,Zt.needsUpdate=!0,jt=!0}}jt===!0&&(ue.updateMultisampleRenderTarget(Rt),ue.updateRenderTargetMipmap(Rt))}A.setRenderTarget(Pt,zt,te),A.setClearColor(I,K),Me!==void 0&&(Y.viewport=Me),A.toneMapping=se}function sr(w,G,st){let Y=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Rt=w.length;Q<Rt;Q++){let qt=w[Q],{object:Pt,geometry:zt,group:te}=qt,se=qt.material;se.allowOverride===!0&&Y!==null&&(se=Y),Pt.layers.test(st.layers)&&Aa(Pt,G,st,zt,se,te)}}function Aa(w,G,st,Y,Q,Rt){V!==null&&Q.isNodeMaterial&&V.setObject(w,Q),w.onBeforeRender(A,G,st,Y,Q,Rt),w.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(A,G,st,Y,w,Rt),Q.transparent===!0&&Q.side===nn&&Q.forceSinglePass===!1?(Q.side=Pn,Q.needsUpdate=!0,A.renderBufferDirect(st,G,Y,Q,w,Rt),Q.side=As,Q.needsUpdate=!0,A.renderBufferDirect(st,G,Y,Q,w,Rt),Q.side=nn):A.renderBufferDirect(st,G,Y,Q,w,Rt),w.onAfterRender(A,G,st,Y,Q,Rt)}function rr(w){let G=0;for(let st of w)st.texture!==null&&G++;return G}function ps(w,G,st){G.isScene!==!0&&(G=Pe);let Y=Dt.get(w),Q=M.state.lights,Rt=M.state.shadowsArray,qt=Q.state.version,Pt=dt.getParameters(w,Q.state,Rt,G,st,M.state.lightProbeGridArray),zt=dt.getProgramCacheKey(Pt),te=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=C.get(w.envMap||Y.environment,se),Y.envMapRotation=Y.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,te===void 0&&(w.addEventListener("dispose",ge),te=new Map,Y.programs=te,Y.programVariants=new Map);let Me=te.get(zt);if(Me!==void 0){if(Y.currentProgram===Me&&Y.lightsStateVersion===qt)return Ji(w,Pt),Me}else Pt.uniforms=dt.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,st,Pt),w.onBeforeCompile(Pt,A),Me=dt.acquireProgram(Pt,zt),te.set(zt,Me),Y.uniforms=Pt.uniforms;let jt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(jt.clippingPlanes=ft.uniform),Ji(w,Pt),Y.needsLights=ch(w),Y.lightsStateVersion=qt,Y.needsLights&&(jt.ambientLightColor.value=Q.state.ambient,jt.sunLights.value=Q.state.sun,jt.sunLightShadows.value=Q.state.sunShadow,jt.directionalLights.value=Q.state.directional,jt.directionalLightShadows.value=Q.state.directionalShadow,jt.spotLights.value=Q.state.spot,jt.spotLightShadows.value=Q.state.spotShadow,jt.rectAreaLights.value=Q.state.rectArea,jt.ltc_1.value=Q.state.rectAreaLTC1,jt.ltc_2.value=Q.state.rectAreaLTC2,jt.pointLights.value=Q.state.point,jt.pointLightShadows.value=Q.state.pointShadow,jt.hemisphereLights.value=Q.state.hemi,jt.sunShadowMatrix.value=Q.state.sunShadowMatrix,jt.sunShadowCascade.value=Q.state.sunShadowCascade,jt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,jt.spotLightMatrix.value=Q.state.spotLightMatrix,jt.spotLightMap.value=Q.state.spotLightMap,jt.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.numLightProbeGrids=rr(M.state.lightProbeGridArray),Y.currentProgram=Me,Y.uniformsList=null,Me}function lh(w,G,st,Y,Q){let Rt=Dt.get(w),qt=Rt.currentProgram.id+","+Y+","+Q,Pt=Rt.programVariants.get(qt);return Pt===void 0?(Pt=ps(w,G,st),Rt.programVariants.set(qt,Pt)):(Rt.currentProgram=Pt,Rt.uniformsList=null,Rt.outputColorSpace=Y,Rt.toneMapping=Q),Pt}function or(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function Ji(w,G){let st=Dt.get(w);st.outputColorSpace=G.outputColorSpace,st.batching=G.batching,st.batchingColor=G.batchingColor,st.instancing=G.instancing,st.instancingColor=G.instancingColor,st.instancingMorph=G.instancingMorph,st.skinning=G.skinning,st.morphTargets=G.morphTargets,st.morphNormals=G.morphNormals,st.morphColors=G.morphColors,st.morphTargetsCount=G.morphTargetsCount,st.numClippingPlanes=G.numClippingPlanes,st.numIntersection=G.numClipIntersection,st.vertexAlphas=G.vertexAlphas,st.vertexTangents=G.vertexTangents,st.toneMapping=G.toneMapping}function Ra(w,G,st,Y,Q){G.isScene!==!0&&(G=Pe),ue.resetTextureUnits();let Rt=G.fog,qt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Pt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:we.workingColorSpace,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,te=C.get(Y.envMap||qt,zt),se=Y.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Me=!!st.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),jt=!!st.morphAttributes.position,xe=!!st.morphAttributes.normal,Ze=!!st.morphAttributes.color,ke=Wn;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ke=A.toneMapping);let Ue=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,pn=Ue!==void 0?Ue.length:0,Zt=Dt.get(Y),En=M.state.lights;if(oe===!0&&(Le===!0||w!==et)){let rt=w===et&&Y.id===W;ft.setState(Y,w,rt)}let Ie=!1,P=!1;Y.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==En.state.version||Q.isBatchedMesh&&Zt.batching===!1||!Q.isBatchedMesh&&Zt.batching===!0||Q.isBatchedMesh&&Zt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Zt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Zt.instancing===!1||!Q.isInstancedMesh&&Zt.instancing===!0||Q.isSkinnedMesh&&Zt.skinning===!1||!Q.isSkinnedMesh&&Zt.skinning===!0||Q.isInstancedMesh&&Zt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Zt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Zt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Zt.instancingMorph===!1&&Q.morphTexture!==null||Zt.envMap!==te||Y.fog===!0&&Zt.fog!==Rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ft.numPlanes||Zt.numIntersection!==ft.numIntersection)||Zt.vertexAlphas!==se||Zt.vertexTangents!==Me||Zt.morphTargets!==jt||Zt.morphNormals!==xe||Zt.morphColors!==Ze||Zt.morphTargetsCount!==pn||Zt.numLightProbeGrids!==rr(M.state.lightProbeGridArray)?Ie=!0:(Zt.outputColorSpace!==Pt||Zt.toneMapping!==ke)&&(P=!0):(Ie=!0,Zt.__version=Y.version);let Z=Zt.currentProgram;(Ie===!0||P===!0)&&(Z=P===!0?lh(Y,G,Q,Pt,ke):ps(Y,G,Q),V&&Y.isNodeMaterial&&V.onUpdateProgram(Y,Z,Zt));let $=!1,D=!1,J=!1,q=Z.getUniforms(),ct=Zt.uniforms;if(Lt.useProgram(Z.program)&&($=!0,D=!0,J=!0),Y.id!==W&&(W=Y.id,D=!0),$||et!==w){Lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),q.setValue(H,"projectionMatrix",w.projectionMatrix),q.setValue(H,"viewMatrix",w.matrixWorldInverse);let gt=q.map.cameraPosition;gt!==void 0&&gt.setValue(H,_e.setFromMatrixPosition(w.matrixWorld)),Ce.logarithmicDepthBuffer&&q.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&q.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),et!==w&&(et=w,D=!0,J=!0)}if(Zt.needsLights&&(En.state.sunShadowMap.length>0&&q.setValue(H,"sunShadowMap",En.state.sunShadowMap,ue),En.state.directionalShadowMap.length>0&&q.setValue(H,"directionalShadowMap",En.state.directionalShadowMap,ue),En.state.spotShadowMap.length>0&&q.setValue(H,"spotShadowMap",En.state.spotShadowMap,ue),En.state.pointShadowMap.length>0&&q.setValue(H,"pointShadowMap",En.state.pointShadowMap,ue)),Q.isSkinnedMesh){q.setOptional(H,Q,"bindMatrix"),q.setOptional(H,Q,"bindMatrixInverse");let rt=Q.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),q.setValue(H,"boneTexture",rt.boneTexture,ue))}Q.isBatchedMesh&&(q.setOptional(H,Q,"batchingTexture"),q.setValue(H,"batchingTexture",Q._matricesTexture,ue),q.setOptional(H,Q,"batchingIdTexture"),q.setValue(H,"batchingIdTexture",Q._indirectTexture,ue),q.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&q.setValue(H,"batchingColorTexture",Q._colorsTexture,ue));let it=st.morphAttributes;if((it.position!==void 0||it.normal!==void 0||it.color!==void 0)&&O.update(Q,st,Z),(D||Zt.receiveShadow!==Q.receiveShadow)&&(Zt.receiveShadow=Q.receiveShadow,q.setValue(H,"receiveShadow",Q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(ct.envMapIntensity.value=G.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=qy()),D){if(q.setValue(H,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&Fs(ct,J),Rt&&Y.fog===!0&&Ct.refreshFogUniforms(ct,Rt),Ct.refreshMaterialUniforms(ct,Y,nt,ot,M.state.transmissionRenderTarget[w.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let rt=y,gt=0;for(let ut of M.state.lightProbeGridArray)ut.texture!==null&&(rt.textures[gt]=ut.texture,rt.min[gt]=ut.boundingBox.min,rt.max[gt]=ut.boundingBox.max,rt.resolution[gt]=ut.resolution,rt.intensity[gt]=ut.intensity,gt++);for(let ut in rt)rt[ut].length=gt;ct.probesSH.value=rt.textures,ct.probesMin.value=rt.min,ct.probesMax.value=rt.max,ct.probesResolution.value=rt.resolution,ct.probesIntensity.value=rt.intensity}Xr.upload(H,or(Zt),ct,ue)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Xr.upload(H,or(Zt),ct,ue),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&q.setValue(H,"center",Q.center),q.setValue(H,"modelViewMatrix",Q.modelViewMatrix),q.setValue(H,"normalMatrix",Q.normalMatrix),q.setValue(H,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let rt=Y.uniformsGroups;for(let gt=0,ut=rt.length;gt<ut;gt++){let Ot=rt[gt];Ft.update(Ot,Z),Ft.bind(Ot,Z)}}return Z}function Fs(w,G){w.ambientLightColor.needsUpdate=G,w.sunLights.needsUpdate=G,w.sunLightShadows.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function ch(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,G,st){let Y=Dt.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Dt.get(w.texture).__webglTexture=G,Dt.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:st,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,G){let st=Dt.get(w);st.__webglFramebuffer=G,st.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(w,G=0,st=0){X=w,B=G,z=st;let Y=null,Q=!1,Rt=!1;if(w){let Pt=Dt.get(w);if(Pt.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(H.FRAMEBUFFER,Pt.__webglFramebuffer),xt.copy(w.viewport),pt.copy(w.scissor),at=w.scissorTest,Lt.viewport(xt),Lt.scissor(pt),Lt.setScissorTest(at),W=-1;return}else if(Pt.__webglFramebuffer===void 0)ue.setupRenderTarget(w);else if(Pt.__hasExternalTextures)ue.rebindTextures(w,Dt.get(w.texture).__webglTexture,Dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(Pt.__boundDepthTexture!==se){if(se!==null&&Dt.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Rt=!0);let te=Dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(te[G])?Y=te[G][st]:Y=te[G],Q=!0):w.samples>0&&ue.useMultisampledRTT(w)===!1?Y=Dt.get(w).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[st]:Y=te,xt.copy(w.viewport),pt.copy(w.scissor),at=w.scissorTest}else xt.copy(vt).multiplyScalar(nt).round(),pt.copy(It).multiplyScalar(nt).round(),at=Xt;if(st!==0&&(Y=R),Lt.bindFramebuffer(H.FRAMEBUFFER,Y)&&Lt.drawBuffers(w,Y),Lt.viewport(xt),Lt.scissor(pt),Lt.setScissorTest(at),Q){let Pt=Dt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,st)}else if(Rt){let Pt=G;for(let zt=0;zt<w.textures.length;zt++){let te=Dt.get(w.textures[zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+zt,te.__webglTexture,st,Pt)}}else if(w!==null&&st!==0){let Pt=Dt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pt.__webglTexture,st)}W=-1};function ms(w){let G=Dt.get(w);return(G.__readFormat!==w.format||G.__readType!==w.type)&&(G.__readFormat=w.format,G.__readType=w.type,G.__formatReadable=Ce.textureFormatReadable(w.format),G.__typeReadable=Ce.textureTypeReadable(w.type)),G}this.readRenderTargetPixels=function(w,G,st,Y,Q,Rt,qt,Pt=0){if(!(w&&w.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qt!==void 0&&(zt=zt[qt]),Array.isArray(zt)&&(zt=zt[0]),zt){let te=Lt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,zt);try{let se=w.textures[Pt],Me=se.format,jt=se.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pt);let xe=ms(se);if(xe.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-Y&&st>=0&&st<=w.height-Q&&H.readPixels(G,st,Y,Q,St.convert(Me),St.convert(jt),Rt)}finally{Lt.bindFramebuffer(H.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(w,G,st,Y,Q,Rt,qt,Pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&qt!==void 0&&(zt=zt[qt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(G>=0&&G<=w.width-Y&&st>=0&&st<=w.height-Q){let te=Lt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,zt);let se=w.textures[Pt],Me=se.format,jt=se.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pt);let xe=ms(se);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ze),H.bufferData(H.PIXEL_PACK_BUFFER,Rt.byteLength,H.STREAM_READ),H.readPixels(G,st,Y,Q,St.convert(Me),St.convert(jt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(H.READ_FRAMEBUFFER,te);let ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Gd(H,ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ze),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Rt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ze),H.deleteSync(ke),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,G=null,st=0){let Y=Math.pow(2,-st),Q=Math.floor(w.image.width*Y),Rt=Math.floor(w.image.height*Y),qt=G!==null?G.x:0,Pt=G!==null?G.y:0;ue.setTexture2D(w,0),Lt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,st,0,0,qt,Pt,Q,Rt),Lt.unbindTexture()},this.copyTextureToTexture=function(w,G,st=null,Y=null,Q=0,Rt=0){let qt,Pt,zt,te,se,Me,jt,xe,Ze,ke=w.isCompressedTexture?w.mipmaps[Rt]:w.image;if(st!==null)qt=st.max.x-st.min.x,Pt=st.max.y-st.min.y,zt=st.isBox3?st.max.z-st.min.z:1,te=st.min.x,se=st.min.y,Me=st.isBox3?st.min.z:0;else{let q=Math.pow(2,-Q);qt=Math.floor(w.width*q),Pt=Math.floor(w.height*q),w.isDataArrayTexture?zt=ke.depth:w.isData3DTexture?zt=Math.floor(ke.depth*q):zt=1,te=0,se=0,Me=0}Y!==null?(jt=Y.x,xe=Y.y,Ze=Y.z):(jt=0,xe=0,Ze=0);let Ue=St.convert(G.format),pn=St.convert(G.type),Zt;G.isData3DTexture?(ue.setTexture3D(G,0),Zt=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ue.setTexture2DArray(G,0),Zt=H.TEXTURE_2D_ARRAY):(ue.setTexture2D(G,0),Zt=H.TEXTURE_2D),Lt.activeTexture(H.TEXTURE0),Lt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Lt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Lt.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let En=Lt.getParameter(H.UNPACK_ROW_LENGTH),Ie=Lt.getParameter(H.UNPACK_IMAGE_HEIGHT),P=Lt.getParameter(H.UNPACK_SKIP_PIXELS),Z=Lt.getParameter(H.UNPACK_SKIP_ROWS),$=Lt.getParameter(H.UNPACK_SKIP_IMAGES);Lt.pixelStorei(H.UNPACK_ROW_LENGTH,ke.width),Lt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke.height),Lt.pixelStorei(H.UNPACK_SKIP_PIXELS,te),Lt.pixelStorei(H.UNPACK_SKIP_ROWS,se),Lt.pixelStorei(H.UNPACK_SKIP_IMAGES,Me);let D=w.isDataArrayTexture||w.isData3DTexture,J=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let q=Dt.get(w),ct=Dt.get(G),it=Dt.get(q.__renderTarget),rt=Dt.get(ct.__renderTarget);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,it.__webglFramebuffer),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let gt=0;gt<zt;gt++)D&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.get(w).__webglTexture,Q,Me+gt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.get(G).__webglTexture,Rt,Ze+gt)),H.blitFramebuffer(te,se,te+qt,se+Pt,jt,xe,jt+qt,xe+Pt,H.DEPTH_BUFFER_BIT,H.NEAREST);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||Dt.has(w)){let q=Dt.get(w),ct=Dt.get(G);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,N),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let it=0;it<zt;it++)D?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,q.__webglTexture,Q,Me+it):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,q.__webglTexture,Q),J?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ct.__webglTexture,Rt,Ze+it):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ct.__webglTexture,Rt),Q!==0?H.blitFramebuffer(te,se,te+qt,se+Pt,jt,xe,jt+qt,xe+Pt,H.COLOR_BUFFER_BIT,H.NEAREST):J?H.copyTexSubImage3D(Zt,Rt,jt,xe,Ze+it,te,se,qt,Pt):H.copyTexSubImage2D(Zt,Rt,jt,xe,te,se,qt,Pt);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else J?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Zt,Rt,jt,xe,Ze,qt,Pt,zt,Ue,pn,ke.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Zt,Rt,jt,xe,Ze,ke.width,ke.height,zt,Ue,ke.data):H.texSubImage3D(Zt,Rt,jt,xe,Ze,qt,Pt,zt,Ue,pn,ke):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Rt,jt,xe,qt,Pt,Ue,pn,ke.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Rt,jt,xe,ke.width,ke.height,Ue,ke.data):H.texSubImage2D(H.TEXTURE_2D,Rt,jt,xe,qt,Pt,Ue,pn,ke);Lt.pixelStorei(H.UNPACK_ROW_LENGTH,En),Lt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie),Lt.pixelStorei(H.UNPACK_SKIP_PIXELS,P),Lt.pixelStorei(H.UNPACK_SKIP_ROWS,Z),Lt.pixelStorei(H.UNPACK_SKIP_IMAGES,$),Rt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Zt),Lt.unbindTexture()},this.initRenderTarget=function(w){Dt.get(w).__webglFramebuffer===void 0&&ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ue.setTextureCube(w,0):w.isData3DTexture?ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ue.setTexture2DArray(w,0):ue.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){B=0,z=0,X=null,Lt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}});function Zy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Jy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $y(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Np),this.state=Ne.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ky(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ne.DOLLY;break;case ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}break;case ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(zu)}function jy(i){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Qy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE||(i.preventDefault(),this.dispatchEvent(zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Np))}function tM(i){this.enabled!==!1&&this._handleKeyDown(i)}function eM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1){this.state=Ne.NONE;break}this._handleTouchStartRotate(i),this.state=Ne.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1){this.state=Ne.NONE;break}this._handleTouchStartPan(i),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ne.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(zu)}function nM(i){switch(this._trackPointer(i),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ne.NONE}}function iM(i){this.enabled!==!1&&i.preventDefault()}function sM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Lp,zu,Np,zc,Dp,Yy,vn,qn,Ne,Bu,kc,Up=$i(()=>{as();Lp={type:"change"},zu={type:"start"},Np={type:"end"},zc=new ys,Dp=new Fn,Yy=Math.cos(70*Ic.DEG2RAD),vn=new F,qn=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,kc=class extends Yo{constructor(t,e=null){super(t,e),this.state=Ne.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ui.ROTATE,MIDDLE:ui.DOLLY,RIGHT:ui.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Ve,this._lastTargetPosition=new F,this._quat=new Ve().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zr,this._sphericalDelta=new zr,this._scale=1,this._panOffset=new F,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new F,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jy.bind(this),this._onPointerDown=Zy.bind(this),this._onPointerUp=$y.bind(this),this._onContextMenu=iM.bind(this),this._onMouseWheel=Qy.bind(this),this._onKeyDown=tM.bind(this),this._onTouchStart=eM.bind(this),this._onTouchMove=nM.bind(this),this._onMouseDown=Ky.bind(this),this._onMouseMove=jy.bind(this),this._interceptControlDown=sM.bind(this),this._interceptControlUp=rM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ne.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Lp),this.update(),this.state=Ne.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=vn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zc.origin.copy(this.object.position),zc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zc.direction))<Yy?this.object.lookAt(this.target):(Dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),zc.intersectPlane(Dp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(Lp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){this.screenSpacePanning===!0?vn.setFromMatrixColumn(e,1):(vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;vn.copy(s).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var ku,Hc,Jr,Hu,Gc,Fp=$i(()=>{as();Up();ku=new Fn,Hc=new qs,Jr=new Et,Hu=new F,Gc=class extends kc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:ui.PAN,MIDDLE:ui.DOLLY,RIGHT:ui.ROTATE},this.touches={ONE:Ei.PAN,TWO:Ei.DOLLY_ROTATE},this._panWorldStart=new F}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;ku.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Jr.x=(t.clientX-n.left)/n.width*2-1,Jr.y=-((t.clientY-n.top)/n.height)*2+1,Hc.setFromCamera(Jr,this.object),Hc.ray.intersectPlane(ku,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Jr.x=(t.clientX-n.left)/n.width*2-1,Jr.y=-((t.clientY-n.top)/n.height)*2+1,Hc.setFromCamera(Jr,this.object),Hc.ray.intersectPlane(ku,Hu)&&(Hu.sub(this._panWorldStart),this._panOffset.copy(Hu).negate(),this.update())}}});function js(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Op(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let p=Op(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Op(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Hn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new un(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);a.setComponent(u+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var oM,lE,Gu=$i(()=>{as();oM=new Float64Array(1),lE=new Int32Array(oM.buffer)});function aM(){let t=new Uint8Array(262144),e=h=>h*h*(3-2*h),n=(h,f)=>{let u=new Float32Array(h*h);for(let d=0;d<u.length;d++)u[d]=Ge(d%h,d/h|0,f);return(d,p)=>{d*=h/256,p*=h/256;let _=d|0,m=p|0,g=e(d-_),v=e(p-m),b=_%h,y=(_+1)%h,T=m%h*h,M=(m+1)%h*h;return(u[T+b]*(1-g)+u[T+y]*g)*(1-v)+(u[M+b]*(1-g)+u[M+y]*g)*v}},s=[[4,.5],[9,.27],[21,.15],[47,.08]].map(([h,f],u)=>[n(h,u),f]),r=[[32,.3],[64,.35],[128,.35]].map(([h,f],u)=>[n(h,u+9),f]),o=[[5,.6],[13,.4]].map(([h,f],u)=>[n(h,u+20),f]),a=(h,f,u)=>{let d=0;for(let[p,_]of h)d+=p(f,u)*_;return d},l=h=>Math.max(0,Math.min(255,h*255));for(let h=0;h<256;h++)for(let f=0;f<256;f++){let u=(h*256+f)*4;t[u]=l((a(s,f,h)-.5)*1.5+.5),t[u+1]=l((a(r,f,h)-.5)*1.5+.5),t[u+2]=l(Math.pow(1-Math.min(1,Math.abs(a(o,f,h)-.5)*9),6)),t[u+3]=Ge(f,h,77)*255}let c=new Gs(t,256,256);return c.wrapS=c.wrapT=Sr,c.magFilter=Tn,c.minFilter=wi,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c}function Bp(){return new hi({side:Pn,depthWrite:!1,fog:!1,uniforms:{uNz:qe.nz,top:qe.top,bot:qe.bot,sd:qe.sunD,sc:qe.sunC,ng:qe.night,tm:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D uNz;uniform vec3 top,bot,sd,sc;uniform float ng,tm;
void main(){vec3 d=normalize(p);float h=clamp(d.y,0.,1.);vec3 c=mix(bot,top,pow(clamp(h*1.6,0.,1.),.55));float s=max(0.,dot(d,sd));
c+=sc*(pow(s,900.)*3.+pow(s,60.)*.16+pow(s,7.)*.10)*(1.-ng*.75);
vec2 q=d.xz/(h+.16);float n=texture2D(uNz,q*.055+tm*.0006).r*.62+texture2D(uNz,q*.19-tm*.0009).r*.28+texture2D(uNz,q*.6).g*.10;
float k=smoothstep(.54,.78,n)*smoothstep(.015,.22,h),lit=smoothstep(.85,.5,n)*.5+.5;
c=mix(c,mix(bot*.82,sc*.55+bot*.5,lit)*(1.-ng*.72),k*.78);
if(ng>.6){float t=texture2D(uNz,d.xz/(h+.4)*1.9).a;c+=vec3(.8)*smoothstep(.985,1.,t)*h*(1.-k);}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})}function zp(){let i=new je({color:16777215});return i.onBeforeCompile=t=>{Gi(t),ha(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{vec2 p=vGW.xz;float d=length(vViewPosition),nr=1.-smoothstep(25.,170.,d);vec4 a=texture2D(uNz,p/83.),b=texture2D(uNz,p/11.3),c=texture2D(uNz,p.yx/1.9);
if(uMap>.5){vec3 g=diffuseColor.rgb;float gr=smoothstep(.02,.24,(g.g-g.r)/max(g.g,.02)),soil=smoothstep(.0,.12,(g.r-g.b)/max(g.r,.02));
 float pt=smoothstep(.40,.62,a.r*.55+b.r*.45);vec3 dry=vec3(.30,.245,.145),lush=vec3(.125,.185,.055);
 g=mix(g,mix(dry,lush,pt),soil*(.30+.22*gr));g*=.70+.60*mix(.5,b.g,.55)*1.0;g*=mix(1.,.55+.9*c.g,.35+.45*nr);
 float st=smoothstep(.93,.99,texture2D(uNz,p/3.1).a)*(1.-gr)*nr;g=mix(g,vec3(.42,.39,.33),st*.55);
 vec2 bl=p*vec2(5.,1.7)+b.r*3.;g*=mix(1.,.72+.56*texture2D(uNz,bl).g,nr*.55*max(gr,pt));diffuseColor.rgb=g;}
else diffuseColor.rgb*=mix(1.,(.72+.56*c.g)*(.86+.28*b.g),nr*.6);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)},i.customProgramCacheKey=()=>"ks-ground",i}function kp(){let i=new je({color:16777215});return i.onBeforeCompile=t=>{Gi(t),ha(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 rc;varying vec4 vRC;varying vec3 vRN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRC=rc;vRN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vRC;varying vec3 vRN;`).replace("#include <map_fragment>",`#include <map_fragment>
if(uMap>.5){vec3 c=vRC.rgb;vec4 a=texture2D(uNz,vGW.xz/7.),b=texture2D(uNz,vGW.xz/1.7);
 if(vRC.a>.5){vec2 h=normalize(vRN.xz+1e-4);float u=dot(vGW.xz,vec2(-h.y,h.x))/.24,v=vGW.y/.115,fu=clamp(fwidth(u),0.,1.),fv=clamp(fwidth(v),0.,1.);
  float t=.62+.38*sin(fract(u)*3.1416);c*=mix(t,.86,fu);c*=mix(.72+.28*smoothstep(0.,.35,fract(v)),.92,fv);c*=mix(.82+.36*fract(sin(dot(floor(vec2(u,v)),vec2(12.99,78.23)))*43758.5),1.,max(fu,fv));c*=.82+.36*a.r;}
 else{c*=.70+.6*a.r;c*=.85+.3*b.g;}
 diffuseColor.rgb=c;}`)},i.customProgramCacheKey=()=>"ks-roof",i}function Vc(){return Wu(Vu(512,256,i=>{for(let t=0;t<900;t++){let e=Ge(t,1,1)*6.283,n=Math.pow(Ge(t,2,1),.62)*112,s=128+Math.cos(e)*n,r=128+Math.sin(e)*n,o=60+Ge(t,3,1)*42+t/900*38-18;i.save(),i.translate(s,r),i.rotate(Ge(t,4,1)*6.28),i.fillStyle=`hsl(${74+Ge(t,5,1)*22},${20+Ge(t,6,1)*14}%,${o*.47}%)`,i.beginPath(),i.ellipse(0,0,8+Ge(t,7,1)*4,3.4+Ge(t,8,1)*1.8,0,0,7),i.fill(),i.restore()}i.strokeStyle="#8d9b62",i.lineWidth=6,i.beginPath(),i.moveTo(384,254),i.lineTo(384,8),i.stroke();for(let t=0;t<40;t++){let e=246-t*6,n=92*Math.sin(Math.min(1,(t+5)/24)*1.57)*(1-Math.max(0,t-24)/22);for(let s of[-1,1])i.strokeStyle=`hsl(${76+Ge(t,s,3)*14},30%,${36+Ge(t,s,4)*16}%)`,i.lineWidth=4.6,i.beginPath(),i.moveTo(384,e),i.quadraticCurveTo(384+s*n*.6,e-14,384+s*n,e+6),i.stroke()}}))}function ua(i,t=.42){let e=new je({map:i,vertexColors:!0,side:nn,alphaTest:t});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")},e.customProgramCacheKey=()=>"ks-leaf",e}function Hp(){return Wu(Vu(256,128,i=>{for(let t=0;t<210;t++){let e=8+Ge(t,1,9)*240,n=34+Ge(t,2,9)*84,s=(Ge(t,3,9)-.5)*46;i.strokeStyle=`hsl(${50+Ge(t,4,9)*38},${30+Ge(t,5,9)*14}%,${48+Ge(t,6,9)*28}%)`,i.lineWidth=1.6+Ge(t,7,9)*2,i.beginPath(),i.moveTo(e,128),i.quadraticCurveTo(e+s*.2,128-n*.6,e+s,128-n),i.stroke()}}))}function Kr(){return Wu(Vu(64,128,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<e;s++)for(let r=0;r<t;r++){let o=Math.max(0,Math.abs(r/t-.5)*2-.45)/.55,a=Math.max(0,Math.abs(s/e-.5)*2-.6)/.4,l=Math.max(0,1-Math.hypot(o,a));n.data[(s*t+r)*4+3]=215*l*l*(3-2*l)}i.putImageData(n,0,0)}))}function Ps(i,{half:t=0,trunk:e}={}){let n=[],s=[],r=[],o=[],a=new Ve,l=new F,c=new F(0,0,1),h=new F;if(i.forEach(({at:u,dir:d,s:p,w:_=p,roll:m=0,tint:g=1,nrm:v},b)=>{a.setFromUnitVectors(c,h.copy(d).normalize());let y=(v||d).clone().normalize(),T=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,S])=>{let L=x*Math.cos(m)-S*Math.sin(m),A=x*Math.sin(m)+S*Math.cos(m);return l.set(L*_,A*p,0).applyQuaternion(a).add(u).toArray()}),M=[[0,0],[1,0],[1,1],[0,1]].map(([x,S])=>[t*.5+x*.5,S]);for(let x of[0,1,2,0,2,3])n.push(...T[x]),s.push(y.x,y.y,y.z),r.push(...M[x]),o.push(g,g,g*.95)}),e){let u=e.toNonIndexed(),d=u.attributes.position;for(let p=0;p<d.count;p++)n.push(d.getX(p),d.getY(p),d.getZ(p)),s.push(u.attributes.normal.getX(p),u.attributes.normal.getY(p),u.attributes.normal.getZ(p)),r.push(.25,.5),o.push(.62,.47,.36)}let f=new Te;return f.setAttribute("position",new $t(n,3)),f.setAttribute("normal",new $t(s,3)),f.setAttribute("uv",new $t(r,2)),f.setAttribute("color",new $t(o,3)),f}function Gp(){let i=(r,o,a)=>new F(r,o,a),t=(r,o,a,l=6)=>{let c=new Cn(a,o,r,l,3,!0),h=c.attributes.position;for(let f=0;f<h.count;f++){let u=h.getY(f)/r+.5;h.setX(f,h.getX(f)+Math.sin(u*3)*r*.03)}return c.translate(0,r/2,0),c.computeVertexNormals(),c},e=(r,o,a)=>{let l=[];for(let c=0;c<r;c++){let h=1-(c+.5)/r*1.62,f=Math.sqrt(Math.max(0,1-h*h)),u=c*2.39996,d=i(Math.cos(u)*f,h,Math.sin(u)*f),p=a?.62+Ge(c,3,4)*.5:.72,_=i(d.x*1.95*p,3.65+d.y*1.65*p,d.z*1.95*p);l.push({at:_,dir:d.clone().add(i((Ge(c,1,5)-.5)*1.3,(Ge(c,2,5)-.3)*1.1,(Ge(c,4,5)-.5)*1.3)),nrm:d.clone().add(i(0,.55,0)),s:o*(.8+Ge(c,5,5)*.45),roll:Ge(c,6,5)*6,tint:.52+.42*(d.y*.5+.5)+Ge(c,7,5)*.16})}return l},n=(r,o)=>{let a=[];for(let l=0;l<r;l++){let c=(l+.5)/r,h=.9+c*7,f=Math.max(.08,1.15*Math.pow(1-c,.7)*Math.min(1,c*5+.5)),u=l*2.39996,d=i(Math.cos(u),.25,Math.sin(u));a.push({at:i(Math.cos(u)*f*.75,h,Math.sin(u)*f*.75),dir:d,nrm:d,s:o*(1.15-c*.55),roll:Ge(l,1,6)*6,tint:.36+c*.16+Ge(l,2,6)*.1})}return a},s=r=>{let o=[];for(let p=0;p<r;p++){let _=p*2.39996,m=.55-p/r*1.25,g=i(Math.cos(_)*Math.cos(m),Math.sin(m),Math.sin(_)*Math.cos(m)),v=i(-Math.cos(_)*Math.sin(m),Math.cos(m),-Math.sin(_)*Math.sin(m));o.push({d:g,up:v,e:m,tint:.6+Ge(p,3,7)*.25})}let a=[],l=[],c=[],h=[];for(let{d:p,up:_,tint:m}of o){let g=i(0,0,0).crossVectors(p,_).normalize().multiplyScalar(.62),v=i(0,7,0),b=v.clone().addScaledVector(p,1.35).add(i(0,.12,0)),y=v.clone().addScaledVector(p,2.6).add(i(0,-.55,0)),T=[v,b,y];for(let M=0;M<2;M++){let x=T[M],S=T[M+1],L=M*.5,A=L+.5,k=[[x.clone().sub(g),.5,L],[x.clone().add(g),1,L],[S.clone().add(g),1,A],[S.clone().sub(g),.5,A]];for(let V of[0,1,2,0,2,3])a.push(...k[V][0].toArray()),c.push(k[V][1],k[V][2]),l.push(_.x,_.y+.4,_.z),h.push(m,m,m*.9)}}let f=Ps([],{trunk:t(7,.26,.17,7)}),u=(p,_)=>new $t([...f.attributes[p].array,..._],f.attributes[p].itemSize),d=new Te;return d.setAttribute("position",u("position",a)),d.setAttribute("normal",u("normal",l)),d.setAttribute("uv",u("uv",c)),d.setAttribute("color",u("color",h)),d};return[[Ps(e(46,.95,!0),{trunk:t(3.4,.2,.1)}),Ps(e(15,1.45,!1),{trunk:t(2.6,.2,.12,4)})],[Ps(n(46,.8),{trunk:t(1.6,.17,.14)}),Ps(n(16,1.15),{})],[s(20),s(11)]]}var Ge,qe,Gi,$r,ha,Vu,Wu,fa=$i(()=>{as();Ge=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};qe={nz:{value:aM()},map:{value:0},top:{value:new ee},bot:{value:new ee},sunD:{value:new F(0,1,0)},sunC:{value:new ee},night:{value:0},brake:{value:0},hp:{value:new He},hy:{value:-9999}},Gi=i=>{i.uniforms.uNz=qe.nz,i.uniforms.uMap=qe.map,i.uniforms.uTop=qe.top,i.uniforms.uBot=qe.bot,i.uniforms.uSunD=qe.sunD,i.uniforms.uSunC=qe.sunC,i.uniforms.uNight=qe.night,i.uniforms.uBrake=qe.brake,i.uniforms.uHP=qe.hp,i.uniforms.uHY=qe.hy},$r=`uniform sampler2D uNz;uniform float uMap,uNight,uBrake;uniform vec3 uTop,uBot,uSunD,uSunC;uniform vec4 uHP;uniform float uHY;
vec3 headl(vec3 p){if(uNight<.2)return vec3(0.);vec2 q=p.xz-uHP.xy;float f=dot(q,uHP.zw)-1.8,s=abs(q.x*uHP.w-q.y*uHP.z);return vec3(1.,.90,.70)*(uNight*2.6*smoothstep(0.,5.,f)*exp(-f*.042)*(1.-smoothstep(.35,1.,s/(1.5+f*.36)))*(1.-smoothstep(.4,3.2,abs(p.y-uHY))));}
vec3 skyc(vec3 r){vec3 c=mix(uBot,uTop,pow(clamp(r.y*1.5,0.,1.),.6));return r.y<0.?mix(uBot*.75,vec3(.10,.095,.08)*(1.-uNight*.9),clamp(-r.y*5.,0.,1.)):c;}`,ha=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 g_=vec4(transformed,1.);
#ifdef USE_INSTANCING
g_=instanceMatrix*g_;
#endif
vGW=(modelMatrix*g_).xyz;}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;
`+$r)};Vu=(i,t,e)=>{let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n},Wu=i=>{let t=new Si(i);return t.colorSpace=ln,t.anisotropy=2,t}});function Wp({Buf:i,C:t,ground:e,scene:n,wallM:s,geo:r,U:o}){let a=new i,l=t("#77736b"),c=t("#d9c79c"),h=t("#a9583f"),f=t("#efeee8"),u=t("#ded8ca"),d=t("#6b4a33"),p=t("#32383a"),_=t("#9aa3a5"),m=t("#c23b2c"),g=t("#2f62b5"),v=t("#d98a34"),b=t("#a9aca8"),y=t("#138a78"),T=4,M=(R,N,U,B,z)=>{let X=Math.hypot(N[0]-R[0],N[1]-R[1]);a.quad([R[0],U,R[1]],[N[0],U,N[1]],[N[0],B,N[1]],[R[0],B,R[1]],z,0,0,X,B-U,[T,1])},x=(R,N,U=9)=>{let B=e(R,N);a.box(R,B,N,.12,U,.12,0,_),a.box(R+.95,B+U-1.3,N,1.8,1.2,.05,0,f);for(let z of[.12,.92])a.box(R+.95,B+U-1.3+z,N,1.8,.16,.07,0,g);a.box(R+.95,B+U-.85,N,.35,.32,.08,.78,g)},S=(R,N,U,B,z,X)=>{let W=Math.hypot(N[0]-R[0],N[1]-R[1]),et=[(N[0]-R[0])/W,(N[1]-R[1])/W],xt=[-et[1],et[0]],pt=Math.max(e(...R),e(...N)),at=(mt,_t,vt=0)=>{let It=mt?N:R,Xt=mt?vt:-vt;return[It[0]+xt[0]*_t*(U/2+vt)+et[0]*Xt,It[1]+xt[1]*_t*(U/2+vt)+et[1]*Xt]},I=[at(0,-1),at(1,-1),at(1,1),at(0,1)];for(let mt=0;mt<4;mt++)M(I[mt],I[(mt+1)%4],pt-2,pt+B,X);let K=.45,tt=[R[0]-et[0]*K,pt+B+z,R[1]-et[1]*K],ot=[N[0]+et[0]*K,pt+B+z,N[1]+et[1]*K],nt=mt=>[mt[0],pt+B-.12,mt[1]];a.quad(nt(at(0,1,K)),nt(at(1,1,K)),ot,tt,h,0,0,W,U/2,[6,0]),a.quad(nt(at(1,-1,K)),nt(at(0,-1,K)),tt,ot,h,0,0,W,U/2,[6,0]);for(let mt of[0,1]){let _t=at(mt,-1),vt=at(mt,1),It=mt?N:R;a.tri([_t[0],pt+B,_t[1]],[vt[0],pt+B,vt[1]],[It[0],pt+B+z,It[1]],X,[[0,0],[U,0],[U/2,z]],[T,1])}for(let mt=3;mt<W-2;mt+=4.2)for(let _t of[-1,1]){let vt=R[0]+et[0]*mt+xt[0]*_t*U/2,It=R[1]+et[1]*mt+xt[1]*_t*U/2;a.box(vt,pt+1.3,It,.9,1.5,.14,Math.atan2(et[1],et[0]),p),a.box(vt,pt+2.8,It,1.2,.22,.2,Math.atan2(et[1],et[0]),c)}return pt};S([68.5,-2485.5],[108,-2478.7],9.5,4,2,l),S([68.4,-2479.5],[66.4,-2466],6.6,4,1.7,l),S([104.6,-2474],[102.6,-2458.6],9.2,4,2,l),S([123.5,-2469],[131,-2467.6],6.6,3.6,1.5,l);{let R=e(127,-2482),N=[[122.9,-2490.7],[132.8,-2490.7],[132.8,-2473.2],[122.9,-2473.2]].reverse();for(let U=0;U<4;U++)M(N[U],N[(U+1)%4],R-2,R+7.8,l);a.box(127.85,R+7,-2482,9.4,.2,17,0,u),a.box(121.9,R+3.6,-2482,2,.18,15,0,d);for(let U=-2489;U<=-2475;U+=3.5)a.box(121,R,U,.16,6.4,.16,0,d);a.box(121,R+4.5,-2482,.08,.1,15,0,d),a.box(121.8,R+6.4,-2482,2.6,.16,15.6,0,h),a.box(127.8,R+7.8,-2489,.1,5,.1,0,_),a.box(128.8,R+11.4,-2489,1.8,1.2,.05,0,f),a.box(128.8,R+11.5,-2489,1.8,.16,.07,0,g),a.box(128.8,R+12.3,-2489,1.8,.16,.07,0,g)}{let R=e(-173,461),N=[[-179.2,466.3],[-167.2,466.3],[-167.2,455.3],[-179.2,455.3]];for(let B=0;B<4;B++)M(N[B],N[(B+1)%4],R-1.5,R+1.7,l),M(N[B],N[(B+1)%4],R+1.7,R+4.6,c);a.box(-173.2,R+4.6,460.8,12.7,.4,11.7,0,u);for(let[B,z,X]of[[-176.4,466.35,0],[-170,466.35,0],[-167.1,463,1.57],[-167.1,458.6,1.57],[-176.2,455.25,0],[-170.2,455.25,0]])a.box(B,R+1.2,z,1.25,2.4,.16,X,c),a.box(B,R+1.3,z,.85,2.1,.24,X,p);a.box(-173.2,R+.2,455.25,1.4,2.8,.22,0,g);for(let B of[-179,-175.1,-171.3,-167.4])a.box(B,R,452.3,.4,4.2,.4,0,f);a.box(-173.2,R+4.2,452.3,12.6,.35,.4,0,f);for(let B=-179;B<=-167;B+=1.5)a.box(B,R+4.3,453.8,.22,.25,3.4,0,f);let U=(B,z,X,W,et,xt=8)=>{for(let pt=0;pt<xt;pt++){let at=pt/xt*6.2832,I=(pt+1)/xt*6.2832;a.quad([-181+Math.cos(I)*B,X,457+Math.sin(I)*B],[-181+Math.cos(at)*B,X,457+Math.sin(at)*B],[-181+Math.cos(at)*z,X+W,457+Math.sin(at)*z],[-181+Math.cos(I)*z,X+W,457+Math.sin(I)*z],et,0,0,1,W,[T,1])}};for(let B=0;B<9;B++)U(1.45-B*.03,1.42-B*.03,R-.5+B*.85,.85,B%2?c:l);U(1.2,1.95,R+7.15,.5,c),U(1.95,0,R+7.65,.02,u),U(.75,.7,R+7.65,2,l),U(.85,.1,R+9.65,.9,l)}{let[R,N]=r(35.57668,33.238),U=e(R,N),B=[],z=-.6;for(let[pt,at,I]of[[5.4,5.4,.9],[4.6,4.6,.5],[3.7,3.4,1.5],[3,2.1,3.1],[2.3,2.3,.22]]){let K=new Cn(at/1.4142,pt/1.4142,I,4,1);K.rotateY(Math.PI/4),K.scale(1,1,.82),K.translate(0,z+I/2,0);let tt=K.toNonIndexed();tt.computeVertexNormals(),B.push(tt),z+=I}let X=(pt,at,I,K,tt=1,ot=1,nt=1)=>{let mt=new Xs(pt,2);mt.scale(tt,ot,nt),mt.translate(at,z+I,K),B.push(mt)};X(.72,0,.75,-.25,1,1.05,1.1),X(.62,0,1.45,.1,1,1.25,.95),X(.55,0,2.15,.22,1.05,1,1),X(.33,0,2.62,.42,.9,1.25,.9);for(let pt of[-1,1])X(.24,pt*.38,.75,.62,1,3,1),X(.36,pt*.62,.4,.2,.8,1,1.5),X(.22,pt*.4,.12,.85,1,.6,1.4),X(.13,pt*.27,2.62,.16);for(let pt of B)pt.deleteAttribute("uv");let W=new ne(js(B),new je({color:15327954}));W.position.set(R,U,N),W.rotation.y=1.9,W.castShadow=W.receiveShadow=!0,n.add(W);let et=[];for(let[pt,at]of[[2.6,6],[3.3,7],[4,6.5],[4.7,7.5],[5.4,6.5]]){let I=new ci(1.15,9,9).scale(1,4.4,1),K=R+Math.cos(pt)*at,tt=N+Math.sin(pt)*at;I.translate(K,e(K,tt)+4.9,tt),et.push(I)}let xt=new ne(js(et),new je({color:3954230}));xt.castShadow=!0,n.add(xt)}{let R=(N,U,B,z,X,W)=>{let et=e(N,U);for(let xt=0;xt<X;xt++)for(let pt=0;pt<6;pt++){let at=W(xt,pt);a.box(N+B*xt*.85,et-1,U+(pt-2.5)*z/6,.85,1.4+xt*.45,z/6-(pt===2||pt===3?.1:.5),0,at)}a.box(N+B*X*.85,et,U,.12,2+X*.45,z,0,_)};R(-20.5,419.5,1,94,18,()=>b),R(-101.5,397,-1,54,13,(N,U)=>N>8?f:U===1||U===4?v:g);{let N=e(-114,397);a.box(-114.6,N,397,2.6,7.4,18,0,b),a.box(-114.6,N+7.2,397,3.4,2.8,20,0,f),a.box(-112.8,N+7.9,397,.1,1.3,18,0,p)}for(let[N,U]of[[-106,372],[-112,470],[-12,372],[-18,478]]){let B=e(N,U);for(let z=0;z<6;z++)a.box(N,B+z*5,U,.7,5,.7,0,z%2?m:f);a.box(N,B+28.5,U,4.6,2.4,.5,N<-50?-.7:.7,f)}for(let N of[361,474.5]){let B=e(-62,N);for(let z of[-3.66,3.66])a.box(-62+z,B,N,.14,2.44,.14,0,f);a.box(-62,B+2.44,N,7.4,.14,.14,0,f)}}{let N=e(-665,243);a.box(-665,N+4.6,243,9.5,.7,56,-.08,u);for(let U=-25;U<=25;U+=6.2)for(let B of[-2.6,2.6]){let z=-665+B+U*.08,X=243+U;a.box(z,e(z,X),X,.45,4.8,.45,0,u)}for(let U=0;U<6;U++){let B=-652+U*.3,z=222+U*7.6,X=e(B,z);a.box(B,X+.4,z,11.6,1,2.5,.22,y),a.box(B,X+1.4,z,11.5,1.2,2.46,.22,p),a.box(B,X+2.6,z,11.6,.4,2.5,.22,f);for(let W of[-3.8,3.6])a.box(B+W,X,z+W*.22,.95,.9,2.55,.22,t("#141617"))}}{let R=e(-815,533),N=["#c6603f","#dba04b","#8f3f34","#e2c08a","#a9774e","#7f8f8a"].map(t),U=W=>{let et=Math.sin(W)*4e4;return et-Math.floor(et)};a.box(-815.9,R+3.4,533.3,.3,6.2,27.4,0,t("#e8c5a0"));for(let W=0;W<60;W++){let et=U(W*12.9+1),xt=U(W*78.2+2);a.box(-815.7,R+5.3+xt*2.6*(1-Math.abs(et-.5)),528+et*10,.12+W%3*.05,.75,1.1,0,N[W%6])}let B=-817.5,z=581,X=e(B,z);a.box(B,X-.6,z,2.4,1.1,14,0,t("#a8987c")),a.box(B,X+.5,z,.4,2.7,9.5,0,f);for(let W=0;W<6;W++)a.box(B+.23,X+.9,z-3.95+W*1.58,.06,2,1.2,0,t("#cfcabd"));for(let W of[0,1.7,3.4])x(B+.4,z-11+W)}let L=t("#4d6156"),A=t("#b98f63"),k=t("#6f6b64");{let U=e(6,-2826);a.box(6,U-.4,-2826,2.6,.8,2.6,.3,u),a.box(6,U+.4,-2826,1.5,1.3,1.5,.3,L);let B=(z,X,W,et,xt=0,pt=0)=>{for(let at=0;at<9;at++){let I=at/9*6.2832,K=(at+1)/9*6.2832;a.quad([6+xt+Math.cos(K)*z,U+W,-2826+pt+Math.sin(K)*z],[6+xt+Math.cos(I)*z,U+W,-2826+pt+Math.sin(I)*z],[6+xt+Math.cos(I)*X,U+et,-2826+pt+Math.sin(I)*X],[6+xt+Math.cos(K)*X,U+et,-2826+pt+Math.sin(K)*X],L,0,0,1,1,[9,0])}};B(.62,.5,1.7,3.2),B(.5,.56,3.2,4.1),B(.56,.16,4.1,4.45),B(.16,.24,4.4,4.65),B(.24,.22,4.65,4.95),B(.3,.05,4.95,5.15),a.box(6+.1,U+3.2,-2826+.52,.75,1,.14,.3,L),a.box(6-.7,U+1.7,-2826+.2,.09,3.1,.09,0,L)}{for(let U=0;U<3;U++)for(let B=0;B<11;B++){let z=Math.PI+.35+B*.22,X=6.2+U*1.5,W=-10+Math.cos(z)*X,et=-2794+Math.sin(z)*X,xt=e(W,et);a.box(W,xt-1,et,1.35,1.45+U*.5,X*.235,-z,k),a.box(W,xt+.45+U*.5,et,1.2,.1,X*.235,-z,u)}for(let[U,B,z]of[[3.4,1.5,1.5],[4.6,-.6,1]]){let X=e(-10+U,-2794+B);a.box(-10+U,X-.2,-2794+B,z,z*1.1,.7,1.2,A)}}{let R=t("#b3a48b"),N=(U,B,z,X,W,et,xt=0)=>a.box(U,e(U,B)+xt-.3,B,z,X,W,et,R);N(32,-2694,.55,3.4,.55,.2),N(34.4,-2693.2,.6,3.4,.6,.1),N(33.2,-2693.6,3.6,.55,1.3,-.3,3.3),N(31,-2694.6,2,.4,.6,-.3,1.6);for(let[U,B,z]of[[29.4,-2697,2],[27.8,-2699.4,1.8],[26.4,-2701.8,1.6]])N(U,B,.5,z,.5,U)}{let U=e(-66.5,-3066);a.box(-66.5+1.6,U-.5,-3066,.5,2.1,13,0,k),a.box(-66.5,U-.3,-3066,2.2,.5,8,0,u);for(let[B,z,X]of[[-2.4,2.2,1.2],[0,2.7,1.6],[2.2,2.2,1.2]])a.box(-66.5+.3,U+.2,-3066+B,.3,z,X,0,f);a.box(-66.5-.8,U-.1,-3062,.5,2,.6,.3,A)}let V=new ne(a.geo(),s);V.castShadow=V.receiveShadow=!0,n.add(V)}function Xp({D:i,Buf:t,C:e,ground:n,chunks:s,chunkOf:r,cells:o,cellOf:a,wallM:l,U:c,hs:h,parkedGeo:f,parkedMat:u}){let d=o.map(()=>new t),p=["#cdbf9f","#b9ab8d","#d9d0bd","#8b867b"].map(e),_=["#5f7a3f","#6d8647"].map(e),m=e("#4b5753");i.wl.forEach(([at,I,K,tt,ot],nt)=>{at/=10,I/=10,K/=10,tt/=10;let mt=d[a(at,I).id],_t=n(at,I),vt=n(K,tt),It=Math.hypot(K-at,tt-I),Xt=-(tt-I)/It*.13,Ht=(K-at)/It*.13,Jt=ot===3?.75:ot===1?1:1.3,oe=p[(ot+(nt>>5))%4],Le=(Kt,_e,ve,Pe,We)=>{let De=[Xt*ve,Ht*ve],H=[at+De[0],I+De[1]],rn=[K+De[0],tt+De[1]],Se=[K-De[0],tt-De[1]],Ce=[at-De[0],I-De[1]];mt.quad([H[0],_t+Kt,H[1]],[rn[0],vt+Kt,rn[1]],[rn[0],vt+_e,rn[1]],[H[0],_t+_e,H[1]],Pe,0,0,It,_e-Kt,We),mt.quad([Se[0],vt+Kt,Se[1]],[Ce[0],_t+Kt,Ce[1]],[Ce[0],_t+_e,Ce[1]],[Se[0],vt+_e,Se[1]],Pe,0,0,It,_e-Kt,We),mt.quad([H[0],_t+_e,H[1]],[rn[0],vt+_e,rn[1]],[Se[0],vt+_e,Se[1]],[Ce[0],_t+_e,Ce[1]],Pe,0,0,1,1,[9,0])};if(Le(-.4,Jt,1,oe,[4,1]),ot===1&&Le(Jt,Jt+.85+h(nt)*.4,3.2,_[nt%2],[7,0]),ot===3){Le(Jt+.9,Jt+.97,.35,m,[9,0]);for(let Kt=0;Kt<5;Kt++){let _e=Kt/5;mt.box(at+(K-at)*_e,_t+(vt-_t)*_e+Jt,I+(tt-I)*_e,.05,.95,.05,0,m)}}}),o.forEach((at,I)=>{if(d[I].p.length){let K=new ne(d[I].geo(),l);K.castShadow=K.receiveShadow=!0,at.group.add(K),at.near.push([K,1100])}});let g=new je({vertexColors:!0,side:nn}),v=["#f1f1ee","#e9e9e6","#c9ccce","#8c9196","#3f454a","#1f2326","#a9372c","#31557d","#b9ad97"].map(e),b=(at,I,K,tt,ot,nt,mt=o,_t=a)=>{let vt=mt.map(()=>[]);for(let It of typeof at=="string"?i[at]:at)vt[_t(It[0]/10,It[1]/10).id].push(It);mt.forEach((It,Xt)=>{if(!vt[Xt].length)return;let Ht=new jn(I,K,vt[Xt].length);vt[Xt].forEach((Jt,oe)=>ot(Ht,Jt,oe)),Ht.computeBoundingSphere(),Ht.castShadow=nt,It.group.add(Ht),It.near.push([Ht,tt]),(K===V||K===R)&&It.lit.push(Ht)})},y=new Ee,T=new Ve,M=new Ve,x=new F(0,1,0),S=new F,L=new F(1,1,1),A=new F,k=new F,V=new Rn({color:16767392,fog:!1}),R=new Rn({color:16758889,transparent:!0,depthWrite:!1,blending:Zo,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexColors:!0});b("cr",f,u,1e3,(at,[I,K,tt,ot],nt)=>{I/=10,K/=10,k.set(n(I-1.5,K)-n(I+1.5,K),3,n(I,K-1.5)-n(I,K+1.5)).normalize(),T.setFromUnitVectors(x,k).multiply(M.setFromAxisAngle(x,tt/100)),at.setMatrixAt(nt,y.compose(S.set(I,n(I,K)+.16,K),T,A.set(1,.94+h(nt+I)*.17,.94+h(nt*3+K)*.1))),at.setColorAt(nt,v[ot])},!0);{let at=new kn(2.7,5.3);at.rotateX(-Math.PI/2);let I=new Rn({map:Kr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14});b("cr",at,I,260,(K,[tt,ot,nt],mt)=>{tt/=10,ot/=10,k.set(n(tt-1.5,ot)-n(tt+1.5,ot),3,n(tt,ot-1.5)-n(tt,ot+1.5)).normalize(),T.setFromUnitVectors(x,k).multiply(M.setFromAxisAngle(x,nt/100)),K.setMatrixAt(mt,y.compose(S.set(tt,n(tt,ot)+.19,ot),T,L))},!1)}let N=new t,U=e("#4f7569");N.box(0,0,0,.17,1.1,.17,0,U),N.box(0,1.1,0,.11,6.5,.11,.78,U),N.box(0,7.4,.9,.07,.07,1.9,0,U),N.box(0,7.32,1.7,.3,.12,.7,0,e("#cfd3cf"));let B=new zn(.32,.1,.7);B.translate(0,7.28,1.7);let z=new Bi(11,20);z.rotateX(-Math.PI/2),z.translate(0,.35,3.2);{let at=z.attributes.position.count,I=new Float32Array(at*3);I.set([.27,.27,.27],0),z.setAttribute("color",new un(I,3))}let X=(at,[I,K,tt],ot)=>{I/=10,K/=10,at.setMatrixAt(ot,y.compose(S.set(I,n(I,K),K),T.setFromAxisAngle(x,tt/100),L))},W=(at,[I,K,tt],ot)=>{I/=10,K/=10,k.set(n(I-5,K)-n(I+5,K),10,n(I,K-5)-n(I,K+5)).normalize(),T.setFromUnitVectors(x,k).multiply(M.setFromAxisAngle(x,tt/100)),at.setMatrixAt(ot,y.compose(S.set(I,n(I,K),K),T,L))};b("lp",N.geo(),g,800,X,!0),b("lp",B,V,5200,X,!1,s,r),b("lp",z,R,4200,W,!1,s,r),xt(),pt();function et(at,I,K){let tt=!1;for(let ot=0,nt=at.length-2;ot<at.length;nt=ot,ot+=2)at[ot+1]>K!=at[nt+1]>K&&I<(at[nt]-at[ot])*(K-at[ot+1])/(at[nt+1]-at[ot+1])+at[ot]&&(tt=!tt);return tt}function xt(){let at=[],I=[];for(let[mt,,_t]of i.a){if(mt!=="cemetery")continue;let vt=1e9,It=-1e9,Xt=1e9,Ht=-1e9;for(let Jt=0;Jt<_t.length;Jt+=2)vt=Math.min(vt,_t[Jt]),It=Math.max(It,_t[Jt]),Xt=Math.min(Xt,_t[Jt+1]),Ht=Math.max(Ht,_t[Jt+1]);for(let Jt=Xt+30;Jt<Ht;Jt+=34)for(let oe=vt+30;oe<It;oe+=21){let Le=at.length,Kt=Math.round((Jt-Xt)/34),_e=Math.round((oe-vt)/21);Kt%9===4||_e%14===7||h(oe*.7+Jt)<.22||[[-25,0],[25,0],[0,-25],[0,25]].every(([ve,Pe])=>et(_t,oe+ve,Jt+Pe))&&at.push([oe,Jt,0,h(Le)*4|0])}for(let Jt=0;Jt<_t.length;Jt+=2){let oe=(Jt+2)%_t.length,Le=Math.hypot(_t[oe]-_t[Jt],_t[oe+1]-_t[Jt+1]);for(let Kt=40;Kt<Le;Kt+=95)I.push([_t[Jt]+(_t[oe]-_t[Jt])*Kt/Le,_t[Jt+1]+(_t[oe+1]-_t[Jt+1])*Kt/Le,0,0])}}let K=new t,tt=e("#ffffff");K.box(0,0,0,.85,.45,1.8,0,tt),K.box(0,.4,-.8,.75,.85,.16,0,tt);let ot=["#e6e1d6","#d6cfc0","#8d8b88","#f0ede6"].map(e);b(at,K.geo(),g,420,(mt,[_t,vt,,It],Xt)=>{X(mt,[_t,vt,0],Xt),mt.setColorAt(Xt,ot[It])},!0);let nt=new ci(1,6,6).toNonIndexed();nt.scale(1,5,1),nt.translate(0,4.8,0),nt.setAttribute("color",new $t(new Float32Array(nt.attributes.position.count*3).map((mt,_t)=>[.045,.095,.035][_t%3]),3)),b(I,nt,g,2200,X,!0)}function pt(){let at=new t,I=e("#c8352f"),K=e("#2a62c4"),tt=e("#e58a2c"),ot=e("#29406b"),nt=(_t,vt)=>{let It=[[_t-1.1,3.6,-1.1],[_t+1.1,3.6,-1.1],[_t+1.1,3.6,1.1],[_t-1.1,3.6,1.1]],Xt=[_t,4.9,0];for(let Ht=0;Ht<4;Ht++)at.tri(It[(Ht+1)%4],It[Ht],Xt,vt,[[0,0],[1,0],[0,1]],[9,0])};for(let _t of[-1.5,1.5]){for(let vt of[-.85,.85])for(let It of[-.85,.85])at.box(_t+vt,0,It,.12,3.7,.12,0,ot);at.box(_t,1.5,0,1.8,.12,1.8,0,tt);for(let vt of[-.85,.85])at.box(_t,1.6,vt,1.7,.75,.06,0,_t<0?tt:I)}nt(-1.5,tt),nt(1.5,I),at.box(0,1.5,0,1.4,.1,.9,0,ot);for(let _t=0;_t<7;_t++)at.box(-2.6-_t*.42,1.35-_t*.2,0,.5,.12,.75,0,I),at.box(1.5,1.35-_t*.2,1.15+_t*.42,.8,.3,.5,0,K);for(let _t of[-3.2,-5.6])at.box(4.6,0,_t,.12,2.4,.12,0,ot);at.box(4.6,2.3,-4.4,.12,.12,2.6,0,ot);for(let _t of[-3.9,-4.9]){at.box(4.6,.5,_t,.5,.08,.3,0,I);for(let vt of[-.13,.13])at.box(4.6,.55,_t+vt,.03,1.8,.03,0,ot)}let mt=[];for(let[_t,,vt]of i.a)if(_t==="playground"){let It=0,Xt=0;for(let Ht=0;Ht<vt.length;Ht+=2)It+=vt[Ht],Xt+=vt[Ht+1];It*=2/vt.length,Xt*=2/vt.length,mt.push([It,Xt,h(It)*628,0])}b(mt,at.geo(),g,1e3,X,!0)}}var Vp,qp=$i(()=>{as();fa();Gu();Vp=[[86,-2472],[127,-2482],[127,-2469],[-173,461],[-109.5,396.8],[-11.6,419.6],[-112,434.5]]});function Yp(i,t){let e=[],n=[],s=[],r=c=>{let h=qu(hM,c),f=qu(cM,c),u=qu(lM,c,.05),d=Math.min(.95-c*.022,u-.035),p=u-d,_=h*(.93-.2*Math.min(1,p/.5));return[p,g=>{let v=[[0,0,f],[.1,h*.8,f],[.18,h*.945,f+.06],[.27,h*.988,f+.2],[.38,h,f+(d-f)*.62],[.46,h*.985,d-.07],[.52,h*.95,d],[.69,(h*.95+_)/2+.018*Math.min(1,p*2),d+(p-.06)*.5],[.86,_,u-Math.min(.06,p*.7)],[.91,_*.9,u-Math.min(.022,p*.3)],[.96,_*.55,u],[1,0,u+.006]];for(let b=1;b<v.length;b++)if(g<=v[b][0]+1e-6){let y=(g-v[b-1][0])/(v[b][0]-v[b-1][0]);return[v[b-1][1]+(v[b][1]-v[b-1][1])*y,v[b-1][2]+(v[b][2]-v[b-1][2])*y]}}]},o=t.length,a=2*o-1;for(let c of i){let[h,f]=r(c);for(let u=0;u<a;u++){let d=u<o?t[u]:t[a-1-u],[p,_]=f(d);e.push(u<o?p:-p,_,c),n.push(d,h)}}for(let c=1;c<i.length;c++)for(let h=0;h<a-1;h++){let f=(c-1)*a+h,u=f+1,d=f+a,p=d+1;s.push(f,u,d,u,p,d)}for(let[c,h]of[[0,1],[i.length-1,-1]]){let f=e.length/3;e.push(0,(e[c*a*3+1]+e[(c*a+o-1)*3+1])/2,i[c]+(c?.02:-.02)),n.push(.3,0);for(let u=0;u<a-1;u++)h>0?s.push(f,c*a+u+1,c*a+u):s.push(f,c*a+u,c*a+u+1)}let l=new Te;return l.setAttribute("position",new $t(e,3)),l.setAttribute("ka",new $t(n,2)),l.setIndex(s),l.computeVertexNormals(),l}function Yu(){let i=Yp([-2.2,-2.1,-1.95,-1.62,-1,-.1,.37,1.06,1.6,2,2.13,2.2],[0,.1,.27,.38,.52,.69,.86,.91,1]).toNonIndexed(),t=[...i.attributes.position.array],e=[...i.attributes.normal.array],n=[...i.attributes.ka.array];for(let r of[-1,1])for(let o of[-Qs,Qs]){let a=new Cn(Vi,Vi,.22,14).toNonIndexed();a.rotateZ(Math.PI/2),a.translate(r*.775,Vi,o),t.push(...a.attributes.position.array),e.push(...a.attributes.normal.array);for(let l=0;l<a.attributes.position.count;l++)n.push(-1,0)}for(let r of[-1,1]){let o=new ci(.1,6,5).toNonIndexed();o.scale(1.1,.8,.7),o.translate(r*.96,1,.72),t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);for(let a=0;a<o.attributes.position.count;a++)n.push(.4,0)}let s=new Te;return s.setAttribute("position",new $t(t,3)),s.setAttribute("normal",new $t(e,3)),s.setAttribute("ka",new $t(n,2)),s}function Zu(i){let t=new je({side:nn});return t.onBeforeCompile=e=>{Gi(e),Jp(e),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
{mat4 I=modelMatrix;
#ifdef USE_INSTANCING
I=modelMatrix*instanceMatrix;
#endif
vGW=(I*vec4(transformed,1.)).xyz;vWN=mat3(I)*normal;}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGW;varying vec3 vWN;
`+$r+Zp).replace("#include <color_fragment>",`vec3 em_,rf_;{float g_;vec3 b_=diffuseColor.rgb;
#ifdef USE_COLOR
b_*=vColor.rgb;
#endif
vec4 q_=carPaint(b_,em_,g_);if(!gl_FrontFacing)q_=vec4(.01);diffuseColor.rgb=q_.rgb;vec3 V=normalize(vGW-cameraPosition),N=normalize(vWN);float fr=pow(1.-clamp(-dot(V,N),0.,1.),4.);vec3 R=reflect(V,N);
rf_=(skyc(R)*mix(vec3(.05+.55*fr),vec3(.13,.115,.10)+.6*fr,g_)+uSunC*pow(max(0.,dot(R,uSunD)),160.)*1.6)*(1.-q_.a*1.4)*step(-.5,vK.x);if(!gl_FrontFacing)rf_=vec3(0.);}`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=rf_+em_*${i?"1.":"0."};`)},t.customProgramCacheKey=()=>"ks-parked"+!!i,t}function $p(i){let t=new hn,e=[],n=[0,.05,.1,.14,.18,.225,.27,.325,.38,.42,.46,.49,.52,.605,.69,.775,.86,.885,.91,.935,.96,1];for(let M=0;M<=64;M++)e.push(-2.2+4.4*M/64);let s=new zo({color:"#0c3557",metalness:.45,roughness:.32,clearcoat:1,clearcoatRoughness:.04,envMap:i,envMapIntensity:1,side:nn});s.onBeforeCompile=M=>{Gi(M),Jp(M),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
`+$r+Zp).replace("#include <color_fragment>","vec3 em_;float g_;vec4 q_=carPaint(diffuseColor.rgb,em_,g_);if(!gl_FrontFacing){q_=vec4(.008,.008,.008,1.);em_=vec3(0.);g_=0.;}diffuseColor.rgb=q_.rgb;float dk_=step(max(q_.r,max(q_.g,q_.b)),.05);").replace("#include <roughnessmap_fragment>","float roughnessFactor=q_.a;").replace("#include <metalnessmap_fragment>","float metalnessFactor=metalness*(1.-dk_);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=em_;")};let r=new ne(Yp(e,n),s);t.add(r);let o=M=>new Or({envMap:i,...M}),a=o({color:"#151617",roughness:.9}),l=o({color:"#b9bdc2",roughness:.28,metalness:.9}),c=new Rn({color:"#060707",side:nn}),h=o({color:"#55585c",roughness:.45,metalness:.8}),f=[],u=new Fr([[.215,-.1],[.3,-.112],[.325,-.095],[.335,-.05],[.335,.05],[.325,.095],[.3,.112],[.215,.1]].map(M=>new Et(...M)),36);u.rotateZ(Math.PI/2);let d=new Fr([[.2,-.09],[.22,-.1],[.225,-.09],[.21,0],[.225,.09],[.22,.1],[.2,.09]].map(M=>new Et(...M)),36);d.rotateZ(Math.PI/2);for(let M of[-1,1])for(let x of[Qs,-Qs]){let S=new hn,L=new hn;S.position.set(M*.785,Vi,x),S.add(L),L.add(new ne(u,a),new ne(d,l));for(let U=0;U<5;U++)for(let B of[-.17,.17]){let z=new zn(.03,.19,.032);z.translate(M*.075,.125,0),z.rotateX(U*Math.PI*.4+B),L.add(new ne(z,l))}let A=new Cn(.045,.05,.05,12);A.rotateZ(Math.PI/2),A.translate(M*.08,0,0),L.add(new ne(A,l));let k=new Cn(.155,.155,.02,24);k.rotateZ(Math.PI/2),k.translate(M*.02,0,0),L.add(new ne(k,h));let V=new Bi(.215,24);V.rotateY(Math.PI/2),L.add(new ne(V,c));let R=new Cn(.39,.39,.36,24,1,!0);R.rotateZ(Math.PI/2),R.translate(M*.7,Vi,x),t.add(new ne(R,c));let N=new Bi(.39,24);N.rotateY(Math.PI/2),N.translate(M*.53,Vi,x),t.add(new ne(N,c)),t.add(S),f.push({steer:S,spin:L,front:x>0})}for(let M of[-1,1]){let x=new ci(.105,18,12);x.scale(1.15,.78,.72),x.translate(M*.985,1.02,.73);let S=new Float32Array(x.attributes.position.count*2);for(let A=0;A<S.length;A+=2)S[A]=.45;x.setAttribute("ka",new un(S,2)),t.add(new ne(x,s));let L=new zn(.1,.03,.05);L.translate(M*.9,.975,.73),t.add(new ne(L,a))}let p=document.createElement("canvas");p.width=520,p.height=112;let _=p.getContext("2d");_.fillStyle="#f7c500",_.fillRect(0,0,520,112),_.strokeStyle="#111",_.lineWidth=7,_.strokeRect(5,5,510,102),_.fillStyle="#1d4ba0",_.fillRect(9,9,46,94),_.fillStyle="#fff",_.font="bold 26px Arial",_.textAlign="center",_.fillText("IL",32,92),_.fillStyle="#111",_.font="bold 78px Arial",_.fillText("KS · 8 · 90",288,84);let m=new Si(p);m.colorSpace=ln,m.anisotropy=4;let g=o({map:m,roughness:.6});for(let[M,x]of[[-2.235,Math.PI],[2.235,0]]){let S=new ne(new kn(.5,.11),g);S.position.set(0,M<0?.7:.52,M),S.rotation.y=x,t.add(S)}let v=new ne(new kn(2.7,5.4),new Rn({map:Kr(),transparent:!0,depthWrite:!1,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}));v.rotation.x=-Math.PI/2,v.position.y=.03,v.renderOrder=2,t.add(v);let b=new ne(r.geometry,new Rn({color:0,transparent:!0,opacity:.42,depthWrite:!1,side:nn,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-14,stencilWrite:!0,stencilFunc:du,stencilRef:0,stencilZPass:fu}));b.matrixAutoUpdate=!1,b.renderOrder=1,b.frustumCulled=!1,t.add(b);let y=new F,T=new Ve;return t.userData={paint:s,sun(M){y.copy(M).applyQuaternion(T.copy(t.quaternion).invert());let x=Math.max(.22,y.y);b.matrix.set(1,-y.x/x,0,0,0,0,0,.025,0,-y.z/x,1,0,0,0,0,1)},sunOn(M){b.material.opacity=M},pose(M,x,S,L,A){for(let k of f)k.spin.rotation.x+=x*M/Vi,k.front&&(k.steer.rotation.y=S);r.rotation.set(A,0,L)},env(M){for(let x of[s,a,l,h,g])x.envMap=M}},t}var lM,cM,hM,Xu,qu,Qs,Vi,Zp,Jp,Kp=$i(()=>{as();fa();lM=[[-2.2,.84],[-2.15,.96],[-2.05,1.03],[-1.62,1.4],[-1.2,1.475],[-.5,1.51],[.1,1.49],[.36,1.45],[1.08,1],[1.5,.945],[1.92,.86],[2.1,.76],[2.2,.6]],cM=[[-2.2,.36],[-2.08,.28],[-1.6,.24],[1.6,.22],[2.05,.27],[2.2,.4]],hM=[[-2.2,.81],[-2.12,.86],[-1.8,.89],[-1.2,.905],[1.1,.9],[1.7,.875],[2,.8],[2.12,.7],[2.2,.52]],Xu=(i,t)=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<=i[e][0]){let[n,s]=i[e-1],[r,o]=i[e];return s+(o-s)*(t-n)/(r-n)}return i[i.length-1][1]},qu=(i,t,e=.06)=>(Xu(i,t-e)+Xu(i,t)*2+Xu(i,t+e))/4,Qs=1.33,Vi=.335;Zp=`varying vec2 vK;varying vec3 vL;
float Se(float a,float x){float f=fwidth(x)*.8+1e-4;return smoothstep(a-f,a+f,x);}
float Bd(float x,float c,float w){float f=fwidth(x)*.8+1e-4;return (1.-smoothstep(w-f,w+f,abs(x-c)))*min(1.,w/f);}
vec4 carPaint(vec3 body,out vec3 em,out float gls){em=vec3(0.);gls=0.;float k=vK.x,gh=vK.y,z=vL.z,y=vL.y,ax=abs(vL.x);
if(k<-.5){float r=length(vec2(abs(z)-${Qs},y-${Vi})),a=atan(y-${Vi},abs(z)-${Qs});float sp=smoothstep(.18,.34,abs(fract(a/6.2832*5.)-.5)*2.*(.55+r*2.2));vec3 c=mix(vec3(.022),mix(vec3(.05),vec3(.50,.51,.53),max(sp*step(.055,r),step(.195,r))),1.-step(.232,r));return vec4(c,.4);}
float dw=length(vec2(abs(z)-${Qs},y-${Vi}));if(ax>.52&&dw<.385){discard;return vec4(0.);}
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
gls=max(gls,0.);return vec4(c,mix(rg,.04,gls));}`,Jp=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ka;varying vec2 vK;varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=ka;vL=position;`)}});function Qp({D:i,G:t,CS:e,NX:n,NY:s,ground:r,hit:o,cells:a,scene:l,camera:c,car:h,places:f,ribbon:u,wake:d,note:p,KIND:_,hs:m,heightOf:g,small:v,wallM:b,Buf:y,C:T,parkedGeo:M,trafficMat:x}){let S=(P,Z)=>P>t.x+3&&Z>t.z+3&&P<t.x+n*e-3&&Z<t.z+s*e-3,L=new Map,A=25,k=(P,Z)=>P*100003+Z,V=new Map,R=[],N=[],U=[],B=[],z=[],X=(P,Z)=>{let $=P+","+Z,D=V.get($);return D===void 0&&(V.set($,D=R.length),R.push(P/10),N.push(Z/10),U.push([]),B.push([])),D},W=i.r.map(([P,Z,$,D,J,q,ct,it])=>{let rt=it.length,gt=it[0]===it[rt-2]&&it[1]===it[rt-1],ut=0;for(let Ot=2;Ot<rt;Ot+=2)ut+=Math.hypot(it[Ot]-it[Ot-2],it[Ot+1]-it[Ot-1])/10;return{k:P,w:Z,one:$,name:q||"",ref:ct||"",drive:_[P]<3&&!J&&D!==2,circle:gt&&$&&ut<260,walk:_[P]<2&&(q||P==="residential")&&!/trunk/.test(P)&&!J,f:it}});W.forEach((P,Z)=>{let $=P.f;for(let D=2;D<$.length;D+=2){let J=$[D-2]/10,q=$[D-1]/10,ct=$[D]/10,it=$[D+1]/10,rt=Math.hypot(ct-J,it-q);if(!rt||!S(J,q)||!S(ct,it))continue;let gt={ax:J,az:q,bx:ct,bz:it,len:rt,w:P,a:-1,b:-1};if(P.drive){let Ot=X($[D-2],$[D-1]),Tt=X($[D],$[D+1]),At=rt/(Wc(P.k)*(P.k==="service"?.55:1)/3.6);gt.a=Ot,gt.b=Tt,U[Ot].push({to:Tt,len:rt,c:At,w:P}),P.one||U[Tt].push({to:Ot,len:rt,c:At,w:P}),B[Ot].push(Tt),B[Tt].push(Ot)}let ut=9;for(let Ot=Math.floor((Math.min(J,ct)-ut)/A);Ot<=(Math.max(J,ct)+ut)/A;Ot++)for(let Tt=Math.floor((Math.min(q,it)-ut)/A);Tt<=(Math.max(q,it)+ut)/A;Tt++){let At=k(Ot,Tt),Qt=L.get(At);Qt||L.set(At,Qt=[]),Qt.push(gt)}}});let et=(P,Z)=>L.get(k(Math.floor(P/A),Math.floor(Z/A)))||[];function xt(P,Z,$=null){let D=null,J=1e9;for(let q of et(P,Z)){if(!q.w.drive)continue;let ct=q.bx-q.ax,it=q.bz-q.az,rt=Ci(((P-q.ax)*ct+(Z-q.az)*it)/(q.len*q.len),0,1),gt=q.ax+ct*rt,ut=q.az+it*rt,Ot=Math.hypot(gt-P,ut-Z),Tt=Math.atan2(ct,it),At=Ot;if($!==null){let Qt=Math.abs(jr(Tt-$)),he=Math.min(Qt,Math.PI-Qt);At+=he*5,Qt>Math.PI/2&&!q.w.one&&(Tt+=Math.PI)}q.w.k==="service"&&(At+=1.5),At<J&&(J=At,D={s:q,d:Ot,px:gt,pz:ut,a:Tt,t:rt})}return D}let pt=new Map;i.wl.forEach(([P,Z,$,D])=>{let J=Math.ceil(Math.hypot($-P,D-Z)/8);for(let q=0;q<=J;q++){let ct=(P+($-P)*q/J)/10,it=(Z+(D-Z)*q/J)/10,rt=k(Math.floor(ct/2),Math.floor(it/2));pt.has(rt)||pt.set(rt,[]),pt.get(rt).push(ct,it)}});let at=(P,Z)=>{for(let $=-1;$<=1;$++)for(let D=-1;D<=1;D++){let J=pt.get(k(Math.floor(P/2)+$,Math.floor(Z/2)+D));if(J){for(let q=0;q<J.length;q+=2)if(Math.hypot(J[q]-P,J[q+1]-Z)<.8)return!0}}return!1},I=(P,Z,$)=>{for(let D of et(P,Z)){let J=D.bx-D.ax,q=D.bz-D.az,ct=Ci(((P-D.ax)*J+(Z-D.az)*q)/(D.len*D.len),0,1);if(Math.hypot(D.ax+J*ct-P,D.az+q*ct-Z)<D.w.w/2+(D.w.walk?1.75:.15)+$)return!1}return!0};function K(P){let Z=new Float64Array(R.length).fill(1e18),$=new Int32Array(R.length).fill(-1),D=new Array(R.length),J=[],q=(it,rt)=>{let gt=J.length;for(J.push([it,rt]);gt;){let ut=gt-1>>1;if(J[ut][0]<=it)break;J[gt]=J[ut],gt=ut}J[gt]=[it,rt]},ct=()=>{let it=J[0],rt=J.pop();if(J.length){let gt=0;for(;;){let ut=2*gt+1;if(ut>=J.length||(ut+1<J.length&&J[ut+1][0]<J[ut][0]&&ut++,J[ut][0]>=rt[0]))break;J[gt]=J[ut],gt=ut}J[gt]=rt}return it};for(let[it,rt]of P)Z[it]=rt,q(rt,it);for(;J.length;){let[it,rt]=ct();if(!(it>Z[rt]))for(let gt of U[rt]){let ut=it+gt.c+(B[rt].length>2?1.2:0);ut<Z[gt.to]&&(Z[gt.to]=ut,$[gt.to]=rt,D[gt.to]=gt,q(ut,gt.to))}}return{cost:Z,prev:$,via:D}}let tt=null,ot=new Rn({color:8015359,transparent:!0,opacity:.86,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10});ot.onBeforeCompile=P=>{P.uniforms.uT=nt,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;uniform float uT;`).replace("#include <color_fragment>","{float e=abs(vA.x)/vA.z,v=fract((vA.y+abs(vA.x)*1.1)/7.-uT);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.70,1.),smoothstep(.0,.04,v)*(1.-smoothstep(.16,.20,v))*step(e,.72));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.05,.42),smoothstep(.80,.88,e));}")};let nt={value:0},mt=null;function _t(){mt&&(l.remove(mt),mt.geometry.dispose(),mt=null),tt=null}function vt(P,Z){if(_t(),!P)return Se(),!0;let $=Ht(),D=xt(h.position.x,h.position.z,$)||It(h.position.x,h.position.z),J=[];if(D.s){let Vt=Math.cos(jr(Math.atan2(D.s.bx-D.s.ax,D.s.bz-D.s.az)-$))>=0;J.push([D.s.b,(1-D.t)*D.s.len/10+(Vt?0:25)]),D.s.w.one||J.push([D.s.a,D.t*D.s.len/10+(Vt?25:0)])}else J.push([D.n,0]);let{cost:q,prev:ct,via:it}=K(J),rt=-1,gt=1e9;for(let Vt=0;Vt<R.length;Vt++)if(q[Vt]<1e17){let an=Math.hypot(R[Vt]-P.x,N[Vt]-P.z);an<gt&&(gt=an,rt=Vt)}if(rt<0)return p("לא נמצאה דרך לשם מהמקום הזה."),!1;let ut=[],Ot=[];for(let Vt=rt;Vt>=0;Vt=ct[Vt])ut.unshift(Vt),Ot.unshift(it[Vt]);let Tt=[[h.position.x,h.position.z],...ut.map(Vt=>[R[Vt],N[Vt]])],At=[null,...Ot];At[1]??={w:D.s?D.s.w:W[0],len:0};let Qt=[0];for(let Vt=1;Vt<Tt.length;Vt++)Qt.push(Qt[Vt-1]+Math.hypot(Tt[Vt][0]-Tt[Vt-1][0],Tt[Vt][1]-Tt[Vt-1][1]));let he=(Vt,an,ri=11)=>{let mi=Vt,Un=Tt[Vt];for(;Tt[mi+an]&&Math.abs(Qt[mi]-Qt[Vt])<ri;)mi+=an;let Vn=Tt[mi];return an>0?Math.atan2(Vn[0]-Un[0],Vn[1]-Un[1]):Math.atan2(Un[0]-Vn[0],Un[1]-Vn[1])},de=Vt=>{for(let an=Vt;an<Tt.length&&Qt[an]-Qt[Vt]<90;an++)if(At[an]?.w.name)return At[an].w.name;return""},Fe=[];for(let Vt=1;Vt<Tt.length-1;Vt++){let an=ut[Vt-1],ri=At[Vt].w.circle;if(At[Vt+1].w.circle&&!ri){let Ca=0,Li=Vt+1;for(;Li<Tt.length-1&&(U[ut[Li-1]].some(Cm=>!Cm.w.circle)&&Ca++,!!At[Li+1].w.circle);Li++);Fe.push({s:Qt[Vt],t:"round",n:Math.max(1,Ca),a:jr(he(Math.min(Li,Tt.length-2),1)-he(Vt,-1)),to:de(Li+1)}),Vt=Li;continue}if(new Set(B[an]).size<3)continue;let Un=jr(he(Vt,1)-he(Vt,-1));if(Math.abs(Un)<.55||At[Vt].w.name&&At[Vt].w.name===At[Vt+1].w.name&&Math.abs(Un)<1.25)continue;let Vn=Fe[Fe.length-1];if(Vn&&Qt[Vt]-Vn.s<18&&Vn.t===(Un>0?"left":"right")){Vn.to=de(Vt+1)||Vn.to,Vn.slight=!1;continue}Fe.push({s:Qt[Vt],a:Un,t:Math.abs(Un)>2.7?"u":Un>0?"left":"right",slight:Math.abs(Un)<.85,to:de(Vt+1)})}Fe.push({s:Qt[Qt.length-1],t:"end",a:0,to:P.n});let Xe=0;for(let Vt=1;Vt<At.length;Vt++)Xe+=(Qt[Vt]-Qt[Vt-1])/(Wc(At[Vt].w.k)*.72/3.6);tt={p:P,P:Tt,S:Qt,man:Fe,i:1,s:0,len:Qt[Qt.length-1],T:Xe+Fe.length*3,off:0,said:{}};let wn={p:[],a:[],b:[],i:[]};u(wn,Tt,1.15,1,1,.27);let cn=new Te;return cn.setAttribute("position",new $t(wn.p,3)),cn.setAttribute("ra",new $t(wn.a,4)),cn.setIndex(wn.i),mt=new ne(cn,ot),mt.renderOrder=1,l.add(mt),Z||Kt(`יוצאים אל ${P.n}`),Se(),d(),!0}let It=(P,Z)=>{let $=0,D=1e9;for(let J=0;J<R.length;J++){let q=Math.hypot(R[J]-P,N[J]-Z);q<D&&(D=q,$=J)}return{n:$}},Xt=new F,Ht=()=>(Xt.set(0,0,1).applyQuaternion(h.quaternion),Math.atan2(Xt.x,Xt.z)),Jt=!1,oe=()=>window.speechSynthesis?.getVoices().find(P=>/^he|^iw/i.test(P.lang)),Le=()=>{$e("#voice").hidden=!oe()};window.speechSynthesis&&(Le(),speechSynthesis.addEventListener?.("voiceschanged",Le)),$e("#voice").onclick=P=>{Jt=!Jt,P.currentTarget.setAttribute("aria-pressed",Jt),Jt&&Kt("הקול פועל")};let Kt=P=>{if(!Jt)return;let Z=new SpeechSynthesisUtterance(P);Z.lang="he-IL",Z.voice=oe()||null,speechSynthesis.cancel(),speechSynthesis.speak(Z)},_e={};try{_e=JSON.parse(localStorage.getItem("ks-stops")||"{}")}catch{}let ve=fM.map(([P,Z])=>({n:Z,p:f.find($=>P.test($.n))})).filter(P=>P.p),Pe=()=>ve.filter(P=>!_e[P.n]);$e("#stops").onclick=()=>{let P=Pe();if(!P.length){_e={};try{localStorage.removeItem("ks-stops")}catch{}Se(),p("המסע אופס. אפשר לצאת אליו שוב.");return}P.sort((Z,$)=>Math.hypot(Z.p.x-h.position.x,Z.p.z-h.position.z)-Math.hypot($.p.x-h.position.x,$.p.z-h.position.z)),vt({...P[0].p,n:P[0].n})};let We={left:"M34 56V34a10 10 0 0 0-10-10H12m0 0 9-9m-9 9 9 9",right:"M22 56V34a10 10 0 0 1 10-10h12m0 0-9-9m9 9-9 9",u:"M40 56V26a11 11 0 0 0-22 0v16m0 0-8-8m8 8 8-8",round:"M28 58V46m0 0a13 13 0 1 1 13-13m0 0-8-3m8 3 4-8",end:"M16 58V8h24l-5 9 5 9H16",go:"M28 58V10m0 0L16 22m12-12 12 12",sl:"M34 58V38L18 18m0 0v13m0-13h13",sr:"M22 58V38l16-20m0 0v13m0-13H25"},De=P=>P>=1e3?(P/1e3).toFixed(1)+" ק״מ":Math.max(10,Math.round(P/10)*10)+" מ׳",H=["","ראשונה","שנייה","שלישית","רביעית","חמישית"],rn=P=>P.t==="end"?"הגעה ליעד":P.t==="u"?"פניית פרסה":P.t==="round"?`בכיכר, יציאה ${H[P.n]||P.n}`:(P.slight?"היצמדו ":"פנו ")+(P.t==="left"?"שמאלה":"ימינה");function Se(){let P=tt;$e("#route").hidden=!P,$e("#dest").hidden=!!P;let Z=Pe().length;if($e("#stops b").textContent=`${ve.length-Z}/${ve.length}`,!P)return;let $=P.man.find(it=>it.s>P.s-3)||P.man[P.man.length-1],D=Math.max(0,$.s-P.s),J=Math.max(0,P.len-P.s),q=D>600&&$.t!=="end",ct=P.T*J/P.len;$e("#arrow").setAttribute("d",q?We.go:$.slight?We[$.t==="left"?"sl":"sr"]:We[$.t]),$e("#r-d").textContent=De(D),$e("#r-t").textContent=rn($),$e("#r-n").textContent=$.to,$e("#r-e").textContent=`${Math.max(1,Math.round(ct/60))} דק׳ · ${De(J)} · הגעה ${new Date(Date.now()+ct*1e3).toLocaleTimeString("he",{hour:"2-digit",minute:"2-digit"})}`;for(let it of[160,35]){let rt=$.s+"_"+it;D<it&&!P.said[rt]&&D>8&&(P.said[rt]=1,it===35&&(P.said[$.s+"_160"]=1),Kt((it===160?`בעוד ${Math.round(D/10)*10} מטר, `:"")+rn($)+($.to&&$.t!=="end"?` אל ${$.to}`:"")))}}$e("#r-x").onclick=()=>vt(null);let Ce,Lt=(P,Z)=>{let $=$e("#banner");$.querySelector("small").textContent=P,$.querySelector("b").textContent=Z,$.classList.add("on"),clearTimeout(Ce),Ce=setTimeout(()=>$.classList.remove("on"),3600)},Qe=$e("#mini"),Dt=Qe.getContext("2d");Qe.width=Qe.height=300;function ue(P){let $=.7894736842105263,D=h.position.x,J=h.position.z;Dt.setTransform(1,0,0,1,0,0),Dt.fillStyle="#e8ebe2",Dt.fillRect(0,0,300,300),Dt.translate(150,175),Dt.rotate(P+Math.PI),Dt.scale($,$),Dt.lineCap="round";let q=new Set,ct=[];for(let it=-8;it<=8;it++)for(let rt=-8;rt<=8;rt++)for(let gt of et(D+it*A,J+rt*A))gt.w.drive&&!q.has(gt)&&(q.add(gt),ct.push(gt));for(let[it,rt]of[["#a9b3b0",5],["#ffffff",1.5]])for(let gt of[0,1]){Dt.strokeStyle=it,Dt.beginPath();for(let ut of ct)ut.w.w>8==!!gt&&(Dt.moveTo(ut.ax-D,ut.az-J),Dt.lineTo(ut.bx-D,ut.bz-J));Dt.lineWidth=(gt?11:6.5)+rt,Dt.stroke()}if(tt){Dt.strokeStyle="#7a4dff",Dt.lineWidth=8,Dt.beginPath(),Dt.moveTo(0,0);for(let rt=tt.i;rt<tt.P.length;rt++)Dt.lineTo(tt.P[rt][0]-D,tt.P[rt][1]-J);Dt.stroke();let it=tt.P[tt.P.length-1];Dt.fillStyle="#c8472f",Dt.beginPath(),Dt.arc(it[0]-D,it[1]-J,11,0,7),Dt.fill()}Dt.setTransform(1,0,0,1,150,175),Dt.fillStyle="#1b7fe0",Dt.strokeStyle="#fff",Dt.lineWidth=5,Dt.beginPath(),Dt.moveTo(0,-19),Dt.lineTo(14,15),Dt.lineTo(0,7),Dt.lineTo(-14,15),Dt.closePath(),Dt.stroke(),Dt.fill()}let C=P=>{let Z=new je(P);return Z.onBeforeCompile=$=>{Gi($),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
`+$r).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.10+uNight*.75);`)},Z.customProgramCacheKey=()=>"ks-sign",Z},E=(P,Z,$)=>{let D=document.createElement("canvas");D.width=P,D.height=Z;let J=D.getContext("2d");J.direction="rtl",J.textAlign="center",J.textBaseline="middle",$(J);let q=new Si(D);return q.colorSpace=ln,q.anisotropy=4,C({map:q})},j='"Segoe UI",Arial,sans-serif',yt=(P,Z,$,D)=>{do P.font=`700 ${D}px ${j}`;while(P.measureText(Z).width>$&&--D>12)},dt=new kn(1,1),Ct=new je({color:7173752}),Nt=new je({color:9147030}),ht=new Cn(.045,.045,1,8),ft=new zn(1,1,1);ht.translate(0,.5,0);let wt=[],Gt=new Map;{let P=new Map;W.forEach(Z=>{if(!(!Z.drive||!Z.name))for(let $=0;$<Z.f.length;$+=2){let D=V.get(Z.f[$]+","+Z.f[$+1]);if(D===void 0)continue;let J=$+2<Z.f.length?$+2:$-2,q=P.get(D);q||P.set(D,q=new Map),q.has(Z.name)||q.set(Z.name,[Math.atan2(Z.f[J]-Z.f[$],Z.f[J+1]-Z.f[$+1]),Z.w])}});for(let[Z,$]of P)if($.size>1){let D=null,J=Math.max(...[...$.values()].map(q=>q[1]))/2;for(let q of[2.6,4,6,8]){for(let ct=0;ct<8&&!D;ct++){let it=m(Z)*6.28+ct*.785,rt=R[Z]+Math.sin(it)*(J+q),gt=N[Z]+Math.cos(it)*(J+q);I(rt,gt,-1.1)&&!o(rt,gt)&&(D=[rt,gt])}if(D)break}D&&wt.push({x:D[0],z:D[1],far:130,make:()=>{let q=new hn,ct=new ne(ht,Ct);return ct.scale.set(1,3.1,1),q.add(ct),[...$].slice(0,3).forEach(([it,[rt]],gt)=>{let ut=Gt.get(it);ut||Gt.set(it,ut=E(512,104,Tt=>{Tt.fillStyle="#f4f6f4",Tt.fillRect(0,0,512,104),Tt.fillStyle="#1c4f9c",Tt.fillRect(5,5,502,94),Tt.fillStyle="#fff",yt(Tt,it,470,58),Tt.fillText(it,256,55)}));let Ot=2.92-gt*.34;for(let Tt of[0,Math.PI]){let At=new ne(dt,ut),Qt=rt+Math.PI/2+Tt;At.scale.set(1.5,.3,1),At.position.set(Math.sin(rt)*.8+Math.sin(Qt)*.012,Ot,Math.cos(rt)*.8+Math.cos(Qt)*.012),At.rotation.y=Qt,q.add(At)}}),q}})}}let O=(P,Z)=>{let $=null,D=30;for(let J=-1;J<=1;J++)for(let q=-1;q<=1;q++)for(let ct of a.get(Math.floor(P/30)+J+","+(Math.floor(Z/30)+q))||[])for(let it=0;it<ct.length;it++){let rt=ct[(it+1)%ct.length],gt=Math.hypot((ct[it][0]+rt[0])/2-P,(ct[it][1]+rt[1])/2-Z);gt<D&&(D=gt,$=ct)}return $},lt=[];for(let P of f){if(P.c==="שכונות"||/wild_swimming/.test(P.t))continue;let Z=o(P.x,P.z,!0),$=Z>=0?(a.get(Math.floor(P.x/30)+","+Math.floor(P.z/30))||[]).find(gt=>gt.n===Z):O(P.x,P.z),D=Mt(P.x,P.z),[J,q]=jp[P.c]||["","#1f5c4a"],ct=/אוכל|קניות|בריאות|דלק/.test(P.c),it=P.c==="תיירות וטבע",rt=(gt,ut)=>E(gt,ut,Ot=>{Ot.fillStyle=it?"#6b3f1d":ct?q:"#f3f1ea",Ot.fillRect(0,0,gt,ut),ct||(Ot.strokeStyle=it?"#fff":q,Ot.lineWidth=6,Ot.strokeRect(7,7,gt-14,ut-14)),Ot.fillStyle=ct||it?"#fff":q;let Tt=(J?J+" ":"")+P.n;yt(Ot,Tt,gt-50,ut*.56),Ot.fillText(Tt,gt/2,ut*.54)});if($&&D){let gt=0;for(let Tt=0;Tt<$.length;Tt++){let At=$[Tt],Qt=$[(Tt+1)%$.length];gt+=At[0]*Qt[1]-Qt[0]*At[1]}let ut=null,Ot=1e9;for(let Tt=0;Tt<$.length;Tt++){let At=$[Tt],Qt=$[(Tt+1)%$.length],he=Math.hypot(Qt[0]-At[0],Qt[1]-At[1]);if(he<2.4)continue;let de=(Qt[0]-At[0])/he,Fe=(Qt[1]-At[1])/he,Xe=Math.sign(gt),wn=Fe*Xe,cn=-de*Xe,Vt=Ci((P.x-At[0])*de+(P.z-At[1])*Fe,1.3,he-1.3),an=At[0]+de*Vt,ri=At[1]+Fe*Vt,mi=D[0]-an,Un=D[1]-ri,Vn=Math.hypot(mi,Un)||1,Ca=(mi*wn+Un*cn)/Vn;if(o(an+wn*1.2,ri+cn*1.2))continue;let Li=Math.hypot(an-P.x,ri-P.z)+Vn*.6-Ca*14;Li<Ot&&(Ot=Li,ut={x:an,z:ri,nx:wn,nz:cn,l:he,u:Vt,dx:de,dz:Fe})}if(ut){let Tt=i.b[$.n],At=Tt?g(Tt):4,Qt=Math.min(ut.l*.92,Ci(P.n.length*.36+1.2,2.6,7)),he=Qt>4.5?.95:.8,de=Math.min(3,At-.7);for(;lt.some(cn=>Math.hypot(cn[0]-ut.x,cn[1]-ut.z)<3&&Math.abs(cn[2]-de)<.9)&&de<14;)de+=1;lt.push([ut.x,ut.z,de]);let Fe=1e9,Xe=-1e9;for(let cn of $){let Vt=r(cn[0],cn[1]);Fe=Math.min(Fe,Vt),Xe=Math.max(Xe,Vt)}let wn=Math.max((Fe+Xe)/2+de,r(ut.x,ut.z)+2.5);wt.push({x:ut.x,z:ut.z,far:240,place:P,make:()=>{let cn=new hn,Vt=Math.atan2(ut.nx,ut.nz),an=new ne(ft,Nt);an.scale.set(Qt,he,.16),cn.add(an);let ri=new ne(dt,rt(Math.round(Ci(Qt/he,2,8)*110),110));ri.scale.set(Qt*.985,he*.94,1),ri.position.z=.085,cn.add(ri),cn.rotation.y=Vt,cn.position.set(ut.nx*.1,wn-r(ut.x,ut.z),ut.nz*.1);let mi=new hn;return mi.add(cn),mi}});continue}}if(D&&Math.hypot(D[0]-P.x,D[1]-P.z)<160){let gt=Math.hypot(P.x-D[0],P.z-D[1])||1,ut=0,Ot=0,Tt=!1;for(let At=2.2;At<12&&!Tt;At+=1)ut=D[0]+(P.x-D[0])/gt*(D[3]/2+At),Ot=D[1]+(P.z-D[1])/gt*(D[3]/2+At),Tt=I(ut,Ot,-.9)&&!o(ut,Ot);Tt&&wt.push({x:ut,z:Ot,far:200,place:P,make:()=>{let At=new hn,Qt=rt(560,130);for(let he of[-1,1]){let de=new ne(ht,Ct);de.scale.set(1.3,2.5,1.3),de.position.set(Math.sin(D[2])*he,0,Math.cos(D[2])*he),At.add(de)}for(let he of[0,Math.PI]){let de=new ne(dt,Qt),Fe=D[2]+Math.PI/2+he;de.scale.set(3,.72,1),de.position.set(Math.sin(Fe)*.07,2.2,Math.cos(Fe)*.07),de.rotation.y=Fe,At.add(de)}return At}})}}function Mt(P,Z){let $=1e9,D=null;for(let J=0;J<7&&(!D||$>(J-1)*A);J++)for(let q=-J;q<=J;q++)for(let ct=-J;ct<=J;ct++)if(Math.max(Math.abs(q),Math.abs(ct))===J)for(let it of et(P+q*A,Z+ct*A)){if(!it.w.drive)continue;let rt=it.bx-it.ax,gt=it.bz-it.az,ut=Ci(((P-it.ax)*rt+(Z-it.az)*gt)/(it.len*it.len),0,1),Ot=it.ax+rt*ut,Tt=it.az+gt*ut,At=Math.hypot(Ot-P,Tt-Z);At<$&&($=At,D=[Ot,Tt,Math.atan2(rt,gt),it.w.w,it])}return D}for(let[P,Z]of[[2350,"ברוכים הבאים לקריית שמונה"],[-1750,"ברוכים הבאים לקריית שמונה"]]){let $=null,D=1e9;for(let J of W)if(/^(trunk|primary)$/.test(J.k)&&J.drive)for(let q=2;q<J.f.length;q+=2){let ct=Math.abs(J.f[q+1]/10-P)+Math.abs(J.f[q]/10+300)*.1;ct<D&&(D=ct,$=[J.f[q]/10,J.f[q+1]/10,Math.atan2(J.f[q]-J.f[q-2],J.f[q+1]-J.f[q-1]),J.w])}!$||D>700||(z.push($),wt.push({x:$[0],z:$[1],far:520,make:()=>{let J=new hn,q=$[2],ct=11,it=new y,rt=T("#d8cdb4"),gt=T("#2d6b52"),ut=Math.cos(q),Ot=-Math.sin(q),Tt=r($[0],$[1]);for(let he of[-1,1]){let de=ut*ct*he,Fe=Ot*ct*he,Xe=r($[0]+de,$[1]+Fe)-Tt;it.box(de,Xe-.5,Fe,1.3,8,1.3,-q,rt,[4,1]),it.box(de,Xe+7.5,Fe,1.6,.3,1.6,-q,gt)}it.box(0,6.1,0,ct*2,1.7,.35,-q,gt);let At=new ne(it.geo(),b);At.castShadow=!0,J.add(At);let Qt=E(1400,150,he=>{he.fillStyle="#2d6b52",he.fillRect(0,0,1400,150),he.fillStyle="#f6efdc",yt(he,Z,1200,92),he.fillText(Z,700,80)});for(let he of[0,Math.PI]){let de=new ne(dt,Qt);de.scale.set(15.5,1.66,1),de.position.set(Math.sin(q+he)*.19,6.95,Math.cos(q+he)*.19),de.rotation.y=q+he,J.add(de)}return J}}))}function St(){let P=h.position.x,Z=h.position.z,$=0;for(let D of wt){let J=Math.hypot(D.x-P,D.z-Z),q=xe&&J<D.far;if(q&&!D.g){if($>3)continue;$++,D.g=D.make(),D.g.position.x+=D.x,D.g.position.z+=D.z,D.g.position.y+=r(D.x,D.z),l.add(D.g),d()}D.g&&D.g.visible!==q&&(D.g.visible=q),D.g&&J>1500&&D.place&&(l.remove(D.g),D.g.traverse(ct=>{ct.material?.map&&(ct.material.map.dispose(),ct.material.dispose())}),D.g=null)}}let Ut=Array.from({length:7},()=>{let P=document.createElement("div");return P.className="pin",P.innerHTML="<i></i><b></b><small></small>",$e("#labels").append(P),P}),Ft=new F;function ae(P,Z){$e("#banner").classList.contains("on")&&(P=!1),tt&&innerWidth<760&&(Z+=120);let $=innerWidth,D=innerHeight,J=[];if(P&&xe)for(let it of f){if(it.c==="שכונות"||it.c==="מבנים"||!it.p)continue;let rt=Math.hypot(it.x-h.position.x,it.z-h.position.z),gt=tt&&Math.hypot(tt.p.x-it.x,tt.p.z-it.z)<2;if((rt<55||rt>150+it.p*55)&&!gt||(Ft.set(it.x,it.y+2,it.z).project(c),Ft.z>1||Math.abs(Ft.x)>(innerWidth<760?.74:.93)))continue;let ut=Math.max(Z+58,(1-Ft.y)*D/2);ut>D*.62||J.push([gt?1e6:it.p*160-rt,it,(Ft.x+1)*$/2,ut,rt,gt])}J.sort((it,rt)=>rt[0]-it[0]);let q=[],ct=0;for(let[,it,rt,gt,ut,Ot]of J){if(ct>=(v?3:4))break;let Tt=Math.max(26,it.n.length*4.1);if(q.some(de=>Math.abs(de[0]-rt)<de[2]+Tt&&Math.abs(de[1]-gt)<62))continue;q.push([rt,gt,Tt]);let At=Ut[ct++],[Qt,he]=jp[it.c]||["","#1f5c4a"];At.p!==it&&(At.p=it,At.children[0].textContent=Qt||it.n[0],At.children[1].textContent=it.n),At.children[0].style.background=Ot?"#7a4dff":he,At.children[2].textContent=De(ut),At.style.opacity=Ot?1:Ci((150+it.p*55-ut)/60,0,1),At.style.transform=`translate(${rt.toFixed(1)}px,${gt.toFixed(1)}px) translate(-50%,-100%)`,At.style.display="block"}for(;ct<7;ct++)Ut[ct].style.display="none"}let bt=ua(Hp(),.38),le=v?26:42,Yt=v?1.5:1.25,Bt=v?700:2400,ge=(()=>{let P=[];for(let D=0;D<3;D++){let J=D*1.047;P.push({at:new F(0,.19,0),dir:new F(Math.sin(J),0,Math.cos(J)),nrm:new F(0,1,0),s:.2,w:.5,tint:1})}let Z=Ps(P),$=Z.attributes.uv;for(let D=0;D<$.count;D++)$.setX(D,$.getX(D)*2);return Z})(),on=(()=>{let P=[];for(let Z=0;Z<16;Z++){let $=1-(Z+.5)/16,D=Math.sqrt(1-$*$),J=Z*2.4,q=new F(Math.cos(J)*D,$,Math.sin(J)*D);P.push({at:q.clone().multiplyScalar(.42).add(new F(0,.2,0)),dir:q,nrm:q.clone().add(new F(0,.5,0)),s:.42,roll:Z,tint:.55+$*.4})}return Ps(P)})(),Mn=new jn(ge,bt,Bt),Zi=new jn(on,ua(Vc()),130),pi=new Ee,Ns=new Ve,Ta=new Ve,Us=new F(0,1,0),si=new F,ds=new F,lo=new F,ir=new ee;for(let P of[Mn,Zi])P.frustumCulled=!1,P.visible=!1,P.receiveShadow=!0,P.setColorAt(0,ir),l.add(P);let sr=i.a.filter(P=>/parking|water|pool|pitch|playground|track/.test(P[0])).map(P=>{let Z=P[2],$=1e9,D=-1e9,J=1e9,q=-1e9;for(let ct=0;ct<Z.length;ct+=2)$=Math.min($,Z[ct]),D=Math.max(D,Z[ct]),J=Math.min(J,Z[ct+1]),q=Math.max(q,Z[ct+1]);return{r:Z,x0:$,x1:D,z0:J,z1:q}}),Aa=(P,Z,$)=>{let D=!1;for(let J=0,q=P.length-2;J<P.length;q=J,J+=2)P[J+1]>$!=P[q+1]>$&&Z<(P[q]-P[J])*($-P[J+1])/(P[q+1]-P[J+1])+P[J]&&(D=!D);return D},rr=1e9,ps=1e9;function lh(){let P=h.position.x,Z=h.position.z;if(Math.hypot(P-rr,Z-ps)<5)return;rr=P,ps=Z;let $=sr.filter(rt=>rt.x1/10>P-le&&rt.x0/10<P+le&&rt.z1/10>Z-le&&rt.z0/10<Z+le),D=0,J=0,q=Math.floor((P-le)/Yt),ct=Math.floor((Z-le)/Yt),it=Math.ceil(2*le/Yt);for(let rt=q;rt<q+it;rt++)for(let gt=ct;gt<ct+it;gt++){let ut=m(rt*1.37+gt*57.31),Ot=m(rt*7.7+gt*3.1),Tt=m(Math.floor(rt/6)*3.3+Math.floor(gt/6)*9.1);if(ut>.35+Tt*.6)continue;let At=(rt+Ot)*Yt,Qt=(gt+ut*1.3%1)*Yt,he=Math.hypot(At-P,Qt-Z);if(he>le||!I(At,Qt,.12)||o(At,Qt)||at(At,Qt)||$.some(Xe=>Aa(Xe.r,At*10,Qt*10)))continue;let de=Math.min(1,(le-he)/9),Fe=r(At,Qt);if(Ot>.986&&J<130&&I(At,Qt,.6)){let Xe=(.8+ut*1.6)*de;Zi.setMatrixAt(J,pi.compose(si.set(At,Fe-.1,Qt),Ns.setFromAxisAngle(Us,ut*6),ds.set(Xe*(.8+ut*.7),Xe*(.55+Ot*ut*.5),Xe*(1.3-ut*.5)))),Zi.setColorAt(J++,ir.setHSL(.16+ut*.1,.22,.55+ut*.2))}else if(D<Bt){let Xe=(.45+Ot*.75)*de,wn=Tt;Mn.setMatrixAt(D,pi.compose(si.set(At,Fe-.04,Qt),Ns.setFromAxisAngle(Us,ut*9),ds.set(Xe,Xe*(.55+wn*.6),Xe))),Mn.setColorAt(D++,ir.setHSL(.12+wn*.08,.22+wn*.1,.3+ut*.2))}}Mn.count=D,Zi.count=J;for(let rt of[Mn,Zi])rt.instanceMatrix.needsUpdate=!0,rt.instanceColor.needsUpdate=!0}let or=v?8:14,Ji=new jn(M,x,or),Ra=new kn(2.7,5.4);Ra.rotateX(-Math.PI/2);let Fs=new jn(Ra,new Rn({map:Kr(),transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-16}),or);for(let P of[Ji,Fs])P.frustumCulled=!1,P.visible=!1,l.add(P);let ch=["#f2f2ef","#d9dbdc","#9fa5aa","#44494e","#1d2124","#9b3328","#2d4f77","#c9b99c"].map(T),ms=Array.from({length:or},(P,Z)=>(Ji.setColorAt(Z,ch[Z*5%8]),{on:!1}));function w(P,Z){let $=h.position.x,D=h.position.z;for(let J=0;J<14;J++){let q=Math.random()*6.283,ct=(Z?45:110)+Math.random()*130,it=et($+Math.sin(q)*ct,D+Math.cos(q)*ct).filter(ut=>ut.w.drive&&ut.w.k!=="service"&&ut.len>6);if(!it.length)continue;let rt=it[Math.random()*it.length|0],gt=!rt.w.one&&Math.random()<.5;if(Object.assign(P,{on:!0,a:gt?rt.b:rt.a,b:gt?rt.a:rt.b,d:Math.random()*rt.len,w:rt.w,v:7,h:null,one:rt.w.one}),G(P,1),ms.some(ut=>ut!==P&&ut.on&&Math.hypot(ut.x-P.x,ut.z-P.z)<14)||Math.hypot(P.x-$,P.z-D)<30){P.on=!1;continue}return}P.on=!1}function G(P,Z){let $=R[P.b]-R[P.a],D=N[P.b]-N[P.a],J=Math.hypot($,D)||1,q=P.one?0:Math.min(2,P.w.w*.2),ct=R[P.a]+$/J*P.d-D/J*q,it=N[P.a]+D/J*P.d+$/J*q,rt=Math.atan2($,D);P.h===null?(P.x=ct,P.z=it,P.h=rt):(P.x+=(ct-P.x)*Z,P.z+=(it-P.z)*Z,P.h+=jr(rt-P.h)*Z)}function st(P){let Z=h.position.x,$=h.position.z;ms.forEach((D,J)=>{if(D.on&&Math.hypot(D.x-Z,D.z-$)>290&&(D.on=!1),!D.on&&Math.random()<.08&&w(D),!D.on){pi.makeScale(0,0,0),Ji.setMatrixAt(J,pi),Fs.setMatrixAt(J,pi);return}let q=Wc(D.w.k)/3.6*.72,ct=Math.sin(D.h),it=Math.cos(D.h),rt=(Ot,Tt)=>{let At=Ot-D.x,Qt=Tt-D.z,he=At*ct+Qt*it,de=Math.abs(At*it-Qt*ct);he>0&&he<6+D.v*1.5&&de<1.9&&(q=Math.min(q,Math.max(0,(he-6.2)*.8)))};rt(Z,$);for(let Ot of ms)Ot!==D&&Ot.on&&rt(Ot.x,Ot.z);let gt=Math.hypot(R[D.b]-R[D.a],N[D.b]-N[D.a]);if(D.next===void 0||D.next.from!==D.b){let Ot=U[D.b].filter(At=>At.to!==D.a&&At.w.k!=="service"),Tt=Ot.length?Ot[Math.random()*Ot.length|0]:null;D.next={from:D.b,e:Tt,a:Tt?Math.abs(jr(Math.atan2(R[Tt.to]-R[D.b],N[Tt.to]-N[D.b])-Math.atan2(R[D.b]-R[D.a],N[D.b]-N[D.a]))):3}}if(D.next.a>.5&&(q=Math.min(q,4+Math.max(0,gt-D.d)*.35)),D.v+=Ci(q-D.v,-9*P,2.6*P),D.d+=D.v*P,D.d>=gt){let Ot=D.next.e;Ot?(D.d-=gt,D.a=D.b,D.b=Ot.to,D.w=Ot.w,D.one=Ot.w.one):D.on=!1}G(D,1-Math.exp(-P*(3+D.v*.35)));let ut=r(D.x,D.z);lo.set(r(D.x-1.5,D.z)-r(D.x+1.5,D.z),3,r(D.x,D.z-1.5)-r(D.x,D.z+1.5)).normalize(),Ns.setFromUnitVectors(Us,lo).multiply(Ta.setFromAxisAngle(Us,D.h)),Ji.setMatrixAt(J,pi.compose(si.set(D.x,ut+.19,D.z),Ns,ds.set(1,.97+J%4*.06,1))),Fs.setMatrixAt(J,pi.compose(si.set(D.x,ut+.22,D.z),Ns,ds.set(1,1,1)))}),Ji.instanceMatrix.needsUpdate=Fs.instanceMatrix.needsUpdate=!0}let Y={x:0,y:0,gas:0,brake:0,touch:!1},Q=$e("#zone"),Rt=$e("#stick"),qt=$e("#stick i"),Pt=null,zt=0,te=0,se=56;Q.addEventListener("pointerdown",P=>{P.preventDefault(),Pt=P.pointerId;try{Q.setPointerCapture(Pt)}catch{}let Z=Q.getBoundingClientRect();zt=Ci(P.clientX,Z.left+70,Z.right-60),te=Ci(P.clientY,Z.top+60,Z.bottom-64),Rt.style.left=zt-Z.left+"px",Rt.style.top=te-Z.top+"px",Rt.classList.add("on"),Me(P)});let Me=P=>{if(P.pointerId!==Pt)return;let Z=(P.clientX-zt)/se,$=(te-P.clientY)/se,D=Math.hypot(Z,$);D>1&&(Z/=D,$/=D),qt.style.transform=`translate(${Z*se}px,${-$*se}px)`;let J=(q,ct)=>Math.abs(q)<ct?0:(q-Math.sign(q)*ct)/(1-ct);Y.x=Math.sign(Z)*Math.pow(Math.abs(J(Z,.1)),1.35),Y.y=J($,.18),Y.touch=!0,d()},jt=P=>{P.pointerId===Pt&&(Pt=null,Y.x=Y.y=0,qt.style.transform="",Rt.classList.remove("on"),Rt.style.left=Rt.style.top="",d())};Q.addEventListener("pointermove",Me);for(let P of["pointerup","pointercancel"])Q.addEventListener(P,jt);for(let[P,Z]of[["#gas","gas"],["#brk","brake"]]){let $=$e(P),D=J=>q=>{if(q.preventDefault(),J)try{$.setPointerCapture(q.pointerId)}catch{}Y[Z]=J,$.classList.toggle("on",!!J),Y.touch=!0,d()};$.addEventListener("pointerdown",D(1));for(let J of["pointerup","pointercancel"])$.addEventListener(J,D(0))}for(let P of["contextmenu","touchstart"])for(let Z of[Q,$e("#gas"),$e("#brk")])Z.addEventListener(P,$=>$.preventDefault(),{passive:!1});let xe=!1,Ze=0,ke=0,Ue=null,pn="",Zt=f.filter(P=>P.c==="שכונות"&&!/^קרי?ית שמונה$/.test(P.n));function En(P,Z,$){nt.value=$/1400%1;let D=h.position.x,J=h.position.z,q=Ht();if(st(P),lh(),tt){let ct=tt,it=1e9,rt=ct.i,gt=0;for(let ut=Math.max(1,ct.i-2);ut<Math.min(ct.P.length,ct.i+14);ut++){let[Ot,Tt]=ct.P[ut-1],[At,Qt]=ct.P[ut],he=At-Ot,de=Qt-Tt,Fe=he*he+de*de,Xe=Fe?Ci(((D-Ot)*he+(J-Tt)*de)/Fe,0,1):0,wn=Math.hypot(Ot+he*Xe-D,Tt+de*Xe-J);wn<it&&(it=wn,rt=ut,gt=Xe)}if(ct.i=rt,ct.s=ct.S[rt-1]+(ct.S[rt]-ct.S[rt-1])*gt,ct.off=it>20?ct.off+P:0,ct.off>1.3){let ut=ct.p;vt(ut,!0),tt&&Kt("מחשב מסלול מחדש")}else ct.len-ct.s<18&&Math.abs(Z)<14&&(Lt("הגעתם",ct.p.n),Kt(`הגעתם אל ${ct.p.n}`),vt(null))}if($-Ze>110&&(Ze=$,ue(q),Se()),$-ke>350){ke=$,St();let ct=xt(D,J,q),it=ct&&ct.d<ct.s.w.w/2+4?ct.s.w:null,rt=it?it.name||(it.ref?"כביש "+it.ref:it.k==="service"?"דרך שירות":"רחוב ללא שם"):"מחוץ לכביש";rt!==Ue&&(Ue=rt,$e("#street").textContent=rt);let gt=it?Wc(it.k):0;$e("#limit").textContent=gt||"–",$e("#gauge").classList.toggle("over",!!gt&&Math.abs(Z)*3.6>gt+8);let ut=null,Ot=420;for(let Tt of Zt){let At=Math.hypot(Tt.x-D,Tt.z-J);At<Ot&&(Ot=At,ut=Tt.n)}ut&&ut!==pn&&(pn=ut,Lt("נכנסים אל",ut));for(let Tt of ve)if(!_e[Tt.n]&&Math.hypot(Tt.p.x-D,Tt.p.z-J)<95){_e[Tt.n]=1;try{localStorage.setItem("ks-stops",JSON.stringify(_e))}catch{}let At=ve.length-Pe().length;Lt(At===ve.length?"השלמתם את המסע בעיר!":`תחנה ${At} מתוך ${ve.length} במסע בעיר`,Tt.n),navigator.vibrate?.(60),Se()}}}function Ie(P){xe=P;for(let Z of[Mn,Zi,Ji,Fs])Z.visible=P;if(mt&&(mt.visible=P),P)rr=1e9,pn="",ms.forEach(Z=>{Z.on=!1,w(Z,!0)}),Se();else{St();for(let Z of Ut)Z.style.display="none";_t(),Y.x=Y.y=Y.gas=Y.brake=0}}return{input:Y,road:xt,clear:I,step:En,set:Ie,setDest:vt,drawPins:ae,signs:St,jobs:wt,stops:ve,T_:ms,gates:z,get route(){return tt}}}var $e,Ci,jr,uM,Wc,jp,fM,tm=$i(()=>{as();fa();$e=i=>document.querySelector(i),Ci=(i,t,e)=>Math.max(t,Math.min(e,i)),jr=i=>Math.atan2(Math.sin(i),Math.cos(i)),uM={trunk:80,trunk_link:60,primary:70,primary_link:50,living_street:20,service:30},Wc=i=>uM[i]||50,jp={אוכל:["🍴","#c8472f"],קניות:["🛍️","#b0417e"],בריאות:["✚","#1f8f5c"],חינוך:["🎓","#2a64b8"],דת:["","#7a5a2e"],דלק:["⛽","#c77a12"],"שירותי ציבור":["🏛️","#33557a"],"תיירות וטבע":["⛰️","#7a4a22"],"פארקים וספורט":["🌳","#3c7a35"],תעשייה:["🏭","#5d6670"],מבנים:["🏢","#5d6670"],שכונות:["🏘️","#1f5c4a"]},fM=[[/תחנה מרכזית/,"התחנה המרכזית"],[/עיריית/,"העירייה"],[/היכל התרבות/,"היכל התרבות"],[/טגארט/,"מצודת טגארט"],[/שוק עירוני/,"השוק העירוני"],[/רכבל|מצוק רמים-אתר/,"הרכבל"],[/לתולדות העיר/,"המוזיאון לתולדות העיר"],[/האריה השואג/,"האריה השואג"]]});var s1=Pm(()=>{as();Fp();Gu();qp();fa();Kp();tm();var Re=window.KS,fe=Re.grid,Ye=fe.cs,Wi=fe.seg,bn=fe.nx,ii=fe.ny,Wt=i=>document.querySelector(i),cf=i=>{let t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return new Int16Array(e.buffer)},dn=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},dM=cf(Re.h),sh=bn*Wi+1,hf=ii*Wi+1,us=Ye/Wi,cs=(i,t)=>dM[t*sh+i]/20;function be(i,t){let e=(i-fe.x)/us,n=(t-fe.z)/us;e=Math.max(0,Math.min(sh-1.001,e)),n=Math.max(0,Math.min(hf-1.001,n));let s=e|0,r=n|0;e-=s,n-=r;let o=cs(s+1,r),a=cs(s,r+1);if(e+n<=1){let c=cs(s,r);return c+(o-c)*e+(a-c)*n}let l=cs(s+1,r+1);return l+(a-l)*(1-e)+(o-l)*(1-n)}var gn=new Fc({antialias:!0,stencil:!0,powerPreference:"high-performance"});gn.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.6:1.25));gn.shadowMap.enabled=!0;gn.shadowMap.type=Ys;gn.shadowMap.autoUpdate=!1;gn.toneMapping=Wn;Wt("#stage").appendChild(gn.domElement);var sn=new Pr,ie=new On(50,1,2,6e4);sn.fog=new Ao(13228258,9e3,34e3);var $c=new Vo(14674677,9078386,1.75),ni=new qo(16773596,2.5);ni.castShadow=!0;ni.shadow.mapSize.set(...matchMedia("(pointer:coarse)").matches?[1024,1024]:[2048,2048]);ni.shadow.bias=-6e-4;ni.shadow.normalBias=.6;sn.add($c,ni,ni.target);var ef={night:qe.night},Kc=4,Sn=(i=3)=>{Kc=Math.max(Kc,i)},uf=Bp(),ff=new ne(new ci(5e4,24,14),uf);ff.frustumCulled=!1;sn.add(ff);var rh=(i,t)=>new Promise((e,n)=>{let s=new Image;t&&(s.crossOrigin="anonymous"),s.onload=()=>e(s),s.onerror=n,s.src=i}),hs;async function pM(){let i=Re.hz,t=cf(i.h),e=i.n+1,n=new Float32Array(e*e*3),s=new Float32Array(e*e*2),r=[],o=fe.x+bn*Ye,a=fe.z+ii*Ye,l=2*i.b/i.n;for(let p=0;p<e;p++)for(let _=0;_<e;_++){let m=p*e+_,g=-i.b+_*l,v=-i.b+p*l,b=t[m]/10;g>fe.x-10&&g<o+10&&v>fe.z-10&&v<a+10&&(b=be(g,v)-70),n.set([g,b,v],m*3),s.set([_/i.n,1-p/i.n],m*2),_<i.n&&p<i.n&&r.push(m,m+e,m+1,m+1,m+e,m+e+1)}let c=new Te;c.setAttribute("position",new un(n,3)),c.setAttribute("uv",new un(s,2)),c.setIndex(r),c.computeVertexNormals();let h=new An(await rh(i.img));h.colorSpace=ln,h.needsUpdate=!0,sn.add(new ne(c,new je({map:h})));let f=[],u=(p,_,m,g)=>{let v=be(p,_),b=be(m,g);f.push(p,v,_,p,v-220,_,m,b,g,m,b,g,p,v-220,_,m,b-220,g)};for(let p=0;p<sh-1;p++){let _=fe.x+p*us,m=_+us;u(_,fe.z,m,fe.z),u(_,a,m,a)}for(let p=0;p<hf-1;p++){let _=fe.z+p*us,m=_+us;u(fe.x,_,fe.x,m),u(o,_,o,m)}let d=new Te;d.setAttribute("position",new $t(f,3)),d.computeVertexNormals(),sn.add(new ne(d,new je({color:7829594,side:nn})))}var Nn=[],mM=(i,t)=>Nn[t*bn+i],ao=(i,t)=>mM(Math.max(0,Math.min(bn-1,Math.floor((i-fe.x)/Ye))),Math.max(0,Math.min(ii-1,Math.floor((t-fe.z)/Ye)))),to=4,so=Ye/to,xa=[],df=(i,t)=>xa[Math.max(0,Math.min(ii*to-1,Math.floor((t-fe.z)/so)))*bn*to+Math.max(0,Math.min(bn*to-1,Math.floor((i-fe.x)/so)))];for(let i=0;i<ii*to;i++)for(let t=0;t<bn*to;t++){let e=fe.x+(t+.5)*so,n=fe.z+(i+.5)*so,s=new hn;sn.add(s),xa.push({x:e,z:n,y:be(e,n),id:xa.length,group:s,near:[],lit:[],tr:[]})}function gM(){let i=[],t=Wi+1;for(let n=0;n<Wi;n++)for(let s=0;s<Wi;s++){let r=n*t+s;i.push(r,r+t,r+1,r+1,r+t,r+t+1)}let e=(n,s)=>{let r=cs(Math.max(0,n-1),s),o=cs(Math.min(sh-1,n+1),s),a=cs(n,Math.max(0,s-1)),l=cs(n,Math.min(hf-1,s+1)),c=[r-o,2*us,a-l],h=Math.hypot(...c);return c.map(f=>f/h)};for(let n=0;n<ii;n++)for(let s=0;s<bn;s++){let r=[],o=[],a=[];for(let d=0;d<t;d++)for(let p=0;p<t;p++){let _=s*Wi+p,m=n*Wi+d;r.push(fe.x+_*us,cs(_,m),fe.z+m*us),o.push(p/Wi,1-d/Wi),a.push(...e(_,m))}let l=new Te;l.setAttribute("position",new $t(r,3)),l.setAttribute("uv",new $t(o,2)),l.setAttribute("normal",new $t(a,3)),l.setIndex(i);let c=zp(),h=kp(),f=new ne(l,c);f.receiveShadow=!0,sn.add(f);let u={i:s,j:n,x:fe.x+(s+.5)*Ye,z:fe.z+(n+.5)*Ye,mesh:f,mat:c,rmat:h,lvl:0,want:0,group:new hn,trees:null,near:[],lit:[],id:n*bn+s};u.y=be(u.x,u.z),sn.add(u.group),Nn.push(u),qc(u,nf(u,128),0)}}function qc(i,t,e){let n=new Si(t);n.colorSpace=ln,n.anisotropy=4,n.generateMipmaps=!0,n.minFilter=wi;let s=i.mat.map;i.mat.map=i.rmat.map=n,i.mat.needsUpdate=i.rmat.needsUpdate=!s,s&&s.dispose(),i.lvl=e,Sn()}var di="sat",em=!1,pf=!1,eo=matchMedia("(pointer:coarse)").matches;function nf(i,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=hs.width/bn,r=hs.height/ii;return n.imageSmoothingQuality="high",n.drawImage(hs,i.i*s,i.j*r,s,r,0,0,t,t),e}var pm={forest:"#5d7340",wood:"#5d7340",scrub:"#7f8450",orchard:"#7d8a4c",farmland:"#a8935f",meadow:"#8f9455",grass:"#6d8a3e",park:"#66873c",recreation_ground:"#66873c",pitch:"#4f8038",track:"#a2563c",playground:"#b98d58",cemetery:"#a49c80",water:"#3f6f80",swimming_pool:"#4aa3c0",parking:"#77756f",industrial:"#98928a",retail:"#9b958b",residential:"#99885f",heath:"#8f8550"},TE=Object.keys(pm),nm=i=>({residential:0,industrial:1,retail:1,heath:1,farmland:1,meadow:1,forest:2,wood:2,scrub:2,orchard:2,park:3,recreation_ground:3,cemetery:3,grass:4,parking:5,pitch:6,track:5,playground:6,water:7,swimming_pool:8})[i]??0,im;function xM(i,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),s=t/Ye,r=fe.x+i.i*Ye,o=fe.z+i.j*Ye;n.imageSmoothingQuality="high",n.drawImage(hs,i.i*hs.width/bn,i.j*hs.height/ii,hs.width/bn,hs.height/ii,0,0,t,t),n.globalAlpha=.38,n.fillStyle="#958a5c",n.fillRect(0,0,t,t),im??=Re.a.map(a=>{let l=1e9,c=-1e9,h=1e9,f=-1e9;for(let u=0;u<a[2].length;u+=2)l=Math.min(l,a[2][u]),c=Math.max(c,a[2][u]),h=Math.min(h,a[2][u+1]),f=Math.max(f,a[2][u+1]);return{a,x0:l/10,x1:c/10,z0:h/10,z1:f/10}}).sort((a,l)=>nm(a.a[0])-nm(l.a[0]));for(let{a,x0:l,x1:c,z0:h,z1:f}of im)if(!(c<r||l>r+Ye||f<o||h>o+Ye)){n.beginPath();for(let u of[a[2],...a[3]]){for(let d=0;d<u.length;d+=2)n[d?"lineTo":"moveTo"]((u[d]/10-r)*s,(u[d+1]/10-o)*s);n.closePath()}n.globalAlpha=/pitch|water|pool|parking|play|track/.test(a[0])?1:.62,n.fillStyle=pm[a[0]],n.fill("evenodd"),a[0]==="pitch"&&(n.strokeStyle="#eef3e6",n.lineWidth=.3*s,n.stroke())}return e}var mm=(i,t,e)=>`https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${i}/${e}/${t}`,_a=0,gm=0;async function _M(i,t){i.busy=!0,_a++;let e=di;try{if(e==="map"){qc(i,xM(i,[256,512,1024,2048][t]),t);return}if(pf){qc(i,nf(i,512),t);return}let n=t,s=1<<n,r=nf(i,256*s),o=r.getContext("2d"),a=0;if(await Promise.all(Array.from({length:s*s},async(l,c)=>{let h=c%s,f=c/s|0;try{o.drawImage(await rh(mm(15+n,(fe.tx+i.i)*s+h,(fe.ty+i.j)*s+f),!0),h*256,f*256),a++}catch{gm++}})),e!==di)return;a?(em=!1,qc(i,r,t)):(em=!0,i.retry=performance.now()+2e4,Ma("אין חיבור לצילום המפורט. מוצג צילום Sentinel-2 ברזולוציה של 10 מטר."))}finally{i.busy=!1,_a--}}function vM(){if(_a>=6)return;let i=va(),t=[];for(let e of Nn){let n=Math.max(0,Math.abs(ie.position.x-e.x)-Ye/2),s=Math.max(0,Math.abs(ie.position.z-e.z)-Ye/2),r=Math.hypot(n,s,Math.max(0,ie.position.y-e.y)),o=Math.hypot(i.x-e.x,i.z-e.z),a=e.lvl?r<(eo?60:900)?3:r<(eo?1500:2600)?2:1:1;!e.busy&&!(e.retry>performance.now())&&(e.lvl<a||e.lvl===3&&r>(eo?500:2200)||e.m!==di)&&t.push([r+o*.5+(e.lvl?5e3:0),e,a])}t.sort((e,n)=>e[0]-n[0]);for(let[,e,n]of t.slice(0,6-_a))e.m=di,_M(e,n)}var Ds=new je({vertexColors:!0,side:nn});Ds.onBeforeCompile=i=>{Gi(i),ha(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv;attribute vec2 wst;varying vec2 vW;varying vec2 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=wuv;vS=wst;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW;varying vec2 vS;
float hh(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float bx(vec2 c,vec2 a,vec2 b,vec2 f){vec2 q=smoothstep(a-f,a+f,c)*(1.-smoothstep(b-f,b+f,c));return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 gl0=vec3(0.);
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
gl0+=diffuseColor.rgb*headl(vGW);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=gl0;`)};var qi=class{constructor(){this.p=[],this.c=[],this.w=[],this.s=[]}tri(t,e,n,s,r,o){this.p.push(...t,...e,...n);for(let a=0;a<3;a++)this.c.push(s.r,s.g,s.b),this.w.push(...r[a]),this.s.push(...o)}quad(t,e,n,s,r,o,a,l,c,h){this.tri(t,e,n,r,[[o,a],[l,a],[l,c]],h),this.tri(t,n,s,r,[[o,a],[l,c],[o,c]],h)}box(t,e,n,s,r,o,a,l,c=[9,0]){let h=Math.cos(a),f=Math.sin(a),u=(p,_,m)=>[t+p*h*s/2-m*f*o/2,e+_*r,n+p*f*s/2+m*h*o/2],d=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let p=0;p<4;p++){let[_,m]=d[p],[g,v]=d[(p+1)%4];this.quad(u(_,0,m),u(g,0,v),u(g,1,v),u(_,1,m),l,0,0,1,1,c)}this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),l,0,0,1,1,c)}geo(){let t=new Te;return t.setAttribute("position",new $t(this.p,3)),t.setAttribute("color",new $t(this.c,3)),t.setAttribute("wuv",new $t(this.w,2)),t.setAttribute("wst",new $t(this.s,2)),t.computeVertexNormals(),t}},yn=i=>new ee(i),pa={house:["#ece3d0","#e6d7bb","#f1ece0","#dcc9a8","#e9dccb"],apt:["#e9e2d2","#dcd0b8","#f1ede3","#d3cbbb","#e6d3b3","#d9d8d2","#eadfd0","#dfc7a6"],pub:["#e2d9c8","#d4c8b2","#e9e4da","#c9c2b4"],ind:["#d5d6d2","#c2c8c8","#dedbd0","#b9bfbd"],shed:["#bfc3bf","#a9b0ac","#cbc9c0"],hut:["#cfc6b3","#bdb6a6"]},no={tile:["#d07a55","#c46a48","#d98a63","#b86a50","#cc7750"],flat:["#b9b4a8","#a7a298","#c9c5bb","#96928a"],metal:["#a4abae","#c3c6c4","#8f979b"]};for(let i in no)no[i]=no[i].map(t=>new ee(t));for(let i in pa)pa[i]=pa[i].map(yn);var yM={house:0,apt:1,pub:2,ind:3,shed:3,hut:9},jc=yn("#eef0ee"),MM=yn("#27323c"),xm=yn("#a8a69e"),ma=new Map,_m=0,vm=[],nr=[],Yi=i=>i[4][0]+"_"+i[4][1],Gn={};try{Gn=JSON.parse(localStorage.getItem("ks-floors")||"{}")}catch{}var bM={580998228:[5,"#dbc6b2"],98094028:[5,"#cdbd9f"],838936530:[4,"#cda878"],581857754:[2,"#e8c5a0"],8923973:[2,"#cbbfa5"]},Qc=i=>Math.max(1,Math.round((i[1]-.6)/3.05)),th=i=>Gn[Yi(i)]?Gn[Yi(i)]*3.05+.6:i[1];function SM(){Nn.forEach(()=>nr.push([])),Re.b.forEach((i,t)=>{let e=i[4],n=0,s=0;for(let h=0;h<e.length;h+=2)n+=e[h],s+=e[h+1];if(n/=e.length*5,s/=e.length*5,n<fe.x||s<fe.z||n>fe.x+bn*Ye||s>fe.z+ii*Ye||Vp.some(h=>Math.hypot(h[0]-n,h[1]-s)<3.5))return;_m++,nr[ao(n,s).id].push(t);let r=[],o=1e9,a=-1e9,l=1e9,c=-1e9;for(let h=0;h<e.length;h+=2){let f=e[h]/10,u=e[h+1]/10;r.push([f,u]),o=Math.min(o,f),a=Math.max(a,f),l=Math.min(l,u),c=Math.max(c,u)}r.n=t;for(let h=Math.floor(o/30);h<=a/30;h++)for(let f=Math.floor(l/30);f<=c/30;f++){let u=h+","+f;ma.has(u)||ma.set(u,[]),ma.get(u).push(r)}}),Nn.forEach(i=>oh(i,!0))}function oh(i,t){let e=new qi,n={p:[],uv:[],c:[]},s=new Map,r=(a,l,c,h)=>{let f=df(l,c),u=s.get(f);u||s.set(f,u={b:[],a:[]}),u[a].push(h)};nr[i.id].forEach(a=>{let l=Re.b[a],[c,,,h,f,u]=l,d=th(l),p=bM[l[6]],_=[];for(let I=0;I<f.length;I+=2)_.push([f[I]/10,f[I+1]/10]);let m=0,g=0,v=1e9,b=-1e9;for(let[I,K]of _){m+=I,g+=K;let tt=be(I,K);v=Math.min(v,tt),b=Math.max(b,tt)}m/=_.length,g/=_.length;let y=dn(a),T=p?yn(p[1]):pa[c][y*97%pa[c].length|0],M=[p?p[0]:yM[c],y*50],x=v+(b-v)*.5,S=x+d,L=Math.max(1,Math.round(d/(c==="ind"||c==="shed"?4.5:3.05))),A=Math.abs(Ss.area(_.map(I=>new Et(...I)))),k=_.length===4,V=c==="house"&&k&&A>70&&dn(a+.3)<.8,N=!V&&c!=="shed"&&c!=="hut"?.7:0,U=S+N,B=d/L,z=Math.sign(Ss.area(_.map(I=>new Et(...I)))),X=V?no.tile:c==="ind"||c==="shed"?no.metal:no.flat,W=X[y*131%X.length|0],et=!p&&(c==="apt"||c==="house"),xt=(I,K)=>{for(let tt=0;tt<I.length;tt++){let ot=I[tt],nt=I[(tt+1)%I.length];K&&([ot,nt]=[nt,ot]);let mt=Math.hypot(nt[0]-ot[0],nt[1]-ot[1]);if(mt<.15)continue;let _t=mt<2?0:Math.max(1,Math.round(mt/3.3)),vt=mt<2?[9,0]:[M[0],M[1]+tt];if(e.quad([ot[0],v-1.5,ot[1]],[nt[0],v-1.5,nt[1]],[nt[0],x,nt[1]],[ot[0],x,ot[1]],T,0,0,1,1,[9,0]),et&&_t){let It=(nt[1]-ot[1])/mt*z,Xt=-(nt[0]-ot[0])/mt*z,Ht=Math.atan2(It,Xt),Jt=mt/_t,oe=0,Le=(Kt,_e,ve)=>{let Pe=H=>[ot[0]+(nt[0]-ot[0])*H/_t,ot[1]+(nt[1]-ot[1])*H/_t],We=Pe(Kt),De=Pe(_e);e.quad([We[0],x,We[1]],[De[0],x,De[1]],[De[0],S,De[1]],[We[0],S,We[1]],T,Kt,0,_e,L-.001,[ve,vt[1]])};for(let Kt=0;Kt<_t;Kt++){let _e=(Kt+.5)/_t,ve=ot[0]+(nt[0]-ot[0])*_e,Pe=ot[1]+(nt[1]-ot[1])*_e,We=dn(a*3.7+tt*11.3+Kt*1.9);if(c==="apt"&&mt>6&&We>.62&&!fi(ve+It*1.7,Pe+Xt*1.7)){oe<Kt&&Le(oe,Kt,M[0]),Le(Kt,Kt+1,10),oe=Kt+1;for(let H=1;H<L;H++)r("b",ve,Pe,[ve,x+H*B,Pe,Ht,Jt*.96,dn(a)*4|0])}else for(let H=0;H<L;H++)dn(a+tt*5.1+Kt*2.3+H*9.7)<(c==="apt"?.2:.1)&&!fi(ve+It*.6,Pe+Xt*.6)&&r("a",ve,Pe,[ve+(nt[0]-ot[0])/mt*Jt*.36,x+H*B+.35,Pe+(nt[1]-ot[1])/mt*Jt*.36,Ht])}oe<_t&&Le(oe,_t,M[0])}else e.quad([ot[0],x,ot[1]],[nt[0],x,nt[1]],[nt[0],S,nt[1]],[ot[0],S,ot[1]],T,0,0,_t,L-.001,vt);N&&e.quad([ot[0],S,ot[1]],[nt[0],S,nt[1]],[nt[0],U,nt[1]],[ot[0],U,ot[1]],T,0,0,1,1,[9,0])}};xt(_,!1);let pt=u.map(I=>{let K=[];for(let tt=0;tt<I.length;tt+=2)K.push([I[tt]/10,I[tt+1]/10]);return K});pt.forEach(I=>xt(I,!1));let at=(I,K,tt)=>{for(let ot of[I,K,tt])n.p.push(...ot),n.uv.push((ot[0]-fe.x)/Ye-i.i,1-((ot[2]-fe.z)/Ye-i.j)),n.c.push(W.r,W.g,W.b,V?1:0)};if(V){let I=_;Math.hypot(I[1][0]-I[0][0],I[1][1]-I[0][1])<Math.hypot(I[2][0]-I[1][0],I[2][1]-I[1][1])&&(I=[I[1],I[2],I[3],I[0]]);let K=.5,tt=I.map(([Jt,oe])=>{let Le=Math.hypot(Jt-m,oe-g);return[Jt+(Jt-m)/Le*K,S,oe+(oe-g)/Le*K]}),ot=Math.hypot(I[2][0]-I[1][0],I[2][1]-I[1][1]),nt=Math.hypot(I[1][0]-I[0][0],I[1][1]-I[0][1]),mt=S+ot*.2,_t=Math.min(.5,ot/2/nt),vt=[(I[0][0]+I[3][0])/2,(I[0][1]+I[3][1])/2],It=[(I[1][0]+I[2][0])/2,(I[1][1]+I[2][1])/2],Xt=[vt[0]+(It[0]-vt[0])*_t,mt,vt[1]+(It[1]-vt[1])*_t],Ht=[It[0]+(vt[0]-It[0])*_t,mt,It[1]+(vt[1]-It[1])*_t];at(tt[0],tt[1],Ht),at(tt[0],Ht,Xt),at(tt[2],tt[3],Xt),at(tt[2],Xt,Ht),at(tt[1],tt[2],Ht),at(tt[3],tt[0],Xt)}else{let I=_.map(ot=>new Et(...ot)),K=pt.map(ot=>ot.map(nt=>new Et(...nt))),tt=[..._,...pt.flat()];for(let ot of Ss.triangulateShape(I,K)){let nt=ot.map(_t=>[tt[_t][0],S,tt[_t][1]]);(nt[1][0]-nt[0][0])*(nt[2][2]-nt[0][2])-(nt[1][2]-nt[0][2])*(nt[2][0]-nt[0][0])>0?at(nt[0],nt[2],nt[1]):at(...nt)}}if(c==="house"||c==="apt"){let I=c==="house"?1:Math.min(6,Math.max(2,A/90|0)),K=_[1][0]-_[0][0],tt=_[1][1]-_[0][1],ot=Math.hypot(K,tt)||1,nt=Math.min(2.6,ot*.7/I),mt=V?S+.9:S;for(let _t=0;_t<I;_t++){let vt=(_t-(I-1)/2)*nt,It=m+K/ot*vt,Xt=g+tt/ot*vt;e.box(It,mt+.7,Xt-.5,1.3,.55,.55,0,jc),e.quad([It-.8,mt+.15,Xt+1.1],[It+.8,mt+.15,Xt+1.1],[It+.8,mt+1,Xt-.1],[It-.8,mt+1,Xt-.1],MM,0,0,1,1,[9,0])}c==="apt"&&A>180&&e.box(m+K/ot*0,S,g-3,3.2,2.3,3.6,Math.atan2(tt,K),T)}else if(c==="pub"&&A>250)for(let I=0;I<Math.min(5,A/250);I++)e.box(m+(dn(a+I)-.5)*6,S,g+(dn(a+I+.5)-.5)*6,1.6,1.1,1.1,0,xm);t&&h&&vm.push([m,g,S])});for(let a of i.bm||[])i.group.remove(a),a.geometry.dispose();i.bm=[];let o=(a,l)=>{let c=new ne(a,l);c.castShadow=c.receiveShadow=!0,i.group.add(c),i.bm.push(c)};if(e.p.length&&o(e.geo(),Ds),n.p.length){let a=new Te;a.setAttribute("position",new $t(n.p,3)),a.setAttribute("uv",new $t(n.uv,2)),a.setAttribute("rc",new $t(n.c,4)),a.computeVertexNormals(),o(a,i.rmat)}PM(i,s)}var EM=new Ve,wM=new Ee,TM=new F,AM=new F,RM=new F(0,1,0),CM=["#e4dccb","#d6ccb6","#efeae0","#cbbfa8"].map(yn),Ju,sm;function PM(i,t){if(!Ju){let e=new qi,n=yn("#ffffff"),s=yn("#8f8a80"),r=yn("#5a5f60");e.box(0,-.02,.6,1,.15,1.2,0,s),e.box(0,.12,1.15,1,.86,.09,0,n);for(let c of[-.485,.485])e.box(c,.12,.58,.03,.86,1.1,0,n);e.box(0,1.03,1.15,1,.045,.05,0,r),Ju=e.geo();let o=new qi,a=yn("#e9e9e4"),l=yn("#34383a");o.box(0,0,.24,.82,.56,.32,0,a),o.box(-.1,.06,.405,.46,.44,.012,0,l),o.box(-.28,-.1,.2,.04,.1,.36,0,l),o.box(.28,-.1,.2,.04,.1,.36,0,l),sm=o.geo()}for(let[e,n]of i.dm||[])e.group.remove(n),e.near=e.near.filter(s=>s[0]!==n),n.dispose();i.dm=[];for(let[e,n]of t)for(let[s,r,o]of[["b",Ju,420],["a",sm,190]]){let a=n[s];if(!a.length)continue;let l=new jn(r,Ds,a.length);a.forEach(([c,h,f,u,d,p],_)=>{l.setMatrixAt(_,wM.compose(TM.set(c,h,f),EM.setFromAxisAngle(RM,u),AM.set(s==="b"?d:1,1,1))),s==="b"?l.setColorAt(_,CM[p]):l.setColorAt(_,jc)}),l.computeBoundingSphere(),l.castShadow=s==="b",l.receiveShadow=!0,l.visible=!1,e.group.add(l),e.near.push([l,o]),i.dm.push([e,l])}}function fi(i,t,e){for(let n of ma.get(Math.floor(i/30)+","+Math.floor(t/30))||[]){let s=0;for(let r=0,o=n.length-1;r<n.length;o=r++)n[r][1]>t!=n[o][1]>t&&i<(n[o][0]-n[r][0])*(t-n[r][1])/(n[o][1]-n[r][1])+n[r][0]&&(s^=1);if(s)return e?n.n:!0}return e?-1:!1}var ym=new je({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});ym.onBeforeCompile=i=>{Gi(i),ha(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ra;attribute vec2 rb;varying vec4 vA;varying vec2 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=ra;vB=rb;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vA;varying vec2 vB;float hr(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}
float ln(float d,float w,float a){return (1.-smoothstep(w-a,w+a,abs(d)))*min(1.,w/a);}`).replace("#include <color_fragment>",`
{float x=vA.x,y=vA.y,hw=vA.z,k=floor(vB.x+.5),e=vA.w,a=max(fwidth(x),.02),ay=max(fwidth(y),.02),dist=length(vViewPosition),nr=1.-smoothstep(12.,75.,dist);vec2 p=vGW.xz;
vec4 n1=texture2D(uNz,p/37.),n2=texture2D(uNz,p/5.3),n3=texture2D(uNz,p.yx/.83);float n=n1.r*.6+n2.r*.4;
vec3 c=vec3(.088,.088,.090)*(.62+.62*n1.r)*(.80+.40*n2.g);c*=mix(1.,.55+.9*n3.g,nr);c=mix(c,vec3(.30,.29,.27),step(.90,n3.a)*nr*.38);
float wear=.45+.55*smoothstep(.30,.62,n2.g*.5+n3.g*.5);vec3 wh=vec3(.62,.62,.59);
if(k<2.5){float ck=smoothstep(.72,1.,texture2D(uNz,p/17.).b)*smoothstep(.55,.75,n1.r);c*=1.-.28*ck*(1.-smoothstep(30.,110.,dist));
 vec2 pc=vec2(floor(x/hw*1.01+1.),floor(y/11.));float pr=hr(pc+floor(hw*7.)),pa=step(.90,pr)*step(.12,fract(y/11.))*step(fract(y/11.),.12+.7*hr(pc+3.));c*=1.-.30*pa;
 float lane=abs(abs(x)-hw*.5);c*=1.-.13*(ln(lane-.78,.26,.16));c=mix(c,vec3(.19,.165,.125),smoothstep(hw-.55,hw,abs(x))*(.35+.4*n2.r));}
if(k<.5){c=mix(c,wh,ln(abs(x)-(hw-.35),.075,a)*.9*wear);if(vB.y<.5)c=mix(c,wh,ln(x,.07,a)*step(fract(y/9.),.4)*step(9.,e)*wear);else c=mix(c,wh,ln(x,.06,a)*step(fract(y/9.),.35)*step(9.,e)*step(3.2,hw)*wear);}
else if(k<1.5){if(vB.y<.5)c=mix(c,wh,ln(x,.06,a)*step(fract(y/6.),.5)*step(11.,e)*.8*wear);}
else if(k<2.5)c*=1.12;
else if(k<3.5){c=vec3(.36,.27,.17)*(.55+.7*n)*(.7+.6*n3.g);c=mix(c,vec3(.13,.15,.06),smoothstep(.55,.8,n2.r)*(1.-smoothstep(.1,.5,abs(x)))*.8);}
else if(k<4.5)c=vec3(.40,.375,.33)*(.62+.6*n)*(.8+.4*n3.g);
else if(k<5.5){vec2 g=vec2(x/.2,y/.1);float rw=floor(g.y);g.x+=.5*mod(rw,2.);vec2 fg=fract(g),fw=clamp(fwidth(g),.01,1.);float fz=smoothstep(.35,1.,max(fw.x,fw.y));float jt=smoothstep(.0,.10+fw.x,fg.x)*smoothstep(.0,.16+fw.y,fg.y);float id=hr(vec2(floor(g.x),rw));
 vec3 pv=mix(vec3(.36,.335,.30),vec3(.36,.22,.17),step(.5,hr(vec2(floor(hw*31.),2.)))*.75);c=pv*mix((.72+.5*id)*mix(.5,1.,jt),.92,fz)*(.62+.62*n1.r)*(.85+.3*n2.g);
 float ax=abs(x)-(hw-1.62),cb=ln(ax,.13,a),alt=step(.5,fract(y/2.));vec3 kc=e<13.?mix(vec3(.58),vec3(.50,.045,.04),alt):vB.y>1.5?mix(vec3(.58),vec3(.04,.14,.37),alt):vec3(.46,.45,.43);kc*=.62+.55*n2.g;kc*=ax<-.02?.52:1.12;kc*=1.-.5*ln(fract(y+.5)-.5,.012,ay)*nr;c=mix(c,kc,cb);c*=1.-.5*ln(ax-.17,.05,a);}
else if(k<6.5)c=mix(vec3(.05,.11,.12),vec3(.11,.17,.13),n)+skyc(vec3(0.,.4,0.))*.10;
else c=vec3(.5,.49,.46);
diffuseColor.rgb=c;}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*headl(vGW);`)};var sf={trunk:0,trunk_link:0,primary:0,primary_link:0,secondary:0,secondary_link:0,tertiary:1,tertiary_link:1,residential:1,unclassified:1,living_street:2,service:2,construction:3,track:3,path:3,footway:4,steps:4,pedestrian:4,cycleway:4,via_ferrata:4},rm={trunk:9,primary:8,secondary:7,tertiary:6,unclassified:5,residential:5,living_street:4,service:3},Mm=[];function da(i,t,e,n,s,r,o){let a=[t[0]];for(let u=1;u<t.length;u++){let d=t[u-1],p=t[u],_=Math.hypot(p[0]-d[0],p[1]-d[1]),m=Math.max(1,Math.ceil(_/5));if(!(_<.05))for(let g=1;g<=m;g++)a.push([d[0]+(p[0]-d[0])*g/m,d[1]+(p[1]-d[1])*g/m])}let l=a.length;if(l<2)return;let c=[0];for(let u=1;u<l;u++)c.push(c[u-1]+Math.hypot(a[u][0]-a[u-1][0],a[u][1]-a[u-1][1]));let h=c[l-1],f=i.p.length/3;for(let u=0;u<l;u++){let d=a[Math.max(0,u-1)],p=a[Math.min(l-1,u+1)],_=p[0]-d[0],m=p[1]-d[1],g=Math.hypot(_,m)||1;_/=g,m/=g;let v=1;if(u&&u<l-1){let b=a[u],y=[b[0]-d[0],b[1]-d[1]],T=Math.hypot(...y)||1;v=Math.min(1.6,1/Math.max(.5,Math.abs((y[0]*_+y[1]*m)/T)))}for(let b of[-1,0,1]){let y=a[u][0]-m*b*e*v,T=a[u][1]+_*b*e*v;i.p.push(y,(o?o(c[u]/h):be(y,T))+r,T),i.a.push(b*e,c[u],e,Math.min(c[u],h-c[u])),i.b.push(n,s)}if(u){let b=f+(u-1)*3;for(let y of[0,1])i.i.push(b+y,b+y+1,b+y+3,b+y+1,b+y+4,b+y+3)}}}function IM(i,t,e,n,s,r){let o=i.p.length/3;i.p.push(t,be(t,e)+r,e),i.a.push(0,0,n,0),i.b.push(s,1);for(let a=0;a<12;a++){let l=a/12*6.2832,c=t+Math.cos(l)*n,h=e+Math.sin(l)*n;i.p.push(c,be(c,h)+r,h),i.a.push(0,0,n,0),i.b.push(s,1),i.i.push(o,o+1+(a+1)%12,o+1+a)}}function LM(){let i=new Map,t=(s,r)=>{let o=ao(s,r),a=o.j*bn+o.i;return i.has(a)||i.set(a,{p:[],a:[],b:[],i:[]}),i.get(a)},e=new qi,n=s=>s[0]>fe.x+3&&s[1]>fe.z+3&&s[0]<fe.x+bn*Ye-3&&s[1]<fe.z+ii*Ye-3;for(let[s,r,o,a,l,c,h,f]of Re.r){let u=[];for(let b=0;b<f.length;b+=2){let y=[f[b]/10,f[b+1]/10];n(y)&&u.push(y)}if(u.length<2||a===2)continue;let d=u[u.length>>1],p=t(...d),_=l?3:sf[s],m=s.replace("_link",""),g=rm[m]||1,v=.1+g*.014;if(sf[s]<2&&(c||s==="residential")&&m!=="trunk"&&!l&&da(p,u,r/2+1.7,5,m==="tertiary"||m==="secondary"||dn(f[0])<.22?2:1,.08),a===1){let b=u[0],y=u[u.length-1],T=be(...b),M=be(...y),x=Math.hypot(y[0]-b[0],y[1]-b[1]),S=k=>Math.max(T+(M-T)*k);da(p,u,r/2,_,o,.3,S);let L=-(y[1]-b[1])/x*r/2,A=(y[0]-b[0])/x*r/2;for(let k of[-1,1])for(let[V,R]of[[-.9,1.1]])e.quad([b[0]+L*k,T+V,b[1]+A*k],[y[0]+L*k,M+V,y[1]+A*k],[y[0]+L*k,M+R,y[1]+A*k],[b[0]+L*k,T+R,b[1]+A*k],xm,0,0,1,1,[9,0]);continue}if(da(p,u,r/2,_,o,v),_<3)for(let b of[u[0],u[u.length-1]])IM(p,...b,r/2,2,v-.012);rm[m]>4&&Mm.push(u)}for(let[s,,r]of Re.st){let o=[];for(let a=0;a<r.length;a+=2){let l=[r[a]/10,r[a+1]/10];n(l)&&o.push(l)}o.length>1&&da(t(...o[o.length>>1]),o,s==="river"?3.5:s==="canal"?1.6:.8,6,1,.07)}for(let[s,r]of i){let o=new Te;o.setAttribute("position",new $t(r.p,3)),o.setAttribute("ra",new $t(r.a,4)),o.setAttribute("rb",new $t(r.b,2)),o.setIndex(r.i),o.computeVertexNormals();let a=new ne(o,ym);a.receiveShadow=!0,Nn[s].group.add(a)}e.p.length&&sn.add(new ne(e.geo(),Ds))}var DM=(i,t)=>{let n=Re.geo.k,s=r=>6378137*Math.asinh(Math.tan(r*Math.PI/180));return[(i-Re.geo.lon)*Math.PI/180*6378137*n,-(s(t)-s(Re.geo.lat))*n]};function NM(){let i=[];for(let[e,,n]of Re.a){if(e!=="water"&&e!=="swimming_pool")continue;let s=[],r=1e9;for(let o=0;o<n.length;o+=2)s.push(new Et(n[o]/10,n[o+1]/10)),r=Math.min(r,be(n[o]/10,n[o+1]/10));for(let o of Ss.triangulateShape(s,[])){let a=o.map(c=>s[c]);(a[1].x-a[0].x)*(a[2].y-a[0].y)-(a[1].y-a[0].y)*(a[2].x-a[0].x)>0&&a.reverse();for(let c of a)i.push(c.x,Math.max(r,be(c.x,c.y))+.15,c.y)}}let t=new Te;t.setAttribute("position",new $t(i,3)),t.computeVertexNormals(),sn.add(new ne(t,new ko({color:4026758,specular:10070715,shininess:60,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6})))}function tr(i,t,e=0){i.index&&(i=i.toNonIndexed());let n=i.attributes.position.count,s=yn(t),r=new Float32Array(n*3),o=i.attributes.position;for(let a=0;a<n;a++){let l=.72+.38*Math.min(1,Math.max(0,(o.getY(a)-1)/5));r.set([s.r*l,s.g*l,s.b*l],a*3)}return i.setAttribute("color",new un(r,3)),i.deleteAttribute("uv"),i}function UM(){let i=(g,v,b,y,T=.85)=>{let M=new Xs(g,0);return M.scale(1,T,1),M.rotateY(v+y),M.translate(v,b,y),M},t=(g,v)=>{let b=new Cn(v*.7,v,g,4,1,!0);return b.translate(0,g/2,0),b},e=[];for(let g=0;g<8;g++){let v=new kn(.6,2.6);v.translate(0,1.3,0),v.rotateX(1.85),v.rotateY(g*.785),v.translate(0,7,0),e.push(tr(v,"#6f8246"))}let n=[js([tr(t(2,.2),"#6d5a43"),tr(i(2,0,3.3,0),"#64793f"),tr(i(1.4,1.1,2.9,.6),"#6c8347")]),js([tr(t(2,.2),"#6d5a43"),tr((()=>{let g=new Do(1.7,6.8,6);return g.translate(0,5,0),g})(),"#48613b")]),js([tr(t(7,.24),"#8b7657"),...e])],s=Vc(),r=ua(s),o=Gp(),a=new je({vertexColors:!0,side:nn}),l=cf(Re.t),c=Nn.map(()=>[[],[],[]]);for(let g=0;g<l.length;g+=4){let v=l[g]/4,b=l[g+1]/4,y=ao(v,b);c[y.j*bn+y.i][l[g+3]].push([v,b,l[g+2]/100])}nr.forEach((g,v)=>g.forEach(b=>{let y=Re.b[b];if(!/house|apt|pub/.test(y[0]))return;let T=y[4],M=y[0]==="house"?1:4;for(let x=0;x<M*2;x++){let S=(dn(b+x*7.1)*T.length/2|0)*2,L=(S+2)%T.length,A=dn(b*1.7+x),k=3.2+dn(b+x*3.3)*4,V=T[S]/10,R=T[S+1]/10,N=T[L]/10-V,U=T[L+1]/10-R,B=Math.hypot(N,U)||1,z=dn(b+x)<.5?-1:1,X=V+N*A+U/B*k*z,W=R+U*A-N/B*k*z,et=2.3;if(dn(b*2.3+x)<.3||fi(X,W)||fi(X+et,W)||fi(X-et,W)||fi(X,W+et)||fi(X,W-et)||!Ii.clear(X,W,.5))continue;let xt=dn(b*5.1+x);c[v][xt<.1?1:xt<.19?2:0].push([X,W,.62+dn(b+x*9)*.5])}}));let h=new Ee,f=new Ve,u=new F(0,1,0),d=new F,p=new F,_=new ee,m=(g,v,b)=>{let y=new jn(n[v],a,g.length);return g.forEach(([T,M,x],S)=>{let L=dn(T*.3+M);f.setFromAxisAngle(u,L*6.28),h.compose(d.set(T,be(T,M)-.1,M),f,p.set(x,x*(.85+L*.4),x)),y.setMatrixAt(S,h),y.setColorAt(S,_.setHSL(.2+L*.06,.12,.78+L*.18))}),y.computeBoundingSphere(),y.castShadow=b,y.matrixAutoUpdate=!1,y.userData=[[n[v],a],[o[v][1],r],[o[v][0],r]],y};Nn.forEach((g,v)=>{g.trees=new hn,sn.add(g.trees),c[v].forEach((b,y)=>{if(!b.length)return;b.sort((M,x)=>dn(M[0]+M[1]*.7)-dn(x[0]+x[1]*.7)),g.trees.add(m(b,y,!1));let T=new Map;for(let M of b){let x=df(M[0],M[1]);T.has(x)||T.set(x,[]),T.get(x).push(M)}for(let[M,x]of T){let S=m(x,y,!0);M.group.add(S),M.tr.push(S)}})})}var eh=[];function FM(){let i=new qi,t=yn("#cfc3a8"),e=yn("#7d8588"),n=yn("#3a4043"),s=yn("#a9412f");for(let[a,l,c]of Re.pt){let h=be(l,c);if(a==="street_lamp")i.box(l,h,c,.14,7,.14,0,e),i.box(l+.6,h+6.9,c,1.3,.12,.25,0,e);else if(a==="bus_stop"){let f=dn(l);i.box(l,h+2.4,c,3.6,.15,1.6,f,n),i.box(l-1.6,h,c,.1,2.4,.1,f,e),i.box(l+1.6,h,c,.1,2.4,.1,f,e)}else a==="traffic_signals"?(i.box(l+4,h,c,.16,4.2,.16,0,e),i.box(l+4,h+3.2,c,.4,1.1,.35,0,n)):a==="pylon"?(i.box(l,h,c,1.1,14,1.1,0,e),i.box(l,h+14,c,.7,.5,6.4,0,e)):a==="tower"?(i.box(l,h,c,1.6,22,1.6,0,e),i.box(l,h+18,c,9,.4,.4,.4,e)):a==="antenna"?i.box(l,h,c,.7,28,.7,0,s):a==="storage_tank"&&i.box(l,h,c,9,6,9,.3,jc)}for(let a of Re.pl)if(a[4]==="fuel"){let l=be(a[2],a[3]);i.box(a[2],l+5,a[3],16,.8,9,.15,jc);for(let c of[-5,5])i.box(a[2]+c,l,a[3],.5,5,.5,.15,e)}let r=Re.b.find(a=>a[6]===8923973);if(r){let a=r[4],l=[];for(let p=0;p<a.length;p+=2)l.push([a[p]/10,a[p+1]/10]);let c=l.reduce((p,_)=>p+_[0],0)/l.length,h=l.reduce((p,_)=>p+_[1],0)/l.length,f=be(c,h),u=[...l].sort((p,_)=>Math.hypot(_[0]-c,_[1]-h)-Math.hypot(p[0]-c,p[1]-h)),d=[];for(let p of u)d.length<2&&d.every(_=>Math.hypot(p[0]-_[0],p[1]-_[1])>40)&&d.push(p);for(let p of d)i.box(p[0]+(c-p[0])*.12,f-2,p[1]+(h-p[1])*.12,7.5,r[1]+7,7.5,0,t)}let o=new ne(i.geo(),Ds);o.castShadow=!0,sn.add(o);for(let a of Re.cb){let l=[];for(let u=0;u<a.length;u+=2){let d=a[u]/10,p=a[u+1]/10;l.push(new F(d,be(d,p)+(u&&u<a.length-2?14:5),p))}if(l.length<2)continue;let c=l[0],h=l[l.length-1],f=new F(h.z-c.z,0,c.x-h.x).normalize().multiplyScalar(2.8);for(let u of[-1,1]){let d=[];for(let m=1;m<l.length;m++)for(let g=0;g<=12;g++){let v=g/12,b=l[m-1].clone().lerp(l[m],v);b.y-=Math.sin(v*Math.PI)*l[m-1].distanceTo(l[m])*.018,b.addScaledVector(f,u),b.y=Math.max(b.y,be(b.x,b.z)+4),d.push(b)}sn.add(new Vs(new Te().setFromPoints(d),new bs({color:2238506})));let p=new Uo;for(let m=1;m<d.length;m++)d[m].distanceTo(d[m-1])>.01&&p.add(new Nr(d[m-1],d[m]));let _=p.getLength();for(let m=0;m<Math.max(2,_/160|0);m++){let g=new ne(new zn(1.7,2,1.7),new je({color:12075823}));sn.add(g),eh.push({c:g,cv:p,L:_,t:m/Math.max(2,_/160|0),s:u})}}}for(let a of Re.pw){let l=[];for(let c=0;c<a.length;c+=2){let h=a[c]/10,f=a[c+1]/10;Math.abs(h)<4600&&Math.abs(f)<4600&&l.push(new F(h,be(h,f)+18,f))}l.length>1&&sn.add(new Vs(new Te().setFromPoints(l),new bs({color:4870226,transparent:!0,opacity:.6})))}}function bm(i){for(let t of eh)i&&(t.t=(t.t+i*5/t.L*t.s+1)%1),t.cv.getPoint(Math.min(.9999,Math.max(1e-4,t.t)),t.c.position),t.c.position.y-=2.2}var OM={day:{el:44,az:215,sun:16774112,si:2.6,hc:14674677,gc:11576460,hi:2.15,top:4160703,bot:12835046,n:0,sc:16774368},dusk:{el:11,az:262,sun:16753500,si:2.7,hc:13223132,gc:10849656,hi:1.75,top:4612239,bot:15777164,n:.35,sc:16756838},night:{el:40,az:150,sun:10335456,si:.75,hc:7373997,gc:3817289,hi:.85,top:660006,bot:2437708,n:1,sc:9414352}},BM={day:[4.9,1.75,.74],dusk:[4.6,1.5,.86],night:[.95,.72,1.15]},fn,$u,zM=new qr(gn);function mf(){let i=di==="map",[t,e,n]=BM[nh];qe.map.value=i?1:0,ni.intensity=i?t:fn.si,$c.intensity=i?e:fn.hi,$c.groundColor.set(i&&nh!=="night"?9077880:fn.gc),gn.toneMapping=i?$o:Wn,gn.toneMappingExposure=n;let s=Zn==="drive";sn.fog.near=s?120:9e3,sn.fog.far=s?fn.n===1?5200:9500:34e3,Sn()}function kM(){let i=new Pr,t=new ne(new ci(40,32,20),uf),e=new ne(new Bi(39,24),new Rn({color:fn.n===1?723982:4867646}));e.rotation.x=-Math.PI/2,e.position.y=-1.2,i.add(t,e);let n=gn.toneMapping;gn.toneMapping=Wn;let s=$u;$u=zM.fromScene(i,.01,.1,100),gn.toneMapping=n,Ae.userData.env($u.texture),s?.dispose()}function rf(i){nh=i,fn=OM[i],ni.color.set(fn.sun),$c.color.set(fn.hc),qe.top.value.set(fn.top),qe.bot.value.set(fn.bot),qe.sunC.value.set(fn.sc),sn.fog.color.set(fn.bot),ef.night.value=fn.n;let t=fn.el*Math.PI/180,e=fn.az*Math.PI/180;fn.d=new F(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t)),qe.sunD.value.copy(fn.d),ro="",ya("time",i),mf(),kM(),Ae.userData.sunOn(fn.n===1?.16:.42),Sn()}var ro="",nh="day",HM=i=>Math.hypot(Math.max(0,Math.abs(ie.position.x-i.x)-Ye/2),Math.max(0,Math.abs(ie.position.z-i.z)-Ye/2),Math.max(0,ie.position.y-i.y-60)),GM=new F;function VM(){let i=Zn==="drive"?GM.set(Ae.position.x+Math.sin(ze)*42,0,Ae.position.z+Math.cos(ze)*42):va(),t=Zn==="drive"?88:Math.min(1500,Math.max(90,ie.position.distanceTo(i)*.9)),e=Math.pow(2,Math.ceil(Math.log2(t)*2)/2),n=e/6,s=[Math.round(i.x/n),Math.round(i.z/n),e|0].join();if(s===ro)return;ro=s;let r=ni.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=10,r.far=6e3,r.updateProjectionMatrix(),ni.target.position.set(Math.round(i.x/n)*n,be(i.x,i.z),Math.round(i.z/n)*n),ni.position.copy(ni.target.position).addScaledVector(fn.d,3e3),ni.shadow.normalBias=e/700,gn.shadowMap.needsUpdate=!0}var Ke=new Gc(ie,gn.domElement);Ke.enableDamping=!0;Ke.dampingFactor=.09;Ke.maxPolarAngle=1.5;Ke.minDistance=25;Ke.maxDistance=14e3;Ke.zoomToCursor=!0;Ke.addEventListener("change",()=>Sn(2));Ke.addEventListener("start",()=>{ei=null,oo()});var Zn="fly",ei=null,va=()=>Zn==="drive"?Ae.position:Ke.target;function Sa(i,t,e=260,n=32,s=null,r=1900){Zn==="drive"&&Ea("fly");let o=s===null?Math.atan2(ie.position.x-Ke.target.x,ie.position.z-Ke.target.z):s*Math.PI/180,a=n*Math.PI/180,l=new F(i,be(i,t)+5,t);ei={t0:performance.now(),ms:matchMedia("(prefers-reduced-motion: reduce)").matches?1:r,a:ie.position.clone(),b:l.clone().add(new F(Math.sin(o)*Math.cos(a),Math.sin(a),Math.cos(o)*Math.cos(a)).multiplyScalar(e)),c:Ke.target.clone(),d:l},Sn()}var Ae=$p(null),Be=0,ze=0,Qr=0,Ku=0,ju=0,Ii=null,Yn={};Ae.visible=!1;sn.add(Ae);var Yc=new Map;function WM(){for(let i of Re.cr){let t=Ii.road(i[0]/10,i[1]/10,i[2]/100);if(!t||t.s.w.k==="service"||t.d<.6||t.d>t.s.w.w/2)continue;let e=(t.s.w.w/2+.42)/t.d;i[0]=Math.round((t.px+(i[0]/10-t.px)*e)*10),i[1]=Math.round((t.pz+(i[1]/10-t.pz)*e)*10)}for(let[i,t,e]of Re.cr){let n=Math.floor(i/80)+","+Math.floor(t/80);Yc.has(n)||Yc.set(n,[]),Yc.get(n).push([i/10,t/10,e/100])}}function XM(i,t){let e=1e9,n=[i,t,0];for(let s of Mm)for(let r=1;r<s.length;r++){let[o,a]=s[r-1],[l,c]=s[r],h=l-o,f=c-a,u=h*h+f*f;if(!u)continue;let d=Math.max(0,Math.min(1,((i-o)*h+(t-a)*f)/u)),p=o+h*d,_=a+f*d,m=Math.hypot(p-i,_-t);m<e&&(e=m,n=[p,_,Math.atan2(h,f)])}return n}function Ea(i){if(i!==Zn){if(i==="drive"&&ah&&_f(!1),Zn=i,ya("nav",i),document.body.classList.toggle("drive",i==="drive"),document.body.classList.toggle("open",i!=="drive"&&innerWidth>=760),ba(),ei=null,oo(),i==="drive"){let[t,e,n]=XM(Ke.target.x,Ke.target.z),s=Ii.road(t,e,n);if(s&&!s.s.w.one){let r=Math.min(2,s.s.w.w*.2);t-=Math.cos(n)*r,e+=Math.sin(n)*r}Ae.position.set(t,be(t,e)+.2,e),ze=n,Be=0,Ae.visible=!0,Ke.enabled=!1,ie.position.set(t-Math.sin(n)*9,be(t,e)+4,e-Math.cos(n)*9),Qr=0,Ae.quaternion.setFromAxisAngle(of,n),Wt("#info").hidden=!0,gn.domElement.focus?.(),document.activeElement?.blur?.()}else Ae.visible=!1,Ke.enabled=!0,Ke.target.copy(Ae.position),ie.position.set(Ae.position.x-Math.sin(ze)*160,Ae.position.y+110,Ae.position.z-Math.cos(ze)*160);Ii.set(i==="drive"),mf(),ba(),ro="",Sn()}}var om=new F,of=new F(0,1,0),qM=new Ve,YM=new Ve;function ZM(i,t){let e=Ii.input,n=Math.max(Yn.ArrowUp||Yn.KeyW?1:0,e.gas,e.brake?0:e.y),s=Math.max(Yn.ArrowDown||Yn.KeyS?1:0,e.brake,e.gas?0:-e.y),r=Yn.Space?1:0,o=n-s,a=JM((Yn.ArrowLeft||Yn.KeyA?1:0)-(Yn.ArrowRight||Yn.KeyD?1:0)-e.x),l=Math.abs(Be),c=Math.sign(Be)||1,h=Be;Be+=o*(o*Be<0?13:o>0?6.2/(1+l/26):3.4)*i,o||(Be-=Math.sign(Be)*Math.min(l,(1.1+l*.05)*i)),r&&(Be-=Math.sign(Be)*Math.min(Math.abs(Be),11*i)),Be=Math.max(-6,Math.min(34,Be));let f=.58/(1+l*l*.022),u=a*f;if(Math.abs(a)<.05&&Be>1.5){let L=3+Be*.45,A=Ii.road(Ae.position.x+Math.sin(ze)*L,Ae.position.z+Math.cos(ze)*L,ze);if(A&&A.d<A.s.w.w/2+2.5&&A.s.w.k!=="service"){let k=Math.atan2(Math.sin(A.a-ze),Math.cos(A.a-ze)),V=A.s.w.one?0:Math.min(2,A.s.w.w*.2),R=Ae.position.x+Math.sin(ze)*L-A.px,N=Ae.position.z+Math.cos(ze)*L-A.pz,U=-Math.cos(A.a)*R+Math.sin(A.a)*N;Math.abs(k)<.75&&(u=Math.max(-f,Math.min(f,k*.5+(U-V)*1.1/L*.55)))}}Qr+=(u-Qr)*(1-Math.exp(-i*(a?7:5))),ze+=Be/2.66*Math.tan(Qr)*i;let d=Ae.position.x+Math.sin(ze)*Be*i,p=Ae.position.z+Math.cos(ze)*Be*i,_=c*2.1;(fi(d+Math.sin(ze)*_,p+Math.cos(ze)*_)||d<fe.x+20||p<fe.z+20||d>fe.x+bn*Ye-20||p>fe.z+ii*Ye-20)&&(Math.abs(Be)>4&&navigator.vibrate?.(40),Be=0,d=Ae.position.x,p=Ae.position.z);for(let L=-1;L<=1;L++)for(let A=-1;A<=1;A++)for(let[k,V,R]of Yc.get(Math.floor(d/8)+L+","+(Math.floor(p/8)+A))||[])if(!(Math.abs(k-d)>5.5||Math.abs(V-p)>5.5))for(let N of[-1.2,1.2])for(let U of[-1.2,1.2]){let B=d+Math.sin(ze)*N-k-Math.sin(R)*U,z=p+Math.cos(ze)*N-V-Math.cos(R)*U,X=Math.hypot(B,z)||1;X<1.82&&(d+=B/X*(1.82-X),p+=z/X*(1.82-X),Be*=Math.exp(-5*i))}Ae.position.x=d,Ae.position.z=p;let m=d,g=p;Ae.position.y=be(m,g)+.19,om.set(be(m-1.5,g)-be(m+1.5,g),3,be(m,g-1.5)-be(m,g+1.5)).normalize(),Ae.quaternion.copy(qM.setFromUnitVectors(of,om)).multiply(YM.setFromAxisAngle(of,ze));let v=(Be-h)/Math.max(i,.004);ju+=(Math.max(-.035,Math.min(.03,v*-.0032))-ju)*(1-Math.exp(-6*i)),Ku+=(Math.max(-.05,Math.min(.05,Be*Be*Math.tan(Qr)/2.66*.007))-Ku)*(1-Math.exp(-6*i)),Ae.userData.pose(i,Be,Qr,Ku,ju),Ae.userData.sun(fn.d),qe.brake.value=s>.05&&Be>.2||r?1:0,qe.hp.value.set(m,g,Math.sin(ze),Math.cos(ze)),qe.hy.value=Ae.position.y;let b=innerHeight>innerWidth,y=(b?8.4:6.9)+l*.055;for(;y>3&&fi(m-Math.sin(ze)*y,g-Math.cos(ze)*y);)y-=.6;let T=1-Math.exp(-(5+l*.25)*i),M=m-Math.sin(ze)*y,x=g-Math.cos(ze)*y;ie.position.x+=(M-ie.position.x)*T,ie.position.z+=(x-ie.position.z)*T,ie.position.y=Math.max(be(ie.position.x,ie.position.z)+1.3,ie.position.y+(Ae.position.y+2.55-ie.position.y)*T),ie.lookAt(m+Math.sin(ze)*5,Ae.position.y+(b?.9:1.35),g+Math.cos(ze)*5),Ii.step(i,Be,t),Sn(2);let S=Math.round(Math.abs(Be)*3.6);S!==am&&(Wt("#speed").textContent=am=S)}var am=0,JM=i=>Math.max(-1,Math.min(1,i));addEventListener("keydown",i=>{/INPUT|SELECT/.test(i.target.tagName)||(Yn[i.code]=1,Zn==="drive"&&/Arrow|Space/.test(i.code)&&i.preventDefault(),Sn())});addEventListener("keyup",i=>{Yn[i.code]=0});addEventListener("blur",()=>{for(let i in Yn)Yn[i]=0});var Sm=[...new Set(Re.pl.map(i=>i[1]))],er=new Set(Sm.filter(i=>i!=="אוכל"&&i!=="מבנים")),$M=Wt("#labels"),Is=null,ga=!0,KM={שכונות:5,"שירותי ציבור":4,"תיירות וטבע":4,קניות:2,תעשייה:3,חינוך:2,"פארקים וספורט":2},Pi=Re.pl.map(([i,t,e,n,s])=>({n:i,c:t,x:e,z:n,t:s,y:0,p:(KM[t]||1)+(/bus_station|townhall|mall|museum/.test(s)?4:0)}));function jM(){for(let t of Pi){let e=5;for(let s of vm)Math.hypot(s[0]-t.x,s[1]-t.z)<45&&(e=Math.max(e,s[2]-be(t.x,t.z)+3));t.y=be(t.x,t.z)+e;let n=t.e=document.createElement("button");n.className="lb",n.textContent=t.n,n.tabIndex=-1,n.onclick=()=>gf(t),$M.append(n)}let i=Wt("#cats");for(let t of Sm){let e=document.createElement("button");e.className="chip",e.append(t,Object.assign(document.createElement("i"),{textContent:Pi.filter(n=>n.c===t).length})),e.setAttribute("aria-pressed",er.has(t)),e.onclick=()=>{er.has(t)?er.delete(t):er.add(t),e.setAttribute("aria-pressed",er.has(t)),af(),Sn()},i.append(e)}af()}function gf(i){if(Zn==="drive"){Ii.setDest(i),document.body.classList.remove("open"),Wt("#q").blur();return}Is=i,Sa(i.x,i.z,i.c==="שכונות"?700:230),Wt("#info").hidden=!1,Wt("#info b").textContent=i.n,Wt("#info span").textContent=i.c,innerWidth<760&&document.body.classList.remove("open")}var Qu=i=>i.replace(/["'״׳\-־]/g,"").replace(/קריית/g,"קרית").toLowerCase();function af(){let i=Qu(Wt("#q").value.trim()),t=Wt("#list");t.textContent="";let e=Pi.filter(n=>i?Qu(n.n).includes(i):er.has(n.c)).sort((n,s)=>s.p-n.p||n.n.localeCompare(s.n,"he"));i&&(e=e.concat(Re.sr.filter(n=>Qu(n[0]).includes(i)).map(([n,s,r])=>({n,c:"רחוב",x:s,z:r}))));for(let n of e.slice(0,250)){let s=document.createElement("button");s.append(Object.assign(document.createElement("span"),{textContent:n.n}),Object.assign(document.createElement("small"),{textContent:n.c})),s.onclick=()=>gf(n);let r=document.createElement("li");r.append(s),t.append(r)}e.length||(t.innerHTML='<li class="none">לא נמצא מקום או רחוב בשם הזה במפה.</li>')}var ls=new F,tf=[];function QM(){tf.length=0;let i=innerWidth,t=innerHeight,e=[],n=Tm+26;if(Zn==="drive"){for(let r of Pi)r.s&&(r.e.style.display="none",r.s=r.v=!1);Ii.drawPins(ga,n);return}if(ga)for(let r of Pi){if(r.v=!1,!er.has(r.c)&&r!==Is)continue;ls.set(r.x,r.y,r.z);let o=ls.distanceTo(ie.position);o>1500+r.p*900&&r!==Is||(ls.project(ie),!(ls.z>1||Math.abs(ls.x)>1||Math.abs(ls.y)>1||(1-ls.y)*t/2<n)&&e.push([r===Is?1e9:r.p*1e3-o,r,(ls.x+1)*i/2,(1-ls.y)*t/2]))}else for(let r of Pi)r.v=!1;e.sort((r,o)=>o[0]-r[0]);let s=0;for(let[,r,o,a]of e){if(s>45)break;let l=r.n.length*3.6+12;tf.some(c=>Math.abs(c[0]-o)<c[2]+l&&Math.abs(c[1]-a)<25)||(tf.push([o,a,l]),s++,r.v=!0,r.e.style.transform=`translate(${o.toFixed(1)}px,${a.toFixed(1)}px) translate(-50%,-100%)`,r.e.classList.toggle("on",r===Is))}for(let r of Pi)r.s!==r.v&&(r.e.style.display=r.v?"block":"none",r.s=r.v)}var ah=!1,fs=null,Xc=new qs,Ls=new Co(new Te,new bs({color:16734774,depthTest:!1}));Ls.visible=!1;Ls.frustumCulled=!1;sn.add(Ls);function t1(i){let t=i[4],e=[],n=1e9,s=-1e9;for(let a=0;a<t.length;a+=2){let l=be(t[a]/10,t[a+1]/10);n=Math.min(n,l),s=Math.max(s,l)}let r=(n+s)/2,o=r+th(i)+.8;for(let a=0;a<t.length;a+=2){let l=(a+2)%t.length,c=[t[a]/10,t[a+1]/10],h=[t[l]/10,t[l+1]/10];for(let f of[r,o])e.push(c[0],f,c[1],h[0],f,h[1]);e.push(c[0],r,c[1],c[0],o,c[1])}Ls.geometry.dispose(),Ls.geometry=new Te,Ls.geometry.setAttribute("position",new $t(e,3)),Ls.visible=!0,Sn()}function wa(){let i=fs===null?null:Re.b[fs];Wt("#ed-pick").hidden=!!i,Wt("#ed-row").hidden=!i;let t=Object.keys(Gn).length;if(Wt("#ed-n").textContent=t?`${t===1?"תיקון אחד שמור":t+" תיקונים שמורים"} בדפדפן`:"עוד אין תיקונים",Wt("#ed-save").disabled=Wt("#ed-reset").disabled=!t,i){Wt("#fl").textContent=Gn[Yi(i)]||Qc(i),Wt("#ed-src").textContent=Gn[Yi(i)]?"תוקן על ידך":["הערכה","גובה ידוע מהמפה","לפי בניין זהה בעיר"][i[2]];let e=Em().length,n=Wt("#ed-all");n.hidden=!Xi&&!e,n.textContent=Xi?`ביטול השינוי ב־${Xi.length} הבניינים`:e===1?"להחיל גם על בניין דומה בסביבה":`להחיל גם על ${e} בניינים דומים בסביבה`,t1(i)}else Ls.visible=!1,Sn()}function xf(i){Xi=null;let t=Re.b[fs];i=Math.max(1,Math.min(25,i)),i===Qc(t)?delete Gn[Yi(t)]:Gn[Yi(t)]=i,ih(),oh(ao(t[4][0]/10,t[4][1]/10).bm&&Nn.find(e=>nr[e.id].includes(fs))),ro="",wa()}var lm=i=>{let t=i[4],e=0;for(let n=0,s=t.length-2;n<t.length;s=n,n+=2)e+=t[s]*t[n+1]-t[n]*t[s+1];return Math.abs(e)/200},cm=i=>{let t=i[4],e=0,n=0;for(let s=0;s<t.length;s+=2)e+=t[s],n+=t[s+1];return[e/t.length/5,n/t.length/5]},Xi=null;function Em(){let i=Re.b[fs],t=lm(i),[e,n]=cm(i),s=Gn[Yi(i)]||Qc(i),r=[];for(let o of nr)for(let a of o){let l=Re.b[a];if(a===fs||l[2]||l[0]!==i[0]||Gn[Yi(l)]||Qc(l)===s)continue;let c=lm(l),[h,f]=cm(l);c>t*.7&&c<t*1.4&&Math.hypot(h-e,f-n)<250&&r.push(a)}return r}function hm(i){let t=new Set(i);Nn.forEach(e=>{nr[e.id].some(n=>t.has(n))&&oh(e)}),ro=""}function ih(){try{localStorage.setItem("ks-floors",JSON.stringify(Gn))}catch{Ma("הדפדפן לא מאפשר לשמור תיקונים. אפשר להעתיק אותם.")}}function _f(i){ah=i,i&&(Ea("fly"),oo(),Wt("#info").hidden=!0,Is=null),fs=null,Wt("#edit").setAttribute("aria-pressed",i),Wt("#editor").hidden=!i,wa()}var Zc=null;gn.domElement.addEventListener("pointerdown",i=>{Zc=[i.clientX,i.clientY]});gn.domElement.addEventListener("pointerup",i=>{if(!ah||!Zc||Math.hypot(i.clientX-Zc[0],i.clientY-Zc[1])>6)return;Xc.setFromCamera(new Et(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),ie),Xc.far=6e3;let t=Xc.intersectObjects(Nn.flatMap(s=>s.bm||[]),!1)[0];if(!t)return;let e=Xc.ray.direction,n=-1;for(let s of[.05,.3,.7,1.2])if((n=fi(t.point.x+e.x*s,t.point.z+e.z*s,!0))>=0)break;n>=0&&(fs=n,Xi=null,wa())});Wt("#edit").onclick=()=>_f(!ah);Wt("#ed-x").onclick=()=>_f(!1);Wt("#up").onclick=()=>xf(+Wt("#fl").textContent+1);Wt("#dn").onclick=()=>xf(+Wt("#fl").textContent-1);Wt("#ed-all").onclick=()=>{if(Xi){let i=Xi;Xi=null;for(let t of i)delete Gn[Yi(Re.b[t])];ih(),hm(i)}else{let i=Em(),t=+Wt("#fl").textContent;for(let e of i)Gn[Yi(Re.b[e])]=t;ih(),hm(i),Xi=i}wa()};Wt("#ed-reset").onclick=()=>{let i=Wt("#ed-reset");if(!i.dataset.sure){i.dataset.sure=1,i.textContent="למחוק הכול? לחצו שוב",setTimeout(()=>{delete i.dataset.sure,i.textContent="מחיקת הכול"},4e3);return}Gn={},Xi=null,ih(),Nn.forEach(t=>oh(t)),wa()};Wt("#ed-save").onclick=async()=>{try{await navigator.clipboard.writeText("תיקוני גובה לקריית שמונה: "+JSON.stringify(Gn)),Ma("התיקונים הועתקו. אפשר להדביק אותם בשיחה עם Claude.")}catch{Ma("הדפדפן לא אפשר להעתיק.")}};var io=null,oo=()=>{io&&(clearTimeout(io),io=null,Wt("#tour").setAttribute("aria-pressed",!1),Wt("#tour").textContent="סיור אוטומטי")};function e1(){if(io)return oo();Ea("fly");let t=[/תחנה מרכזית/,/עיריית/,/היכל התרבות/,/טגארט/,/שוק עירוני/,/הזהב/,/דנציגר/,/ביג/,/רכבל|מצוק רמים-אתר/,/אזור תעשיה צפוני/,/אצטדיון/,/לתולדות העיר/,/מוזיאון תל חי/,/האריה השואג/].map(s=>Pi.find(r=>s.test(r.n))).filter(Boolean),e=0;Wt("#tour").setAttribute("aria-pressed",!0),Wt("#tour").textContent="עצירת הסיור";let n=()=>{if(e>=t.length)return oo();let s=t[e++];Is=s,Wt("#info").hidden=!1,Wt("#info b").textContent=s.n,Wt("#info span").textContent=s.c,Sa(s.x,s.z,290,30,20+e*47,3600),io=setTimeout(n,6800)};io=1,n()}function ya(i,t){document.querySelectorAll(`[data-${i}]`).forEach(e=>e.setAttribute("aria-pressed",e.dataset[i]===t))}var um;function Ma(i){let t=Wt("#note");t.textContent=i,t.hidden=!1,clearTimeout(um),um=setTimeout(()=>t.hidden=!0,7e3)}document.querySelectorAll("[data-time]").forEach(i=>i.onclick=()=>rf(i.dataset.time));document.querySelectorAll("[data-nav]").forEach(i=>i.onclick=()=>Ea(i.dataset.nav));document.querySelectorAll("[data-ground]").forEach(i=>i.onclick=()=>{di=i.dataset.ground,ya("ground",di),Wt("#esri").hidden=di!=="sat"||pf;for(let t of Nn)t.retry=0;mf()});Wt("#q").oninput=af;Wt("#tour").onclick=e1;Wt("#lbl").onclick=i=>{ga=!ga,i.currentTarget.setAttribute("aria-pressed",ga),Sn()};Wt("#home").onclick=()=>{oo(),wm(1800)};Wt("#x").onclick=()=>{Is=null,Wt("#info").hidden=!0,Sn()};Wt("#menu").onclick=()=>{let i=document.body.classList.toggle("open");Wt("#menu").setAttribute("aria-expanded",i)};Wt("#about").onclick=()=>Wt("#dlg").showModal();Wt("#north").onclick=()=>{if(Zn==="fly"){let i=ie.position.distanceTo(Ke.target);Sa(Ke.target.x,Ke.target.z,i,45,0,700)}};var wm=i=>Sa(-600,-100,3300,27,118,i),Tm=100;function ba(){Tm=Wt("#bar").getBoundingClientRect().bottom,gn.setSize(innerWidth,innerHeight),ie.aspect=innerWidth/innerHeight,ie.fov=Zn==="drive"?innerHeight>innerWidth?66:55:50;let i=innerWidth>=760&&document.body.classList.contains("open")?166:0;i?ie.setViewOffset(innerWidth,innerHeight,i,0,innerWidth,innerHeight):ie.clearViewOffset(),ie.updateProjectionMatrix(),Sn()}addEventListener("resize",ba);var fm=0,dm=0,lf={frames:0,ms:0};function Am(i){requestAnimationFrame(Am),Rm(i)}function Rm(i){let t=Math.min(.05,(i-fm)/1e3||.016);if(fm=i,ei){let a=Math.min(1,(i-ei.t0)/ei.ms),l=a<.5?4*a**3:1-(-2*a+2)**3/2;ie.position.lerpVectors(ei.a,ei.b,l),Ke.target.lerpVectors(ei.c,ei.d,l),ie.position.y+=Math.sin(l*Math.PI)*Math.min(500,ei.a.distanceTo(ei.b)*.12),a>=1&&(ei=null),Sn()}if(Zn==="drive")ZM(t,i);else{let a=be(ie.position.x,ie.position.z)+4;Ke.update(),ie.position.y<a&&(ie.position.y=a)}if(i-dm>180&&(dm=i,vM()),eh.length&&ie.position.distanceTo(eh[0].c.position)<2600&&(bm(t),Sn(1)),Kc<=0)return;Kc--;let n=ie.position.y-be(ie.position.x,ie.position.z);ie.near=Math.max(.6,Math.min(30,n*.06)),ie.updateProjectionMatrix(),ff.position.copy(ie.position),uf.uniforms.tm.value=i/1e3;let s=(Zn==="drive"?.5:1)*(eo?.65:1),r=ie.position;for(let a of Nn){let l=HM(a),c=Math.hypot(r.x-a.x,r.z-a.z,r.y-a.y);a.cellTrees=l<900*s,a.trees.visible=!a.cellTrees&&c<7e3*s;let h=c<2600*s?.5:.22;for(let f of a.trees.children)f.count=Math.ceil(f.instanceMatrix.count*h);for(let[f,u]of a.near)f.visible=l<u*s;for(let f of a.lit)f.visible=f.visible&&fn.n>.2}for(let a of xa){let l=Math.hypot(Math.max(0,Math.abs(r.x-a.x)-so/2),Math.max(0,Math.abs(r.z-a.z)-so/2),Math.max(0,r.y-a.y-30)),c=ao(a.x,a.z).cellTrees;if(a.group.visible=l<2400,!a.group.visible)continue;let h=l<450*s?1:l<900*s?.65:.45,f=l<24?2:l<(eo?170:330)?1:0;for(let u of a.tr){u.visible=c,u.count=Math.ceil(u.instanceMatrix.count*h);let d=u.userData[f];u.geometry!==d[0]&&(u.geometry=d[0],u.material=d[1])}for(let[u,d]of a.near)u.visible=l<d*s}VM();let o=performance.now();gn.render(sn,ie),lf.ms=performance.now()-o,lf.frames++,QM(),Wt("#north i").style.transform=`rotate(${Math.atan2(ie.position.x-va().x,ie.position.z-va().z)}rad)`}var n1=Promise.race([rh(mm(15,fe.tx+4,fe.ty+4),!0).then(()=>!0,()=>!1),new Promise(i=>setTimeout(i,6e3,!1))]),Jc=self.claude?.hot,i1=new Promise(i=>{Jc?.ready?Jc.ready(t=>i(t||{})):i(Jc?.data||{}),setTimeout(i,1500,{})});(async()=>{let i=async e=>{Wt("#load span").textContent=e,await new Promise(n=>setTimeout(n,20))};await i("פורש את השטח"),hs=await rh(Re.s2),gM(),await pM(),await i("סולל רחובות"),LM(),NM(),await i("מקים מבנים"),SM(),Ii=Qp({D:Re,G:fe,CS:Ye,NX:bn,NY:ii,ground:be,hit:fi,cells:ma,scene:sn,camera:ie,car:Ae,places:Pi,ribbon:da,wake:Sn,note:Ma,KIND:sf,hs:dn,heightOf:th,small:eo,wallM:Ds,Buf:qi,C:yn,parkedGeo:Yu(),trafficMat:Zu(!0)}),await i("שותל עצים"),UM(),FM(),Wp({Buf:qi,C:yn,ground:be,scene:sn,wallM:Ds,geo:DM,U:ef}),await i("מסדר רחובות"),WM(),Xp({D:Re,Buf:qi,C:yn,ground:be,chunks:Nn,chunkOf:ao,cells:xa,cellOf:df,wallM:Ds,U:ef,hs:dn,parkedGeo:Yu(),parkedMat:Zu(!1)}),bm(0),jM(),Wt("#dest").onclick=()=>{document.body.classList.add("open"),Wt("#q").focus()},Wt("#more").onclick=e=>e.currentTarget.setAttribute("aria-expanded",document.body.classList.toggle("more")),Wt("#p-x").onclick=()=>document.body.classList.remove("open"),Wt("#stats").textContent=`${_m.toLocaleString("he")} מבנים, ${Re.sr.length} רחובות ו־${Pi.length} מקומות`,Wt("#date").textContent=Re.date.slice(0,10).split("-").reverse().join("."),await n1||(pf=!0,di="map",Wt("#esri").hidden=!0,Wt("[data-ground=sat]").textContent="צילום כללי",Wt("#nosat").hidden=!1);let t=await i1;(t.mode==="sat"||t.mode==="map")&&(di=t.mode),rf(t.time||"day"),ya("nav","fly"),ya("ground",di),ba(),Ke.target.set(-600,100,-100),ie.position.set(3500,2600,1500),t.cam?(ie.position.fromArray(t.cam),Ke.target.fromArray(t.at),Sn()):wm(1),innerWidth>=760&&document.body.classList.add("open"),ba(),Jc?.snapshot?.(()=>({cam:ie.position.toArray(),at:va().toArray(),time:nh,mode:di})),Wt("#load").remove(),requestAnimationFrame(Am),window.KSV={D:Re,get drv(){return Ii},put(e,n,s){Ae.position.x=e,Ae.position.z=n,s!==void 0&&(ze=s),Be=0},get head(){return ze},get spd(){return Be},setFloors:xf,get cur(){return fs},heightOf:th,camera:ie,ctl:Ke,renderer:gn,chunks:Nn,goTo:Sa,setNav:Ea,setTime:rf,tick:Rm,stat:lf,car:Ae,keys:Yn,places:Pi,pick:gf,ground:be,hit:fi,get jobs(){return _a},get fails(){return gm}}})().catch(i=>{console.error(i),Wt("#load span").textContent="ההדמיה לא נטענה: "+i.message})});s1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
