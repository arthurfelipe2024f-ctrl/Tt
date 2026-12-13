(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const uo="187",uh=0,jo=1,fh=2,da=1,fc=2,xs=3,An=0,hi=1,Be=2,En=0,_s=1,jn=2,tl=3,el=4,ph=5,Kn=100,mh=101,gh=102,xh=103,vh=104,_h=200,Mh=201,yh=202,Sh=203,pc=204,mc=205,bh=206,wh=207,Eh=208,Th=209,Ah=210,Rh=211,Ch=212,Ph=213,Lh=214,Sr=0,br=1,wr=2,ys=3,Er=4,Tr=5,Ar=6,Rr=7,gc=0,Ih=1,Dh=2,Ki=0,fo=1,po=2,mo=3,Ia=4,go=5,xo=6,vo=7,xc=300,ts=301,Ss=302,ka=303,Ga=304,pn=1e3,Yi=1001,Cr=1002,ti=1003,Nh=1004,Is=1005,di=1006,Ha=1007,dn=1008,vi=1009,vc=1010,_c=1011,bs=1012,_o=1013,Oi=1014,Ci=1015,fi=1016,Mo=1017,yo=1018,es=1020,Mc=35902,yc=35899,Sc=1021,bc=1022,Ui=1023,mn=1026,un=1027,So=1028,bo=1029,Rn=1030,wo=1031,Eo=1033,ua=33776,fa=33777,pa=33778,ma=33779,Pr=35840,Lr=35841,Ir=35842,Dr=35843,Nr=36196,Ur=37492,Or=37496,Fr=37488,zr=37489,_a=37490,Br=37491,kr=37808,Gr=37809,Hr=37810,Vr=37811,Wr=37812,Xr=37813,qr=37814,Yr=37815,$r=37816,Kr=37817,Zr=37818,Jr=37819,Qr=37820,jr=37821,to=36492,eo=36494,io=36495,no=36283,so=36284,Ma=36285,ao=36286,Uh=3200,ro=0,Oh=1,cn="",Oe="srgb",ya="srgb-linear",Sa="linear",Me="srgb",Va=7680,Fh=519,zh=512,Bh=513,kh=514,wc=515,Gh=516,Hh=517,Ec=518,Tc=519,Vh=35044,il="300 es",Pi=2e3,ws=2001;function Wh(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function ba(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Xh(){const a=ba("canvas");return a.style.display="block",a}const nl={};function sl(...a){const t="THREE."+a.shift();console.log(t,...a)}function Ac(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Yt(...a){a=Ac(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function ve(...a){a=Ac(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function Zn(...a){const t=a.join(" ");t in nl||(nl[t]=!0,Yt(...a))}function qh(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Yh={[Sr]:Sr,[wr]:Ar,[Er]:Er,[ys]:Tr,[br]:br,[Ar]:wr,[Rr]:Rr,[Tr]:ys};class Pn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wa=Math.PI/180,wa=180/Math.PI;function As(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[a&255]+si[a>>8&255]+si[a>>16&255]+si[a>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function re(a,t,e){return Math.max(t,Math.min(e,a))}function $h(a,t){return(a%t+t)%t}function Xa(a,t,e){return(1-e)*a+e*t}function Kh(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function To(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(a,t){if(t.constructor===Float32Array)return a;const e=To(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/e,-1)}function Jh(a,t){if(t.constructor===Float32Array)return a;const e=To(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*e)}const zo=class zo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zo.prototype.isVector2=!0;let Vt=zo;class Ln{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[r+0],p=s[r+1],g=s[r+2],_=s[r+3];if(u!==_||l!==d||c!==p||h!==g){let f=l*d+c*p+h*g+u*_;f<0&&(d=-d,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){const M=Math.acos(f),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+d*o,c=c*m+p*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+p*o,h=h*m+g*o,u=u*m+_*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[r],d=s[r+1],p=s[r+2],g=s[r+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(r-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-s*l,this._y=n*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bo=class Bo{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+l*c+r*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bo.prototype.isVector3=!0;let B=Bo;const qa=new B,al=new Ln,ko=class ko{constructor(t,e,i,n,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c)}set(t,e,i,n,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=n[0],f=n[3],m=n[6],M=n[1],E=n[4],S=n[7],w=n[2],T=n[5],x=n[8];return s[0]=r*_+o*M+l*w,s[3]=r*f+o*E+l*T,s[6]=r*m+o*S+l*x,s[1]=c*_+h*M+u*w,s[4]=c*f+h*E+u*T,s[7]=c*m+h*S+u*x,s[2]=d*_+p*M+g*w,s[5]=d*f+p*E+g*T,s[8]=d*m+p*S+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*s*h+i*o*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*s,p=c*s-r*l,g=e*u+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*r)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*s-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ko.prototype.isMatrix3=!0;let Zt=ko;const Ya=new Zt,rl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qh(){const a={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Me&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(n.r=Jn(n.r),n.g=Jn(n.g),n.b=Jn(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===cn?Sa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[ya]:{primaries:t,whitePoint:i,transfer:Sa,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),a}const he=Qh();function Zi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Jn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Un;class jh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Un===void 0&&(Un=ba("canvas")),Un.width=t.width,Un.height=t.height;const n=Un.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Un}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ba("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Zi(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let td=0;class Ao{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push($a(n[r].image)):s.push($a(n[r]))}else s=$a(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function $a(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?jh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let ed=0;const Ka=new B;class ri extends Pn{constructor(t=ri.DEFAULT_IMAGE,e=ri.DEFAULT_MAPPING,i=Yi,n=Yi,s=di,r=dn,o=Ui,l=vi,c=ri.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=As(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=xc;ri.DEFAULT_ANISOTROPY=1;const Go=class Go{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,S=(p+1)/2,w=(m+1)/2,T=(h+d)/4,x=(u+_)/4,v=(g+f)/4;return E>S&&E>w?E<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(E),n=T/i,s=x/i):S>w?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=T/n,s=v/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=x/s,n=v/s),this.set(i,n,s,e),this}let M=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Go.prototype.isVector4=!0;let Ue=Go;class id extends Pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ri({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends id{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rc extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nd extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ti,this.minFilter=ti,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const La=class La{constructor(t,e,i,n,s,r,o,l,c,h,u,d,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c,h,u,d,p,g,_,f)}set(t,e,i,n,s,r,o,l,c,h,u,d,p,g,_,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new La().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/On.setFromMatrixColumn(t,0).length(),s=1/On.setFromMatrixColumn(t,1).length(),r=1/On.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,p=r*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-r*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*h,e[9]=_-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=r*l,p=r*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=r*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,ad)}lookAt(t,e,i){const n=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),tn.crossVectors(i,mi),tn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),tn.crossVectors(i,mi)),tn.normalize(),Ds.crossVectors(mi,tn),n[0]=tn.x,n[4]=Ds.x,n[8]=mi.x,n[1]=tn.y,n[5]=Ds.y,n[9]=mi.y,n[2]=tn.z,n[6]=Ds.z,n[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],f=i[10],m=i[14],M=i[3],E=i[7],S=i[11],w=i[15],T=n[0],x=n[4],v=n[8],L=n[12],A=n[1],I=n[5],N=n[9],k=n[13],C=n[2],O=n[6],Z=n[10],H=n[14],V=n[3],G=n[7],Y=n[11],X=n[15];return s[0]=r*T+o*A+l*C+c*V,s[4]=r*x+o*I+l*O+c*G,s[8]=r*v+o*N+l*Z+c*Y,s[12]=r*L+o*k+l*H+c*X,s[1]=h*T+u*A+d*C+p*V,s[5]=h*x+u*I+d*O+p*G,s[9]=h*v+u*N+d*Z+p*Y,s[13]=h*L+u*k+d*H+p*X,s[2]=g*T+_*A+f*C+m*V,s[6]=g*x+_*I+f*O+m*G,s[10]=g*v+_*N+f*Z+m*Y,s[14]=g*L+_*k+f*H+m*X,s[3]=M*T+E*A+S*C+w*V,s[7]=M*x+E*I+S*O+w*G,s[11]=M*v+E*N+S*Z+w*Y,s[15]=M*L+E*k+S*H+w*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],f=t[11],m=t[15],M=l*p-c*d,E=o*p-c*u,S=o*d-l*u,w=r*p-c*h,T=r*d-l*h,x=r*u-o*h;return e*(_*M-f*E+m*S)-i*(g*M-f*w+m*T)+n*(g*E-_*w+m*x)-s*(g*S-_*T+f*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-i*(s*h-o*l)+n*(s*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],f=t[14],m=t[15],M=e*o-i*r,E=e*l-n*r,S=e*c-s*r,w=i*l-n*o,T=i*c-s*o,x=n*c-s*l,v=h*_-u*g,L=h*f-d*g,A=h*m-p*g,I=u*f-d*_,N=u*m-p*_,k=d*m-p*f,C=M*k-E*N+S*I+w*A-T*L+x*v;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/C;return t[0]=(o*k-l*N+c*I)*O,t[1]=(n*N-i*k-s*I)*O,t[2]=(_*x-f*T+m*w)*O,t[3]=(d*T-u*x-p*w)*O,t[4]=(l*A-r*k-c*L)*O,t[5]=(e*k-n*A+s*L)*O,t[6]=(f*S-g*x-m*E)*O,t[7]=(h*x-d*S+p*E)*O,t[8]=(r*N-o*A+c*v)*O,t[9]=(i*A-e*N-s*v)*O,t[10]=(g*T-_*S+m*M)*O,t[11]=(u*S-h*T-p*M)*O,t[12]=(o*L-r*I-l*v)*O,t[13]=(e*I-i*L+n*v)*O,t[14]=(_*E-g*w-f*M)*O,t[15]=(h*w-u*E+d*M)*O,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,u=o+o,d=s*c,p=s*h,g=s*u,_=r*h,f=r*u,m=o*u,M=l*c,E=l*h,S=l*u,w=i.x,T=i.y,x=i.z;return n[0]=(1-(_+m))*w,n[1]=(p+S)*w,n[2]=(g-E)*w,n[3]=0,n[4]=(p-S)*T,n[5]=(1-(d+m))*T,n[6]=(f+M)*T,n[7]=0,n[8]=(g+E)*x,n[9]=(f-M)*x,n[10]=(1-(d+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=On.set(n[0],n[1],n[2]).length();const o=On.set(n[4],n[5],n[6]).length(),l=On.set(n[8],n[9],n[10]).length();s<0&&(r=-r),Ei.copy(this);const c=1/r,h=1/o,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,r,o=Pi,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n);let g,_;if(l)g=s/(r-s),_=r*s/(r-s);else if(o===Pi)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===ws)g=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Pi,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n);let g,_;if(l)g=1/(r-s),_=r/(r-s);else if(o===Pi)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===ws)g=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};La.prototype.isMatrix4=!0;let ge=La;const On=new B,Ei=new ge,sd=new B(0,0,0),ad=new B(1,1,1),tn=new B,Ds=new B,mi=new B,ll=new ge,cl=new Ln;class gn{constructor(t=0,e=0,i=0,n=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ll.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ll,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Cc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rd=0;const hl=new B,Fn=new Ln,Bi=new ge,Ns=new B,cs=new B,od=new B,ld=new Ln,dl=new B(1,0,0),ul=new B(0,1,0),fl=new B(0,0,1),pl={type:"added"},cd={type:"removed"},zn={type:"childadded",child:null},Za={type:"childremoved",child:null};class Fe extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new B,e=new gn,i=new Ln,n=new B(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(t,e){return Fn.setFromAxisAngle(t,e),this.quaternion.premultiply(Fn),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(ul,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(ul,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ns.copy(t):Ns.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(cs,Ns,this.up):Bi.lookAt(Ns,cs,this.up),this.quaternion.setFromRotationMatrix(Bi),n&&(Bi.extractRotation(n.matrixWorld),Fn.setFromRotationMatrix(Bi),this.quaternion.premultiply(Fn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pl),zn.child=t,this.dispatchEvent(zn),zn.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pl),zn.child=t,this.dispatchEvent(zn),zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Fe.DEFAULT_UP=new B(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ee extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hd={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,i),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ee;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Qa(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=$h(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Qa(r,s,t+1/3),this.g=Qa(r,s,t),this.b=Qa(r,s,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const i=Pc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return he.workingToColorSpace(ai.copy(this),t),Math.round(re(ai.r*255,0,255))*65536+Math.round(re(ai.g*255,0,255))*256+Math.round(re(ai.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(ai.copy(this),e);const i=ai.r,n=ai.g,s=ai.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Oe){he.workingToColorSpace(ai.copy(this),t);const e=ai.r,i=ai.g,n=ai.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(en),this.setHSL(en.h+t,en.s+e,en.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(en),t.getHSL(Us);const i=Xa(en.h,Us.h,e),n=Xa(en.s,Us.s,e),s=Xa(en.l,Us.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ai=new wt;wt.NAMES=Pc;class Ro{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new Ro(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dd extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ti=new B,ki=new B,ja=new B,Gi=new B,Bn=new B,kn=new B,ml=new B,tr=new B,er=new B,ir=new B,nr=new Ue,sr=new Ue,ar=new Ue;class Ri{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ti.subVectors(n,e),ki.subVectors(i,e),ja.subVectors(t,e);const r=Ti.dot(Ti),o=Ti.dot(ki),l=Ti.dot(ja),c=ki.dot(ki),h=ki.dot(ja),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(r*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(r,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return nr.setScalar(0),sr.setScalar(0),ar.setScalar(0),nr.fromBufferAttribute(t,e),sr.fromBufferAttribute(t,i),ar.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(nr,s.x),r.addScaledVector(sr,s.y),r.addScaledVector(ar,s.z),r}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),ki.subVectors(t,e),Ti.cross(ki).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),Ti.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Ri.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;Bn.subVectors(n,i),kn.subVectors(s,i),tr.subVectors(t,i);const l=Bn.dot(tr),c=kn.dot(tr);if(l<=0&&c<=0)return e.copy(i);er.subVectors(t,n);const h=Bn.dot(er),u=kn.dot(er);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(Bn,r);ir.subVectors(t,s);const p=Bn.dot(ir),g=kn.dot(ir);if(g>=0&&p<=g)return e.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(kn,o);const f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return ml.subVectors(s,n),o=(u-h)/(u-h+(p-g)),e.copy(n).addScaledVector(ml,o);const m=1/(f+_+d);return r=_*m,o=d*m,e.copy(i).addScaledVector(Bn,r).addScaledVector(kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class In{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ai):Ai.fromBufferAttribute(s,r),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Os.copy(i.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Fs.subVectors(this.max,hs),Gn.subVectors(t.a,hs),Hn.subVectors(t.b,hs),Vn.subVectors(t.c,hs),nn.subVectors(Hn,Gn),sn.subVectors(Vn,Hn),Mn.subVectors(Gn,Vn);let e=[0,-nn.z,nn.y,0,-sn.z,sn.y,0,-Mn.z,Mn.y,nn.z,0,-nn.x,sn.z,0,-sn.x,Mn.z,0,-Mn.x,-nn.y,nn.x,0,-sn.y,sn.x,0,-Mn.y,Mn.x,0];return!rr(e,Gn,Hn,Vn,Fs)||(e=[1,0,0,0,1,0,0,0,1],!rr(e,Gn,Hn,Vn,Fs))?!1:(zs.crossVectors(nn,sn),e=[zs.x,zs.y,zs.z],rr(e,Gn,Hn,Vn,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hi=[new B,new B,new B,new B,new B,new B,new B,new B],Ai=new B,Os=new In,Gn=new B,Hn=new B,Vn=new B,nn=new B,sn=new B,Mn=new B,hs=new B,Fs=new B,zs=new B,yn=new B;function rr(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){yn.fromArray(a,s);const o=n.x*Math.abs(yn.x)+n.y*Math.abs(yn.y)+n.z*Math.abs(yn.z),l=t.dot(yn),c=e.dot(yn),h=i.dot(yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ge=new B,Bs=new Vt;let ud=0;class Ce extends Pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vh,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?To(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.array)}}class Lc extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ic extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ye extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}}const fd=new In,ds=new B,or=new B;class Dn{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):fd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ds,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(or)),this.expandByPoint(ds.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let pd=0;const Si=new ge,lr=new Fe,Wn=new B,gi=new In,us=new In,Ke=new B;class ze extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?Ic:Lc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,i){return Si.makeTranslation(t,e,i),this.applyMatrix4(Si),this}scale(t,e,i){return Si.makeScale(t,e,i),this.applyMatrix4(Si),this}lookAt(t){return lr.lookAt(t),lr.updateMatrix(),this.applyMatrix4(lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ye(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(gi.min,us.min),gi.expandByPoint(Ke),Ke.addVectors(gi.max,us.max),gi.expandByPoint(Ke)):(gi.expandByPoint(us.min),gi.expandByPoint(us.max))}gi.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Ke.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ke));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(Wn.fromBufferAttribute(t,c),Ke.add(Wn)),n=Math.max(n,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ce(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new B,l[L]=new B;const h=new B,u=new B,d=new B,p=new Vt,g=new Vt,_=new Vt,f=new B,m=new B;function M(L,A,I){c[L]=c[A]=c[I]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,A),_.fromBufferAttribute(s,I),u.sub(h),d.sub(h),g.sub(p),_.sub(p);const N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(f.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(N),o[L].add(f),o[A].add(f),o[I].add(f),l[L].add(m),l[A].add(m),l[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,A=E.length;L<A;++L){const I=E[L],N=I.start,k=I.count;for(let C=N,O=N+k;C<O;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const S=new B,w=new B,T=new B,x=new B;function v(L){T.fromBufferAttribute(n,L),x.copy(T);const A=o[L];S.copy(A),S.sub(T.multiplyScalar(T.dot(A))).normalize(),w.crossVectors(x,A);const N=w.dot(l[L])<0?-1:1;r.setXYZW(L,S.x,S.y,S.z,N)}for(let L=0,A=i.count;L<A;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new B,s=new B,r=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,f),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[p++]}return new Ce(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cr=new B,md=new B,gd=new Zt;class ln{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=cr.subVectors(i,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(cr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gd.getNormalMatrix(t),n=this.coplanarPoint(cr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let xd=0;class Nn extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=As(),this.name="",this.type="Material",this.blending=_s,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Vi=new B,hr=new B,ks=new B,Gs=new B;class Co{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hr.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Gs.copy(this.origin).sub(hr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ks),o=Gs.dot(this.direction),l=-Gs.dot(ks),c=Gs.lengthSq(),h=Math.abs(1-r*r);let u,d,p,g;if(h>0)if(u=r*l-o,d=r*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(hr).addScaledVector(ks,d),p}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);const i=Vi.dot(this.direction),n=Vi.dot(Vi)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,n,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-r.x,d=t.y-r.y,p=t.z-r.z,g=e.x-r.x,_=e.y-r.y,f=e.z-r.z,m=i.x-r.x,M=i.y-r.y,E=i.z-r.z,S=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let x,v,L,A,I,N,k,C,O,Z,H,V;if(S>=w&&S>=T?(L=l,N=u,O=g,V=m,l>=0?(x=c,v=h,A=d,I=p,k=_,C=f,Z=M,H=E):(x=h,v=c,A=p,I=d,k=f,C=_,Z=E,H=M)):w>=T?(L=c,N=d,O=_,V=M,c>=0?(x=h,v=l,A=p,I=u,k=f,C=g,Z=E,H=m):(x=l,v=h,A=u,I=p,k=g,C=f,Z=m,H=E)):(L=h,N=p,O=f,V=E,h>=0?(x=l,v=c,A=u,I=d,k=g,C=_,Z=m,H=M):(x=c,v=l,A=d,I=u,k=_,C=g,Z=M,H=m)),L===0)return null;const G=x/L,Y=v/L,X=1/L,ct=A-G*N,Pt=I-Y*N,j=k-G*O,D=C-Y*O,yt=Z-G*V,ft=H-Y*V,at=yt*D-ft*j,Wt=ct*ft-Pt*yt,Pe=j*Pt-D*ct;if(n){if(at<0||Wt<0||Pe<0)return null}else if((at<0||Wt<0||Pe<0)&&(at>0||Wt>0||Pe>0))return null;const Gt=at+Wt+Pe;if(Gt===0)return null;const oe=X*(at*N+Wt*O+Pe*V);return(Gt>0?oe<0:oe>0)?null:this.at(oe/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gl=new ge,Sn=new Co,Hs=new Dn,xl=new B,Vs=new B,Ws=new B,Xs=new B,dr=new B,qs=new B,vl=new B,Ys=new B;class st extends Fe{constructor(t=new ze,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){qs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(dr.fromBufferAttribute(u,t),r?qs.addScaledVector(dr,h):qs.addScaledVector(dr.sub(e),h))}e.add(qs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(s),Sn.copy(t.ray).recast(t.near),!(Hs.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(Hs,xl)===null||Sn.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(gl.copy(s).invert(),Sn.copy(t.ray).applyMatrix4(gl),!(i.boundingBox!==null&&Sn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Sn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=r[f.materialIndex],M=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=M,w=E;S<w;S+=3){const T=o.getX(S),x=o.getX(S+1),v=o.getX(S+2);n=$s(this,m,t,i,c,h,u,T,x,v),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const M=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);n=$s(this,r,t,i,c,h,u,M,E,S),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const f=d[g],m=r[f.materialIndex],M=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=M,w=E;S<w;S+=3){const T=S,x=S+1,v=S+2;n=$s(this,m,t,i,c,h,u,T,x,v),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=f.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const M=f,E=f+1,S=f+2;n=$s(this,r,t,i,c,h,u,M,E,S),n&&(n.faceIndex=Math.floor(f/3),e.push(n))}}}}function vd(a,t,e,i,n,s,r,o){let l;if(t.side===hi?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===An,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(Ys);return c<e.near||c>e.far?null:{distance:c,point:Ys.clone(),object:a}}function $s(a,t,e,i,n,s,r,o,l,c){a.getVertexPosition(o,Vs),a.getVertexPosition(l,Ws),a.getVertexPosition(c,Xs);const h=vd(a,t,e,i,Vs,Ws,Xs,vl);if(h){const u=new B;Ri.getBarycoord(vl,Vs,Ws,Xs,u),n&&(h.uv=Ri.getInterpolatedAttribute(n,o,l,c,u,new Vt)),s&&(h.uv1=Ri.getInterpolatedAttribute(s,o,l,c,u,new Vt)),r&&(h.normal=Ri.getInterpolatedAttribute(r,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};Ri.getNormal(Vs,Ws,Xs,d.normal),h.face=d,h.barycoord=u}return h}class Dc extends ri{constructor(t=null,e=1,i=1,n,s,r,o,l,c=ti,h=ti,u,d){super(null,r,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends Ce{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Xn=new ge,Ml=new ge,Ks=[],yl=new In,_d=new ge,fs=new st,ps=new Dn;class We extends st{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,_d)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xn),yl.copy(t.boundingBox).applyMatrix4(Xn),this.boundingBox.union(yl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xn),ps.copy(t.boundingSphere).applyMatrix4(Xn),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(i),t.ray.intersectsSphere(ps)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Xn),Ml.multiplyMatrices(i,Xn),fs.matrixWorld=Ml,fs.raycast(t,Ks);for(let r=0,o=Ks.length;r<o;r++){const l=Ks[r];l.instanceId=s,l.object=this,e.push(l)}Ks.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(n*this.count),n,this.count,So,Ci));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bn=new Dn,Md=new Vt(.5,.5),Zs=new B;class Es{constructor(t=new ln,e=new ln,i=new ln,n=new ln,s=new ln,r=new ln){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi,i=!1){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],_=s[9],f=s[10],m=s[11],M=s[12],E=s[13],S=s[14],w=s[15];if(n[0].setComponents(c-r,p-h,m-g,w-M).normalize(),n[1].setComponents(c+r,p+h,m+g,w+M).normalize(),n[2].setComponents(c+o,p+u,m+_,w+E).normalize(),n[3].setComponents(c-o,p-u,m-_,w-E).normalize(),i)n[4].setComponents(l,d,f,S).normalize(),n[5].setComponents(c-l,p-d,m-f,w-S).normalize();else if(n[4].setComponents(c-l,p-d,m-f,w-S).normalize(),e===Pi)n[5].setComponents(c+l,p+d,m+f,w+S).normalize();else if(e===ws)n[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(t){bn.center.set(0,0,0);const e=Md.distanceTo(t.center);return bn.radius=.7071067811865476+e,bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Zs.x=n.normal.x>0?t.max.x:t.min.x,Zs.y=n.normal.y>0?t.max.y:t.min.y,Zs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sl=new ge;class Po{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const s=e[n];Sl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Es),i[n].setFromProjectionMatrix(Sl,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Es),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Po().copy(this)}}class Nc extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ea=new B,Ta=new B,bl=new ge,ms=new Co,Js=new Dn,ur=new B,wl=new B;class yd extends Fe{constructor(t=new ze,e=new Nc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ea.fromBufferAttribute(e,n-1),Ta.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new ye(i,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere),Js.applyMatrix4(n),Js.radius+=s,t.ray.intersectsSphere(Js)===!1)return;bl.copy(n).invert(),ms.copy(t.ray).applyMatrix4(bl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=p,f=g-1;_<f;_+=c){const m=h.getX(_),M=h.getX(_+1),E=Qs(this,t,ms,l,m,M,_);E&&e.push(E)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(p),m=Qs(this,t,ms,l,_,f,g-1);m&&e.push(m)}}else{const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=p,f=g-1;_<f;_+=c){const m=Qs(this,t,ms,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Qs(this,t,ms,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Qs(a,t,e,i,n,s,r){const o=a.geometry.attributes.position;if(Ea.fromBufferAttribute(o,n),Ta.fromBufferAttribute(o,s),e.distanceSqToSegment(Ea,Ta,ur,wl)>i)return;ur.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(ur);if(!(c<t.near||c>t.far))return{distance:c,point:wl.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}class Uc extends Nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const El=new ge,oo=new Co,js=new Dn,ta=new B;class Sd extends Fe{constructor(t=new ze,e=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(n),js.radius+=s,t.ray.intersectsSphere(js)===!1)return;El.copy(n).invert(),oo.copy(t.ray).applyMatrix4(El);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=d,_=p;g<_;g++){const f=c.getX(g);ta.fromBufferAttribute(u,f),Tl(ta,f,l,n,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,_=p;g<_;g++)ta.fromBufferAttribute(u,g),Tl(ta,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Tl(a,t,e,i,n,s,r){const o=oo.distanceSqToPoint(a);if(o<e){const l=new B;oo.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Oc extends ri{constructor(t=[],e=ts,i,n,s,r,o,l,c,h){super(t,e,i,n,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Fi extends ri{constructor(t,e,i,n,s,r,o,l,c){super(t,e,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class is extends ri{constructor(t,e,i=Oi,n,s,r,o=ti,l=ti,c,h=mn,u=1){if(h!==mn&&h!==un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Fc extends is{constructor(t,e=Oi,i=ts,n,s,r=ti,o=ti,l,c=mn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zc extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qt extends ze{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(_,f,m,M,E,S,w,T,x,v,L){const A=S/x,I=w/v,N=S/2,k=w/2,C=T/2,O=x+1,Z=v+1;let H=0,V=0;const G=new B;for(let Y=0;Y<Z;Y++){const X=Y*I-k;for(let ct=0;ct<O;ct++){const Pt=ct*A-N;G[_]=Pt*M,G[f]=X*E,G[m]=C,c.push(G.x,G.y,G.z),G[_]=0,G[f]=0,G[m]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(ct/x),u.push(1-Y/v),H+=1}}for(let Y=0;Y<v;Y++)for(let X=0;X<x;X++){const ct=d+X+O*Y,Pt=d+X+O*(Y+1),j=d+(X+1)+O*(Y+1),D=d+(X+1)+O*Y;l.push(ct,Pt,D),l.push(Pt,j,D),V+=6}o.addGroup(p,V,L),p+=V,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class qi extends ze{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));const r=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=i*2+s,_=n+1,f=new B,m=new B;for(let M=0;M<=g;M++){let E=0,S=0,w=0,T=0;if(M<=i){const L=M/i,A=L*Math.PI/2;S=-h-t*Math.cos(A),w=t*Math.sin(A),T=-t*Math.cos(A),E=L*u}else if(M<=i+s){const L=(M-i)/s;S=-h+L*e,w=t,T=0,E=u+L*d}else{const L=(M-i-s)/i,A=L*Math.PI/2;S=h+t*Math.sin(A),w=t*Math.cos(A),T=t*Math.sin(A),E=u+d+L*u}const x=Math.max(0,Math.min(1,E/p));let v=0;M===0?v=.5/n:M===g&&(v=-.5/n);for(let L=0;L<=n;L++){const A=L/n,I=A*Math.PI*2,N=Math.sin(I),k=Math.cos(I);m.x=-w*k,m.y=S,m.z=w*N,o.push(m.x,m.y,m.z),f.set(-w*k,T,w*N),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+v,x)}if(M>0){const L=(M-1)*_;for(let A=0;A<n;A++){const I=L+A,N=L+A+1,k=M*_+A,C=M*_+A+1;r.push(I,N,k),r.push(N,C,k)}}}this.setIndex(r),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Lo extends ze{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new B,h=new Vt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Re extends ze{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],p=[];let g=0;const _=[],f=i/2;let m=0;M(),r===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2));function M(){const S=new B,w=new B;let T=0;const x=(e-t)/i;for(let v=0;v<=s;v++){const L=[],A=v/s,I=A*(e-t)+t;for(let N=0;N<=n;N++){const k=N/n,C=k*l+o,O=Math.sin(C),Z=Math.cos(C);w.x=I*O,w.y=-A*i+f,w.z=I*Z,u.push(w.x,w.y,w.z),S.set(O,x,Z).normalize(),d.push(S.x,S.y,S.z),p.push(k,1-A),L.push(g++)}_.push(L)}for(let v=0;v<n;v++)for(let L=0;L<s;L++){const A=_[L][v],I=_[L+1][v],N=_[L+1][v+1],k=_[L][v+1];(t>0||L!==0)&&(h.push(A,I,k),T+=3),(e>0||L!==s-1)&&(h.push(I,N,k),T+=3)}c.addGroup(m,T,0),m+=T}function E(S){const w=g,T=new Vt,x=new B;let v=0;const L=S===!0?t:e,A=S===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,f*A,0),d.push(0,A,0),p.push(.5,.5),g++;const I=g;for(let N=0;N<=n;N++){const C=N/n*l+o,O=Math.cos(C),Z=Math.sin(C);x.x=L*Z,x.y=f*A,x.z=L*O,u.push(x.x,x.y,x.z),d.push(0,A,0),T.x=O*.5+.5,T.y=Z*.5*A+.5,p.push(T.x,T.y),g++}for(let N=0;N<n;N++){const k=w+N,C=I+N;S===!0?h.push(C,C+1,k):h.push(C+1,C,k),v+=3}c.addGroup(m,v,S===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yi extends Re{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new yi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-r,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const h=i[n],d=i[n+1]-h,p=(r-h)/d;return(n+p)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),o=this.getPoint(s),l=e||(r.isVector2?new Vt:new B);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new B,n=[],s=[],r=[],o=new B,l=new ge;for(let p=0;p<=t;p++){const g=p/t;n[p]=this.getTangentAt(g,new B)}s[0]=new B,r[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(re(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(re(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),r[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function Io(){let a=0,t=0,e=0,i=0;function n(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){n(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,h,u){let d=(r-s)/c-(o-s)/(c+h)+(o-r)/h,p=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,p*=h,n(r,o,d,p)},calc:function(s){const r=s*s,o=r*s;return a+t*s+e*r+i*o}}}const Al=new B,Rl=new B,fr=new Io,pr=new Io,mr=new Io;class wd extends bd{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new B){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(Rl.subVectors(n[0],n[1]).add(n[0]),c=Rl);const u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Al.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Al),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),fr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,f),pr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,f),mr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(fr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(fr.calc(l),pr.calc(l),mr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new B().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class ci extends ze{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],f=[];for(let m=0;m<h;m++){const M=m*d-r;for(let E=0;E<c;E++){const S=E*u-s;g.push(S,-M,0),_.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const E=M+c*m,S=M+c*(m+1),w=M+1+c*(m+1),T=M+1+c*m;p.push(E,S,T),p.push(S,w,T)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qn extends ze{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,p=new B,g=new Vt;for(let _=0;_<=n;_++){for(let f=0;f<=i;f++){const m=s+f/i*r;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<n;_++){const f=_*(i+1);for(let m=0;m<i;m++){const M=m+f,E=M,S=M+i+1,w=M+i+2,T=M+1;o.push(E,S,T),o.push(S,w,T)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qe extends ze{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new B,d=new B,p=[],g=[],_=[],f=[];for(let m=0;m<=i;m++){const M=[],E=m/i,S=r+E*o,w=t*Math.cos(S),T=Math.sqrt(t*t-w*w);let x=0;m===0&&r===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let v=0;v<=e;v++){const L=v/e,A=n+L*s;u.x=-T*Math.cos(A),u.y=w,u.z=T*Math.sin(A),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(L+x,1-E),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){const E=h[m][M+1],S=h[m][M],w=h[m+1][M],T=h[m+1][M+1];(m!==0||r>0)&&p.push(E,S,T),(m!==i-1||l<Math.PI)&&p.push(S,w,T)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Aa extends ze{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:r,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],u=[],d=new B,p=new B,g=new B;for(let _=0;_<=i;_++){const f=r+_/i*o;for(let m=0;m<=n;m++){const M=m/n*s;p.x=(t+e*Math.cos(f))*Math.cos(M),p.y=(t+e*Math.cos(f))*Math.sin(M),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/n),u.push(_/i)}}for(let _=1;_<=i;_++)for(let f=1;f<=n;f++){const m=(n+1)*_+f-1,M=(n+1)*(_-1)+f-1,E=(n+1)*(_-1)+f,S=(n+1)*_+f;l.push(m,M,S),l.push(M,E,S)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ns(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];if(Cl(n))n.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Cl(n[0])){const s=[];for(let r=0,o=n.length;r<o;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(a){const t={};for(let e=0;e<a.length;e++){const i=ns(a[e]);for(const n in i)t[n]=i[n]}return t}function Cl(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function Ed(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Bc(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Ts={clone:ns,merge:li};var Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new B().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ue().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class kc extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zt extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Do extends zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rd extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cd extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Da extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Pd extends Da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const gr=new ge,Pl=new B,Ll=new B;class No{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Pl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pl),Ll.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ll),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){gr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(gr,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ea=new B,ia=new Ln,Ii=new B;class Gc extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ea,ia,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ia,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ea,ia,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ia,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const an=new B,Il=new Vt,Dl=new Vt;class xi extends Gc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){an.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(an.x,an.y).multiplyScalar(-t/an.z),an.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(an.x,an.y).multiplyScalar(-t/an.z)}getViewSize(t,e){return this.getViewBounds(t,Il,Dl),e.subVectors(Dl,Il)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Ld extends No{constructor(){super(new xi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=wa*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Id extends Da{constructor(t,e,i=0,n=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=i,this.angle=n,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ld}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Dd extends No{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0}}class Hc extends Da{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Dd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Uo extends Gc{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Nd extends No{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ud extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Nd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const qn=-90,Yn=1;class lo extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new xi(qn,Yn,t,e);n.layers=this.layers,this.add(n);const s=new xi(qn,Yn,t,e);s.layers=this.layers,this.add(s);const r=new xi(qn,Yn,t,e);r.layers=this.layers,this.add(r);const o=new xi(qn,Yn,t,e);o.layers=this.layers,this.add(o);const l=new xi(qn,Yn,t,e);l.layers=this.layers,this.add(l);const c=new xi(qn,Yn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Od extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Fd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=zd.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function zd(){this._document.hidden===!1&&this.reset()}function Nl(a,t,e,i){const n=Bd(i);switch(e){case Sc:return a*t;case So:return a*t/n.components*n.byteLength;case bo:return a*t/n.components*n.byteLength;case Rn:return a*t*2/n.components*n.byteLength;case wo:return a*t*2/n.components*n.byteLength;case bc:return a*t*3/n.components*n.byteLength;case Ui:return a*t*4/n.components*n.byteLength;case Eo:return a*t*4/n.components*n.byteLength;case ua:case fa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Lr:case Dr:return Math.max(a,16)*Math.max(t,8)/4;case Pr:case Ir:return Math.max(a,8)*Math.max(t,8)/2;case Nr:case Ur:case Fr:case zr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Or:case _a:case Br:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case kr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Vr:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Xr:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case qr:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Yr:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case $r:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Zr:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Jr:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Qr:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case jr:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case to:case eo:case io:return Math.ceil(a/4)*Math.ceil(t/4)*16;case no:case so:return Math.ceil(a/4)*Math.ceil(t/4)*8;case Ma:case ao:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bd(a){switch(a){case vi:case vc:return{byteLength:1,components:1};case bs:case _c:case fi:return{byteLength:2,components:1};case Mo:case yo:return{byteLength:2,components:4};case Oi:case _o:case Ci:return{byteLength:4,components:1};case Mc:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uo}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uo);function Vc(){let a=null,t=!1,e=null,i=null;function n(s,r){i=a.requestAnimationFrame(n),e(s,r)}return{start:function(){t!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function kd(a){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,o),u.length===0)a.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];a.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tu=`#ifdef USE_IRIDESCENCE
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
#endif`,eu=`#ifdef USE_BUMPMAP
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
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hu=`#define PI 3.141592653589793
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
} // validated`,du=`vec3 transformedNormal = objectNormal;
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
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gu="gl_FragColor = linearToOutputTexel( gl_FragColor );",xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mu=`#ifdef USE_ENVMAP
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
#endif`,yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Su=`#ifdef USE_ENVMAP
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
#endif`,bu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Au=`#ifdef USE_GRADIENTMAP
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
}`,Ru=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Du=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fu=`PhysicalMaterial material;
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
#endif`,zu=`uniform sampler2D dfgLUT;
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
}`,Bu=`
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
#endif`,ku=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zu=`#if defined( USE_POINTS_UV )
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
#endif`,Ju=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ju=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tf=`#if defined( USE_MORPHCOLORS )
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
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`#ifdef USE_MORPHTARGETS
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
#endif`,sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hf=`#ifdef USE_NORMALMAP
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
#endif`,df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tf=`float getShadowMask() {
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
}`,Af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pf=`#ifdef USE_SKINNING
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
#endif`,Lf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,If=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform float backgroundBlurriness;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`#include <common>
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
}`,$f=`#if DEPTH_PACKING == 3200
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
}`,Kf=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,tp=`uniform vec3 diffuse;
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
}`,ep=`#include <common>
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
}`,ip=`uniform vec3 diffuse;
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
}`,np=`#define LAMBERT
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
}`,sp=`#define LAMBERT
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
}`,ap=`#define MATCAP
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
}`,rp=`#define MATCAP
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
}`,op=`#define NORMAL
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
}`,lp=`#define NORMAL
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
}`,cp=`#define PHONG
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
}`,hp=`#define PHONG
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
}`,dp=`#define STANDARD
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
}`,up=`#define STANDARD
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
}`,fp=`#define TOON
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
}`,pp=`#define TOON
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
}`,mp=`uniform float size;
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
}`,gp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,_p=`uniform float rotation;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Gd,alphahash_pars_fragment:Hd,alphamap_fragment:Vd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:$d,batching_pars_vertex:Kd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:Qd,bsdfs:jd,iridescence_fragment:tu,bumpmap_pars_fragment:eu,clipping_planes_fragment:iu,clipping_planes_pars_fragment:nu,clipping_planes_pars_vertex:su,clipping_planes_vertex:au,color_fragment:ru,color_pars_fragment:ou,color_pars_vertex:lu,color_vertex:cu,common:hu,defaultnormal_vertex:du,displacementmap_pars_vertex:uu,displacementmap_vertex:fu,emissivemap_fragment:pu,emissivemap_pars_fragment:mu,colorspace_fragment:gu,colorspace_pars_fragment:xu,envmap_fragment:vu,envmap_common_pars_fragment:_u,envmap_pars_fragment:Mu,envmap_pars_vertex:yu,envmap_physical_pars_fragment:Iu,envmap_vertex:Su,fog_vertex:bu,fog_pars_vertex:wu,fog_fragment:Eu,fog_pars_fragment:Tu,gradientmap_pars_fragment:Au,lightmap_pars_fragment:Ru,lights_lambert_fragment:Cu,lights_lambert_pars_fragment:Pu,lights_pars_begin:Lu,lights_toon_fragment:Du,lights_toon_pars_fragment:Nu,lights_phong_fragment:Uu,lights_phong_pars_fragment:Ou,lights_physical_fragment:Fu,lights_physical_pars_fragment:zu,lights_fragment_begin:Bu,lights_fragment_maps:ku,lights_fragment_end:Gu,lightprobes_pars_fragment:Hu,logdepthbuf_fragment:Vu,logdepthbuf_pars_fragment:Wu,logdepthbuf_pars_vertex:Xu,logdepthbuf_vertex:qu,map_fragment:Yu,map_pars_fragment:$u,map_particle_fragment:Ku,map_particle_pars_fragment:Zu,metalnessmap_fragment:Ju,metalnessmap_pars_fragment:Qu,morphinstance_vertex:ju,morphcolor_vertex:tf,morphnormal_vertex:ef,morphtarget_pars_vertex:nf,morphtarget_vertex:sf,normal_fragment_begin:af,normal_fragment_maps:rf,normal_pars_fragment:of,normal_pars_vertex:lf,normal_vertex:cf,normalmap_pars_fragment:hf,clearcoat_normal_fragment_begin:df,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:pf,opaque_fragment:mf,packing:gf,premultiplied_alpha_fragment:xf,project_vertex:vf,dithering_fragment:_f,dithering_pars_fragment:Mf,roughnessmap_fragment:yf,roughnessmap_pars_fragment:Sf,shadowmap_pars_fragment:bf,shadowmap_pars_vertex:wf,shadowmap_vertex:Ef,shadowmask_pars_fragment:Tf,skinbase_vertex:Af,skinning_pars_vertex:Rf,skinning_vertex:Cf,skinnormal_vertex:Pf,specularmap_fragment:Lf,specularmap_pars_fragment:If,tonemapping_fragment:Df,tonemapping_pars_fragment:Nf,transmission_fragment:Uf,transmission_pars_fragment:Of,uv_pars_fragment:Ff,uv_pars_vertex:zf,uv_vertex:Bf,worldpos_vertex:kf,background_vert:Gf,background_frag:Hf,backgroundCube_vert:Vf,backgroundCube_frag:Wf,cube_vert:Xf,cube_frag:qf,depth_vert:Yf,depth_frag:$f,distance_vert:Kf,distance_frag:Zf,equirect_vert:Jf,equirect_frag:Qf,linedashed_vert:jf,linedashed_frag:tp,meshbasic_vert:ep,meshbasic_frag:ip,meshlambert_vert:np,meshlambert_frag:sp,meshmatcap_vert:ap,meshmatcap_frag:rp,meshnormal_vert:op,meshnormal_frag:lp,meshphong_vert:cp,meshphong_frag:hp,meshphysical_vert:dp,meshphysical_frag:up,meshtoon_vert:fp,meshtoon_frag:pp,points_vert:mp,points_frag:gp,shadow_vert:xp,shadow_frag:vp,sprite_vert:_p,sprite_frag:Mp},Tt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ni={basic:{uniforms:li([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:li([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:li([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:li([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:li([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new wt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:li([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:li([Tt.points,Tt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:li([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:li([Tt.common,Tt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:li([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:li([Tt.sprite,Tt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:li([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:li([Tt.lights,Tt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Ni.physical={uniforms:li([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const na={r:0,b:0,g:0},yp=new ge,Wc=new Zt;Wc.set(-1,0,0,0,1,0,0,0,1);function Sp(a,t,e,i,n,s){const r=new wt(0);let o=n===!0?0:1,l,c,h=null,u=0,d=null;function p(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){const S=M.backgroundBlurriness>0;E=t.get(E,S)}return E}function g(M){let E=!1;const S=p(M);S===null?f(r,o):S&&S.isColor&&(f(S,1),E=!0);const w=a.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(a.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function _(M,E){const S=p(E);S&&S.isCubeTexture?(c===void 0&&(c=new st(new Qt(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ns(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yp.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wc),c.material.toneMapped=he.getTransfer(S.colorSpace)!==Me,(h!==S||u!==S.version||d!==a.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new st(new ci(2,2),new ui({name:"BackgroundMaterial",uniforms:ns(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=he.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==a.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,E){M.getRGB(na,Bc(a)),e.buffers.color.setClear(na.r,na.g,na.b,E,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,E=1){r.set(M),o=E,f(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(r,o)},render:g,addToRenderList:_,dispose:m}}function bp(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,r=!1;function o(I,N,k,C,O){let Z=!1;const H=u(I,C,k,N);s!==H&&(s=H,c(s.object)),Z=p(I,C,k,O),Z&&g(I,C,k,O),O!==null&&t.update(O,a.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,S(I,N,k,C),O!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return a.createVertexArray()}function c(I){return a.bindVertexArray(I)}function h(I){return a.deleteVertexArray(I)}function u(I,N,k,C){const O=C.wireframe===!0;let Z=i[N.id];Z===void 0&&(Z={},i[N.id]=Z);const H=I.isInstancedMesh===!0?I.id:0;let V=Z[H];V===void 0&&(V={},Z[H]=V);let G=V[k.id];G===void 0&&(G={},V[k.id]=G);let Y=G[O];return Y===void 0&&(Y=d(l()),G[O]=Y),Y}function d(I){const N=[],k=[],C=[];for(let O=0;O<e;O++)N[O]=0,k[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:C,object:I,attributes:{},index:null}}function p(I,N,k,C){const O=s.attributes,Z=N.attributes;let H=0;const V=k.getAttributes();for(const G in V)if(V[G].location>=0){const X=O[G];let ct=Z[G];if(ct===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor)),X===void 0||X.attribute!==ct||ct&&X.data!==ct.data)return!0;H++}return s.attributesNum!==H||s.index!==C}function g(I,N,k,C){const O={},Z=N.attributes;let H=0;const V=k.getAttributes();for(const G in V)if(V[G].location>=0){let X=Z[G];X===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));const ct={};ct.attribute=X,X&&X.data&&(ct.data=X.data),O[G]=ct,H++}s.attributes=O,s.attributesNum=H,s.index=C}function _(){const I=s.newAttributes;for(let N=0,k=I.length;N<k;N++)I[N]=0}function f(I){m(I,0)}function m(I,N){const k=s.newAttributes,C=s.enabledAttributes,O=s.attributeDivisors;k[I]=1,C[I]===0&&(a.enableVertexAttribArray(I),C[I]=1),O[I]!==N&&(a.vertexAttribDivisor(I,N),O[I]=N)}function M(){const I=s.newAttributes,N=s.enabledAttributes;for(let k=0,C=N.length;k<C;k++)N[k]!==I[k]&&(a.disableVertexAttribArray(k),N[k]=0)}function E(I,N,k,C,O,Z,H){H===!0?a.vertexAttribIPointer(I,N,k,O,Z):a.vertexAttribPointer(I,N,k,C,O,Z)}function S(I,N,k,C){_();const O=C.attributes,Z=k.getAttributes(),H=N.defaultAttributeValues;for(const V in Z){const G=Z[V];if(G.location>=0){let Y=O[V];if(Y===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){const X=Y.normalized,ct=Y.itemSize,Pt=t.get(Y);if(Pt===void 0)continue;const j=Pt.buffer,D=Pt.type,yt=Pt.bytesPerElement,ft=D===a.INT||D===a.UNSIGNED_INT||Y.gpuType===_o;if(Y.isInterleavedBufferAttribute){const at=Y.data,Wt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Pe=Y.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt,at.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)f(G.location+Gt);a.bindBuffer(a.ARRAY_BUFFER,j);for(let Gt=0;Gt<G.locationSize;Gt++)E(G.location+Gt,ct/G.locationSize,D,X,Wt*yt,(Pe+ct/G.locationSize*Gt)*yt,ft)}else{if(Y.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)m(G.location+at,Y.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let at=0;at<G.locationSize;at++)f(G.location+at);a.bindBuffer(a.ARRAY_BUFFER,j);for(let at=0;at<G.locationSize;at++)E(G.location+at,ct/G.locationSize,D,X,ct*yt,ct/G.locationSize*at*yt,ft)}}else if(H!==void 0){const X=H[V];if(X!==void 0)switch(X.length){case 2:a.vertexAttrib2fv(G.location,X);break;case 3:a.vertexAttrib3fv(G.location,X);break;case 4:a.vertexAttrib4fv(G.location,X);break;default:a.vertexAttrib1fv(G.location,X)}}}}M()}function w(){L();for(const I in i){const N=i[I];for(const k in N){const C=N[k];for(const O in C){const Z=C[O];for(const H in Z)h(Z[H].object),delete Z[H];delete C[O]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const k in N){const C=N[k];for(const O in C){const Z=C[O];for(const H in Z)h(Z[H].object),delete Z[H];delete C[O]}}delete i[I.id]}function x(I){for(const N in i){const k=i[N];for(const C in k){const O=k[C];if(O[I.id]===void 0)continue;const Z=O[I.id];for(const H in Z)h(Z[H].object),delete Z[H];delete O[I.id]}}}function v(I){for(const N in i){const k=i[N],C=I.isInstancedMesh===!0?I.id:0,O=k[C];if(O!==void 0){for(const Z in O){const H=O[Z];for(const V in H)h(H[V].object),delete H[V];delete O[Z]}delete k[C],Object.keys(k).length===0&&delete i[N]}}}function L(){A(),r=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function wp(a,t,e){let i;function n(l){i=l}function s(l,c){a.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(a.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Ep(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(x){return!(x!==Ui&&i.convert(x)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const v=x===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vi&&x!==Ci&&!v&&i.convert(x)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),f=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),m=a.getParameter(a.MAX_VERTEX_ATTRIBS),M=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),E=a.getParameter(a.MAX_VARYING_VECTORS),S=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),w=a.getParameter(a.MAX_SAMPLES),T=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:S,maxSamples:w,samples:T}}function Tp(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new ln,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,m=a.get(u);if(!n||g===null||g.length===0||s&&!f)s?h(null):c();else{const M=s?0:i,E=M*4;let S=m.clippingState||null;l.value=S,S=h(g,d,E,p);for(let w=0;w!==E;++w)S[w]=e[w];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,S=p;E!==_;++E,S+=4)r.copy(u[E]).applyMatrix4(M,o),r.normal.toArray(f,S),f[S+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}class Oo extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Oc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Qt(5,5,5),s=new ui({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hi,blending:En});s.uniforms.tEquirect.value=e;const r=new st(n,s),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=di),new lo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}const Ul=256,Ap=3,Rp=20,Xc=256,qc=16,Cp=3,Pp=new B,Lp=new wt;class Ra{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lo(1,10,null),this._boxMesh=new st(new Qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=Pp}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Lp));const f=new lo(i,n,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ul,Kh(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Ss?this._setSize(t.image.length===0?Ul:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Ol(t,!1,!1),i=Math.log2(t)-Ap;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ol(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ip(),this._integrationMaterial=Dp());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/qc);for(let r=0;r<=i;r++){const o=Ra.lodToRoughness(r,i);if(r>i-Cp)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Xc*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Np());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(s,0,i)}}function Ol(a,t,e){return new Oo(a,{minFilter:dn,generateMipmaps:t,type:fi,colorSpace:ya,depthBuffer:e})}function Rs(a,t,e){return new ui({name:a,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:hi,blending:En,depthTest:!1,depthWrite:!1})}function Ip(){return Rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xc}u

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
	`)}function Dp(){return Rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qc}},`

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
	`)}function Np(){return Rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rp}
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
	`)}function Fl(){return Rs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zl(){return Rs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Up(a){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?r(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===ka||p===Ga)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Oo(g.height);return _.fromEquirectangularTexture(a,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===ka||p===Ga,_=p===ts||p===Ss;if(g||_){let f=e.get(d);const m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ra(a)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{const M=d.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Ra(a)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===ka?d.mapping=ts:p===Ga&&(d.mapping=Ss),d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Op(a){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=a.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Zn("WebGLRenderer: "+i+" extension not supported."),n}}}function Fp(a,t,e,i){const n={},s=new WeakMap,r=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete n[g.id],r.unregister(g);const _=s.get(g);_&&(t.remove(_),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),r.register(_,_.id,_),e.memory.geometries++),_}function h(g){const _=g.attributes;for(const f in _)t.update(_[f],a.ARRAY_BUFFER)}function u(g){const _=g.index,f=g.attributes.position;let m=0;if(f===void 0)return;const M=_!==null?_.array.length:f.array.length/3-1,E=f.count>=65535?Ic:Lc,S=new E(Math.ceil(M/3)*6,1),w=S.array;if(_!==null){const x=_.array;m=_.version;for(let v=0,L=0;v<M;v+=3){const A=x[v+0],I=x[v+1],N=x[v+2];w[L++]=A,w[L++]=I,w[L++]=I,w[L++]=N,w[L++]=N,w[L++]=A}}else{m=f.version;for(let x=0,v=0;x<M;x+=3){const L=x+0,A=x+1,I=x+2;w[v++]=L,w[v++]=A,w[v++]=A,w[v++]=I,w[v++]=I,w[v++]=L}}S.version=m;const T=s.get(g);T&&t.remove(T),s.set(g,S)}function d(g){const _=s.get(g);if(_){const f=g.index;f!==null&&_.version<f.version&&u(g)}else u(g);return s.get(g)}function p(){for(const g in n){const _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function zp(a,t,e){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,d){a.drawElements(i,d,s,u*r),e.update(d,i,1)}function c(u,d,p){p!==0&&(a.drawElementsInstanced(i,d,s,u*r,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bp(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:ve("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function kp(a,t,e){const i=new WeakMap,n=new Ue;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var p=A;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),f===!0&&(S=3);let w=o.attributes.position.count*S,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const x=new Float32Array(w*T*4*u),v=new Rc(x,w,T,u);v.type=Ci,v.needsUpdate=!0;const L=S*4;for(let I=0;I<u;I++){const N=m[I],k=M[I],C=E[I],O=w*T*4*I;for(let Z=0;Z<N.count;Z++){const H=Z*L;g===!0&&(n.fromBufferAttribute(N,Z),x[O+H+0]=n.x,x[O+H+1]=n.y,x[O+H+2]=n.z,x[O+H+3]=0),_===!0&&(n.fromBufferAttribute(k,Z),x[O+H+4]=n.x,x[O+H+5]=n.y,x[O+H+6]=n.z,x[O+H+7]=0),f===!0&&(n.fromBufferAttribute(C,Z),x[O+H+8]=n.x,x[O+H+9]=n.y,x[O+H+10]=n.z,x[O+H+11]=C.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new Vt(w,T)},i.set(o,d),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",_),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function Gp(a,t,e,i,n){let s=new WeakMap;function r(c){const h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,a.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Hp={[fo]:"LINEAR_TONE_MAPPING",[po]:"REINHARD_TONE_MAPPING",[mo]:"CINEON_TONE_MAPPING",[Ia]:"ACES_FILMIC_TONE_MAPPING",[xo]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function Vp(a,t,e,i,n,s){const r=new pi(t,e,{type:a,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ze;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));const u=new kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new st(h,u),p=new Uo(-1,1,1,-1,0,1);let g=null,_=null,f=!1,m,M=null,E=[],S=!1;this.setSize=function(w,T){r.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let x=0;x<E.length;x++){const v=E[x];v.setSize&&v.setSize(w,T)}},this.setEffects=function(w){E=w,S=E.length>0&&E[0].isRenderPass===!0;const T=r.width,x=r.height;E.length>0&&o===null&&(o=new pi(T,x,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new pi(T,x,{type:fi,depthBuffer:!1,stencilBuffer:!1}));const v=n===!0&&E.some(L=>L.needsDepthTexture===!0);v!==(r.depthTexture!==null)&&(v===!0&&c===null&&(c=new is(T,x),s===!0&&(c.format=un,c.type=es)),r.dispose(),r.depthTexture=v?c:null,r.resolveDepthBuffer=v,r.storeMultisampledDepthBuffer=v);for(let L=0;L<E.length;L++){const A=E[L];A.setSize&&A.setSize(T,x),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,T){if(f||w.toneMapping===Ki&&E.length===0)return!1;if(M=T,T!==null){const x=T.width,v=T.height;(r.width!==x||r.height!==v)&&this.setSize(x,v)}return S===!1&&w.setRenderTarget(r),m=w.toneMapping,w.toneMapping=Ki,!0},this.hasRenderPass=function(){return S},this.end=function(w,T){w.toneMapping=m,f=!0;let x=r,v=o;for(let L=0;L<E.length;L++){const A=E[L];A.enabled!==!1&&(A.render(w,v,x,T),A.needsSwap!==!1&&(x=v,v=v===o?l:o))}if(g!==w.outputColorSpace||_!==w.toneMapping){g=w.outputColorSpace,_=w.toneMapping,u.defines={},he.getTransfer(g)===Me&&(u.defines.SRGB_TRANSFER="");const L=Hp[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(M),w.render(d,p),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Yc=new ri,$c=new is(1,1),Kc=new Fc(1),Zc=new Rc,Jc=new nd,Qc=new Oc,Bl=[],kl=[],Gl=new Float32Array(16),Hl=new Float32Array(9),Vl=new Float32Array(4);function rs(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Bl[n];if(s===void 0&&(s=new Float32Array(n),Bl[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Xe(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function qe(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function Na(a,t){let e=kl[t];e===void 0&&(e=new Int32Array(t),kl[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Wp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Xp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2fv(this.addr,t),qe(e,t)}}function qp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;a.uniform3fv(this.addr,t),qe(e,t)}}function Yp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4fv(this.addr,t),qe(e,t)}}function $p(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Vl.set(i),a.uniformMatrix2fv(this.addr,!1,Vl),qe(e,i)}}function Kp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Hl.set(i),a.uniformMatrix3fv(this.addr,!1,Hl),qe(e,i)}}function Zp(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;Gl.set(i),a.uniformMatrix4fv(this.addr,!1,Gl),qe(e,i)}}function Jp(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function Qp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2iv(this.addr,t),qe(e,t)}}function jp(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3iv(this.addr,t),qe(e,t)}}function t0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4iv(this.addr,t),qe(e,t)}}function e0(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function i0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;a.uniform2uiv(this.addr,t),qe(e,t)}}function n0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;a.uniform3uiv(this.addr,t),qe(e,t)}}function s0(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;a.uniform4uiv(this.addr,t),qe(e,t)}}function Ua(a){return a.version===0&&(a.compareFunction=Tc,a.needsUpdate=!0),a}function a0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?s=Ua($c):s=Yc,e.setTexture2D(t||s,n)}function r0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Jc,n)}function o0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_CUBE_SHADOW?s=Ua(Kc):s=Qc,e.setTextureCube(t||s,n)}function l0(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zc,n)}function c0(a){switch(a){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return $p;case 35675:return Kp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return Qp;case 35668:case 35672:return jp;case 35669:case 35673:return t0;case 5125:return e0;case 36294:return i0;case 36295:return n0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(a,t){a.uniform1fv(this.addr,t)}function d0(a,t){const e=rs(t,this.size,2);a.uniform2fv(this.addr,e)}function u0(a,t){const e=rs(t,this.size,3);a.uniform3fv(this.addr,e)}function f0(a,t){const e=rs(t,this.size,4);a.uniform4fv(this.addr,e)}function p0(a,t){const e=rs(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function m0(a,t){const e=rs(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function g0(a,t){const e=rs(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function x0(a,t){a.uniform1iv(this.addr,t)}function v0(a,t){a.uniform2iv(this.addr,t)}function _0(a,t){a.uniform3iv(this.addr,t)}function M0(a,t){a.uniform4iv(this.addr,t)}function y0(a,t){a.uniform1uiv(this.addr,t)}function S0(a,t){a.uniform2uiv(this.addr,t)}function b0(a,t){a.uniform3uiv(this.addr,t)}function w0(a,t){a.uniform4uiv(this.addr,t)}function E0(a,t,e){const i=this.cache,n=t.length,s=Na(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=Ua($c):r=Yc;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,s[o])}function T0(a,t,e){const i=this.cache,n=t.length,s=Na(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Jc,s[r])}function A0(a,t,e){const i=this.cache,n=t.length,s=Na(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));let r;this.type===a.SAMPLER_CUBE_SHADOW?r=Ua(Kc):r=Qc;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,s[o])}function R0(a,t,e){const i=this.cache,n=t.length,s=Na(e,n);Xe(i,s)||(a.uniform1iv(this.addr,s),qe(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Zc,s[r])}function C0(a){switch(a){case 5126:return h0;case 35664:return d0;case 35665:return u0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return x0;case 35667:case 35671:return v0;case 35668:case 35672:return _0;case 35669:case 35673:return M0;case 5125:return y0;case 36294:return S0;case 36295:return b0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}class P0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}}class L0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C0(e.type)}}class I0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const xr=/(\w+)(\])?(\[|\.)?/g;function Wl(a,t){a.seq.push(t),a.map[t.id]=t}function D0(a,t,e){const i=a.name,n=i.length;for(xr.lastIndex=0;;){const s=xr.exec(i),r=xr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Wl(e,c===void 0?new P0(o,a,t):new L0(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new I0(o),Wl(e,u)),e=u}}}class ga{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);D0(o,l,this)}const n=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Xl(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const N0=37297;let U0=0;function O0(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const ql=new Zt;function F0(a){he._getMatrix(ql,he.workingColorSpace,a);const t=`mat3( ${ql.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(a)){case Sa:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Yl(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O0(a.getShaderSource(t),o)}else return s}function z0(a,t){const e=F0(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const B0={[fo]:"Linear",[po]:"Reinhard",[mo]:"Cineon",[Ia]:"ACESFilmic",[xo]:"AgX",[vo]:"Neutral",[go]:"Custom"};function k0(a,t){const e=B0[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sa=new B;function G0(){he.getLuminanceCoefficients(sa);const a=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function V0(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W0(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function vs(a){return a!==""}function $l(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kl(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const X0=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(a){return a.replace(X0,q0)}function q0(a,t){const e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return co(e)}const Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(a){return a.replace(Y0,$0)}function $0(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Jl(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const K0={[da]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function Z0(a){return K0[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const J0={[Ss]:"ENVMAP_MODE_REFRACTION"};function Q0(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":J0[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const j0={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Ih]:"ENVMAP_BLENDING_MIX",[Dh]:"ENVMAP_BLENDING_ADD"};function tm(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":j0[a.combine]||"ENVMAP_BLENDING_NONE"}function em(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Z0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q0(e),u=tm(e),d=H0(e),p=V0(s),g=n.createProgram();let _,f,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vs).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vs).join(`
`),f.length>0&&(f+=`
`)):(_=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),f=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?ne.tonemapping_pars_fragment:"",e.toneMapping!==Ki?k0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,z0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),r=co(r),r=$l(r,e),r=Kl(r,e),o=co(o),o=$l(o,e),o=Kl(o,e),r=Zl(r),o=Zl(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=m+_+r,E=m+f+o,S=Xl(n,n.VERTEX_SHADER,M),w=Xl(n,n.FRAGMENT_SHADER,E);n.attachShader(g,S),n.attachShader(g,w),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function T(A){if(a.debug.checkShaderErrors){const I=n.getProgramInfoLog(g)||"",N=n.getShaderInfoLog(S)||"",k=n.getShaderInfoLog(w)||"",C=I.trim(),O=N.trim(),Z=k.trim();let H=!0,V=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,g,S,w);else{const G=Yl(n,S,"vertex"),Y=Yl(n,w,"fragment");ve("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+G+`
`+Y)}else C!==""?Yt("WebGLProgram: Program Info Log:",C):(O===""||Z==="")&&(V=!1);V&&(A.diagnostics={runnable:H,programLog:C,vertexShader:{log:O,prefix:_},fragmentShader:{log:Z,prefix:f}})}n.deleteShader(S),n.deleteShader(w),x=new ga(n,g),v=W0(n,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,N0)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}let im=0;class nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sm(t),e.set(t,i)),i}}class sm{constructor(t){this.id=im++,this.code=t,this.usedTimes=0}}function am(a){return a===Rn||a===_a||a===Ma}function rm(a,t,e,i,n,s){const r=new Cc,o=new nm,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,L,A,I,N){const k=A.fog,C=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||O,Z),V=d[x.type];let G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,X=Y!==void 0?Y.length:0;let ct=0;C.morphAttributes.position!==void 0&&(ct=1),C.morphAttributes.normal!==void 0&&(ct=2),C.morphAttributes.color!==void 0&&(ct=3);let Pt,j,D,yt;if(V){const Et=Ni[V];Pt=Et.vertexShader,j=Et.fragmentShader}else{Pt=x.vertexShader,j=x.fragmentShader;const Et=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,Et,be),D=Et.id,yt=be.id}const ft=a.getRenderTarget(),at=a.state.buffers.depth.getReversed(),Wt=I.isInstancedMesh===!0,Pe=I.isBatchedMesh===!0,Gt=!!x.map,oe=!!x.matcap,de=!!H,jt=de&&H.isPMREMTexture===!0,De=!!x.aoMap,_e=!!x.lightMap,W=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,R=!!x.displacementMap,ht=!!x.emissiveMap,se=!!x.metalnessMap,$t=!!x.roughnessMap,Se=x.anisotropy>0,F=x.clearcoat>0,ee=x.diffuseRoughness>0,Xt=x.dispersion>0,Kt=x.retroreflectivity>0,rt=x.iridescence>0,ue=x.sheen>0,Ut=x.transmission>0,qt=Se&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,$=F&&!!x.clearcoatRoughnessMap,ot=ee&&!!x.diffuseRoughnessMap,nt=rt&&!!x.iridescenceMap,pt=rt&&!!x.iridescenceThicknessMap,_t=ue&&!!x.sheenColorMap,tt=ue&&!!x.sheenRoughnessMap,et=!!x.specularMap,gt=!!x.specularColorMap,U=!!x.specularIntensityMap,it=Ut&&!!x.transmissionMap,Q=Ut&&!!x.thicknessMap,xt=!!x.gradientMap,dt=!!x.alphaMap,mt=x.alphaTest>0,Bt=!!x.alphaHash,ie=!!x.extensions;let lt=Ki;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(lt=a.toneMapping);const Ht=jt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,te={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:j,defines:x.defines,customVertexShaderID:D,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Pe,batchingColor:Pe&&I._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&I.instanceColor!==null,instancingMorph:Wt&&I.morphTexture!==null,outputColorSpace:ft===null?a.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:oe,envMap:de,envMapMode:de&&H.mapping,envMapPMREM:jt,envMapMaxLod:jt?Ht.length-1:null,envMapSize:jt?Ht[0].width:null,aoMap:De,lightMap:_e,bumpMap:W,normalMap:bt,displacementMap:R,emissiveMap:ht,normalMapObjectSpace:bt&&x.normalMapType===Oh,normalMapTangentSpace:bt&&x.normalMapType===ro,packedNormalMap:bt&&x.normalMapType===ro&&am(x.normalMap.format),metalnessMap:se,roughnessMap:$t,anisotropy:Se,anisotropyMap:qt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:ee,diffuseRoughnessMap:ot,dispersion:Xt,retroreflection:Kt,iridescence:rt,iridescenceMap:nt,iridescenceThicknessMap:pt,sheen:ue,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:et,specularColorMap:gt,specularIntensityMap:U,transmission:Ut,transmissionMap:it,thicknessMap:Q,gradientMap:xt,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:Bt,combine:x.combine,mapUv:Gt&&p(x.map.channel),aoMapUv:De&&p(x.aoMap.channel),lightMapUv:_e&&p(x.lightMap.channel),bumpMapUv:W&&p(x.bumpMap.channel),normalMapUv:bt&&p(x.normalMap.channel),displacementMapUv:R&&p(x.displacementMap.channel),emissiveMapUv:ht&&p(x.emissiveMap.channel),metalnessMapUv:se&&p(x.metalnessMap.channel),roughnessMapUv:$t&&p(x.roughnessMap.channel),anisotropyMapUv:qt&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(x.sheenRoughnessMap.channel),specularMapUv:et&&p(x.specularMap.channel),specularColorMapUv:gt&&p(x.specularColorMap.channel),specularIntensityMapUv:U&&p(x.specularIntensityMap.channel),transmissionMapUv:it&&p(x.transmissionMap.channel),thicknessMapUv:Q&&p(x.thicknessMap.channel),alphaMapUv:dt&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(bt||Se),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Gt||dt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ct,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:N.filter(Et=>Et.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:lt,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===hi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function _(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)v.push(L),v.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(f(v,x),m(v,x),v.push(a.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function f(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function m(x,v){r.disableAll(),v.instancing&&r.enable(0),v.instancingColor&&r.enable(1),v.instancingMorph&&r.enable(2),v.matcap&&r.enable(3),v.envMap&&r.enable(4),v.normalMapObjectSpace&&r.enable(5),v.normalMapTangentSpace&&r.enable(6),v.clearcoat&&r.enable(7),v.iridescence&&r.enable(8),v.alphaTest&&r.enable(9),v.vertexColors&&r.enable(10),v.vertexAlphas&&r.enable(11),v.vertexUv1s&&r.enable(12),v.vertexUv2s&&r.enable(13),v.vertexUv3s&&r.enable(14),v.vertexTangents&&r.enable(15),v.anisotropy&&r.enable(16),v.alphaHash&&r.enable(17),v.batching&&r.enable(18),v.dispersion&&r.enable(19),v.retroreflection&&r.enable(24),v.diffuseRoughness&&r.enable(25),v.batchingColor&&r.enable(20),v.gradientMap&&r.enable(21),v.packedNormalMap&&r.enable(22),v.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),v.numLightProbeGrids>0&&r.enable(22),v.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function M(x){const v=d[x.type];let L;if(v){const A=Ni[v];L=Ts.clone(A.uniforms)}else L=x.uniforms;return L}function E(x,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new em(a,v,x,n),c.push(L),h.set(v,L)),L}function S(x){if(--x.usedTimes===0){const v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:T}}function om(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function lm(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function Ql(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function jl(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,_,f,m){let M=a[t];return M===void 0?(M={id:d.id,object:d,geometry:p,material:g,materialVariant:r(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},a[t]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=g,M.materialVariant=r(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=f,M.group=m),t++,M}function l(d,p,g,_,f,m,M){M.reversedDepth===!0&&(f=-f);const E=o(d,p,g,_,f,m);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):e.push(E)}function c(d,p,g,_,f,m){const M=o(d,p,g,_,f,m);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):e.unshift(M)}function h(d,p){e.length>1&&e.sort(d||lm),i.length>1&&i.sort(p||Ql),n.length>1&&n.sort(p||Ql)}function u(){for(let d=t,p=a.length;d<p;d++){const g=a[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function cm(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new jl,a.set(i,[r])):n>=s.length?(r=new jl,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function hm(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new wt};break;case"SpotLight":e={position:new B,direction:new B,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new B,halfWidth:new B,halfHeight:new B};break}return a[t.id]=e,e}}}function dm(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let um=0;function fm(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function pm(a){const t=new hm,e=dm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const n=new B,s=new ge,r=new ge;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,M=0,E=0,S=0,w=0,T=0,x=0,v=0,L=0,A=0;c.sort(fm);for(let N=0,k=c.length;N<k;N++){const C=c[N],O=C.color,Z=C.intensity,H=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Rn?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*Z,u+=O.g*Z,d+=O.b*Z;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],Z);A++}else if(C.isSunLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,X=e.get(C);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=V;const ct=Y.getViewportCount();for(let Pt=0;Pt<ct;Pt++)i.sunShadowMatrix[_+Pt]=Y.getMatrix(Pt),i.sunShadowCascade[_+Pt]=Y._cascadeData[Pt];_+=ct,g++}i.sun[p]=G,p++}else if(C.isDirectionalLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,X=e.get(C);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=C.shadow.matrix,w++}i.directional[f]=G,f++}else if(C.isSpotLight){const G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(O).multiplyScalar(Z),G.distance=H,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[M]=G;const Y=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,Y.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[M]=Y.matrix,C.castShadow){const X=e.get(C);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,i.spotShadow[M]=X,i.spotShadowMap[M]=V,x++}M++}else if(C.isRectAreaLight){const G=t.get(C);G.color.copy(O).multiplyScalar(Z),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=G,E++}else if(C.isPointLight){const G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){const Y=C.shadow,X=e.get(C);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=C.shadow.matrix,T++}i.point[m]=G,m++}else if(C.isHemisphereLight){const G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(Z),G.groundColor.copy(C.groundColor).multiplyScalar(Z),i.hemi[S]=G,S++}}E>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const I=i.hash;(I.sunLength!==p||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==E||I.hemiLength!==S||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==v||I.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=f,i.spot.length=M,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-L,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,I.sunLength=p,I.directionalLength=f,I.pointLength=m,I.spotLength=M,I.rectAreaLength=E,I.hemiLength=S,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=v,I.numLightProbes=A,i.version=um++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,f=0;const m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){const S=c[M];if(S.isSunLight){const w=i.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),u++}else if(S.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),d++}else if(S.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),g++}else if(S.isRectAreaLight){const w=i.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),r.identity(),s.copy(S.matrixWorld),s.premultiply(m),r.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(S.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const w=i.hemi[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function tc(a){const t=new pm(a),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function r(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function mm(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new tc(a),t.set(n,[o])):s>=r.length?(o=new tc(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xm=`uniform sampler2D shadow_pass;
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
}`,vm=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],_m=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ec=new ge,gs=new B,vr=new B;function Mm(a,t,e){let i=new Es;const n=new Vt,s=new Vt,r=new Ue,o=new Rd,l=new Cd,c={},h=e.maxTextureSize,u={[An]:hi,[hi]:An,[Be]:Be},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:gm,fragmentShader:xm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let m=this.type;this.render=function(T,x,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===fc&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);const L=a.getRenderTarget(),A=a.getActiveCubeFace(),I=a.getActiveMipmapLevel(),N=a.state;N.setBlending(En),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=m!==this.type;k&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=T.length;C<O;C++){const Z=T[C],H=Z.shadow;if(H===void 0){Yt("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const V=H.getFrameExtents();n.multiply(V),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/V.x),n.x=s.x*V.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/V.y),n.y=s.y*V.y,H.mapSize.y=s.y));const G=a.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||k===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xs){if(Z.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pi(n.x,n.y,{format:Rn,type:fi,minFilter:di,magFilter:di,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new is(n.x,n.y,Ci),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=mn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ti,H.map.depthTexture.magFilter=ti}else Z.isPointLight?(H.map=new Oo(n.x),H.map.depthTexture=new Fc(n.x,Oi)):(H.map=new pi(n.x,n.y),H.map.depthTexture=new is(n.x,n.y,Oi)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=mn,this.type===da?(H.map.depthTexture.compareFunction=G?Ec:wc,H.map.depthTexture.minFilter=di,H.map.depthTexture.magFilter=di):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ti,H.map.depthTexture.magFilter=ti);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,v);const X=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let ct=0;ct<Y;ct++){const Pt=H.getCamera(ct);if(Z.isPointLight){const j=H.camera,D=H.matrix,yt=Z.distance||j.far;yt!==j.far&&(j.far=yt,j.updateProjectionMatrix()),gs.setFromMatrixPosition(Z.matrixWorld),j.position.copy(gs),vr.copy(j.position),vr.add(vm[ct]),j.up.copy(_m[ct]),j.lookAt(vr),j.updateMatrixWorld(),D.makeTranslation(-gs.x,-gs.y,-gs.z),ec.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ec,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)a.setRenderTarget(H.map,ct),a.clear();else{ct===0&&(a.setRenderTarget(H.map),a.clear());const j=H.getViewport(ct);r.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),N.viewport(r)}i=H.getFrustum(ct),S(x,v,Pt,Z,X,this.type)}H.isPointLightShadow!==!0&&this.type===xs&&M(H,v),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,a.setRenderTarget(L,A,I)};function M(T,x){const v=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new pi(n.x,n.y,{format:Rn,type:fi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(x,null,v,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(x,null,v,p,_,null)}function E(T,x,v,L){let A=null;const I=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)A=I;else if(A=v.isPointLight===!0?l:o,a.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=A.uuid,k=x.uuid;let C=c[N];C===void 0&&(C={},c[N]=C);let O=C[k];O===void 0&&(O=A.clone(),C[k]=O,x.addEventListener("dispose",w)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,L===xs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=a.properties.get(A);N.light=v}return A}function S(T,x,v,L,A,I){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===xs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const C=t.update(T),O=T.material;if(Array.isArray(O)){const Z=C.groups;for(let H=0,V=Z.length;H<V;H++){const G=Z[H],Y=O[G.materialIndex];if(Y&&Y.visible){const X=E(T,Y,L,I);T.onBeforeShadow(a,T,x,v,C,X,G),a.renderBufferDirect(v,null,C,X,T,G),T.onAfterShadow(a,T,x,v,C,X,G)}}}else if(O.visible){const Z=E(T,O,L,I);T.onBeforeShadow(a,T,x,v,C,Z,null),a.renderBufferDirect(v,null,C,Z,T,null),T.onAfterShadow(a,T,x,v,C,Z,null)}}const k=T.children;for(let C=0,O=k.length;C<O;C++)S(k[C],x,v,L,A,I)}function w(T){T.target.removeEventListener("dispose",w);for(const v in c){const L=c[v],A=T.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function ym(a,t){function e(){let U=!1;const it=new Ue;let Q=null;const xt=new Ue(0,0,0,0);return{setMask:function(dt){Q!==dt&&!U&&(a.colorMask(dt,dt,dt,dt),Q=dt)},setLocked:function(dt){U=dt},setClear:function(dt,mt,Bt,ie,lt){lt===!0&&(dt*=ie,mt*=ie,Bt*=ie),it.set(dt,mt,Bt,ie),xt.equals(it)===!1&&(a.clearColor(dt,mt,Bt,ie),xt.copy(it))},reset:function(){U=!1,Q=null,xt.set(-1,0,0,0)}}}function i(){let U=!1,it=!1,Q=null,xt=null,dt=null;return{setReversed:function(mt){if(it!==mt){const Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),it=mt;const ie=dt;dt=null,this.setClear(ie)}},getReversed:function(){return it},setTest:function(mt){mt?at(a.DEPTH_TEST):Wt(a.DEPTH_TEST)},setMask:function(mt){Q!==mt&&!U&&(a.depthMask(mt),Q=mt)},setFunc:function(mt){if(it&&(mt=Yh[mt]),xt!==mt){switch(mt){case Sr:a.depthFunc(a.NEVER);break;case br:a.depthFunc(a.ALWAYS);break;case wr:a.depthFunc(a.LESS);break;case ys:a.depthFunc(a.LEQUAL);break;case Er:a.depthFunc(a.EQUAL);break;case Tr:a.depthFunc(a.GEQUAL);break;case Ar:a.depthFunc(a.GREATER);break;case Rr:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}xt=mt}},setLocked:function(mt){U=mt},setClear:function(mt){dt!==mt&&(dt=mt,it&&(mt=1-mt),a.clearDepth(mt))},reset:function(){U=!1,Q=null,xt=null,dt=null,it=!1}}}function n(){let U=!1,it=null,Q=null,xt=null,dt=null,mt=null,Bt=null,ie=null,lt=null;return{setTest:function(Ht){U||(Ht?at(a.STENCIL_TEST):Wt(a.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!U&&(a.stencilMask(Ht),it=Ht)},setFunc:function(Ht,te,Et){(Q!==Ht||xt!==te||dt!==Et)&&(a.stencilFunc(Ht,te,Et),Q=Ht,xt=te,dt=Et)},setOp:function(Ht,te,Et){(mt!==Ht||Bt!==te||ie!==Et)&&(a.stencilOp(Ht,te,Et),mt=Ht,Bt=te,ie=Et)},setLocked:function(Ht){U=Ht},setClear:function(Ht){lt!==Ht&&(a.clearStencil(Ht),lt=Ht)},reset:function(){U=!1,it=null,Q=null,xt=null,dt=null,mt=null,Bt=null,ie=null,lt=null}}}const s=new e,r=new i,o=new n;let l={};const c=new WeakMap;let h={},u={},d={},p=new WeakMap,g=[],_=null,f=!1,m=null,M=null,E=null,S=null,w=null,T=null,x=null,v=new wt(0,0,0),L=0,A=!1,I=null,N=null,k=null,C=null,O=null;const Z=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,V=0;const G=a.getParameter(a.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=V>=2);let Y=null,X={};const ct=a.getParameter(a.SCISSOR_BOX),Pt=a.getParameter(a.VIEWPORT),j=new Ue().fromArray(ct),D=new Ue().fromArray(Pt);function yt(U,it,Q,xt){const dt=new Uint8Array(4),mt=a.createTexture();a.bindTexture(U,mt),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Bt=0;Bt<Q;Bt++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(it,0,a.RGBA,1,1,xt,0,a.RGBA,a.UNSIGNED_BYTE,dt):a.texImage2D(it+Bt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,dt);return mt}const ft={};ft[a.TEXTURE_2D]=yt(a.TEXTURE_2D,a.TEXTURE_2D,1),ft[a.TEXTURE_CUBE_MAP]=yt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[a.TEXTURE_2D_ARRAY]=yt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ft[a.TEXTURE_3D]=yt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),at(a.DEPTH_TEST),r.setFunc(ys),W(!1),bt(jo),at(a.CULL_FACE),De(En);function at(U){h[U]!==!0&&(a.enable(U),h[U]=!0)}function Wt(U){h[U]!==!1&&(a.disable(U),h[U]=!1)}function Pe(U,it){return d[U]!==it?(a.bindFramebuffer(U,it),d[U]=it,U===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=it),U===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=it),!0):!1}function Gt(U,it){let Q=g,xt=!1;if(U){Q=p.get(it),Q===void 0&&(Q=[],p.set(it,Q));const dt=U.textures;if(Q.length!==dt.length||Q[0]!==a.COLOR_ATTACHMENT0){for(let mt=0,Bt=dt.length;mt<Bt;mt++)Q[mt]=a.COLOR_ATTACHMENT0+mt;Q.length=dt.length,xt=!0}}else Q[0]!==a.BACK&&(Q[0]=a.BACK,xt=!0);xt&&a.drawBuffers(Q)}function oe(U){return _!==U?(a.useProgram(U),_=U,!0):!1}const de={[Kn]:a.FUNC_ADD,[mh]:a.FUNC_SUBTRACT,[gh]:a.FUNC_REVERSE_SUBTRACT};de[xh]=a.MIN,de[vh]=a.MAX;const jt={[_h]:a.ZERO,[Mh]:a.ONE,[yh]:a.SRC_COLOR,[pc]:a.SRC_ALPHA,[Ah]:a.SRC_ALPHA_SATURATE,[Eh]:a.DST_COLOR,[bh]:a.DST_ALPHA,[Sh]:a.ONE_MINUS_SRC_COLOR,[mc]:a.ONE_MINUS_SRC_ALPHA,[Th]:a.ONE_MINUS_DST_COLOR,[wh]:a.ONE_MINUS_DST_ALPHA,[Rh]:a.CONSTANT_COLOR,[Ch]:a.ONE_MINUS_CONSTANT_COLOR,[Ph]:a.CONSTANT_ALPHA,[Lh]:a.ONE_MINUS_CONSTANT_ALPHA};function De(U,it,Q,xt,dt,mt,Bt,ie,lt,Ht){if(U===En){f===!0&&(Wt(a.BLEND),f=!1);return}if(f===!1&&(at(a.BLEND),f=!0),U!==ph){if(U!==m||Ht!==A){if((M!==Kn||w!==Kn)&&(a.blendEquation(a.FUNC_ADD),M=Kn,w=Kn),Ht)switch(U){case _s:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case jn:a.blendFunc(a.ONE,a.ONE);break;case tl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case el:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case _s:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case jn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case tl:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}E=null,S=null,T=null,x=null,v.set(0,0,0),L=0,m=U,A=Ht}return}dt=dt||it,mt=mt||Q,Bt=Bt||xt,(it!==M||dt!==w)&&(a.blendEquationSeparate(de[it],de[dt]),M=it,w=dt),(Q!==E||xt!==S||mt!==T||Bt!==x)&&(a.blendFuncSeparate(jt[Q],jt[xt],jt[mt],jt[Bt]),E=Q,S=xt,T=mt,x=Bt),(ie.equals(v)===!1||lt!==L)&&(a.blendColor(ie.r,ie.g,ie.b,lt),v.copy(ie),L=lt),m=U,A=!1}function _e(U,it){U.side===Be?Wt(a.CULL_FACE):at(a.CULL_FACE);let Q=U.side===hi;it&&(Q=!Q),W(Q),U.blending===_s&&U.transparent===!1?De(En):De(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const xt=U.stencilWrite;o.setTest(xt),xt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ht(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(a.SAMPLE_ALPHA_TO_COVERAGE):Wt(a.SAMPLE_ALPHA_TO_COVERAGE)}function W(U){I!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),I=U)}function bt(U){U!==uh?(at(a.CULL_FACE),U!==N&&(U===jo?a.cullFace(a.BACK):U===fh?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Wt(a.CULL_FACE),N=U}function R(U){U!==k&&(H&&a.lineWidth(U),k=U)}function ht(U,it,Q){U?(at(a.POLYGON_OFFSET_FILL),(C!==it||O!==Q)&&(C=it,O=Q,r.getReversed()&&(it=-it,Q=-Q),a.polygonOffset(it,Q))):Wt(a.POLYGON_OFFSET_FILL)}function se(U){U?at(a.SCISSOR_TEST):Wt(a.SCISSOR_TEST)}function $t(U){U===void 0&&(U=a.TEXTURE0+Z-1),Y!==U&&(a.activeTexture(U),Y=U)}function Se(U,it,Q){Q===void 0&&(Y===null?Q=a.TEXTURE0+Z-1:Q=Y);let xt=X[Q];xt===void 0&&(xt={type:void 0,texture:void 0},X[Q]=xt),(xt.type!==U||xt.texture!==it)&&(Y!==Q&&(a.activeTexture(Q),Y=Q),a.bindTexture(U,it||ft[U]),xt.type=U,xt.texture=it)}function F(){const U=X[Y];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{a.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Xt(){try{a.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Kt(){try{a.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function rt(){try{a.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ue(){try{a.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Ut(){try{a.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function qt(){try{a.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function P(){try{a.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function y(){try{a.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function $(){try{a.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ot(U){return u[U]!==void 0?u[U]:a.getParameter(U)}function nt(U,it){u[U]!==it&&(a.pixelStorei(U,it),u[U]=it)}function pt(U){j.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function _t(U){D.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),D.copy(U))}function tt(U,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let xt=Q.get(U);xt===void 0&&(xt=a.getUniformBlockIndex(it,U.name),a.uniformBlockBinding(it,xt,xt),Q.set(U,xt))}function et(U,it,Q){const dt=c.get(it).get(U);l[dt]!==Q&&(a.bindBufferBase(a.UNIFORM_BUFFER,dt,Q),l[dt]=Q)}function gt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,X={},d={},l={},p=new WeakMap,g=[],_=null,f=!1,m=null,M=null,E=null,S=null,w=null,T=null,x=null,v=new wt(0,0,0),L=0,A=!1,I=null,N=null,k=null,C=null,O=null,j.set(0,0,a.canvas.width,a.canvas.height),D.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:at,disable:Wt,bindFramebuffer:Pe,drawBuffers:Gt,useProgram:oe,setBlending:De,setMaterial:_e,setFlipSided:W,setCullFace:bt,setLineWidth:R,setPolygonOffset:ht,setScissorTest:se,activeTexture:$t,bindTexture:Se,unbindTexture:F,compressedTexImage2D:ee,compressedTexImage3D:Xt,texImage2D:y,texImage3D:$,pixelStorei:nt,getParameter:ot,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:qt,texStorage3D:P,texSubImage2D:Kt,texSubImage3D:rt,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ut,scissor:pt,viewport:_t,reset:gt}}function Sm(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,u=new Set;let d;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(P=>g.delete(P));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,y){return f?new OffscreenCanvas(P,y):ba("canvas")}function M(P,y,$){let ot=1;const nt=qt(P);if((nt.width>$||nt.height>$)&&(ot=$/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pt=Math.floor(ot*nt.width),_t=Math.floor(ot*nt.height);d===void 0&&(d=m(pt,_t));const tt=y?m(pt,_t):d;return tt.width=pt,tt.height=_t,tt.getContext("2d").drawImage(P,0,0,pt,_t),Yt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+pt+"x"+_t+")."),tt}else return"data"in P&&Yt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function E(P){return P.generateMipmaps}function S(P){a.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function T(P,y,$,ot,nt,pt=!1){if(P!==null){if(a[P]!==void 0)return a[P];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t;ot&&(_t=t.get("EXT_texture_norm16"),_t||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===a.RED&&($===a.FLOAT&&(tt=a.R32F),$===a.HALF_FLOAT&&(tt=a.R16F),$===a.UNSIGNED_BYTE&&(tt=a.R8),$===a.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),$===a.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),y===a.RED_INTEGER&&($===a.UNSIGNED_BYTE&&(tt=a.R8UI),$===a.UNSIGNED_SHORT&&(tt=a.R16UI),$===a.UNSIGNED_INT&&(tt=a.R32UI),$===a.BYTE&&(tt=a.R8I),$===a.SHORT&&(tt=a.R16I),$===a.INT&&(tt=a.R32I)),y===a.RG&&($===a.FLOAT&&(tt=a.RG32F),$===a.HALF_FLOAT&&(tt=a.RG16F),$===a.UNSIGNED_BYTE&&(tt=a.RG8),$===a.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),$===a.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),y===a.RG_INTEGER&&($===a.UNSIGNED_BYTE&&(tt=a.RG8UI),$===a.UNSIGNED_SHORT&&(tt=a.RG16UI),$===a.UNSIGNED_INT&&(tt=a.RG32UI),$===a.BYTE&&(tt=a.RG8I),$===a.SHORT&&(tt=a.RG16I),$===a.INT&&(tt=a.RG32I)),y===a.RGB_INTEGER&&($===a.UNSIGNED_BYTE&&(tt=a.RGB8UI),$===a.UNSIGNED_SHORT&&(tt=a.RGB16UI),$===a.UNSIGNED_INT&&(tt=a.RGB32UI),$===a.BYTE&&(tt=a.RGB8I),$===a.SHORT&&(tt=a.RGB16I),$===a.INT&&(tt=a.RGB32I)),y===a.RGBA_INTEGER&&($===a.UNSIGNED_BYTE&&(tt=a.RGBA8UI),$===a.UNSIGNED_SHORT&&(tt=a.RGBA16UI),$===a.UNSIGNED_INT&&(tt=a.RGBA32UI),$===a.BYTE&&(tt=a.RGBA8I),$===a.SHORT&&(tt=a.RGBA16I),$===a.INT&&(tt=a.RGBA32I)),y===a.RGB&&($===a.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),$===a.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),$===a.UNSIGNED_INT_5_9_9_9_REV&&(tt=a.RGB9_E5),$===a.UNSIGNED_INT_10F_11F_11F_REV&&(tt=a.R11F_G11F_B10F)),y===a.RGBA){const et=pt?Sa:he.getTransfer(nt);$===a.FLOAT&&(tt=a.RGBA32F),$===a.HALF_FLOAT&&(tt=a.RGBA16F),$===a.UNSIGNED_BYTE&&(tt=et===Me?a.SRGB8_ALPHA8:a.RGBA8),$===a.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),$===a.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),$===a.UNSIGNED_SHORT_4_4_4_4&&(tt=a.RGBA4),$===a.UNSIGNED_SHORT_5_5_5_1&&(tt=a.RGB5_A1)}return(tt===a.R16F||tt===a.R32F||tt===a.RG16F||tt===a.RG32F||tt===a.RGBA16F||tt===a.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(P,y){let $;return P?y===null||y===Oi||y===es?$=a.DEPTH24_STENCIL8:y===Ci?$=a.DEPTH32F_STENCIL8:y===bs&&($=a.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Oi||y===es?$=a.DEPTH_COMPONENT24:y===Ci?$=a.DEPTH_COMPONENT32F:y===bs&&($=a.DEPTH_COMPONENT16),$}function v(P,y){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==ti&&P.minFilter!==di?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function L(P){const y=new WeakRef(P);i.get(P).__ref=y,g.add(y),_.register(P,y,y)}function A(P){const y=i.get(P).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function I(P){k(P.target)}function N(P){C(P.target)}function k(P){P.removeEventListener("dispose",I),A(P),Z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",N),A(P),V(P)}function O(){for(const P of g){const y=P.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):k(y))}g.clear(),u.clear()}function Z(P){const y=i.get(P);if(y.__webglInit===void 0)return;const $=P.source,ot=p.get($);if(ot){const nt=ot[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(P),Object.keys(ot).length===0&&p.delete($)}i.remove(P)}function H(P){const y=i.get(P);a.deleteTexture(y.__webglTexture);const $=P.source,ot=p.get($);delete ot[y.__cacheKey],r.memory.textures--}function V(P){const y=i.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();const $=P.depthTexture;if($&&$.renderTarget===P&&k($),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(y.__webglFramebuffer[nt]))for(let pt=0;pt<y.__webglFramebuffer[nt].length;pt++)a.deleteFramebuffer(y.__webglFramebuffer[nt][pt]);else a.deleteFramebuffer(y.__webglFramebuffer[nt]);y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer[nt])}else{if(Array.isArray(y.__webglFramebuffer))for(let nt=0;nt<y.__webglFramebuffer.length;nt++)a.deleteFramebuffer(y.__webglFramebuffer[nt]);else a.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&a.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let nt=0;nt<y.__webglColorRenderbuffer.length;nt++)y.__webglColorRenderbuffer[nt]&&a.deleteRenderbuffer(y.__webglColorRenderbuffer[nt]);y.__webglDepthRenderbuffer&&a.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ot=P.textures;for(let nt=0,pt=ot.length;nt<pt;nt++){const _t=i.get(ot[nt]);_t.__webglTexture&&(a.deleteTexture(_t.__webglTexture),r.memory.textures--),i.remove(ot[nt])}i.remove(P)}let G=0;function Y(){G=0}function X(){return G}function ct(P){G=P}function Pt(){const P=G;return P>=n.maxTextures&&Yt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,P}function j(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function D(P,y){const $=i.get(P);if(P.isVideoTexture&&ue(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const ot=P.image;if(ot===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e($,P,y);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,$.__webglTexture,a.TEXTURE0+y)}function yt(P,y){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){_e($,P,y);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,$.__webglTexture,a.TEXTURE0+y)}function ft(P,y){const $=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){_e($,P,y);return}e.bindTexture(a.TEXTURE_3D,$.__webglTexture,a.TEXTURE0+y)}function at(P,y){const $=i.get(P);if(P.version>0&&$.__version!==P.version){W($,P,y);return}e.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture,a.TEXTURE0+y)}const Wt={[pn]:a.REPEAT,[Yi]:a.CLAMP_TO_EDGE,[Cr]:a.MIRRORED_REPEAT},Pe={[ti]:a.NEAREST,[Nh]:a.NEAREST_MIPMAP_NEAREST,[Is]:a.NEAREST_MIPMAP_LINEAR,[di]:a.LINEAR,[Ha]:a.LINEAR_MIPMAP_NEAREST,[dn]:a.LINEAR_MIPMAP_LINEAR},Gt={[zh]:a.NEVER,[Tc]:a.ALWAYS,[Bh]:a.LESS,[wc]:a.LEQUAL,[kh]:a.EQUAL,[Ec]:a.GEQUAL,[Gh]:a.GREATER,[Hh]:a.NOTEQUAL};function oe(P,y){if(y.type===Ci&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===di||y.magFilter===Ha||y.magFilter===Is||y.magFilter===dn||y.minFilter===di||y.minFilter===Ha||y.minFilter===Is||y.minFilter===dn)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,Wt[y.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,Wt[y.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,Wt[y.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,Pe[y.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,Pe[y.minFilter]),y.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,Gt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ti||y.minFilter!==Is&&y.minFilter!==dn||y.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");a.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function de(P,y){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",I),L(y));const ot=y.source;let nt=p.get(ot);nt===void 0&&(nt={},p.set(ot,nt));const pt=j(y);if(pt!==P.__cacheKey){nt[pt]===void 0&&(nt[pt]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,$=!0),nt[pt].usedTimes++;const _t=nt[P.__cacheKey];_t!==void 0&&(nt[P.__cacheKey].usedTimes--,_t.usedTimes===0&&H(y)),P.__cacheKey=pt,P.__webglTexture=nt[pt].texture}return $}function jt(P,y,$){return Math.floor(Math.floor(P/$)/y)}function De(P,y,$,ot){const pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,y.width,y.height,$,ot,y.data);else{pt.sort((U,it)=>U.start-it.start);let _t=0;for(let U=1;U<pt.length;U++){const it=pt[_t],Q=pt[U],xt=it.start+it.count,dt=jt(Q.start,y.width,4),mt=jt(it.start,y.width,4);Q.start<=xt+1&&dt===mt&&jt(Q.start+Q.count-1,y.width,4)===dt?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++_t,pt[_t]=Q)}pt.length=_t+1;const tt=e.getParameter(a.UNPACK_ROW_LENGTH),et=e.getParameter(a.UNPACK_SKIP_PIXELS),gt=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,y.width);for(let U=0,it=pt.length;U<it;U++){const Q=pt[U],xt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),mt=xt%y.width,Bt=Math.floor(xt/y.width),ie=dt,lt=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(a.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(a.TEXTURE_2D,0,mt,Bt,ie,lt,$,ot,y.data)}P.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,tt),e.pixelStorei(a.UNPACK_SKIP_PIXELS,et),e.pixelStorei(a.UNPACK_SKIP_ROWS,gt)}}function _e(P,y,$){let ot=a.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=a.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=a.TEXTURE_3D);const nt=de(P,y),pt=y.source;e.bindTexture(ot,P.__webglTexture,a.TEXTURE0+$);const _t=i.get(pt);if(pt.version!==_t.__version||nt===!0){if(e.activeTexture(a.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const lt=he.getPrimaries(he.workingColorSpace),Ht=y.colorSpace===cn?null:he.getPrimaries(y.colorSpace),te=y.colorSpace===cn||lt===Ht?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment);let et=M(y.image,!1,n.maxTextureSize);et=Ut(y,et);const gt=s.convert(y.format,y.colorSpace),U=s.convert(y.type);let it=T(y.internalFormat,gt,U,y.normalized,y.colorSpace,y.isVideoTexture);oe(ot,y);let Q;const xt=y.mipmaps,dt=y.isVideoTexture!==!0,mt=_t.__version===void 0||nt===!0,Bt=pt.dataReady,ie=v(y,et);if(y.isDepthTexture)it=x(y.format===un,y.type),mt&&(dt?e.texStorage2D(a.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(a.TEXTURE_2D,0,it,et.width,et.height,0,gt,U,null));else if(y.isDataTexture)if(xt.length>0){dt&&mt&&e.texStorage2D(a.TEXTURE_2D,ie,it,xt[0].width,xt[0].height);for(let lt=0,Ht=xt.length;lt<Ht;lt++)Q=xt[lt],dt?Bt&&e.texSubImage2D(a.TEXTURE_2D,lt,0,0,Q.width,Q.height,gt,U,Q.data):e.texImage2D(a.TEXTURE_2D,lt,it,Q.width,Q.height,0,gt,U,Q.data);y.generateMipmaps=!1}else dt?(mt&&e.texStorage2D(a.TEXTURE_2D,ie,it,et.width,et.height),Bt&&De(y,et,gt,U)):e.texImage2D(a.TEXTURE_2D,0,it,et.width,et.height,0,gt,U,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){dt&&mt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ie,it,xt[0].width,xt[0].height,et.depth);for(let lt=0,Ht=xt.length;lt<Ht;lt++)if(Q=xt[lt],y.format!==Ui)if(gt!==null)if(dt){if(Bt)if(y.layerUpdates.size>0){const te=Nl(Q.width,Q.height,y.format,y.type);for(const Et of y.layerUpdates){const be=Q.data.subarray(Et*te/Q.data.BYTES_PER_ELEMENT,(Et+1)*te/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,lt,0,0,Et,Q.width,Q.height,1,gt,be)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,lt,0,0,0,Q.width,Q.height,et.depth,gt,Q.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,lt,it,Q.width,Q.height,et.depth,0,Q.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Bt&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,lt,0,0,0,Q.width,Q.height,et.depth,gt,U,Q.data):e.texImage3D(a.TEXTURE_2D_ARRAY,lt,it,Q.width,Q.height,et.depth,0,gt,U,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{dt&&mt&&e.texStorage2D(a.TEXTURE_2D,ie,it,xt[0].width,xt[0].height);for(let lt=0,Ht=xt.length;lt<Ht;lt++)Q=xt[lt],y.format!==Ui?gt!==null?dt?Bt&&e.compressedTexSubImage2D(a.TEXTURE_2D,lt,0,0,Q.width,Q.height,gt,Q.data):e.compressedTexImage2D(a.TEXTURE_2D,lt,it,Q.width,Q.height,0,Q.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Bt&&e.texSubImage2D(a.TEXTURE_2D,lt,0,0,Q.width,Q.height,gt,U,Q.data):e.texImage2D(a.TEXTURE_2D,lt,it,Q.width,Q.height,0,gt,U,Q.data)}else if(y.isDataArrayTexture)if(dt){if(mt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ie,it,et.width,et.height,et.depth),Bt)if(y.layerUpdates.size>0){const lt=Nl(et.width,et.height,y.format,y.type);for(const Ht of y.layerUpdates){const te=et.data.subarray(Ht*lt/et.data.BYTES_PER_ELEMENT,(Ht+1)*lt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Ht,et.width,et.height,1,gt,U,te)}y.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,U,et.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,gt,U,et.data);else if(y.isData3DTexture)dt?(mt&&e.texStorage3D(a.TEXTURE_3D,ie,it,et.width,et.height,et.depth),Bt&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,U,et.data)):e.texImage3D(a.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,gt,U,et.data);else if(y.isFramebufferTexture){if(mt)if(dt)e.texStorage2D(a.TEXTURE_2D,ie,it,et.width,et.height);else{let lt=et.width,Ht=et.height;for(let te=0;te<ie;te++)e.texImage2D(a.TEXTURE_2D,te,it,lt,Ht,0,gt,U,null),lt>>=1,Ht>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in a){const lt=a.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),et.parentNode!==lt){lt.appendChild(et),u.add(y),lt.onpaint=Ht=>{const te=Ht.changedElements;for(const Et of u)te.includes(Et.image)&&(Et.needsUpdate=!0)},lt.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,et);else{const te=a.RGBA,Et=a.RGBA,be=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,te,Et,be,et)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(xt.length>0){if(dt&&mt){const lt=qt(xt[0]);e.texStorage2D(a.TEXTURE_2D,ie,it,lt.width,lt.height)}for(let lt=0,Ht=xt.length;lt<Ht;lt++)Q=xt[lt],dt?Bt&&e.texSubImage2D(a.TEXTURE_2D,lt,0,0,gt,U,Q):e.texImage2D(a.TEXTURE_2D,lt,it,gt,U,Q);y.generateMipmaps=!1}else if(dt){if(mt){const lt=qt(et);e.texStorage2D(a.TEXTURE_2D,ie,it,lt.width,lt.height)}Bt&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,gt,U,et)}else e.texImage2D(a.TEXTURE_2D,0,it,gt,U,et);E(y)&&y.mipmapsAutoUpdate===!0&&S(ot),_t.__version=pt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function W(P,y,$){if(y.image.length!==6)return;const ot=de(P,y),nt=y.source;e.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+$);const pt=i.get(nt);if(nt.version!==pt.__version||ot===!0){e.activeTexture(a.TEXTURE0+$);const _t=he.getPrimaries(he.workingColorSpace),tt=y.colorSpace===cn?null:he.getPrimaries(y.colorSpace),et=y.colorSpace===cn||_t===tt?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const gt=y.isCompressedTexture||y.image[0].isCompressedTexture,U=y.image[0]&&y.image[0].isDataTexture,it=[];for(let Et=0;Et<6;Et++)!gt&&!U?it[Et]=M(y.image[Et],!0,n.maxCubemapSize):it[Et]=U?y.image[Et].image:y.image[Et],it[Et]=Ut(y,it[Et]);const Q=it[0],xt=s.convert(y.format,y.colorSpace),dt=s.convert(y.type);let mt=T(y.internalFormat,xt,dt,y.normalized,y.colorSpace);const Bt=y.isVideoTexture!==!0,ie=pt.__version===void 0||ot===!0,lt=nt.dataReady;let Ht=v(y,Q);oe(a.TEXTURE_CUBE_MAP,y);let te;if(y.isDepthTexture){if(mt=x(y.format===un,y.type),ie)if(Bt)e.texStorage2D(a.TEXTURE_CUBE_MAP,1,mt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,Q.width,Q.height,0,xt,dt,null)}else if(gt){Bt&&ie&&e.texStorage2D(a.TEXTURE_CUBE_MAP,Ht,mt,Q.width,Q.height);for(let Et=0;Et<6;Et++){te=it[Et].mipmaps;for(let be=0;be<te.length;be++){const Ye=te[be];y.format!==Ui?xt!==null?Bt?lt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,0,0,Ye.width,Ye.height,xt,Ye.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,mt,Ye.width,Ye.height,0,Ye.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,0,0,Ye.width,Ye.height,xt,dt,Ye.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be,mt,Ye.width,Ye.height,0,xt,dt,Ye.data)}}}else{if(te=y.mipmaps,Bt&&ie){te.length>0&&Ht++;const Et=qt(it[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,Ht,mt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(U){Bt?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,it[Et].width,it[Et].height,xt,dt,it[Et].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,it[Et].width,it[Et].height,0,xt,dt,it[Et].data);for(let be=0;be<te.length;be++){const Qi=te[be].image[Et].image;Bt?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,0,0,Qi.width,Qi.height,xt,dt,Qi.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,mt,Qi.width,Qi.height,0,xt,dt,Qi.data)}}else{Bt?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,xt,dt,it[Et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,mt,xt,dt,it[Et]);for(let be=0;be<te.length;be++){const Ye=te[be];Bt?lt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,0,0,xt,dt,Ye.image[Et]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Et,be+1,mt,xt,dt,Ye.image[Et])}}}E(y)&&y.mipmapsAutoUpdate===!0&&S(a.TEXTURE_CUBE_MAP),pt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function bt(P,y,$,ot,nt,pt){const _t=s.convert($.format,$.colorSpace),tt=s.convert($.type),et=T($.internalFormat,_t,tt,$.normalized,$.colorSpace),gt=i.get(y),U=i.get($);if(U.__renderTarget=y,!gt.__hasExternalTextures){const it=Math.max(1,y.width>>pt),Q=Math.max(1,y.height>>pt);nt===a.TEXTURE_3D||nt===a.TEXTURE_2D_ARRAY?e.texImage3D(nt,pt,et,it,Q,y.depth,0,_t,tt,null):e.texImage2D(nt,pt,et,it,Q,0,_t,tt,null)}e.bindFramebuffer(a.FRAMEBUFFER,P),rt(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ot,nt,U.__webglTexture,0,Kt(y)):(nt===a.TEXTURE_2D||nt>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,ot,nt,U.__webglTexture,pt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function R(P,y,$){if(a.bindRenderbuffer(a.RENDERBUFFER,P),y.depthBuffer){const ot=y.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,pt=x(y.stencilBuffer,nt),_t=y.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;rt(y)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Kt(y),pt,y.width,y.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Kt(y),pt,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,pt,y.width,y.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,_t,a.RENDERBUFFER,P)}else{const ot=y.textures;for(let nt=0;nt<ot.length;nt++){const pt=ot[nt],_t=s.convert(pt.format,pt.colorSpace),tt=s.convert(pt.type),et=T(pt.internalFormat,_t,tt,pt.normalized,pt.colorSpace);rt(y)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Kt(y),et,y.width,y.height):$?a.renderbufferStorageMultisample(a.RENDERBUFFER,Kt(y),et,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,et,y.width,y.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function ht(P,y,$){const ot=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const nt=i.get(y.depthTexture);nt.__renderTarget=y;const pt=ot?y.depthTexture.image[0]:y.depthTexture.image;(!nt.__webglTexture||pt.width!==y.width||pt.height!==y.height)&&(pt.width=y.width,pt.height=y.height,y.depthTexture.needsUpdate=!0),ot?at(y.depthTexture,0):D(y.depthTexture,0);const _t=nt.__webglTexture,tt=Kt(y),et=ot?a.TEXTURE_CUBE_MAP_POSITIVE_X+$:a.TEXTURE_2D,gt=y.depthTexture.format===un?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(y.depthTexture.format===mn)rt(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,gt,et,_t,0,tt):a.framebufferTexture2D(a.FRAMEBUFFER,gt,et,_t,0);else if(y.depthTexture.format===un)rt(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,gt,et,_t,0,tt):a.framebufferTexture2D(a.FRAMEBUFFER,gt,et,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(P){const y=i.get(P),$=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const ot=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ot){const nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=ot}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let ot=0;ot<6;ot++)ht(y.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?ht(y.__webglFramebuffer[0],P,0):ht(y.__webglFramebuffer,P,0);else if($){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=a.createRenderbuffer(),R(y.__webglDepthbuffer[ot],P,!1);else{const nt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer[ot];a.bindRenderbuffer(a.RENDERBUFFER,pt),a.framebufferRenderbuffer(a.FRAMEBUFFER,nt,a.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=a.createRenderbuffer(),R(y.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,pt),a.framebufferRenderbuffer(a.FRAMEBUFFER,nt,a.RENDERBUFFER,pt)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function $t(P,y,$){const ot=i.get(P);y!==void 0&&bt(ot.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),$!==void 0&&se(P)}function Se(P){const y=P.texture,$=i.get(P),ot=i.get(y);P.addEventListener("dispose",N),L(P);const nt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,_t=nt.length>1;if(_t||(ot.__webglTexture===void 0&&(ot.__webglTexture=a.createTexture()),ot.__version=y.version,r.memory.textures++),pt){$.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){$.__webglFramebuffer[tt]=[];for(let et=0;et<y.mipmaps.length;et++)$.__webglFramebuffer[tt][et]=a.createFramebuffer()}else $.__webglFramebuffer[tt]=a.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)$.__webglFramebuffer[tt]=a.createFramebuffer()}else $.__webglFramebuffer=a.createFramebuffer();if(_t)for(let tt=0,et=nt.length;tt<et;tt++){const gt=i.get(nt[tt]);gt.__webglTexture===void 0&&(gt.__webglTexture=a.createTexture(),r.memory.textures++)}if(P.samples>0&&rt(P)===!1){$.__webglMultisampledFramebuffer=a.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){const et=nt[tt];$.__webglColorRenderbuffer[tt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,$.__webglColorRenderbuffer[tt]);const gt=s.convert(et.format,et.colorSpace),U=s.convert(et.type),it=T(et.internalFormat,gt,U,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),Q=Kt(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,Q,it,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+tt,a.RENDERBUFFER,$.__webglColorRenderbuffer[tt])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=a.createRenderbuffer(),R($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(pt){e.bindTexture(a.TEXTURE_CUBE_MAP,ot.__webglTexture),oe(a.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)bt($.__webglFramebuffer[tt][et],P,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else bt($.__webglFramebuffer[tt],P,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(y)?S(a.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,et=nt.length;tt<et;tt++){const gt=nt[tt],U=i.get(gt);let it=a.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(it,U.__webglTexture),oe(it,gt),bt($.__webglFramebuffer,P,gt,a.COLOR_ATTACHMENT0+tt,it,0),E(gt)&&S(it)}e.unbindTexture()}else{let tt=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(tt,ot.__webglTexture),oe(tt,y),y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)bt($.__webglFramebuffer[et],P,y,a.COLOR_ATTACHMENT0,tt,et);else bt($.__webglFramebuffer,P,y,a.COLOR_ATTACHMENT0,tt,0);E(y)?S(tt):y.mipmaps.length>0&&a.texParameteri(tt,a.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&se(P)}function F(P){const y=P.textures;for(let $=0,ot=y.length;$<ot;$++){const nt=y[$];if(E(nt)&&nt.mipmapsAutoUpdate===!0){const pt=w(P),_t=i.get(nt).__webglTexture;e.bindTexture(pt,_t),S(pt),e.unbindTexture()}}}const ee=[];function Xt(P){if(P.samples>0){if(rt(P)===!1){const y=P.textures,$=P.width,ot=P.height;let nt=a.COLOR_BUFFER_BIT;const pt=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,_t=i.get(P),tt=y.length>1;if(tt)for(let gt=0;gt<y.length;gt++)e.bindFramebuffer(a.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,_t.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let gt=0;gt<y.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=a.STENCIL_BUFFER_BIT)),tt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);const U=i.get(y[gt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,U,0)}a.blitFramebuffer(0,0,$,ot,0,0,$,ot,nt,a.NEAREST),l===!0&&(ee.length=0,ee.push(a.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ee.push(pt),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),tt)for(let gt=0;gt<y.length;gt++){e.bindFramebuffer(a.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,_t.__webglColorRenderbuffer[gt]);const U=i.get(y[gt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,_t.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.TEXTURE_2D,U,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const y=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[y])}}}function Kt(P){return Math.min(n.maxSamples,P.samples)}function rt(P){const y=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ue(P){const y=r.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Ut(P,y){const $=P.colorSpace,ot=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==ya&&$!==cn&&(he.getTransfer($)===Me?(ot!==Ui||nt!==vi)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",$)),y}function qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Y,this.getTextureUnits=X,this.setTextureUnits=ct,this.setTexture2D=D,this.setTexture2DArray=yt,this.setTexture3D=ft,this.setTextureCube=at,this.rebindTextures=$t,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=rt,this.dispose=O}function bm(a,t){function e(i,n=cn){let s;const r=he.getTransfer(n);if(i===vi)return a.UNSIGNED_BYTE;if(i===Mo)return a.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Mc)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===yc)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return a.BYTE;if(i===_c)return a.SHORT;if(i===bs)return a.UNSIGNED_SHORT;if(i===_o)return a.INT;if(i===Oi)return a.UNSIGNED_INT;if(i===Ci)return a.FLOAT;if(i===fi)return a.HALF_FLOAT;if(i===Sc)return a.ALPHA;if(i===bc)return a.RGB;if(i===Ui)return a.RGBA;if(i===mn)return a.DEPTH_COMPONENT;if(i===un)return a.DEPTH_STENCIL;if(i===So)return a.RED;if(i===bo)return a.RED_INTEGER;if(i===Rn)return a.RG;if(i===wo)return a.RG_INTEGER;if(i===Eo)return a.RGBA_INTEGER;if(i===ua||i===fa||i===pa||i===ma)if(r===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pr||i===Lr||i===Ir||i===Dr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ir)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nr||i===Ur||i===Or||i===Fr||i===zr||i===_a||i===Br)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nr||i===Ur)return r===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Or)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fr)return s.COMPRESSED_R11_EAC;if(i===zr)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_a)return s.COMPRESSED_RG11_EAC;if(i===Br)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kr||i===Gr||i===Hr||i===Vr||i===Wr||i===Xr||i===qr||i===Yr||i===$r||i===Kr||i===Zr||i===Jr||i===Qr||i===jr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$r)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jr)return r===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===to||i===eo||i===io)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===to)return r===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===io)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===no||i===so||i===Ma||i===ao)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===no)return s.COMPRESSED_RED_RGTC1_EXT;if(i===so)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ao)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Em=`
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

}`;class Tm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new zc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ui({vertexShader:wm,fragmentShader:Em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Am extends Pn{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new Tm,m={},M=e.getContextAttributes();let E=null,S=null;const w=[],T=[],x=new Vt;let v=null,L=null;const A=new xi;A.viewport=new Ue;const I=new xi;I.viewport=new Ue;const N=[A,I],k=new Od;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let D=w[j];return D===void 0&&(D=new Ja,w[j]=D),D.getTargetRaySpace()},this.getControllerGrip=function(j){let D=w[j];return D===void 0&&(D=new Ja,w[j]=D),D.getGripSpace()},this.getHand=function(j){let D=w[j];return D===void 0&&(D=new Ja,w[j]=D),D.getHandSpace()};function Z(j){const D=T.indexOf(j.inputSource);if(D===-1)return;const yt=w[D];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||r),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",V);for(let j=0;j<w.length;j++){const D=T[j];D!==null&&(T[j]=null,w[j].disconnect(D))}C=null,O=null,f.reset();for(const j in m)delete m[j];if(t.setRenderTarget(E),p=null,d=null,u=null,n=null,S=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(x.width,x.height,!1),L!==null){const j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",H),n.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,ft=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?un:mn,ft=M.stencil?es:Oi);const Wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new pi(d.textureWidth,d.textureHeight,{format:Ui,type:vi,depthTexture:new is(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new pi(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Pt.setContext(n),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function V(j){for(let D=0;D<j.removed.length;D++){const yt=j.removed[D],ft=T.indexOf(yt);ft>=0&&(T[ft]=null,w[ft].disconnect(yt))}for(let D=0;D<j.added.length;D++){const yt=j.added[D];let ft=T.indexOf(yt);if(ft===-1){for(let Wt=0;Wt<w.length;Wt++)if(Wt>=T.length){T.push(yt),ft=Wt;break}else if(T[Wt]===null){T[Wt]=yt,ft=Wt;break}if(ft===-1)break}const at=w[ft];at&&at.connect(yt)}}function G(j,D){D===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(D.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let D=j.near,yt=j.far;f.texture!==null&&(f.depthNear>0&&(D=f.depthNear),f.depthFar>0&&(yt=f.depthFar)),k.near=I.near=A.near=D,k.far=I.far=A.far=yt,(C!==k.near||O!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,O=k.far),k.layers.mask=j.layers.mask|6,A.layers.mask=k.layers.mask&-5,I.layers.mask=k.layers.mask&-3;const ft=j.parent,at=k.cameras;G(k,ft);for(let Wt=0;Wt<at.length;Wt++)G(at[Wt],ft);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,k,ft)};function Y(j,D,yt){yt===null?j.matrix.copy(D.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(D.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=wa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(k)},this.getCameraTexture=function(j){return m[j]};let X=null;function ct(j,D){if(h=D.getViewerPose(c||r),g=D,h!==null){const yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let ft=!1;yt.length!==k.cameras.length&&(k.cameras.length=0,ft=!0);for(let Gt=0;Gt<yt.length;Gt++){const oe=yt[Gt];let de=null;if(p!==null)de=p.getViewport(oe);else{const De=u.getViewSubImage(d,oe);de=De.viewport,Gt===0&&(t.setRenderTargetTextures(S,De.colorTexture,De.depthStencilTexture),t.setRenderTarget(S))}let jt=N[Gt];jt===void 0&&(jt=new xi,jt.layers.enable(Gt),jt.viewport=new Ue,N[Gt]=jt),jt.matrix.fromArray(oe.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(oe.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(de.x,de.y,de.width,de.height),Gt===0&&(k.matrix.copy(jt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ft===!0&&k.cameras.push(jt)}const at=n.enabledFeatures;if(at&&at.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const Gt=u.getDepthInformation(yt[0]);Gt&&Gt.isValid&&Gt.texture&&f.init(Gt,n.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Gt=0;Gt<yt.length;Gt++){const oe=yt[Gt].camera;if(oe){let de=m[oe];de||(de=new zc,m[oe]=de);const jt=u.getCameraImage(oe);de.sourceTexture=jt}}}}for(let yt=0;yt<w.length;yt++){const ft=T[yt],at=w[yt];ft!==null&&at!==void 0&&at.update(ft,D,c||r)}X&&X(j,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),g=null}const Pt=new Vc;Pt.setAnimationLoop(ct),this.setAnimationLoop=function(j){X=j},this.dispose=function(){}}}const Rm=new ge,jc=new Zt;jc.set(-1,0,0,0,1,0,0,0,1);function Cm(a,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Bc(a)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function n(f,m,M,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(f,m):m.isMeshLambertMaterial?(s(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(f,m),u(f,m)):m.isMeshPhongMaterial?(s(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(s(f,m),g(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),_(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,M,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===hi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===hi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const M=t.get(m),E=M.envMap,S=M.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(jc),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,M,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=E*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const M=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Pm(a,t,e,i){let n={},s={};function r(M,E){const S=E.program;i.uniformBlockBinding(M,S,n[M.id])}function o(M,E){let S=n[M.id];S===void 0&&(g(M),S=l(M),n[M.id]=S,M.addEventListener("dispose",f));const w=E.program;i.updateUBOMapping(M,w);const T=t.render.frame;s[M.id]!==T&&(c(M),s[M.id]=T)}function l(M){const E=a.createBuffer(),S=M.__size,w=M.usage;return a.bindBuffer(a.UNIFORM_BUFFER,E),a.bufferData(a.UNIFORM_BUFFER,S,w),a.bindBuffer(a.UNIFORM_BUFFER,null),E}function c(M){const E=n[M.id],S=M.uniforms,w=M.__cache;a.bindBuffer(a.UNIFORM_BUFFER,E);for(let T=0,x=S.length;T<x;T++){const v=S[T];if(Array.isArray(v))for(let L=0,A=v.length;L<A;L++)h(v[L],T,L,w);else h(v,T,0,w)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function h(M,E,S,w){if(d(M,E,S,w)===!0){const T=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let L=0;L<x.length;L++){const A=x[L],I=_(A,!0);u(A,M.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,T,M.__data)}}function u(M,E,S){typeof M=="number"||typeof M=="boolean"?E[S]=M:M.isMatrix3?(E[S]=M.elements[0],E[S+1]=M.elements[1],E[S+2]=M.elements[2],E[S+3]=0,E[S+4]=M.elements[3],E[S+5]=M.elements[4],E[S+6]=M.elements[5],E[S+7]=0,E[S+8]=M.elements[6],E[S+9]=M.elements[7],E[S+10]=M.elements[8],E[S+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-S),S):M.toArray(E,S)}function d(M,E,S,w){const T=M.value,x=E+"_"+S;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);const v=w[x];let L=!1;for(let A=0;A<T.length;A++)p(T[A],v,A)===!0&&(L=!0);return L}return p(T,w,x)}function p(M,E,S){if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:ArrayBuffer.isView(M)?E[S]=M.slice():E[S]=M.clone(),!0;{const w=E[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){const E=M.uniforms;let S=0;const w=16;for(let x=0,v=E.length;x<v;x++){const L=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,I=L.length;A<I;A++){const N=L[A],k=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(E[x])||Array.isArray(N.value);let O=S;for(let H=0,V=k.length;H<V;H++){const G=k[H],Y=_(G,C),X=S%w,ct=X%Y.boundary,Pt=X+ct;S+=ct,Pt!==0&&w-Pt<Y.storage&&(S+=w-Pt),H===0&&(O=S),S+=Y.storage}const Z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Z((S-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}const T=S%w;return T>0&&(S+=w-T),M.__size=S,M.__cache={},this}function _(M,E){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(M){const E=M.target;E.removeEventListener("dispose",f),a.deleteBuffer(n[E.id]),delete n[E.id],delete s[E.id]}function m(){for(const M in n)a.deleteBuffer(n[M]);n={},s={}}return{bind:r,update:o,dispose:m}}const Lm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function Im(){return Di===null&&(Di=new Dc(Lm,16,16,Rn,fi),Di.name="DFG_LUT",Di.minFilter=di,Di.magFilter=di,Di.wrapS=Yi,Di.wrapT=Yi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class Dm{constructor(t={}){const{canvas:e=Xh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=vi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const _=p,f=new Set([Eo,wo,bo]),m=new Set([vi,Oi,bs,es,Mo,yo]),M=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const x=[],v=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,N=null,k=null,C=null,O=null;this._outputColorSpace=Oe;let Z=0,H=0,V=null,G=-1,Y=null;const X=new Ue,ct=new Ue;let Pt=null;const j=new wt(0);let D=0,yt=e.width,ft=e.height,at=1,Wt=null,Pe=null;const Gt=new Ue(0,0,yt,ft),oe=new Ue(0,0,yt,ft);let de=!1;const jt=new Es,De=new Po;let _e=!1,W=!1;const bt=new ge,R=new B,ht=new Ue,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function Se(){return V===null?at:1}let F=i;function ee(b,z){return e.getContext(b,z)}let Xt,Kt,rt,ue,Ut,qt,P,y,$,ot,nt,pt,_t,tt,et,gt,U,it,Q,xt,dt,mt,Bt;try{const b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${uo}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Et,!1),F===null){const z="webgl2";if(F=ee(z,b),F===null)throw ee(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(b){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ve("WebGLRenderer: "+b.message),b}function ie(){Xt=new Op(F),Xt.init(),dt=new bm(F,Xt),Kt=new Ep(F,Xt,t,dt),rt=new ym(F,Xt),Kt.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),k=F.createFramebuffer(),C=F.createFramebuffer(),O=F.createFramebuffer(),ue=new Bp(F),Ut=new om,qt=new Sm(F,Xt,rt,Ut,Kt,dt,ue),P=new Up(A),y=new kd(F),mt=new bp(F,y),$=new Fp(F,y,ue,mt),ot=new Gp(F,$,y,mt,ue),it=new kp(F,Kt,qt),et=new Tp(Ut),nt=new rm(A,P,Xt,Kt,mt,et),pt=new Cm(A,Ut),_t=new cm,tt=new mm(Xt),U=new Sp(A,P,rt,ot,g,l),gt=new Mm(A,ot,Kt),Bt=new Pm(F,ue,Kt,rt),Q=new wp(F,Xt,ue),xt=new zp(F,Xt,ue),ue.programs=nt.programs,A.capabilities=Kt,A.extensions=Xt,A.properties=Ut,A.renderLists=_t,A.shadowMap=gt,A.state=rt,A.info=ue}_!==vi&&(L=new Vp(_,e.width,e.height,o,n,s));const lt=new Am(A,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=Xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(b){b!==void 0&&(at=b,this.setSize(yt,ft,!1))},this.getSize=function(b){return b.set(yt,ft)},this.setSize=function(b,z,J=!0){if(lt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=b,ft=z,e.width=Math.floor(b*at),e.height=Math.floor(z*at),J===!0&&(e.style.width=b+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(yt*at,ft*at).floor()},this.setDrawingBufferSize=function(b,z,J){yt=b,ft=z,at=J,e.width=Math.floor(b*J),e.height=Math.floor(z*J),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(_===vi){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(X)},this.getViewport=function(b){return b.copy(Gt)},this.setViewport=function(b,z,J,q){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,z,J,q),rt.viewport(X.copy(Gt).multiplyScalar(Se()).round())},this.getScissor=function(b){return b.copy(oe)},this.setScissor=function(b,z,J,q){b.isVector4?oe.set(b.x,b.y,b.z,b.w):oe.set(b,z,J,q),rt.scissor(ct.copy(oe).multiplyScalar(Se()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(b){rt.setScissorTest(de=b)},this.setOpaqueSort=function(b){Wt=b},this.setTransparentSort=function(b){Pe=b},this.getClearColor=function(b){return b.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,J=!0){let q=0;if(b){let K=!1;if(V!==null){const Mt=V.texture.format;K=f.has(Mt)}if(K){const Mt=V.texture.type,Lt=m.has(Mt),vt=U.getClearColor(),At=U.getClearAlpha(),Ot=vt.r,Jt=vt.g,le=vt.b;Lt?(M[0]=Ot,M[1]=Jt,M[2]=le,M[3]=At,F.clearBufferuiv(F.COLOR,0,M)):(E[0]=Ot,E[1]=Jt,E[2]=le,E[3]=At,F.clearBufferiv(F.COLOR,0,E))}else q|=F.COLOR_BUFFER_BIT}z&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U.dispose(),_t.dispose(),tt.dispose(),qt.dispose(),Ut.dispose(),P.dispose(),ot.dispose(),$.dispose(),mt.dispose(),Bt.dispose(),nt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Vo),lt.removeEventListener("sessionend",Wo),xn.stop()};function Ht(b){b.preventDefault(),sl("WebGLRenderer: Context Lost."),I=!0}function te(){sl("WebGLRenderer: Context Restored."),I=!1;const b=ue.autoReset,z=gt.enabled,J=gt.autoUpdate,q=gt.needsUpdate,K=gt.type;ie(),ue.autoReset=b,gt.enabled=z,gt.autoUpdate=J,gt.needsUpdate=q,gt.type=K}function Et(b){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function be(b){const z=b.target;z.removeEventListener("dispose",be),Ye(z)}function Ye(b){Qi(b),Ut.remove(b)}function Qi(b){const z=Ut.get(b).programs;z!==void 0&&(z.forEach(function(J){nt.releaseProgram(J)}),b.isShaderMaterial&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,J,q,K,Mt){z===null&&(z=se);const Lt=K.isMesh&&K.matrixWorld.determinantAffine()<0,vt=ch(b,z,J,q,K);rt.setMaterial(q,Lt);let At=J.index,Ot=1;if(q.wireframe===!0){if(At=$.getWireframeAttribute(J),At===void 0)return;Ot=2}const Jt=J.drawRange,le=J.attributes.position;let Dt=Jt.start*Ot,ce=(Jt.start+Jt.count)*Ot;Mt!==null&&(Dt=Math.max(Dt,Mt.start*Ot),ce=Math.min(ce,(Mt.start+Mt.count)*Ot)),At!==null?(Dt=Math.max(Dt,0),ce=Math.min(ce,At.count)):le!=null&&(Dt=Math.max(Dt,0),ce=Math.min(ce,le.count));const ke=ce-Dt;if(ke<0||ke===1/0)return;mt.setup(K,q,vt,J,At);let Ae,Te=Q;if(At!==null&&(Ae=y.get(At),Te=xt,Te.setIndex(Ae)),K.isMesh)q.wireframe===!0?(rt.setLineWidth(q.wireframeLinewidth*Se()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(K.isLine){let ii=q.linewidth;ii===void 0&&(ii=1),rt.setLineWidth(ii*Se()),K.isLineSegments?Te.setMode(F.LINES):K.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else K.isPoints?Te.setMode(F.POINTS):K.isSprite&&Te.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Te.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const ii=K._multiDrawStarts,Nt=K._multiDrawCounts,oi=K._multiDrawCount,xe=At?y.get(At).bytesPerElement:1,vn=Ut.get(q).currentProgram.getUniforms();for(let ni=0;ni<oi;ni++)vn.setValue(F,"_gl_DrawID",ni),Te.render(ii[ni]/xe,Nt[ni])}else if(K.isInstancedMesh)Te.renderInstances(Dt,ke,K.count);else if(J.isInstancedBufferGeometry){const ii=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,ii);Te.renderInstances(Dt,ke,Nt)}else Te.render(Dt,ke)};function Ho(b,z,J,q){N!==null&&b.isNodeMaterial&&N.setObject(q,b),_e===!0&&et.setState(b,J,!1),b.transparent===!0&&b.side===Be&&b.forceSinglePass===!1?(b.side=hi,b.needsUpdate=!0,ls(b,z,q),b.side=An,b.needsUpdate=!0,ls(b,z,q),b.side=Be):ls(b,z,q)}this.compile=function(b,z,J=null){J===null&&(J=b),N!==null&&N.renderStart(b,z,J),T=tt.get(J),T.init(z),v.push(T),J.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),b!==J&&b.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),W=this.localClippingEnabled,_e=et.init(this.clippingPlanes,W),_e===!0&&et.setGlobalState(this.clippingPlanes,z),N!==null&&gt.render(T.state.shadowsArray,J,z);const q=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){const vt=Mt[Lt];Ho(vt,J,z,K),q.add(vt)}else Ho(Mt,J,z,K),q.add(Mt)}),T=v.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(b,z,J=null){const q=this.compile(b,z,J);return new Promise(K=>{function Mt(){if(q.forEach(function(Lt){const At=Ut.get(Lt).currentProgram;(At===void 0||At.isReady())&&q.delete(Lt)}),q.size===0){K(b);return}setTimeout(Mt,10)}Xt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let za=null;function oh(b){za&&za(b)}function Vo(){xn.stop()}function Wo(){xn.start()}const xn=new Vc;xn.setAnimationLoop(oh),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(b){za=b,lt.setAnimationLoop(b),b===null?xn.stop():xn.start()},lt.addEventListener("sessionstart",Vo),lt.addEventListener("sessionend",Wo),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(b,z);const J=lt.enabled===!0&&lt.isPresenting===!0,q=L!==null&&(V===null||J)&&L.begin(A,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,z,V),T=tt.get(b,v.length),T.init(z),T.state.textureUnits=qt.getTextureUnits(),v.push(T),bt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?De.setFromArrayCamera(z):jt.setFromProjectionMatrix(bt,Pi,z.reversedDepth),W=this.localClippingEnabled,_e=et.init(this.clippingPlanes,W),w=_t.get(b,x.length),w.init(),x.push(w),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Lt=A.xr.getDepthSensingMesh();Lt!==null&&Ba(Lt,z,-1/0,A.sortObjects)}Ba(b,z,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(Wt,Pe),$t=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,$t&&U.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),_e===!0&&et.beginShadows();const K=T.state.shadowsArray;if(gt.render(K,b,z),_e===!0&&et.endShadows(),(q&&L.hasRenderPass())===!1){const Lt=w.opaque,vt=w.transmissive;if(T.setupLights(),z.isArrayCamera){const At=z.cameras;if(vt.length>0)for(let Ot=0,Jt=At.length;Ot<Jt;Ot++){const le=At[Ot];qo(Lt,vt,b,le)}$t&&U.render(b);for(let Ot=0,Jt=At.length;Ot<Jt;Ot++){const le=At[Ot];Xo(w,b,le,le.viewport)}}else vt.length>0&&qo(Lt,vt,b,z),$t&&U.render(b),Xo(w,b,z)}V!==null&&H===0&&(qt.updateMultisampleRenderTarget(V),qt.updateRenderTargetMipmap(V)),q&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,z),mt.resetDefaultState(),G=-1,Y=null,v.pop(),v.length>0?(T=v[v.length-1],qt.setTextureUnits(T.state.textureUnits),_e===!0&&et.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function Ba(b,z,J,q){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)J=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Lt=z.isArrayCamera?De:jt;if(!b.frustumCulled||b.intersectsFrustum(Lt)){q&&ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);const vt=ot.update(b),At=b.material;At.visible&&w.push(b,vt,At,J,ht.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const Lt=z.isArrayCamera?De:jt;if(!b.frustumCulled||b.intersectsFrustum(Lt)){const vt=ot.update(b),At=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ht.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ht.copy(vt.boundingSphere.center)),ht.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(At)){const Ot=vt.groups;for(let Jt=0,le=Ot.length;Jt<le;Jt++){const Dt=Ot[Jt],ce=At[Dt.materialIndex];ce&&ce.visible&&w.push(b,vt,ce,J,ht.z,Dt,z)}}else At.visible&&w.push(b,vt,At,J,ht.z,null,z)}}}const Mt=b.children;for(let Lt=0,vt=Mt.length;Lt<vt;Lt++)Ba(Mt[Lt],z,J,q)}function Xo(b,z,J,q){const{opaque:K,transmissive:Mt,transparent:Lt}=b;T.setupLightsView(J),_e===!0&&et.setGlobalState(A.clippingPlanes,J),q&&rt.viewport(X.copy(q)),K.length>0&&Ps(K,z,J),Mt.length>0&&Ps(Mt,z,J),Lt.length>0&&Ps(Lt,z,J),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function qo(b,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const Dt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new pi(1,1,{generateMipmaps:!0,type:Dt?fi:vi,minFilter:dn,samples:Math.max(4,Kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}const Mt=T.state.transmissionRenderTarget[q.id],Lt=q.viewport||X;Mt.setSize(Lt.z*A.transmissionResolutionScale,Lt.w*A.transmissionResolutionScale);const vt=A.getRenderTarget(),At=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(j),D=A.getClearAlpha(),D<1&&A.setClearColor(16777215,.5),A.clear(),$t&&U.render(J);const Jt=A.toneMapping;A.toneMapping=Ki;const le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),_e===!0&&et.setGlobalState(A.clippingPlanes,q),Ps(b,J,q),qt.updateMultisampleRenderTarget(Mt),qt.updateRenderTargetMipmap(Mt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ce=0,ke=z.length;ce<ke;ce++){const Ae=z[ce],{object:Te,geometry:ii,material:Nt,group:oi}=Ae;if(Nt.side===Be&&Te.layers.test(q.layers)){const xe=Nt.side;Nt.side=hi,Nt.needsUpdate=!0,Yo(Te,J,q,ii,Nt,oi),Nt.side=xe,Nt.needsUpdate=!0,Dt=!0}}Dt===!0&&(qt.updateMultisampleRenderTarget(Mt),qt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(vt,At,Ot),A.setClearColor(j,D),le!==void 0&&(q.viewport=le),A.toneMapping=Jt}function Ps(b,z,J){const q=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Mt=b.length;K<Mt;K++){const Lt=b[K],{object:vt,geometry:At,group:Ot}=Lt;let Jt=Lt.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),vt.layers.test(J.layers)&&Yo(vt,z,J,At,Jt,Ot)}}function Yo(b,z,J,q,K,Mt){N!==null&&K.isNodeMaterial&&N.setObject(b,K),b.onBeforeRender(A,z,J,q,K,Mt),b.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(A,z,J,q,b,Mt),K.transparent===!0&&K.side===Be&&K.forceSinglePass===!1?(K.side=hi,K.needsUpdate=!0,A.renderBufferDirect(J,z,q,K,b,Mt),K.side=An,K.needsUpdate=!0,A.renderBufferDirect(J,z,q,K,b,Mt),K.side=Be):A.renderBufferDirect(J,z,q,K,b,Mt),b.onAfterRender(A,z,J,q,K,Mt)}function $o(b){let z=0;for(const J of b)J.texture!==null&&z++;return z}function ls(b,z,J){z.isScene!==!0&&(z=se);const q=Ut.get(b),K=T.state.lights,Mt=T.state.shadowsArray,Lt=K.state.version,vt=nt.getParameters(b,K.state,Mt,z,J,T.state.lightProbeGridArray),At=nt.getProgramCacheKey(vt);let Ot=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;const Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=P.get(b.envMap||q.environment,Jt),q.envMapRotation=q.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",be),Ot=new Map,q.programs=Ot,q.programVariants=new Map);let le=Ot.get(At);if(le!==void 0){if(q.currentProgram===le&&q.lightsStateVersion===Lt)return Zo(b,vt),le}else vt.uniforms=nt.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,J,vt),b.onBeforeCompile(vt,A),le=nt.acquireProgram(vt,At),Ot.set(At,le),q.uniforms=vt.uniforms;const Dt=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Dt.clippingPlanes=et.uniform),Zo(b,vt),q.needsLights=dh(b),q.lightsStateVersion=Lt,q.needsLights&&(Dt.ambientLightColor.value=K.state.ambient,Dt.lightProbe.value=K.state.probe,Dt.sunLights.value=K.state.sun,Dt.sunLightShadows.value=K.state.sunShadow,Dt.directionalLights.value=K.state.directional,Dt.directionalLightShadows.value=K.state.directionalShadow,Dt.spotLights.value=K.state.spot,Dt.spotLightShadows.value=K.state.spotShadow,Dt.rectAreaLights.value=K.state.rectArea,Dt.ltc_1.value=K.state.rectAreaLTC1,Dt.ltc_2.value=K.state.rectAreaLTC2,Dt.pointLights.value=K.state.point,Dt.pointLightShadows.value=K.state.pointShadow,Dt.hemisphereLights.value=K.state.hemi,Dt.sunShadowMatrix.value=K.state.sunShadowMatrix,Dt.sunShadowCascade.value=K.state.sunShadowCascade,Dt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Dt.spotLightMatrix.value=K.state.spotLightMatrix,Dt.spotLightMap.value=K.state.spotLightMap,Dt.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=$o(T.state.lightProbeGridArray),q.currentProgram=le,q.uniformsList=null,le}function lh(b,z,J,q,K){const Mt=Ut.get(b),Lt=Mt.currentProgram.id+","+q+","+K;let vt=Mt.programVariants.get(Lt);return vt===void 0?(vt=ls(b,z,J),Mt.programVariants.set(Lt,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=q,Mt.toneMapping=K),vt}function Ko(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=ga.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Zo(b,z){const J=Ut.get(b);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function ch(b,z,J,q,K){z.isScene!==!0&&(z=se),qt.resetTextureUnits();const Mt=z.fog,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,vt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:he.workingColorSpace,At=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ot=P.get(q.envMap||Lt,At),Jt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,le=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!J.morphAttributes.position,ce=!!J.morphAttributes.normal,ke=!!J.morphAttributes.color;let Ae=Ki;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ae=A.toneMapping);const Te=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ii=Te!==void 0?Te.length:0,Nt=Ut.get(q),oi=T.state.lights;if(_e===!0&&(W===!0||b!==Y)){const Ne=b===Y&&q.id===G;et.setState(q,b,Ne)}let xe=!1,vn=!1;q.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==oi.state.version||K.isBatchedMesh&&Nt.batching===!1||!K.isBatchedMesh&&Nt.batching===!0||K.isBatchedMesh&&Nt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Nt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Nt.instancing===!1||!K.isInstancedMesh&&Nt.instancing===!0||K.isSkinnedMesh&&Nt.skinning===!1||!K.isSkinnedMesh&&Nt.skinning===!0||K.isInstancedMesh&&Nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Nt.instancingMorph===!1&&K.morphTexture!==null||Nt.envMap!==Ot||q.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==le||Nt.morphTargets!==Dt||Nt.morphNormals!==ce||Nt.morphColors!==ke||Nt.morphTargetsCount!==ii||Nt.numLightProbeGrids!==$o(T.state.lightProbeGridArray)?xe=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==Ae)&&(vn=!0):(xe=!0,Nt.__version=q.version);let ni=Nt.currentProgram;(xe===!0||vn===!0)&&(ni=vn===!0?lh(q,z,K,vt,Ae):ls(q,z,K),N&&q.isNodeMaterial&&N.onUpdateProgram(q,ni,Nt));let Ls=!1,ji=!1,_n=!1;const fe=ni.getUniforms(),je=Nt.uniforms;if(rt.useProgram(ni.program)&&(Ls=!0,ji=!0,_n=!0),q.id!==G&&(G=q.id,ji=!0),Ls||Y!==b){rt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),fe.setValue(F,"projectionMatrix",b.projectionMatrix),fe.setValue(F,"viewMatrix",b.matrixWorldInverse);const $e=fe.map.cameraPosition;$e!==void 0&&$e.setValue(F,R.setFromMatrixPosition(b.matrixWorld)),Kt.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&fe.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,ji=!0,_n=!0)}if(Nt.needsLights&&(oi.state.sunShadowMap.length>0&&fe.setValue(F,"sunShadowMap",oi.state.sunShadowMap,qt),oi.state.directionalShadowMap.length>0&&fe.setValue(F,"directionalShadowMap",oi.state.directionalShadowMap,qt),oi.state.spotShadowMap.length>0&&fe.setValue(F,"spotShadowMap",oi.state.spotShadowMap,qt),oi.state.pointShadowMap.length>0&&fe.setValue(F,"pointShadowMap",oi.state.pointShadowMap,qt)),K.isSkinnedMesh){fe.setOptional(F,K,"bindMatrix"),fe.setOptional(F,K,"bindMatrixInverse");const Ne=K.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),fe.setValue(F,"boneTexture",Ne.boneTexture,qt))}K.isBatchedMesh&&(fe.setOptional(F,K,"batchingTexture"),fe.setValue(F,"batchingTexture",K._matricesTexture,qt),fe.setOptional(F,K,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",K._indirectTexture,qt),fe.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",K._colorsTexture,qt));const wi=J.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&it.update(K,J,ni),(ji||Nt.receiveShadow!==K.receiveShadow)&&(Nt.receiveShadow=K.receiveShadow,fe.setValue(F,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(je.envMapIntensity.value=z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Im()),ji){if(fe.setValue(F,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&hh(je,_n),Mt&&q.fog===!0&&pt.refreshFogUniforms(je,Mt),pt.refreshMaterialUniforms(je,q,at,ft,T.state.transmissionRenderTarget[b.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){const Ne=S;let $e=0;for(const zi of T.state.lightProbeGridArray)zi.texture!==null&&(Ne.textures[$e]=zi.texture,Ne.min[$e]=zi.boundingBox.min,Ne.max[$e]=zi.boundingBox.max,Ne.resolution[$e]=zi.resolution,$e++);for(const zi in Ne)Ne[zi].length=$e;je.probesSH.value=Ne.textures,je.probesMin.value=Ne.min,je.probesMax.value=Ne.max,je.probesResolution.value=Ne.resolution}ga.upload(F,Ko(Nt),je,qt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ga.upload(F,Ko(Nt),je,qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&fe.setValue(F,"center",K.center),fe.setValue(F,"modelViewMatrix",K.modelViewMatrix),fe.setValue(F,"normalMatrix",K.normalMatrix),fe.setValue(F,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){const Ne=q.uniformsGroups;for(let $e=0,zi=Ne.length;$e<zi;$e++){const Qo=Ne[$e];Bt.update(Qo,ni),Bt.bind(Qo,ni)}}return ni}function hh(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function dh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,z,J){const q=Ut.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ut.get(b.texture).__webglTexture=z,Ut.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const J=Ut.get(b);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,J=0){V=b,Z=z,H=J;let q=null,K=!1,Mt=!1;if(b){const vt=Ut.get(b);if(vt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(F.FRAMEBUFFER,vt.__webglFramebuffer),X.copy(b.viewport),ct.copy(b.scissor),Pt=b.scissorTest,rt.viewport(X),rt.scissor(ct),rt.setScissorTest(Pt),G=-1;return}else if(vt.__webglFramebuffer===void 0)qt.setupRenderTarget(b);else if(vt.__hasExternalTextures)qt.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Jt=b.depthTexture;if(vt.__boundDepthTexture!==Jt){if(Jt!==null&&Ut.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(b)}}const At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Mt=!0);const Ot=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?q=Ot[z][J]:q=Ot[z],K=!0):b.samples>0&&qt.useMultisampledRTT(b)===!1?q=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?q=Ot[J]:q=Ot,X.copy(b.viewport),ct.copy(b.scissor),Pt=b.scissorTest}else X.copy(Gt).multiplyScalar(at).floor(),ct.copy(oe).multiplyScalar(at).floor(),Pt=de;if(J!==0&&(q=k),rt.bindFramebuffer(F.FRAMEBUFFER,q)&&rt.drawBuffers(b,q),rt.viewport(X),rt.scissor(ct),rt.setScissorTest(Pt),K){const vt=Ut.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,J)}else if(Mt){const vt=z;for(let At=0;At<b.textures.length;At++){const Ot=Ut.get(b.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Ot.__webglTexture,J,vt)}}else if(b!==null&&J!==0){const vt=Ut.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,J)}G=-1};function Jo(b){const z=Ut.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Kt.textureFormatReadable(b.format),z.__typeReadable=Kt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,J,q,K,Mt,Lt,vt=0){if(!(b&&b.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At){rt.bindFramebuffer(F.FRAMEBUFFER,At);try{const Ot=b.textures[vt],Jt=Ot.format,le=Ot.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);const Dt=Jo(Ot);if(Dt.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-q&&J>=0&&J<=b.height-K&&F.readPixels(z,J,q,K,dt.convert(Jt),dt.convert(le),Mt)}finally{const Ot=V!==null?Ut.get(V).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(b,z,J,q,K,Mt,Lt,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Lt!==void 0&&(At=At[Lt],Array.isArray(At)&&(At=At[0])),At)if(z>=0&&z<=b.width-q&&J>=0&&J<=b.height-K){rt.bindFramebuffer(F.FRAMEBUFFER,At);const Ot=b.textures[vt],Jt=Ot.format,le=Ot.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+vt);const Dt=Jo(Ot);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(z,J,q,K,dt.convert(Jt),dt.convert(le),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const ke=V!==null?Ut.get(V).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,ke);const Ae=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qh(F,Ae,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ce),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ce),F.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,J=0){const q=Math.pow(2,-J),K=Math.floor(b.image.width*q),Mt=Math.floor(b.image.height*q),Lt=z!==null?z.x:0,vt=z!==null?z.y:0;qt.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Lt,vt,K,Mt),rt.unbindTexture()},this.copyTextureToTexture=function(b,z,J=null,q=null,K=0,Mt=0){let Lt,vt,At,Ot,Jt,le,Dt,ce,ke;const Ae=b.isCompressedTexture?b.mipmaps[Mt]:b.image;if(J!==null)Lt=J.max.x-J.min.x,vt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Ot=J.min.x,Jt=J.min.y,le=J.isBox3?J.min.z:0;else{const fe=Math.pow(2,-K);Lt=Math.floor(Ae.width*fe),vt=Math.floor(Ae.height*fe),b.isDataArrayTexture?At=Ae.depth:b.isData3DTexture?At=Math.floor(Ae.depth*fe):At=1,Ot=0,Jt=0,le=0}q!==null?(Dt=q.x,ce=q.y,ke=q.z):(Dt=0,ce=0,ke=0);const Te=dt.convert(z.format),ii=dt.convert(z.type);let Nt;z.isData3DTexture?(qt.setTexture3D(z,0),Nt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qt.setTexture2DArray(z,0),Nt=F.TEXTURE_2D_ARRAY):(qt.setTexture2D(z,0),Nt=F.TEXTURE_2D),rt.activeTexture(F.TEXTURE0),rt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),rt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),rt.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);const oi=rt.getParameter(F.UNPACK_ROW_LENGTH),xe=rt.getParameter(F.UNPACK_IMAGE_HEIGHT),vn=rt.getParameter(F.UNPACK_SKIP_PIXELS),ni=rt.getParameter(F.UNPACK_SKIP_ROWS),Ls=rt.getParameter(F.UNPACK_SKIP_IMAGES);rt.pixelStorei(F.UNPACK_ROW_LENGTH,Ae.width),rt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae.height),rt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),rt.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),rt.pixelStorei(F.UNPACK_SKIP_IMAGES,le);const ji=b.isDataArrayTexture||b.isData3DTexture,_n=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const fe=Ut.get(b),je=Ut.get(z),wi=Ut.get(fe.__renderTarget),Ne=Ut.get(je.__renderTarget);rt.bindFramebuffer(F.READ_FRAMEBUFFER,wi.__webglFramebuffer),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let $e=0;$e<At;$e++)ji&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(b).__webglTexture,K,le+$e),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,Mt,ke+$e)),F.blitFramebuffer(Ot,Jt,Ot+Lt,Jt+vt,Dt,ce,Dt+Lt,ce+vt,F.DEPTH_BUFFER_BIT,F.NEAREST);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||Ut.has(b)){const fe=Ut.get(b),je=Ut.get(z);rt.bindFramebuffer(F.READ_FRAMEBUFFER,C),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let wi=0;wi<At;wi++)ji?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fe.__webglTexture,K,le+wi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,K),_n?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.__webglTexture,Mt,ke+wi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,je.__webglTexture,Mt),K!==0?F.blitFramebuffer(Ot,Jt,Ot+Lt,Jt+vt,Dt,ce,Dt+Lt,ce+vt,F.COLOR_BUFFER_BIT,F.NEAREST):_n?F.copyTexSubImage3D(Nt,Mt,Dt,ce,ke+wi,Ot,Jt,Lt,vt):F.copyTexSubImage2D(Nt,Mt,Dt,ce,Ot,Jt,Lt,vt);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else _n?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Nt,Mt,Dt,ce,ke,Lt,vt,At,Te,ii,Ae.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,Mt,Dt,ce,ke,Lt,vt,At,Te,Ae.data):F.texSubImage3D(Nt,Mt,Dt,ce,ke,Lt,vt,At,Te,ii,Ae):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Dt,ce,Lt,vt,Te,ii,Ae.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Dt,ce,Ae.width,Ae.height,Te,Ae.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Dt,ce,Lt,vt,Te,ii,Ae);rt.pixelStorei(F.UNPACK_ROW_LENGTH,oi),rt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),rt.pixelStorei(F.UNPACK_SKIP_PIXELS,vn),rt.pixelStorei(F.UNPACK_SKIP_ROWS,ni),rt.pixelStorei(F.UNPACK_SKIP_IMAGES,Ls),Mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Nt),rt.unbindTexture()},this.initRenderTarget=function(b){Ut.get(b).__webglFramebuffer===void 0&&qt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?qt.setTextureCube(b,0):b.isData3DTexture?qt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?qt.setTexture2DArray(b,0):qt.setTexture2D(b,0),rt.unbindTexture()},this.resetState=function(){Z=0,H=0,V=null,rt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}const xa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class os{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Nm=new Uo(-1,1,1,-1,0,1);class Um extends ze{constructor(){super(),this.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ye([0,2,0,0,2,0],2))}}const Om=new Um;class Fo{constructor(t){this._mesh=new st(Om,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Nm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Fm extends os{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ui?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ts.clone(t.uniforms),this.material=new ui({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ic extends os{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class zm extends os{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Bm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Vt);this._width=i.width,this._height=i.height,e=new pi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fm(xa),this.copyPass.material.blending=En,this.timer=new Fd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ic!==void 0&&(r instanceof ic?i=!0:r instanceof zm&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class km extends os{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const Gm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ss extends os{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Vt(t.x,t.y):new Vt(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new pi(s,r,{type:fi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new pi(s,r,{type:fi,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new pi(s,r,{type:fi,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}const o=Gm;this.highPassUniforms=Ts.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ui({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Vt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ts.clone(xa.uniforms),this.blendMaterial=new ui({uniforms:this.copyUniforms,vertexShader:xa.vertexShader,fragmentShader:xa.fragmentShader,premultipliedAlpha:!0,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new Ie,this._fsQuad=new Fo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Vt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ss.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ss.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const n=[],s=[];for(let r=1;r<t;r+=2){const o=e[r],l=r+1<t?e[r+1]:0,c=o+l;n.push((r*o+(r+1)*l)/c),s.push(c)}return new ui({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Vt(.5,.5)},direction:{value:new Vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ui({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ss.BlurDirectionX=new Vt(1,0);ss.BlurDirectionY=new Vt(0,1);const aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Hm extends os{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ts.clone(aa.uniforms),this.material=new kc({name:aa.name,uniforms:this.uniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader}),this._fsQuad=new Fo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===po?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===go&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const hn={low:{pixel:1,shadows:!1,shadowSize:512,bloom:!1,fog:520,npc:.4,traffic:.45,view:480},medium:{pixel:1.25,shadows:!0,shadowSize:1024,bloom:!1,fog:900,npc:.65,traffic:.7,view:900},high:{pixel:1.6,shadows:!0,shadowSize:2048,bloom:!0,fog:1500,npc:1,traffic:1,view:1500},ultra:{pixel:2,shadows:!0,shadowSize:2048,bloom:!0,fog:2100,npc:1.25,traffic:1.2,view:2100}};class Vm{constructor(t){this.container=t,this.quality="high",this.renderer=new Dm({antialias:!0,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,hn.high.pixel)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Oe,this.renderer.toneMapping=Ia,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fc,this.renderer.domElement.setAttribute("aria-label","Mundo aberto Leonora"),t.appendChild(this.renderer.domElement),this.scene=new dd,this.scene.fog=new Ro(10467017,.0011),this.camera=new xi(62,window.innerWidth/window.innerHeight,.12,6e3),this.camera.position.set(-600,30,470),this.hemi=new Pd(12376319,4866358,.85),this.scene.add(this.hemi),this.sun=new Ud(16767392,2.2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=.5,this.sun.shadow.camera.far=420;const e=150;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.55,this.scene.add(this.sun),this.sunTarget=new Fe,this.scene.add(this.sunTarget),this.sun.target=this.sunTarget,this.sky=this.buildSky(),this.scene.add(this.sky),this.stars=this.buildStars(),this.scene.add(this.stars),this.buildComposer(),this.resize(),this.timeOfDay=18.4,this.sunDir=new B,this.cloudiness=.35,this.rain=0,this.fogColor=new wt(10467017),this.updateSky(),window.addEventListener("resize",()=>this.resize())}buildSky(){const t=new Qe(5200,48,28),e=new ui({side:hi,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new wt(2776222)},uMid:{value:new wt(10471144)},uBottom:{value:new wt(15780256)},uSunColor:{value:new wt(16769712)},uSunDir:{value:new B(0,1,0)},uTime:{value:0},uCloud:{value:.35},uNight:{value:0},uRain:{value:0}},vertexShader:`
        varying vec3 vWorld;
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,fragmentShader:`
        varying vec3 vWorld;
        uniform vec3 uTop, uMid, uBottom, uSunColor, uSunDir;
        uniform float uTime, uCloud, uNight, uRain;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          vec2 u = f*f*(3.0-2.0*f);
          return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
        }
        float fbm(vec2 p){
          float v = 0.0, a = 0.5;
          for(int i=0;i<5;i++){ v += a*noise(p); p *= 2.03; a *= 0.5; }
          return v;
        }
        void main(){
          vec3 dir = normalize(vWorld - cameraPosition);
          float h = clamp(dir.y, -1.0, 1.0);
          vec3 col;
          if(h > 0.0){
            col = mix(uBottom, uMid, smoothstep(0.0, 0.28, h));
            col = mix(col, uTop, smoothstep(0.22, 0.85, h));
          } else {
            col = mix(uBottom, uBottom*0.45, smoothstep(0.0, -0.5, h));
          }
          // sun disc + glow
          float sd = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sd, 900.0) * 4.0;
          col += uSunColor * pow(sd, 12.0) * 0.35;
          // clouds projected on dome
          vec2 cp = dir.xz / max(dir.y + 0.16, 0.08) * 1.3;
          float c = fbm(cp * 1.7 + vec2(uTime*0.005, uTime*0.003));
          float c2 = fbm(cp * 4.1 - vec2(uTime*0.01, 0.0));
          float cloud = smoothstep(0.55 - uCloud*0.25, 0.85, c*0.7 + c2*0.4);
          cloud *= smoothstep(-0.02, 0.2, dir.y);
          vec3 cloudCol = mix(vec3(0.86,0.9,0.95), vec3(0.26,0.29,0.36), uNight*0.85);
          cloudCol = mix(cloudCol, uSunColor*1.1, pow(sd, 4.0)*0.55);
          col = mix(col, cloudCol, cloud * (0.35 + uCloud*0.55));
          // rain haze
          col = mix(col, vec3(0.42,0.47,0.52), uRain*0.22);
          // stars handled by separate points
          gl_FragColor = vec4(col, 1.0);
        }`}),i=new st(t,e);return i.frustumCulled=!1,i.renderOrder=-1e3,i}buildStars(){const e=new Float32Array(4200),i=Wm(99);for(let o=0;o<1400;o++){const l=i()*Math.PI*2,c=Math.acos(.12+i()*.85),h=4600;e[o*3]=Math.cos(l)*Math.sin(c)*h,e[o*3+1]=Math.cos(c)*h,e[o*3+2]=Math.sin(l)*Math.sin(c)*h}const n=new ze;n.setAttribute("position",new Ce(e,3));const s=new Uc({color:14675967,size:3.2,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),r=new Sd(n,s);return r.frustumCulled=!1,r.renderOrder=-900,r}buildComposer(){this.composer=new Bm(this.renderer),this.composer.addPass(new km(this.scene,this.camera)),this.bloom=new ss(new Vt(window.innerWidth,window.innerHeight),.55,.7,.92),this.composer.addPass(this.bloom),this.composer.addPass(new Hm),this.composer.setPixelRatio(this.renderer.getPixelRatio())}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer&&(this.composer.setSize(t,e),this.composer.setPixelRatio(this.renderer.getPixelRatio()))}setQuality(t){if(!hn[t])return;this.quality=t;const e=hn[t];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pixel)),this.renderer.shadowMap.enabled=e.shadows,this.sun.shadow.mapSize.x!==e.shadowSize&&(this.sun.shadow.mapSize.set(e.shadowSize,e.shadowSize),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.sun.castShadow=e.shadows,this.scene.fog&&(this.scene.fog.density=1/e.fog),this.resize()}setEnvironment(t,e,i){this.timeOfDay=t,this.cloudiness=e,this.rain=i,this.updateSky()}updateSky(){const t=this.timeOfDay,e=(t-6)/14,i=Math.PI*(1-Math.min(Math.max(e,0),1)),n=Math.sin(i),s=Math.PI*.86+t/24*Math.PI*.4;this.sunDir.set(Math.cos(s)*Math.cos(i*.9),Math.max(n,-.4),Math.sin(s)*Math.cos(i*.7)).normalize(),n<-.08&&this.sunDir.set(Math.cos(s+Math.PI)*.6,.55,Math.sin(s+Math.PI)*.6).normalize();const r=this.sky.material.uniforms;r.uSunDir.value.copy(this.sunDir);const o=$n(5.2,7.5,t)*(1-$n(8.5,11,t)),l=$n(16.5,19.4,t)*(1-$n(20.2,22,t)),c=t<5.5||t>20.5?1:Math.max($n(20,21.5,t),1-$n(5.2,6.6,t)),h=1-c;this.nightAmount=c;const u=new wt(1920399).lerp(new wt(659492),c),d=new wt(10340328).lerp(new wt(1713984),c);let p=new wt(16767400).lerp(new wt(2766160),c);p.lerp(new wt(16751211),Math.max(o,l)*.7);const g=new wt(16770749).lerp(new wt(16747100),Math.max(o,l));r.uTop.value.copy(u),r.uMid.value.copy(d),r.uBottom.value.copy(p),r.uSunColor.value.copy(c>.5?new wt(10467071):g),r.uNight.value=c,r.uCloud.value=this.cloudiness,r.uRain.value=this.rain;const _=p.clone().lerp(d,.4).lerp(new wt(9279909),this.rain*.55);this.fogColor.copy(_),this.scene.fog.color.copy(_),this.scene.fog.density=1/hn[this.quality].fog*(1+this.rain*1.4),this.renderer.setClearColor(_),this.hemi.intensity=.2+h*.85,this.hemi.color.copy(new wt(11127018).lerp(new wt(4284042),c)),this.hemi.groundColor.copy(new wt(6115134).lerp(new wt(1119260),c));const f=Math.max(0,n)**.7*2.6,m=new wt(16769200).lerp(new wt(16752746),Math.max(o,l)*.8);c>.55?(this.sun.color.set(9414888),this.sun.intensity=.28):(this.sun.color.copy(m),this.sun.intensity=Math.max(.25,f)),this.stars.material.opacity=Math.max(0,c-.35)*.9,this.renderer.toneMappingExposure=.98+l*.12-c*.18}update(t,e){const i=this.sky.material.uniforms;if(i.uTime.value+=t,e){const n=Math.round(e.x/8)*8,s=Math.round(e.z/8)*8;this.sunTarget.position.set(n,e.y,s),this.sun.position.set(n+this.sunDir.x*180,e.y+Math.max(60,this.sunDir.y*190+60),s+this.sunDir.z*180)}this.stars.position.set(this.camera.position.x,0,this.camera.position.z),this.sky.position.copy(this.camera.position)}render(){hn[this.quality].bloom&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}function $n(a,t,e){const i=Math.min(1,Math.max(0,(e-a)/(t-a)));return i*i*(3-2*i)}function Wm(a){let t=a>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Rt=(a,t,e)=>a<t?t:a>e?e:a,Le=(a,t,e)=>a+(t-a)*e,Tn=(a,t,e)=>{const i=Rt((e-a)/(t-a),0,1);return i*i*(3-2*i)},ae=(a,t,e,i)=>Le(a,t,1-Math.exp(-e*i)),St=(a=0,t=1)=>a+Math.random()*(t-a),wn=(a,t)=>Math.floor(St(a,t+1)),kt=a=>a[Math.floor(Math.random()*a.length)],pe=(a,t,e,i)=>Math.hypot(a-e,t-i),_r=Math.PI*2,Cs=(a,t)=>{let e=(t-a)%_r;return e>Math.PI&&(e-=_r),e<-Math.PI&&(e+=_r),e},Ji=(a,t,e,i)=>a+Cs(a,t)*(1-Math.exp(-e*i));function Oa(a){let t=a>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ra(a,t){let e=a*374761393+t*668265263;return e=(e^e>>>13)*1274126177,e^=e>>>16,(e>>>0)/4294967295}function th(a,t){const e=Math.floor(a),i=Math.floor(t),n=a-e,s=t-i,r=n*n*(3-2*n),o=s*s*(3-2*s),l=ra(e,i),c=ra(e+1,i),h=ra(e,i+1),u=ra(e+1,i+1);return Le(Le(l,c,r),Le(h,u,r),o)}function fn(a,t,e=4,i=2.03,n=.5){let s=.5,r=1,o=0,l=0;for(let c=0;c<e;c++)o+=s*th(a*r,t*r),l+=s,s*=n,r*=i;return o/l}function Xm(a,t,e=5){let i=.5,n=1,s=0,r=0;for(let o=0;o<e;o++){const l=1-Math.abs(th(a*n,t*n)*2-1);s+=i*l*l,r+=i,i*=.5,n*=2.07}return s/r}function Ca(a,t){const e=document.createElement("canvas");return e.width=a,e.height=t,e}function Ze(a){return"$ "+Math.round(a).toLocaleString("pt-BR")}const qm=["DOM","SEG","TER","QUA","QUI","SEX","SÁB"];function eh(a){const t=Math.floor(a)%24,e=Math.floor(a%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}class Ym{constructor(t=40){this.cell=t,this.map=new Map}key(t,e){return`${Math.floor(t/this.cell)},${Math.floor(e/this.cell)}`}insert(t){const e=Math.floor(t.minX/this.cell),i=Math.floor(t.maxX/this.cell),n=Math.floor(t.minZ/this.cell),s=Math.floor(t.maxZ/this.cell);for(let r=e;r<=i;r++)for(let o=n;o<=s;o++){const l=`${r},${o}`;this.map.has(l)||this.map.set(l,[]),this.map.get(l).push(t)}}query(t,e,i,n=[]){n.length=0;const s=Math.floor((t-i)/this.cell),r=Math.floor((t+i)/this.cell),o=Math.floor((e-i)/this.cell),l=Math.floor((e+i)/this.cell),c=new Set;for(let h=s;h<=r;h++)for(let u=o;u<=l;u++){const d=this.map.get(`${h},${u}`);if(d)for(const p of d)c.has(p)||(c.add(p),n.push(p))}return n}}const nc={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"run",ShiftRight:"run",Space:"jump",KeyE:"interact",KeyF:"enter",Tab:"phone",KeyM:"map",Digit2:"switch",Digit1:"switch",Escape:"pause",KeyR:"camera",KeyH:"horn",KeyL:"lights",KeyG:"handbrake",KeyQ:"melee",KeyX:"reload",KeyC:"crouch",KeyT:"weapon",Enter:"confirm"};class $m{constructor(t){this.canvas=t,this.keys=new Set,this.look={x:0,y:0},this.listeners=new Map,this.joystick={x:0,y:0,active:!1},this.touchLook=null,this.driving=!1,this.enabled=!0,this.pointerLocked=!1,this.sensitivity=1,this.attackHeld=!1,this.aimHeld=!1,this.gasTouch=!1,this.brakeTouch=!1,this.handbrakeTouch=!1,this._bindKeyboard(),this._bindPointer(),this._bindTouch()}on(t,e){return this.listeners.has(t)||this.listeners.set(t,[]),this.listeners.get(t).push(e),()=>{const i=this.listeners.get(t);i&&i.splice(i.indexOf(e),1)}}emit(t,e){const i=this.listeners.get(t);if(i)for(const n of i)n(e)}_bindKeyboard(){window.addEventListener("keydown",t=>{if(t.target&&(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA"))return;const e=nc[t.code];e&&(["phone","map","jump","interact","pause","confirm"].includes(e)&&t.preventDefault(),!t.repeat&&(this.keys.add(e),e==="phone"?this.emit("phone"):e==="map"?this.emit("map"):e==="pause"?this.emit("pause"):e==="switch"?this.emit("switch"):e==="interact"?this.emit("interact"):e==="enter"?this.emit("enter"):e==="camera"?this.emit("camera"):e==="horn"?this.emit("horn"):e==="lights"?this.emit("lights"):e==="confirm"?this.emit("confirm"):e==="melee"?this.emit("attackDown"):e==="reload"?this.emit("reload"):e==="weapon"?this.emit("weapon"):e==="jump"&&this.driving&&this.emit("handbrakeKey")))}),window.addEventListener("keyup",t=>{const e=nc[t.code];e&&this.keys.delete(e)}),window.addEventListener("blur",()=>this.keys.clear())}_bindPointer(){const t=this.canvas;t.addEventListener("mousedown",e=>{this.enabled&&(e.button===0&&(!this.pointerLocked&&!this.driving&&window.matchMedia("(pointer: fine)").matches?(this.requestLock(),this.emit("attack")):(this.attackHeld=!0,this.emit("attackDown"))),e.button===2&&(this.aimHeld=!0,this.emit("aim",!0)))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.attackHeld=!1,this.emit("attackUp")),e.button===2&&(this.aimHeld=!1,this.emit("aim",!1))}),t.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("mousemove",e=>{this.enabled&&(this.pointerLocked||this.dragging)&&(this.look.x+=e.movementX||0,this.look.y+=e.movementY||0)}),t.addEventListener("mousedown",e=>{this.pointerLocked||(this.dragging=!0)}),window.addEventListener("mouseup",()=>{this.dragging=!1}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===t}),t.addEventListener("wheel",e=>{this.emit("cameraWheel",e.deltaY)},{passive:!0})}requestLock(){try{this.canvas.requestPointerLock?.()}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}_bindTouch(){const t=document.getElementById("joystick"),e=document.getElementById("stick");let i=null;const n=l=>{const c=t.getBoundingClientRect();let h=(l.clientX-(c.left+c.width/2))/(c.width/2),u=(l.clientY-(c.top+c.height/2))/(c.height/2);const d=Math.hypot(h,u);d>1&&(h/=d,u/=d),this.joystick.x=h,this.joystick.y=u,e&&(e.style.transform=`translate(${h*26}px, ${u*26}px)`)};if(t){t.addEventListener("pointerdown",c=>{i=c.pointerId,this.joystick.active=!0,t.setPointerCapture(c.pointerId),n(c),c.preventDefault()}),t.addEventListener("pointermove",c=>{c.pointerId===i&&(n(c),c.preventDefault())});const l=c=>{c.pointerId===i&&(i=null,this.joystick.active=!1,this.joystick.x=0,this.joystick.y=0,e&&(e.style.transform="translate(0,0)"))};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l)}let s=null,r={x:0,y:0};this.canvas.addEventListener("pointerdown",l=>{l.pointerType==="touch"&&(l.clientX<window.innerWidth*.38&&l.clientY>window.innerHeight*.5||(s=l.pointerId,r={x:l.clientX,y:l.clientY}))}),this.canvas.addEventListener("pointermove",l=>{l.pointerId===s&&(this.look.x+=(l.clientX-r.x)*1.7,this.look.y+=(l.clientY-r.y)*1.7,r={x:l.clientX,y:l.clientY})});const o=l=>{l.pointerId===s&&(s=null)};this.canvas.addEventListener("pointerup",o),this.canvas.addEventListener("pointercancel",o)}bindActionButtons(){document.querySelectorAll("[data-act]").forEach(t=>{const e=t.dataset.act,i=s=>{s.preventDefault(),t.classList.add("active"),e==="gas"?this.gasTouch=!0:e==="brake"?this.brakeTouch=!0:e==="handbrake"?this.handbrakeTouch=!0:e==="run"?this.keys.add("run"):e==="attack"?(this.attackHeld=!0,this.emit("attackDown")):e==="aim"?(this.aimHeld=!0,this.emit("aim",!0)):e==="interact"?this.emit("interact"):e==="enter"||e==="exit"?this.emit("enter"):e==="jump"?(this.keys.add("jump"),this.emit("jump")):e==="phone"?this.emit("phone"):e==="map"?this.emit("map"):e==="switch"?this.emit("switch"):e==="camera"?this.emit("camera"):e==="horn"?this.emit("horn"):e==="weapon"&&this.emit("weapon")},n=s=>{s.preventDefault(),t.classList.remove("active"),e==="gas"?this.gasTouch=!1:e==="brake"?this.brakeTouch=!1:e==="handbrake"?this.handbrakeTouch=!1:e==="run"?this.keys.delete("run"):e==="attack"?(this.attackHeld=!1,this.emit("attackUp")):e==="aim"?(this.aimHeld=!1,this.emit("aim",!1)):e==="jump"&&this.keys.delete("jump")};t.addEventListener("pointerdown",i),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",s=>{s.buttons&&n(s)})})}consumeLook(){const t=this.look.x*.0022*this.sensitivity,e=this.look.y*.0022*this.sensitivity;return this.look.x=0,this.look.y=0,{x:t,y:e}}moveVector(){let t=0,e=0;this.keys.has("up")&&(e+=1),this.keys.has("down")&&(e-=1),this.keys.has("left")&&(t-=1),this.keys.has("right")&&(t+=1),this.joystick.active&&(t+=this.joystick.x,e+=-this.joystick.y);const i=Math.hypot(t,e);return i>1&&(t/=i,e/=i),{x:t,z:e,len:Math.min(i,1)}}get run(){return this.keys.has("run")}throttle(){let t=0;return this.keys.has("up")&&(t+=1),this.keys.has("down")&&(t-=1),this.gasTouch&&(t+=1),this.brakeTouch&&(t-=1),Rt(t,-1,1)}steer(){let t=0;return this.keys.has("left")&&(t-=1),this.keys.has("right")&&(t+=1),this.joystick.active&&(t+=this.joystick.x),Rt(t,-1,1)}get handbrake(){return this.keys.has("handbrake")||this.handbrakeTouch||this.keys.has("jump")&&this.driving}setDriving(t){this.driving=t,document.getElementById("touch-drive")?.classList.toggle("hidden",!t),document.getElementById("touch-right")?.classList.toggle("hidden",t)}clearKeys(){this.keys.clear(),this.attackHeld=!1,this.aimHeld=!1,this.gasTouch=!1,this.brakeTouch=!1,this.handbrakeTouch=!1}}class Km{constructor(){this.ctx=null,this.master=null,this.volume=.65,this.musicVolume=.35,this.eng=null,this.musicTimer=null,this.station=0,this.musicOn=!1,this.rainGain=null,this.waveGain=null,this.sirenNodes=null,this.sirenLevel=0,this.lastStep=0,this._musicStep=0}init(){if(this.ctx){this.ctx.resume?.();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const e=this.ctx.createDynamicsCompressor();e.threshold.value=-18,e.ratio.value=4,e.connect(this.master),this.bus=e,this._startAmbience()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}_noiseBuffer(t=2,e=!1){if(!this._noiseBuf){const i=this.ctx.sampleRate*t,n=this.ctx.createBuffer(1,i,this.ctx.sampleRate),s=n.getChannelData(0);let r=0;for(let o=0;o<i;o++){const l=Math.random()*2-1;e?(r=(r+.02*l)/1.02,s[o]=r*3.5):s[o]=l}this._noiseBuf=n}return this._noiseBuf}_startAmbience(){const t=this.ctx,e=t.createBufferSource();e.buffer=this._noiseBuffer(3,!0),e.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420;const n=t.createGain();n.gain.value=.035,e.connect(i).connect(n).connect(this.bus),e.start(),this.cityGain=n;const s=t.createBufferSource();s.buffer=this._noiseBuffer(3,!1),s.loop=!0;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=550,r.Q.value=.7;const o=t.createGain();o.gain.value=0;const l=t.createOscillator();l.frequency.value=.11;const c=t.createGain();c.gain.value=.016,l.connect(c).connect(o.gain),l.start(),s.connect(r).connect(o).connect(this.bus),s.start(),this.waveGain=o;const h=t.createBufferSource();h.buffer=this._noiseBuffer(3,!1),h.loop=!0;const u=t.createBiquadFilter();u.type="highpass",u.frequency.value=1300;const d=t.createGain();d.gain.value=0,h.connect(u).connect(d).connect(this.bus),h.start(),this.rainGain=d}update(t,{rain:e=0,nearOcean:i=!1,night:n=0}={}){if(!this.ctx)return;const s=this.ctx.currentTime;if(this.rainGain&&this.rainGain.gain.setTargetAtTime(e*.11,s,.6),this.waveGain&&this.waveGain.gain.setTargetAtTime(i?.055:.008,s,.7),this.cityGain&&this.cityGain.gain.setTargetAtTime(n>.5?.02:.038,s,.8),this.sirenNodes){const r=this.sirenLevel;this.sirenNodes.gain.gain.setTargetAtTime(r*.045,s,.15)}}tone({freq:t=440,type:e="sine",dur:i=.12,gain:n=.15,slide:s=0,delay:r=0,attack:o=.005}){if(!this.ctx)return;const l=this.ctx,c=l.currentTime+r,h=l.createOscillator();h.type=e,h.frequency.value=t,s&&h.frequency.exponentialRampToValueAtTime(Math.max(20,t+s),c+i);const u=l.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+i),h.connect(u).connect(this.bus),h.start(c),h.stop(c+i+.05)}noiseBurst({dur:t=.15,gain:e=.2,freq:i=900,type:n="lowpass",q:s=1}){if(!this.ctx)return;const r=this.ctx,o=r.currentTime,l=r.createBufferSource();l.buffer=this._noiseBuffer(1,!1);const c=r.createBiquadFilter();c.type=n,c.frequency.value=i,c.Q.value=s;const h=r.createGain();h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(1e-4,o+t),l.connect(c).connect(h).connect(this.bus),l.start(o),l.stop(o+t+.02)}sfx(t){if(this.ctx)switch(t){case"click":this.tone({freq:720,type:"sine",dur:.05,gain:.05});break;case"ui":this.tone({freq:520,type:"triangle",dur:.07,gain:.055,slide:180});break;case"pickup":this.tone({freq:660,dur:.09,gain:.1}),this.tone({freq:990,dur:.14,gain:.08,delay:.07});break;case"cash":this.tone({freq:880,dur:.08,gain:.1}),this.tone({freq:1320,dur:.1,gain:.08,delay:.06}),this.tone({freq:1760,dur:.16,gain:.06,delay:.12});break;case"punch":this.noiseBurst({dur:.09,gain:.28,freq:300}),this.tone({freq:110,type:"triangle",dur:.1,gain:.2,slide:-60});break;case"hit":this.noiseBurst({dur:.14,gain:.32,freq:180});break;case"shot":this.noiseBurst({dur:.14,gain:.6,freq:900}),this.tone({freq:90,type:"square",dur:.12,gain:.3,slide:-50});break;case"reload":this.tone({freq:300,type:"square",dur:.05,gain:.05}),this.tone({freq:220,type:"square",dur:.06,gain:.06,delay:.16});break;case"jump":this.tone({freq:300,type:"sine",dur:.12,gain:.05,slide:120});break;case"land":this.noiseBurst({dur:.1,gain:.1,freq:250});break;case"splash":this.noiseBurst({dur:.35,gain:.18,freq:1200});break;case"door":this.tone({freq:160,type:"sawtooth",dur:.1,gain:.04,slide:-40});break;case"error":this.tone({freq:180,type:"square",dur:.18,gain:.07});break;case"success":this.tone({freq:523,dur:.12,gain:.09}),this.tone({freq:659,dur:.12,gain:.09,delay:.1}),this.tone({freq:784,dur:.22,gain:.09,delay:.2});break;case"horn":this.tone({freq:392,type:"square",dur:.3,gain:.09}),this.tone({freq:494,type:"square",dur:.3,gain:.07});break;case"engineStart":this.noiseBurst({dur:.4,gain:.06,freq:200}),this.tone({freq:60,type:"sawtooth",dur:.4,gain:.06});break;case"switch":this.tone({freq:200,type:"sine",dur:.5,gain:.06,slide:600});break;case"alarm":this.tone({freq:600,type:"square",dur:.2,gain:.05}),this.tone({freq:900,type:"square",dur:.2,gain:.05,delay:.22});break}}footstep(t){if(!this.ctx)return;const e=this.ctx.currentTime;e-this.lastStep<(t?.24:.4)||(this.lastStep=e,this.noiseBurst({dur:.06,gain:.055,freq:450+Math.random()*220}))}startEngine(){if(!this.ctx||this.eng)return;const t=this.ctx,e=t.createOscillator();e.type="sawtooth",e.frequency.value=45;const i=t.createOscillator();i.type="square",i.frequency.value=23;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=320;const s=t.createGain();s.gain.value=0,e.connect(n),i.connect(n),n.connect(s).connect(this.bus),e.start(),i.start(),s.gain.setTargetAtTime(.05,t.currentTime,.2),this.eng={o1:e,o2:i,lp:n,g:s},this.sfx("engineStart")}setEngine(t,e){if(!this.eng)return;const i=this.ctx.currentTime,n=.25+t*.75+Math.abs(e)*.12;this.eng.o1.frequency.setTargetAtTime(42+n*145,i,.09),this.eng.o2.frequency.setTargetAtTime(22+n*72,i,.09),this.eng.lp.frequency.setTargetAtTime(240+n*900,i,.12),this.eng.g.gain.setTargetAtTime(.032+Math.abs(e)*.035,i,.15)}stopEngine(){if(!this.eng)return;const t=this.ctx.currentTime;this.eng.g.gain.setTargetAtTime(1e-4,t,.1);const e=this.eng;setTimeout(()=>{try{e.o1.stop(),e.o2.stop()}catch{}},500),this.eng=null}setSiren(t){if(this.sirenLevel=Rt(t,0,1),!!this.ctx&&!this.sirenNodes){const e=this.ctx,i=e.createOscillator();i.type="square",i.frequency.value=700;const n=e.createOscillator();n.type="sine",n.frequency.value=.7;const s=e.createGain();s.gain.value=280,n.connect(s).connect(i.frequency);const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=1800;const o=e.createGain();o.gain.value=0,i.connect(r).connect(o).connect(this.bus),i.start(),n.start(),this.sirenNodes={o:i,lfo:n,g:o}}}toggleMusic(t){this.musicOn=t??!this.musicOn,this.ctx&&(this.musicOn?(this.musicTimer&&clearInterval(this.musicTimer),this._musicStep=0,this.musicTimer=setInterval(()=>this._musicTick(),190)):this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null))}setStation(t){this.station=t,this._musicStep=0}get stationName(){return["RÁDIO MARÉ — SYNTHWAVE","CALOR 102 — LATINA","NOITE FM — CHILL"][this.station]||""}_musicTick(){if(!this.ctx||!this.musicOn)return;const t=this._musicStep++,e=this.ctx.currentTime,i=[{bass:[55,55,65.4,49],scale:[220,261.6,329.6,392,440,523.3],bpm:104},{bass:[65.4,65.4,73.4,82.4],scale:[261.6,293.7,329.6,392,440,523.3],bpm:118},{bass:[49,55,58.3,65.4],scale:[196,233,261.6,293.7,349.2,392],bpm:82}],n=i[this.station]||i[0],s=Math.floor(t/16)%4,r=t%16;if(r%4===0&&this._note(n.bass[s]*2,"triangle",.34,.11,e),r%2===0&&this._note(n.bass[s],"sine",.28,.09,e),r%4===2&&this._noiseMusic(.05,.02,e),t%2===0){const o=n.scale[Math.floor(Math.random()*n.scale.length)];this._note(o,"sine",.18,.035,e)}(r===0||r===8)&&[n.scale[0],n.scale[2],n.scale[4]].forEach(l=>this._note(l,"triangle",.9,.018,e)),this.station===0&&t%8===0&&this._note(n.scale[3]*2,"square",.12,.012,e)}_note(t,e,i,n,s){const r=this.ctx,o=r.createOscillator();o.type=e,o.frequency.value=t;const l=r.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(n,s+.02),l.gain.exponentialRampToValueAtTime(1e-4,s+i),o.connect(l).connect(this.bus),o.start(s),o.stop(s+i+.05)}_noiseMusic(t,e,i){const n=this.ctx,s=n.createBufferSource();s.buffer=this._noiseBuffer(1,!1);const r=n.createBiquadFilter();r.type="highpass",r.frequency.value=5e3;const o=n.createGain();o.gain.setValueAtTime(e,i),o.gain.exponentialRampToValueAtTime(1e-4,i+t),s.connect(r).connect(o).connect(this.bus),s.start(i),s.stop(i+t+.01)}}const It=new Km,Cn=3400,He=Cn/2,me=.05,Ct={x0:-1090,x1:-310,z0:-190,z1:470},_i=[-1050,-950,-850,-750,-650,-550,-450,-350],Mi=[-150,-50,50,150,250,350,450],$i={cx:850,cz:300,r:330},sc={cx:-620,cz:-360},ei={cx:-950,cz:-480,r:380},bi={cx:640,cz:-460,r:430},Li={cx:-120,cz:-900,r:560},as=[{id:"coral",x:80,z:810,r:140,h:6,name:"ILHA CORAL"},{id:"sereia",x:350,z:930,r:165,h:7,name:"ILHA SEREIA"},{id:"farol",x:575,z:1050,r:118,h:5,name:"ILHA DO FAROL"},{id:"mangue",x:-200,z:975,r:100,h:4.5,name:"ILHA MANGUE"},{id:"norte",x:960,z:770,r:125,h:5,name:"ILHA NORTE"}],ih=[{x0:58,x1:102,z0:500,z1:700,y:5.2,name:"PONTE CORAL"},{x0:195,x1:232,z0:840,z1:920,y:4.8,name:"PONTE SEREIA"},{x0:505,x1:545,z0:1020,z1:1055,y:4.8,name:"PONTE DO FAROL"}],Zm=[{x:-620,z:-360,r:215,h:5},{x:640,z:-460,r:330,h:5.2},{x:-120,z:-760,r:38,h:96},{x:750,z:200,r:90,h:2.4},{x:950,z:380,r:130,h:2.2},{x:80,z:810,r:60,h:4.2}];function Jm(a,t,e,i){const n=Math.min(a-e.x0,e.x1-a),s=Math.min(t-e.z0,e.z1-t);return Tn(0,i,Math.min(n,s))}function Mr(a,t,e,i,n,s=60){const r=Math.hypot(a-e,t-i);return Tn(n,n-s,r)}function Qm(a,t){for(const e of ih)if(a>=e.x0&&a<=e.x1&&t>=e.z0&&t<=e.z1)return e;return null}function ut(a,t){const e=Qm(a,t);if(e)return e.y;const i=520+28*Math.sin(a*.0031)+14*Math.sin(a*.0091+1.7);let n;if(t>i)n=-3.5-Math.min((t-i)*.05,26);else{const d=i-t;n=.6+Math.min(d*.03,3.2)+fn(a*.0052+10,t*.0052,4)*2.4}const s=Math.hypot(a-Li.cx,t-Li.cz),r=Tn(Li.r,70,s);n+=r*(70+Xm(a*.0055,t*.0055,5)*120);const o=Math.hypot(a-ei.cx,t-ei.cz),l=Tn(ei.r,90,o);n=Le(n,.55+fn(a*.022,t*.022,4)*1.9,l*.92);const c=Mr(a,t,bi.cx,bi.cz,bi.r,130);n=Le(n,5+fn(a*.012,t*.012,3)*.9,c);for(const d of as){const p=Math.hypot(a-d.x,t-d.z);if(p<d.r*1.7){const g=Tn(d.r,d.r*.25,p);n=Math.max(n,Le(-2,d.h+fn(a*.03,t*.03,3)*1.6,g))}}const h=Jm(a,t,Ct,34);n=Le(n,2.6,h);const u=Mr(a,t,$i.cx,$i.cz,$i.r,90);n=Le(n,2.15,u);for(const d of Zm){const p=Mr(a,t,d.x,d.z,d.r,Math.min(60,d.r*.6));n=Le(n,d.h,p)}return n}function nh(a,t){if(a>=Ct.x0&&a<=Ct.x1&&t>=Ct.z0&&t<=Ct.z1)return"VICE CITY";if(Math.hypot(a-$i.cx,t-$i.cz)<300)return"PORT GELLHORN";for(const e of as)if(Math.hypot(a-e.x,t-e.z)<e.r*1.1)return"LEONIDA KEYS";return t>620&&a>-350&&a<1200?"LEONIDA KEYS":Math.hypot(a-bi.cx,t-bi.cz)<430?"AMBROSIA":Math.hypot(a-ei.cx,t-ei.cz)<400?"GRASSRIVERS":Math.hypot(a-Li.cx,t-Li.cz)<560?"MOUNT KALAGA":"LEONORA"}function sh(a,t,e,i){const n=fn(t*.05,e*.05,3),s=fn(t*.012,e*.012,3);let r,o,l;if(a<me+.02){const c=Rt((a+4)/4.2,0,1);r=Le(.14,.52,c),o=Le(.22,.46,c),l=Le(.2,.32,c)}else if(a<2.1&&e>380)r=.83+n*.06,o=.74+n*.05,l=.55+n*.05;else if(a>78)r=.42+n*.1,o=.41+n*.09,l=.38+n*.08;else if(a>34){const c=Tn(34,78,a);r=Le(.33,.44,c)+n*.04,o=Le(.42,.4,c)+n*.04,l=Le(.26,.37,c)}else if(Math.hypot(t-ei.cx,e-ei.cz)<ei.r)r=.26+n*.06,o=.33+n*.06,l=.2+n*.04;else if(Math.hypot(t-bi.cx,e-bi.cz)<bi.r){const c=(Math.sin(t*.16)+1)*.5;r=.5+c*.16+n*.03,o=.54+s*.06,l=.25+c*.03}else if(t>Ct.x0-50&&t<Ct.x1+50&&e>Ct.z0-30&&e<Ct.z1+30)r=.55+n*.03,o=.54+n*.03,l=.49+n*.03;else{const c=Tn(.46,.8,s);r=Le(.27,.42,c)+n*.05,o=Le(.42,.44,c)+n*.05,l=Le(.19,.21,c)+n*.03,a>14&&(r+=.03,o+=.03)}i.setRGB(r,o,l)}function jm(a,t="high"){const e=t==="low"?150:t==="medium"?220:300,i=new ci(Cn,Cn,e,e);i.rotateX(-Math.PI/2);const n=i.attributes.position,s=new Float32Array(n.count*3),r=new wt;for(let c=0;c<n.count;c++){const h=n.getX(c),u=n.getZ(c),d=ut(h,u);n.setY(c,d),sh(d,h,u,r),s[c*3]=r.r,s[c*3+1]=r.g,s[c*3+2]=r.b}i.setAttribute("color",new Ce(s,3)),i.computeVertexNormals();const o=new zt({vertexColors:!0,roughness:.94,metalness:.02}),l=new st(i,o);return l.receiveShadow=!0,l.name="terrain",a.add(l),l}function tg(){const t=Ca(256,256),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=o/256,c=r/256;n[r*256+o]=fn(l*9,c*9,4)*.7+fn(l*23+4,c*23,3)*.3}for(let r=0;r<256;r++)for(let o=0;o<256;o++){const l=n[r*256+(o-1+256)%256],c=n[r*256+(o+1)%256],h=n[(r-1+256)%256*256+o],u=n[(r+1)%256*256+o];let d=(l-c)*2.2,p=(h-u)*2.2,g=1;const _=Math.hypot(d,p,g);d/=_,p/=_,g/=_;const f=(r*256+o)*4;i.data[f]=(d*.5+.5)*255,i.data[f+1]=(p*.5+.5)*255,i.data[f+2]=(g*.5+.5)*255,i.data[f+3]=255}e.putImageData(i,0,0);const s=new Fi(t);return s.wrapS=s.wrapT=pn,s.repeat.set(260,260),s}function eg(a){const t=tg(),e=new Do({color:935766,roughness:.09,metalness:.05,normalMap:t,normalScale:new Vt(.55,.55),transparent:!0,opacity:.94,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.1}),i=new ci(Cn*1.6,Cn*1.6,1,1);i.rotateX(-Math.PI/2);const n=new st(i,e);return n.position.y=me,n.receiveShadow=!0,n.renderOrder=1,a.add(n),{mesh:n,material:e,normalMap:t,update(s){t.offset.x+=s*.0055,t.offset.y+=s*.0032}}}function ig(a=512){const t=Ca(a,a),e=t.getContext("2d"),i=e.createImageData(a,a),n=new wt,s=Cn/a;for(let r=0;r<a;r++)for(let o=0;o<a;o++){const l=-He+o*s,c=-He+r*s,h=ut(l,c);sh(h,l,c,n);let u=n.r*255,d=n.g*255,p=n.b*255;h<me&&(u=18+(h+3)*5,d=54+(h+3)*8,p=76+(h+3)*10);const g=(r*a+o)*4;i.data[g]=u,i.data[g+1]=d,i.data[g+2]=p,i.data[g+3]=255}return e.putImageData(i,0,0),t}function ng(a,t){const e=new Ee,i=[];for(let V=-1050;V<-250;V+=16)i.push([V+t()*8,476+t()*42]);for(let V=0;V<70;V++)i.push([-1050+t()*740,-150+t()*600]);for(const V of as){const G=Math.floor(V.r/3.4);for(let Y=0;Y<G;Y++){const X=t()*Math.PI*2,ct=t()*V.r*.85;i.push([V.x+Math.cos(X)*ct,V.z+Math.sin(X)*ct])}}for(let V=0;V<40;V++)i.push([700+t()*330,160+t()*280]);const n=new Re(.24,.4,9,6,1);n.translate(0,4.5,0);const s=[];for(let V=0;V<9;V++){const G=new ci(5.4,1.35,1,1);G.translate(2.6,0,0),G.rotateZ(-.32-V%3*.15),G.rotateY(V/9*Math.PI*2),G.rotateX(.15),s.push(G)}const r=ac(s),o=new zt({color:7033144,roughness:.95}),l=new zt({color:4156210,roughness:.85,side:Be}),c=new We(n,o,i.length),h=new We(r,l,i.length),u=new ge,d=new Ln,p=new B,g=new B,_=new wt;let f=0;for(const[V,G]of i){const Y=ut(V,G);if(Y<.4||Y>7)continue;const X=.75+t()*.6;g.set(V,Y,G),d.setFromAxisAngle(new B(0,1,0),t()*Math.PI*2),p.set(X,X*(.85+t()*.35),X),u.compose(g,d,p),c.setMatrixAt(f,u),h.setMatrixAt(f,u),_.setHSL(.27+t()*.06,.35+t()*.15,.28+t()*.08),h.setColorAt(f,_),f++}c.count=f,h.count=f,c.castShadow=h.castShadow=!0,e.add(c,h);const m=[];for(let V=0;V<1300;V++){const G=t()*Math.PI*2,Y=Math.pow(t(),.6)*Li.r,X=Li.cx+Math.cos(G)*Y,ct=Li.cz+Math.sin(G)*Y,Pt=ut(X,ct);Pt>12&&Pt<150&&m.push([X,ct,Pt])}for(let V=0;V<260;V++){const G=-1e3+t()*500,Y=-700+t()*400,X=ut(G,Y);X>3&&X<40&&m.push([G,Y,X])}const M=new Re(.25,.45,5,5);M.translate(0,2.5,0);const E=[];for(let V=0;V<3;V++){const G=new yi(3.4-V*.85,5.2-V*1.05,7);G.translate(0,5.2+V*2.6,0),E.push(G)}const S=ac(E),w=new We(M,new zt({color:4996396,roughness:1}),m.length),T=new We(S,new zt({color:2902571,roughness:.9}),m.length);let x=0;for(const[V,G,Y]of m){const X=.7+t()*.9;g.set(V,Y,G),d.setFromAxisAngle(new B(0,1,0),t()*6.28),p.set(X,X,X),u.compose(g,d,p),w.setMatrixAt(x,u),T.setMatrixAt(x,u),_.setHSL(.3,.25+t()*.15,.17+t()*.06),T.setColorAt(x,_),x++}w.count=T.count=x,w.castShadow=T.castShadow=!0,e.add(w,T);const v=[];for(let V=0;V<500;V++){const G=t()*Math.PI*2,Y=Math.pow(t(),.8)*ei.r,X=ei.cx+Math.cos(G)*Y,ct=ei.cz+Math.sin(G)*Y,Pt=ut(X,ct);Pt>.1&&Pt<6&&v.push([X,ct,Pt])}const L=new Re(.3,.55,4.5,5);L.translate(0,2.2,0);const A=new Qe(3.2,7,5);A.scale(1,.62,1),A.translate(0,6,0);const I=new We(L,new zt({color:3814184,roughness:1}),v.length),N=new We(A,new zt({color:3032102,roughness:.95,flatShading:!0}),v.length);let k=0;for(const[V,G,Y]of v){const X=.8+t()*.8;g.set(V,Y,G),d.setFromAxisAngle(new B(0,1,0),t()*6.28),p.set(X,X*(.8+t()*.5),X),u.compose(g,d,p),I.setMatrixAt(k,u),N.setMatrixAt(k,u),k++}I.count=N.count=k,e.add(I,N);const C=new Qe(1.1,6,4);C.scale(1,.7,1);const O=[];for(let V=0;V<650;V++){const G=-1500+t()*3e3,Y=-1500+t()*2e3,X=ut(G,Y);X>.5&&X<45&&O.push([G,Y,X])}const Z=new We(C,new zt({color:4152108,roughness:1,flatShading:!0}),O.length);let H=0;for(const[V,G,Y]of O){const X=.6+t()*1.5;g.set(V,Y+.3,G),d.setFromAxisAngle(new B(0,1,0),t()*6.28),p.set(X,X,X),u.compose(g,d,p),Z.setMatrixAt(H++,u)}return Z.count=H,e.add(Z),a.add(e),e}function ac(a){const t=new ze;let e=0;const i=a.map(l=>l.index?l.toNonIndexed():l);for(const l of i)e+=l.attributes.position.count;const n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2);let o=0;for(const l of i)n.set(l.attributes.position.array,o*3),l.attributes.normal&&s.set(l.attributes.normal.array,o*3),l.attributes.uv&&r.set(l.attributes.uv.array,o*2),o+=l.attributes.position.count;return t.setAttribute("position",new Ce(n,3)),t.setAttribute("normal",new Ce(s,3)),t.setAttribute("uv",new Ce(r,2)),t.computeBoundingSphere(),t}const sg={glass:{wall:"#243b4d",glass:"#7fb6cf",frame:"#101b24",lit:.3,tileW:4.4,tileH:4,rough:.32,metal:.55,glassTop:"#b9e0ef"},concrete:{wall:"#a9a294",glass:"#2d4652",frame:"#57534a",lit:.22,tileW:4,tileH:3.6,rough:.85,metal:.05},stucco:{wall:"#d8ccb4",glass:"#2f4a55",frame:"#8a7f6b",lit:.2,tileW:4.2,tileH:3.7,rough:.9,metal:.02},brick:{wall:"#8a5340",glass:"#2b3f4a",frame:"#5d372b",lit:.18,tileW:4,tileH:3.5,rough:.95,metal:.02},house:{wall:"#e7dfcd",glass:"#40616d",frame:"#b7ad99",lit:.14,tileW:4.6,tileH:3.8,rough:.9,metal:.02},hotel:{wall:"#e9e2d2",glass:"#5b8394",frame:"#c2b69f",lit:.28,tileW:4.4,tileH:3.6,rough:.8,metal:.05},old:{wall:"#7e7666",glass:"#31444b",frame:"#4f4a3f",lit:.16,tileW:4,tileH:3.5,rough:.95,metal:.03},warehouse:{wall:"#8b9196",glass:"#3e5159",frame:"#5b6165",lit:.12,tileW:5,tileH:4.2,rough:.9,metal:.25},favela1:{wall:"#c07b66",glass:"#355058",frame:"#7d4a3b",lit:.2,tileW:4.2,tileH:3.4,rough:.95,metal:.01},favela2:{wall:"#6f9a90",glass:"#33525b",frame:"#48685f",lit:.2,tileW:4.2,tileH:3.4,rough:.95,metal:.01},favela3:{wall:"#c8b06d",glass:"#3d5258",frame:"#8a7746",lit:.2,tileW:4.2,tileH:3.4,rough:.95,metal:.01}};function ag(a,t){const s=Oa(t),r=Ca(256,256),o=r.getContext("2d");o.fillStyle=a.wall,o.fillRect(0,0,256,256);for(let g=0;g<90;g++)o.fillStyle=`rgba(0,0,0,${s()*.045})`,o.fillRect(s()*256,s()*256,2+s()*40,1+s()*8);const l=Ca(256,256),c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,256,256);const h=256/4,u=256/4;for(let g=0;g<4;g++)for(let _=0;_<4;_++){const f=_*h,m=g*u,M=f+h*.2,E=m+u*.16,S=h*.6,w=u*.56;o.fillStyle=a.frame,o.fillRect(M-2,E-2,S+4,w+4);const T=o.createLinearGradient(M,E,M+S,E+w);if(T.addColorStop(0,a.glassTop||a.glass),T.addColorStop(.55,a.glass),T.addColorStop(1,"#16232b"),o.fillStyle=T,o.fillRect(M,E,S,w),o.fillStyle=a.frame,o.fillRect(M+S*.5-1,E,2,w),o.fillRect(M,E+w*.48,S,2),o.fillStyle="rgba(255,255,255,0.08)",o.beginPath(),o.moveTo(M+4,E+w),o.lineTo(M+S*.55,E),o.lineTo(M+S*.8,E),o.lineTo(M+S*.22,E+w),o.fill(),s()<a.lit){const x=s()>.3,v=x?`rgba(255,${190+s()*40},${110+s()*60},${.55+s()*.45})`:`rgba(170,215,255,${.45+s()*.4})`;c.fillStyle=v,c.fillRect(M,E,S,w),o.fillStyle=x?"rgba(255,205,130,0.35)":"rgba(160,210,255,0.25)",o.fillRect(M,E,S,w)}}for(let g=0;g<4;g++)o.fillStyle="rgba(0,0,0,0.16)",o.fillRect(0,g*u+u-5,256,4);const d=new Fi(r);d.colorSpace=Oe,d.wrapS=d.wrapT=pn,d.anisotropy=4;const p=new Fi(l);return p.colorSpace=Oe,p.wrapS=p.wrapT=pn,{map:d,emissiveMap:p}}function rg(){const a={};let t=0;for(const[e,i]of Object.entries(sg)){const{map:n,emissiveMap:s}=ag(i,100+t*37),r=new zt({map:n,emissiveMap:s,emissive:new wt(16767392),emissiveIntensity:.12,roughness:i.rough,metalness:i.metal,envMapIntensity:e==="glass"?1.2:.4});a[e]={material:r,style:i},t++}return a}const og=new zt({color:5593180,roughness:.95,metalness:.05}),lg=new zt({vertexColors:!0,roughness:.85,metalness:.02,side:Be});new zt({color:3488320,roughness:.8,metalness:.4});const cg={glass:[4.4,4],concrete:[4,3.6],stucco:[4.2,3.7],brick:[4,3.5],house:[4.6,3.8],hotel:[4.4,3.6],old:[4,3.5],warehouse:[5,4.2],favela1:[4.2,3.4],favela2:[4.2,3.4],favela3:[4.2,3.4]};function Je(a,t,e,i,n,s,r,o,l,c,h,u,d,p,g,_){const f=new ze,m=new Float32Array([a,t,e,i,n,s,r,o,l,a,t,e,r,o,l,c,h,u]),M=i-a,E=n-t,S=s-e,w=c-a,T=h-t,x=u-e;let v=E*x-S*T,L=S*w-M*x,A=M*T-E*w;const I=Math.hypot(v,L,A)||1;v/=I,L/=I,A/=I;const N=new Float32Array(18);for(let C=0;C<6;C++)N[C*3]=v,N[C*3+1]=L,N[C*3+2]=A;const k=new Float32Array([d,p,g,p,g,_,d,p,g,_,d,_]);return f.setAttribute("position",new Ce(m,3)),f.setAttribute("normal",new Ce(N,3)),f.setAttribute("uv",new Ce(k,2)),f}function we(a,t,e,i,n,s,r,o,l=!1){const c=new Qt(n,s,r);c.translate(t,e+s/2,i);const h=c.toNonIndexed();h.deleteAttribute("uv");const u=h.attributes.position.count,d=new Float32Array(u*3),p=new wt(o);for(let g=0;g<u;g++)d[g*3]=p.r,d[g*3+1]=p.g,d[g*3+2]=p.b;h.setAttribute("color",new Ce(d,3)),a.push(h)}function Ms(a,t,e,i,n,s,r,o=10){const l=new Re(n,n,s,o);l.translate(t,e+s/2,i);const c=l.toNonIndexed();c.deleteAttribute("uv");const h=c.attributes.position.count,u=new Float32Array(h*3),d=new wt(r);for(let p=0;p<h;p++)u[p*3]=d.r,u[p*3+1]=d.g,u[p*3+2]=d.b;c.setAttribute("color",new Ce(u,3)),a.push(c)}function rc(a){const t=a.reduce((o,l)=>o+l.attributes.position.count,0),e=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t*3);let s=0;for(const o of a)e.set(o.attributes.position.array,s*3),i.set(o.attributes.normal.array,s*3),n.set(o.attributes.color.array,s*3),s+=o.attributes.position.count;const r=new ze;return r.setAttribute("position",new Ce(e,3)),r.setAttribute("normal",new Ce(i,3)),r.setAttribute("color",new Ce(n,3)),r.computeBoundingSphere(),r}function ho(a){const t=a.reduce((o,l)=>o+l.attributes.position.count,0),e=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t*2);let s=0;for(const o of a)e.set(o.attributes.position.array,s*3),i.set(o.attributes.normal.array,s*3),o.attributes.uv&&n.set(o.attributes.uv.array,s*2),s+=o.attributes.position.count;const r=new ze;return r.setAttribute("position",new Ce(e,3)),r.setAttribute("normal",new Ce(i,3)),r.setAttribute("uv",new Ce(n,2)),r.computeBoundingSphere(),r}class hg{constructor(t){this.scene=t,this.facades=rg(),this.facadeGeos={};for(const e of Object.keys(this.facades))this.facadeGeos[e]=[];this.roofGeos=[],this.furniture=[],this.glow=[],this.colliders=new Ym(48),this.colliderList=[],this.interactables=[],this.doorList=[],this.vehicleSpawns=[],this.meshes=[],this.extra=[],this.groundY=ut}addFacade(t,e){(this.facadeGeos[t]||this.facadeGeos.stucco).push(e)}addCollider(t){this.colliderList.push(t),this.colliders.insert(t)}addMesh(t){return this.scene.add(t),this.meshes.push(t),t}addBuilding(t,e,i,n,s,r,o={}){const l=o.y??ut(t,e),c=cg[r]||[4,3.6],h=t-i/2,u=t+i/2,d=e+n/2,p=e-n/2,g=s/c[1],_=f=>this.addFacade(r,f);if(_(Je(h,l,d,u,l,d,u,l+s,d,h,l+s,d,0,0,i/c[0],g)),_(Je(u,l,p,h,l,p,h,l+s,p,u,l+s,p,0,0,i/c[0],g)),_(Je(u,l,d,u,l,p,u,l+s,p,u,l+s,d,0,0,n/c[0],g)),_(Je(h,l,p,h,l,d,h,l+s,d,h,l+s,p,0,0,n/c[0],g)),this.roofGeos.push(Je(h,l+s,d,u,l+s,d,u,l+s,p,h,l+s,p,0,0,1,1)),o.noCollide||this.addCollider({minX:h,maxX:u,minZ:p,maxZ:d,top:l+s,building:!0}),o.parapet!==!1){const f=o.parapetHeight??.7;this.roofGeos.push(Je(h,l+s,d,u,l+s,d,u,l+s+f,d,h,l+s+f,d,0,0,1,.04)),this.roofGeos.push(Je(u,l+s,p,h,l+s,p,h,l+s+f,p,u,l+s+f,p,0,0,1,.04))}if(o.setback){const f=i*.6,m=n*.6,M=o.setback;this.addBuilding(t,e,f,m,M,r,{y:l+s,noCollide:!0,parapet:!1,setback:0}),this.roofGeos.push(Je(h,l+s,d,u,l+s,d,u,l+s,p,h,l+s,p,0,0,1,1))}return{y:l,h:s}}addExtraBox(t,e,i,n,s,r,o,l={}){const c=new Qt(n,s,r);c.translate(t,e+s/2,i);const h=new zt({color:o,roughness:l.rough??.8,metalness:l.metal??.1}),u=new st(c,h);return u.castShadow=l.shadow!==!1,u.receiveShadow=!0,this.addMesh(u),l.collide&&this.addCollider({minX:t-n/2,maxX:t+n/2,minZ:i-r/2,maxZ:i+r/2,top:e+s}),u}finalize(){for(const[t,e]of Object.entries(this.facadeGeos)){if(!e.length)continue;const i=ho(e),n=new st(i,this.facades[t].material);n.castShadow=t!=="glass",n.receiveShadow=!0,n.name=`facades-${t}`,this.scene.add(n)}if(this.roofGeos.length){const t=new st(ho(this.roofGeos),og);t.receiveShadow=!0,t.castShadow=!0,t.name="roofs",this.scene.add(t)}if(this.furniture.length){const t=new st(rc(this.furniture),lg);t.receiveShadow=!0,t.castShadow=!0,t.name="interiors",this.scene.add(t)}if(this.glow.length){const t=new Ie({vertexColors:!0,toneMapped:!1}),e=new st(rc(this.glow),t);e.name="glow",this.scene.add(e)}}}const va=[{id:"safehouse",name:"APARTAMENTO 3B",type:"apartment",x:-400,z:300,w:26,d:18,h:14,style:"hotel",accent:"#5ee7df",label:"Casa de Diego e Ayla"},{id:"market",name:"MERCADO SOL",type:"market",x:-500,z:300,w:26,d:18,h:7.5,style:"stucco",accent:"#ffc861",label:"Mercado"},{id:"clothes",name:"AYLA MODAS",type:"clothes",x:-600,z:300,w:24,d:18,h:7.5,style:"stucco",accent:"#ff5f8f",label:"Loja de roupas"},{id:"gym",name:"FERRO & FÚRIA",type:"gym",x:-700,z:300,w:28,d:20,h:8.5,style:"concrete",accent:"#54a8ff",label:"Academia"},{id:"restaurant",name:"CASA VELHA",type:"restaurant",x:-800,z:300,w:24,d:18,h:8,style:"brick",accent:"#ff9a5c",label:"Restaurante"},{id:"barber",name:"BARBEARIA DOM",type:"barber",x:-900,z:300,w:20,d:16,h:7,style:"brick",accent:"#e8e2d0",label:"Barbearia"},{id:"hotel",name:"HOTEL MARÉ ALTA",type:"hotel",x:-400,z:400,w:30,d:20,h:24,style:"hotel",accent:"#ffc861",label:"Hotel"},{id:"police",name:"12º DISTRITO",type:"police",x:-800,z:100,w:30,d:20,h:12,style:"concrete",accent:"#54a8ff",label:"Delegacia"},{id:"hospital",name:"CLÍNICA LEONORA",type:"hospital",x:-900,z:100,w:30,d:20,h:12,style:"concrete",accent:"#dff3f5",label:"Hospital"},{id:"garage",name:"OFICINA TURBO NORTE",type:"garage",x:-1e3,z:0,w:30,d:22,h:8,style:"warehouse",accent:"#ffc861",label:"Oficina"},{id:"gunshop",name:"ARMARIA CALIBRE",type:"gunshop",x:-700,z:100,w:22,d:16,h:7,style:"concrete",accent:"#ff5f8f",label:"Armaria"},{id:"casino",name:"CASINO REI DO SUL",type:"casino",x:-500,z:100,w:30,d:20,h:10,style:"old",accent:"#ffc861",label:"Cassino"},{id:"club",name:"CLUBE VELVET",type:"club",x:-600,z:200,w:28,d:20,h:9,style:"old",accent:"#ff5f8f",label:"Boate"},{id:"motel",name:"MOTEL LUAR",type:"motel",x:750,z:200,w:26,d:18,h:7,style:"old",accent:"#ff5f8f",label:"Motel"},{id:"portbar",name:"BAR DO PORTO",type:"portbar",x:950,z:300,w:24,d:18,h:7,style:"old",accent:"#ffc861",label:"Bar"},{id:"marina",name:"MARINA CORAL",type:"marina",x:80,z:810,w:24,d:18,h:6.5,style:"stucco",accent:"#5ee7df",label:"Marina"},{id:"keysrest",name:"BAR DO CORAL",type:"keysrest",x:350,z:900,w:22,d:16,h:6.5,style:"stucco",accent:"#ffc861",label:"Restaurante da ilha"},{id:"warehouse",name:"ARMAZÉM 9",type:"warehouse",x:640,z:-460,w:34,d:24,h:11,style:"warehouse",accent:"#ff5f8f",label:"Armazém"},{id:"cabin",name:"CABANA KALAGA",type:"cabin",x:-120,z:-760,w:22,d:16,h:6.5,style:"brick",accent:"#ffc861",label:"Cabana"}];function dg(a){return{apartment:"home",market:"market",clothes:"clothes",gym:"gym",restaurant:"food",barber:"barber",hotel:"sleep",police:"police",hospital:"hospital",garage:"garage",gunshop:"gunshop",casino:"casino",club:"club",motel:"sleep",portbar:"bar",marina:"marina",keysrest:"food",warehouse:"warehouse",cabin:"sleep",hangar:"hangar"}[a]||a}function Wi(a,t,e,i,n,s,r,o,l,c,h,u,d,p){const g=Je(t,e,i,n,s,r,o,l,c,h,u,d,0,0,1,1);g.deleteAttribute("uv");const _=g.attributes.position.count,f=new Float32Array(_*3),m=new wt(p);for(let M=0;M<_;M++)f[M*3]=m.r,f[M*3+1]=m.g,f[M*3+2]=m.b;g.setAttribute("color",new Ce(f,3)),a.push(g)}function ug(a,t,e=512,i=128){const n=document.createElement("canvas");n.width=e,n.height=i;const s=n.getContext("2d");s.fillStyle="rgba(8,12,18,0.92)",s.fillRect(0,0,e,i),s.strokeStyle=t,s.lineWidth=5,s.strokeRect(5,5,e-10,i-10),s.shadowColor=t,s.shadowBlur=22,s.fillStyle="#ffffff",s.font="700 44px Inter, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(a,e/2,i/2+2,e-50);const r=new Fi(n);r.colorSpace=Oe;const o=new Ie({map:r,transparent:!0,toneMapped:!1});return new st(new ci(e/i*1.9,1.9),o)}function ah(a,t){const{scene:e,facades:i,roofGeos:n,furniture:s,glow:r,colliders:o,interactables:l,doorList:c}=t,h=t.groundY(a.x,a.z),{x:u,z:d,w:p,d:g,h:_}=a,f=[4.2,3.6];i[a.style]||i.stucco;const m=_,M=4.2,E=3.4,S=d+g/2,w=d-g/2,T=u-p/2,x=u+p/2,v=(R,ht)=>t.addFacade(R,ht),L=m/f[1],A=p/f[0],I=(p/2-M/2)/f[0];v(a.style,Je(T,h,S,u-M/2,h,S,u-M/2,h+m,S,T,h+m,S,0,0,I,L)),v(a.style,Je(u+M/2,h,S,x,h,S,x,h+m,S,u+M/2,h+m,S,0,0,I,L)),v(a.style,Je(u-M/2,h+E,S,u+M/2,h+E,S,u+M/2,h+m,S,u-M/2,h+m,S,0,E/f[1],M/f[0],L)),v(a.style,Je(x,h,w,T,h,w,T,h+m,w,x,h+m,w,0,0,A,L));const N=g/f[0],k=m/f[1];v(a.style,Je(x,h,S,x,h,w,x,h+m,w,x,h+m,S,0,0,N,k)),v(a.style,Je(T,h,w,T,h,S,T,h+m,S,T,h+m,w,0,0,N,k)),n.push(Je(T-.4,h+m,S+.4,x+.4,h+m,S+.4,x+.4,h+m,w-.4,T-.4,h+m,w-.4,0,0,1,1)),Ms(s,u,h+m,d,.01,.01,3355443);const C=h+.18,O=C+4.5,Z=p/2-.7,H=g/2-.7,V=u-Z,G=u+Z,Y=d-H,X=d+H;if(Wi(s,V,C,Y,G,C,Y,G,C,X,V,C,X,a.type==="club"?1776166:a.type==="gym"?5725024:12167566),a.type==="club"||a.type==="casino")for(let R=-2;R<=2;R++)we(r,u+R*2.6,C+.01,d+1.2,.35,.05,H*1.5,R%2?16727951:6219743);Wi(s,V,C,Y,G,C,Y,G,O,Y,V,O,Y,15130059),Wi(s,G,C,Y,G,C,X,G,O,X,G,O,Y,14603458),Wi(s,G,C,X,V,C,X,V,O,X,G,O,X,15130059),Wi(s,V,C,X,V,C,Y,V,O,Y,V,O,X,14208957),Wi(s,V,C,X,u-M/2,C,X,u-M/2,O,X,V,O,X,15130059),Wi(s,u+M/2,C,X,G,C,X,G,O,X,u+M/2,O,X,15130059),Wi(s,u-M/2,C+E,X,u+M/2,C+E,X,u+M/2,O,X,u-M/2,O,X,15130059),Wi(s,V,O,X,G,O,X,G,O,Y,V,O,Y,15789282),we(s,u,C,Y+.1,Z*2,.16,.1,7037266),we(s,u,C,X-.1,Z*2,.16,.1,7037266);for(let R=-1;R<=1;R++)we(r,u+R*Z*.5,O-.06,d,2.2,.05,1,16773330);const ct=.5,Pt=(R,ht,se,$t,Se=m)=>o.push({minX:R,maxX:ht,minZ:se,maxZ:$t,top:h+Se,poi:a.id});Pt(T-ct,u-M/2,S-ct,S+ct),Pt(u+M/2,x+ct,S-ct,S+ct),Pt(T-ct,x+ct,w-ct,w+ct),Pt(T-ct,T+ct,w,S),Pt(x-ct,x+ct,w,S);const j=C,D=(R,ht,se,$t,Se,F,ee,Xt=!1)=>{we(s,u+R,j+ht,d+se,$t,Se,F,ee),Xt&&Pt(u+R-$t/2,u+R+$t/2,d+se-F/2,d+se+F/2,4.4)},yt=(R,ht,se,$t,Se,F)=>Ms(s,u+R,j+ht,d+se,$t,Se,F),ft=(R,ht,se,$t,Se,F,ee)=>we(r,u+R,j+ht,d+se,$t,Se,F,ee);D(0,2.2,-H+.14,3.2,1.2,.08,2896698),D(0,2.25,-H+.2,2.8,.85,.05,7309972);const at=a.type;if(at==="apartment")D(-6.5,0,-5.5,8,.55,2.2,10194810),D(-6.5,.55,-5.5,7.6,.35,2,14275266),D(-6.5,.9,-5.7,3.4,.25,.7,15657696),D(-3.6,.2,-6.8,4.2,2,2.6,5981750),D(-3.6,2.2,-6.8,4.4,.2,2.8,3812900),D(5,0,-5.8,5,.65,2.2,4147286),D(5,.65,-5.8,4.6,.7,1.9,5858934),D(5,.2,-7.6,2.6,.8,.4,1712168),ft(5,1,-7.45,2.3,.9,.06,9619933),D(5.8,.1,.2,3.4,.55,2,7166024),D(-7.5,.2,5.2,2.2,2.2,2.2,5783599),D(7.2,.2,-1.2,2.2,2,2.2,5783599),D(1.2,2.1,5.3,2,.8,1,12170148),D(7.4,.1,5.2,2.6,.9,1.3,9476766),D(7.4,1,5.2,2.4,.05,1.2,3950154),D(.2,.02,2.2,6.5,.03,4,7032646),D(.2,.03,2.2,6.1,.03,3.6,9071196),ft(-6.2,3.9,1,3,.06,.3,16769968);else if(at==="market"){for(let R=0;R<3;R++){D(-6.5+R*4.2,0,-4.5,2.6,2,6.5,9080982,!0);for(let ht=0;ht<4;ht++){const se=[14047818,15250751,6269050,5211832,13077066];D(-6.5+R*4.2,.7+ht*.42,-4.5,2.5,.3,6.2,6975606);for(let $t=0;$t<9;$t++)D(-6.5+R*4.2,1+ht*.42,-7.2+$t*.66,.4,.26,.4,se[(ht+$t+R)%5])}}D(7.5,0,1.5,1.2,1.05,6,12165500,!0),D(7.5,1.05,1.5,1.5,.12,6.2,2962232),D(7.5,1.17,2.6,.5,.3,.4,2238508),ft(7.5,1.25,3.4,.5,.18,.35,9367764),D(-8.5,0,6,4.5,2.3,1.3,8885147,!0),ft(-8.5,.4,6.05,4.1,1.8,.12,11132144),D(.5,.02,1.8,8,.03,5,13222318)}else if(at==="clothes"){for(let R=0;R<3;R++){D(-7+R*4.6,0,-4,3,1.9,.35,8019015);for(let ht=0;ht<5;ht++)D(-8.1+R*4.6+ht*.6,.7,-4,.45,1.1,.6,[14244474,6993624,14995338,10189526,5810298][(ht+R)%5])}D(6.8,0,-1,1.2,.15,7.5,13222578),D(6.8,0,1.2,1.2,1.05,1.4,12165500,!0),D(6.8,1.05,1.2,1.5,.1,1.6,2962232),D(-7.5,0,5.4,2.2,2.1,.25,2830904),ft(-7.5,1,5.5,2,.45,.05,16770744);for(let R=0;R<2;R++)yt(-2.5+R*5,0,4.4,.4,1.2,14141352),D(-2.5+R*5,1.2,4.4,1.1,.9,.5,R%2?14244474:6993624),yt(-2.5+R*5,2.1,4.4,.28,.35,14141352);D(0,.02,1.4,9,.03,5.2,9274484)}else if(at==="gym"){for(let R=0;R<2;R++)D(-7.5+R*5.5,0,-4.6,3.2,.5,1.2,3159612,!0),D(-7.5+R*5.5,.5,-5.2,.5,1.2,.25,4870746),D(-7.5+R*5.5,.5,-4,.5,1.2,.25,4870746),D(-7.5+R*5.5,1.5,-4.6,1,.35,.4,1975080);D(4.2,0,-5,2.2,.55,1.8,2567217,!0),D(4.2,.55,-5.8,.45,.9,.3,5594726),D(4.2,.55,-4.2,.45,.9,.3,5594726),D(4.2,1.4,-5,.7,.4,1.6,1448478),D(-1.5,0,2.5,5,.1,5,3095104);for(let R=0;R<4;R++)yt(-8+R*1.2,0,5.6,.6,.9,1843236),D(-8+R*1.2,.35,5.6,1.3,.3,.3,6976378);D(7.6,0,3,.3,2.6,7,3094076),ft(7.3,1.4,3,.05,1.8,6.4,10343136),D(0,.02,-1.5,12,.03,7,4607572)}else if(at==="restaurant"){for(let R=0;R<3;R++)for(let ht=0;ht<2;ht++)D(-6.5+R*4.2,.05,-2+ht*4.6,2.4,.75,1.4,7228984,!0),D(-6.5+R*4.2,.8,-2+ht*4.6,2.2,.06,1.2,14207400),D(-7.6+R*4.2,0,-2+ht*4.6,.5,.45,.5,4074786),D(-5.4+R*4.2,0,-2+ht*4.6,.5,.45,.5,4074786);D(0,0,6.2,11,1.05,1.6,5913900,!0),D(0,1.05,6.2,11.4,.11,1.8,14207400);for(let R=0;R<5;R++)yt(-4+R*2,0,7.9,.3,.05,2763306);D(-8.7,0,2.8,3,1,1,4866104,!0),D(-8.7,1,2.8,2.6,.1,.8,2236962),ft(-8.7,1.1,2.8,.3,.25,.2,16747082);for(let R=0;R<3;R++)ft(-5.5+R*5.5,3.6,.5,1.2,.08,.3,16767392);D(0,.02,1.5,13,.03,8,7232072)}else if(at==="barber"){for(let R=0;R<2;R++)D(-5+R*5,0,2.5,1.1,1,1.1,2238252,!0),D(-5+R*5,1,2.5,1,.9,.9,3883593),D(-5+R*5,1.9,2.5,.8,.2,.8,1711650),D(-5+R*5,.55,3.2,.9,.12,.8,5594982),D(-5+R*5,1.4,-2.2,1.4,1.5,.2,2830904),ft(-5+R*5,1.55,-2.1,1.2,1.2,.05,12575726);D(-8,0,5.2,3.2,1,1.2,6965814,!0),D(7.8,0,-1.5,1.2,2.1,4,8018500),D(0,.02,.8,11,.03,7,9143159)}else if(at==="hotel"){D(0,0,5.4,8,1.1,1.6,5060136,!0),D(0,1.1,5.4,8.3,.1,1.8,2894892),D(3,1.3,5.2,.7,.4,.5,15262416),ft(3,1.55,5.1,.5,.06,.3,6219743);for(let R=0;R<2;R++)D(-6.5+R*5,0,-3,3.6,.5,1.7,5858158,!0),D(-6.5+R*5,.5,-3.4,3.2,.6,1.2,7766670),D(-6.5+R*5,.5,-2,3.2,.6,.7,7766670);for(let R=0;R<3;R++)yt(7.8-R*1.5,0,-6.2,.45,1.6,5073484);D(7.8,0,0,.3,2.4,3.2,2896698),ft(7.65,1,0,.05,2,.12,16765578),D(-3,2.4,-6,4,1.4,.1,2896698),D(-3,2.6,-5.9,3.6,1,.05,8163232),D(0,.02,1,13,.03,8,11049604)}else if(at==="police"){D(6,0,5.4,6,1.3,1.5,2833998,!0);for(let R=0;R<3;R++)D(-7+R*4.5,0,-2,2.6,.75,1.2,6048312,!0),D(-7+R*4.5,.75,-2,2.4,.1,1,2763306),D(-7+R*4.5,.3,0,.5,.7,.5,3029572);for(let R=0;R<4;R++)we(s,u-8+R*1.2,j,d-7.3,.12,3.2,.12,3884108);D(-5,0,5.8,3,2.2,.15,3095108),D(-5,.5,5.7,2.6,1.4,.06,9136714),ft(8.4,2.2,-5,.2,.6,2.4,5220607),D(9,0,-4,1.6,1.2,4,2568506,!0)}else if(at==="hospital"){D(0,0,5.4,7,1.15,1.6,14212576,!0),D(0,1.15,5.4,7.2,.1,1.8,9413806);for(let R=0;R<3;R++)D(-7+R*6,0,-3.4,3.2,.6,1.4,13621468,!0),D(-7+R*6,.6,-3.4,3,.3,1.2,15922935),D(-7+R*6,.9,-3.9,2.6,.1,.6,15660534),D(-7+R*6,0,-3.9,.15,2.2,.15,8228761),ft(-7+R*6,.45,-2.7,1.6,.12,.35,14676981);for(let R=0;R<2;R++)D(7.7,0,-6.4+R*5.4,1.2,2.2,3,15002606,!0),ft(7.1,1.2,-6.4+R*5.4,.06,1.6,2.6,13494510);D(-8.5,0,1,1,2.4,2.4,4157309),ft(-8.2,1,1,.1,.3,.6,15333626)}else if(at==="garage"){D(0,.2,.5,7,.35,4.6,4936023,!0),D(0,.55,.5,6.8,.2,4.4,6581106);for(let R=0;R<2;R++)D(-1.5,1.3,.6,4.4,.75,1.9,R?10108212:3099240),D(-1.5,2.05,.6,2.4,.55,1.7,2764597),D(-1.5,1,.6,4.6,.25,2.05,1843236);for(let R=0;R<3;R++)yt(-8.4+R*1.4,0,-6,.65,.35,1777185);for(let R=0;R<5;R++)D(4.5+R%2*3.2,0,-6.5+Math.floor(R/2)*1.3,2.2,.35,1,2764853);D(7.6,0,2,1.2,1,6,5917244,!0),D(7.6,1,2,1.2,.1,6.2,2763306);for(let R=0;R<4;R++)D(-8.5+R*1.3,0,6.2,.6,1.4,.6,[3894949,10115901,4029002,9076026][R]);ft(0,4.2,0,9,.08,2.5,15266549),D(0,.02,.5,13,.03,9,6053990)}else if(at==="gunshop"){D(0,0,5.6,9,1.2,1.8,3093304,!0),ft(0,1.25,5.55,8.6,.1,1.6,9428223);for(let R=0;R<3;R++){D(-6.5+R*5,0,-5.8,3.2,2.2,.9,2764597,!0);for(let ht=0;ht<3;ht++)D(-6.5+R*5,2.3+ht*.3,-5.8,2.6,.2,.5,1777444)}for(let R=0;R<3;R++)D(-7+R*5.5,0,2.6,2.2,1,1.2,3817285,!0),ft(-7+R*5.5,1.05,2.6,2,.08,1,11068159),D(-7+R*5.5,.15,2.6,1.6,.5,.8,1974823);D(8.6,0,-1,.2,2.4,5,3817285);for(let R=0;R<3;R++)D(8.45,.8+R*.7,-1,.08,.5,.7,16736095);D(0,.02,.8,11,.03,7,5001559)}else if(at==="casino"){for(let R=0;R<3;R++)for(let ht=0;ht<2;ht++)D(-8.5+R*2.4,0,-4.8+ht*2.2,1.5,1.6,.8,2434350,!0),ft(-8.5+R*2.4,1.4,-4.8+ht*2.2,1.3,.15,.6,[16736143,6219743,16762977][(R+ht)%3]);for(let R=0;R<2;R++)yt(3+R*4.2,0,-2,1.7,.85,2050618),ft(3+R*4.2,.86,-2,3.2,.06,3.2,3045980);D(0,0,5.8,9,1.15,1.6,3812386,!0),ft(0,1.2,5.75,8.6,.08,1.4,16762977);for(let R=0;R<4;R++)ft(-7+R*4.6,3.9,2,.25,.08,8,R%2?16736143:16762977);D(0,.02,.5,14,.03,9,2757920)}else if(at==="club"){D(0,.02,.5,10,.04,7,1315356);for(let R=0;R<5;R++)ft(-4+R*2,.06,.5,1.2,.03,1.2,R%2?9059583:2078921);D(0,0,-6.6,6,1.1,1.4,1579040,!0),D(0,1.1,-7,5.4,2,.4,2368562),ft(0,1.3,-6.8,4.8,.8,.1,16727951);for(let R=0;R<2;R++)D(-7.5+R*15,1.6,-4,1.4,2,1,1052696);D(8.5,0,2,2.2,1.1,5,2760494,!0),ft(8.2,1.2,2,.2,.6,4.6,6219743);for(let R=0;R<3;R++)D(-7+R*5,0,5.2,3,.5,1.6,3941440,!0),D(-7+R*5,.5,5.6,3,.7,.6,4861008);for(let R=0;R<4;R++)ft(-6+R*4,3.9,3,.3,.06,5,16736143)}else if(at==="motel")D(0,0,5.6,6,1.1,1.4,6966328,!0),D(-6,0,-2,4.5,.6,2.2,9075304,!0),D(-6,.6,-2,4.2,.3,2,14209216),D(5,0,-4.5,3,.5,2,5921378),D(5,.5,-4.5,2.8,.7,1.8,7237240),D(7,0,3,2,2.2,1.5,4864556),ft(-6,3,-6.8,2.4,.08,.4,16762977);else if(at==="portbar"||at==="keysrest"){D(0,0,6,10,1.1,1.5,4863528,!0),D(0,1.1,6,10.3,.1,1.7,9071178);for(let R=0;R<4;R++)yt(-6+R*2.2,0,8,.3,.05,2236962);for(let R=0;R<3;R++)D(-6.5+R*4.5,0,-2,2.4,.75,1.2,5914672,!0),D(-6.5+R*4.5,.3,0,.5,.7,.5,2892832),D(-5.4+R*4.5,.3,0,.5,.7,.5,2892832);D(8.2,0,-1,1.4,1,3.4,3813416),ft(8.2,1,-1,1.2,.8,3,16747082);for(let R=0;R<2;R++)D(-8.2,.5+R*2,3.5,1.2,.15,2.4,6965810)}else if(at==="marina"){D(0,0,5.6,8,1.1,1.5,5917240,!0);for(let R=0;R<3;R++){D(-7.5+R*4.4,0,-5,2.6,2,1,4872802,!0);for(let ht=0;ht<3;ht++)D(-7.5+R*4.4,.4+ht*.55,-5,2.2,.18,.9,[14191178,6201048,8050842][ht])}for(let R=0;R<3;R++)D(-6+R*5,0,2.4,1.5,1.4,1.4,14711354,!0),yt(-6+R*5,1.4,2.4,.5,.15,2236962);D(8.2,0,-1,1.2,1,4,6969924);for(let R=0;R<4;R++)yt(-8+R*1,2,-6,.4,.2,3824234)}else if(at==="warehouse"){for(let R=0;R<6;R++)D(-9+R%3*5.5,0,-5+Math.floor(R/3)*4,3.2,1.5+R%2*.7,2,7035452,!0),D(-9+R%3*5.5,.1,-5+Math.floor(R/3)*4,3.3,.25,2.1,4865836);for(let R=0;R<3;R++){D(6+R*2,0,-6,1.4,3.2,1,3817285,!0);for(let ht=0;ht<3;ht++)D(6+R*2,.6+ht*1,-6,1.2,.12,.9,9080725)}D(6.5,0,3,2.6,1.6,4,10521146),D(6.5,.5,3,2,1,2,3814688),ft(0,5,0,12,.06,3,14674158),D(0,.02,.5,18,.03,10,5922402)}else if(at==="cabin"){D(-6,0,-5,4.5,.6,2.4,6965810,!0),D(-6,.6,-5,4.2,.4,2.2,14207144),D(-6,1,-5.2,3,.3,.6,15261120),D(5,0,-5.5,3.6,.65,2,4871008),D(5,.65,-5.5,3.2,.65,1.8,5924208),D(7.8,0,2,2.4,1,2,5915698),D(7.8,1,2,2,.1,1.6,2761240),ft(7.8,1.15,2,.4,.4,.3,16747066),D(-7.6,0,4.5,2.2,.9,2.8,4865068,!0),D(-7.6,.9,4.5,2,.1,2.4,2761760);for(let R=0;R<3;R++)yt(-2+R*2.5,2.6,-7,.3,.4,2760728);D(0,.02,.5,11,.03,8,6969924)}else at==="garage"||at==="hangar"||(D(0,0,4.8,6,1,1.4,6969928,!0),D(0,1,4.8,6.4,.1,1.6,2763306));if(at==="hangar"){D(-1,1.2,0,7,.5,2,14212576),D(1.2,1.7,0,1.4,.9,1.4,9413806),D(-1.2,1.9,0,3.2,.15,8,15791350),D(-1.2,2.05,0,.8,.45,2.4,15265520);for(let R=0;R<3;R++)D(-9+R*6,0,-7,2.4,1.2,1.2,5922918)}if(["market","clothes","hotel","hospital","barber","marina","apartment"].includes(at))for(let R=0;R<2;R++){yt(-9+R*18,0,7,.4,.5,8018490),yt(-9+R*18,.5,7,.12,1.4,4876858);for(let ht=0;ht<5;ht++)D(-9+R*18,1.4+ht*.18,7,.8-ht*.1,.12,.5,5208644)}const Wt=dg(at),Pe=u+(at==="garage"||at==="warehouse"?-7:5.5),Gt=d+(at==="garage"?4:at==="warehouse"?6:3.8);l.push({kind:Wt,label:a.label,x:Pe,z:Gt,r:4.2,poiId:a.id,accent:a.accent}),we(s,u,h+3.5,S+.8,6.4,.18,1.8,2764598);const oe=ug(a.name,a.accent);oe.position.set(u,h+Math.min(_-1.2,5.6),S+.12),e.add(oe);const de=new st(new ci(4.6,2.1),new Ie({color:a.accent,transparent:!0,opacity:.12,toneMapped:!1}));de.position.set(u,h+Math.min(_-1.2,5.6),S+.08),e.add(de);const jt=new Do({color:10475744,transparent:!0,opacity:.38,roughness:.1,metalness:.2,envMapIntensity:1.2,side:Be}),De=new zt({color:2764598,roughness:.5,metalness:.7}),_e=new Ee,W=M/2-.12;for(let R=0;R<2;R++){const ht=new Ee,se=new st(new Qt(W,E-.15,.08),jt);se.position.y=(E-.15)/2;const $t=new st(new Qt(W+.1,.1,.12),De);$t.position.y=.05;const Se=$t.clone();Se.position.y=E-.2,ht.add(se,$t,Se),ht.position.x=(R===0?-1:1)*(M/4-.06),_e.add(ht)}const bt=new st(new Qt(M+.3,.2,.2),De);bt.position.y=E,_e.add(bt),_e.position.set(u,C,S),e.add(_e),c.push({x:u,z:S,group:_e,open:0,target:0,panels:_e.children.filter(R=>R.isGroup)}),we(s,u,h+.02,S,M,.03,1.4,3815994),at!=="apartment"&&at!=="warehouse"&&(we(r,T+.05,h+.6,d+g*.22,.06,2.2,4.2,16769712),we(r,x-.05,h+.6,d+g*.22,.06,2.2,4.2,16769712)),o.push({minX:T-.4,maxX:x+.4,minZ:w-.4,maxZ:w+.4,top:h+m}),o.push({minX:T-.4,maxX:T+.4,minZ:w,maxZ:S,top:h+m}),o.push({minX:x-.4,maxX:x+.4,minZ:w,maxZ:S,top:h+m})}function rh(){const a=[];for(let t=0;t<_i.length-1;t++)for(let e=0;e<Mi.length-1;e++)a.push({x:(_i[t]+_i[t+1])/2,z:(Mi[e]+Mi[e+1])/2,i:t,j:e});return a}function fg(){const a=Ct.x0-30,t=Ct.z0-30,e=Ct.x1-Ct.x0+60,i=Ct.z1-Ct.z0+60,n=1640,s=Math.round(1640*i/e),r=document.createElement("canvas");r.width=n,r.height=s;const o=r.getContext("2d"),l=n/e,c=s/i,h=f=>(f-a)*l,u=f=>(f-t)*c;o.fillStyle="#8b877b",o.fillRect(0,0,n,s);const d=Oa(42),p=rh();for(const f of p){const m=h(f.x-42),M=u(f.z-42),E=84*l,S=84*c,w=d()<.12;o.fillStyle=w?"#5b6b48":d()<.3?"#9a9487":"#837f74",o.fillRect(m+2,M+2,E-4,S-4),w&&(o.fillStyle="#4d5c3d",o.beginPath(),o.ellipse(m+E*.5,M+S*.5,E*.3,S*.3,0,0,Math.PI*2),o.fill())}const g=18;o.fillStyle="#26282c";for(const f of _i)o.fillRect(h(f-g/2),u(Ct.z0-30),g*l,(Ct.z1-Ct.z0+60)*c);for(const f of Mi)o.fillRect(h(Ct.x0-30),u(f-g/2),(Ct.x1-Ct.x0+60)*l,g*c);o.fillStyle="rgba(232,228,205,0.75)";for(const f of _i)for(let m=Ct.z0;m<Ct.z1;m+=8)o.fillRect(h(f-.15),u(m),.3*l,3.6*c);for(const f of Mi)for(let m=Ct.x0;m<Ct.x1;m+=8)o.fillRect(h(m),u(f-.15),3.6*l,.3*c);for(const f of _i)for(const m of Mi){o.fillStyle="rgba(235,231,212,0.85)";for(let M=-3;M<=3;M++)o.fillRect(h(f+M*2.2-.5),u(m-10),.7*l,20*c),o.fillRect(h(f-10),u(m+M*2.2-.5),20*l,.7*c)}o.fillStyle="#c9bda2",o.fillRect(0,u(462),n,10*c),o.strokeStyle="rgba(120,110,92,0.35)";for(let f=0;f<n;f+=8)o.beginPath(),o.moveTo(f,u(462)),o.lineTo(f,u(472)),o.stroke();o.fillStyle="#33363a",o.fillRect(h(-260),u(408),62*l,52*c),o.strokeStyle="rgba(240,240,230,0.5)",o.lineWidth=1;for(let f=0;f<10;f++)o.beginPath(),o.moveTo(h(-255+f*6),u(412)),o.lineTo(h(-255+f*6),u(454)),o.stroke();const _=new Fi(r);return _.colorSpace=Oe,_.anisotropy=8,{tex:_,ox:a,oz:t,w:e,d:i}}function pg(a,t,e){const i=document.createElement("canvas");i.width=512,i.height=256;const n=i.getContext("2d");n.fillStyle="#10151d",n.fillRect(0,0,512,256);const s=n.createLinearGradient(0,0,512,256);s.addColorStop(0,e),s.addColorStop(1,"#141d2c"),n.fillStyle=s,n.globalAlpha=.18,n.fillRect(0,0,512,256),n.globalAlpha=1,n.strokeStyle=e,n.lineWidth=6,n.strokeRect(8,8,496,240),n.fillStyle="#ffffff",n.font="900 76px Inter, sans-serif",n.textAlign="center",n.fillText(a,256,118,460),n.fillStyle=e,n.font="600 26px Inter, sans-serif",n.fillText(t,256,180,460),n.fillStyle="rgba(255,255,255,0.5)",n.font="500 16px Inter, sans-serif",n.fillText("LEONORA · VIVA A NOITE",256,220);const r=new Fi(i);return r.colorSpace=Oe,r}function mg(a,t,e="high"){const i=Oa(20260613),n=e==="low"?.5:e==="medium"?.8:1,s=fg(),r=new ci(s.w,s.d,1,1);r.rotateX(-Math.PI/2);const o=new zt({map:s.tex,roughness:.72,metalness:.06,envMapIntensity:.4}),l=new st(r,o);l.position.set((Ct.x0+Ct.x1)/2,2.67,(Ct.z0+Ct.z1)/2),l.receiveShadow=!0,a.add(l);const c=new Map(va.filter(W=>W.x>=Ct.x0&&W.x<=Ct.x1&&W.z>=Ct.z0&&W.z<=Ct.z1).map(W=>[`${W.x},${W.z}`,W])),h=rh(),u=[],d=[],p=[];for(const W of h){const bt=`${W.x},${W.z}`,R=c.get(bt);if(R){ah(R,t);continue}const ht=W.x>=-850&&W.x<=-550&&W.z>=-100&&W.z<=200,se=W.z>=350,$t=W.x<=-950&&W.z>=150,Se=(W.x<=-850||W.z<=-50)&&!$t;if(i()<.1){u.push(W),t.furniture.push(oc(W.x-40,2.7,W.z-40,80,80,5530943)),we(t.furniture,W.x,2.7,W.z,3.2,.55,3.2,10130568),we(t.furniture,W.x,3.25,W.z,2.4,.08,2.4,5216936),we(t.furniture,W.x,3.2,W.z,.5,1.4,.5,10130568);continue}const F=2.68;if(ht){const ee=42+i()*16,Xt=34+i()*14,Kt=38+Math.pow(i(),1.6)*68,rt=i()<.58?"glass":i()<.5?"concrete":"hotel";t.addBuilding(W.x,W.z,ee,Xt,Kt,rt,{y:F,setback:i()<.55?6+i()*14:0}),d.push([W.x,W.z,ee,Xt,Kt]),p.push([W.x+St(-ee/3,ee/3),F+Kt,W.z+St(-Xt/3,Xt/3)]),i()<.6&&t.addBuilding(W.x,W.z+0,ee+12,Xt+10,5+i()*4,i()<.5?"stucco":"concrete",{y:F,noCollide:!0,parapet:!1})}else if(se)for(let ee=0;ee<2;ee++){const Xt=30+i()*8,Kt=22+i()*6,rt=16+i()*30,ue=ee===0?-20:20;t.addBuilding(W.x+ue,W.z,Xt,Kt,rt,i()<.65?"hotel":"stucco",{y:F,setback:i()<.4?4:0}),d.push([W.x+ue,W.z,Xt,Kt,rt]),p.push([W.x+ue,F+rt,W.z]);for(let Ut=1;Ut<Math.min(4,Math.floor(rt/5));Ut++)we(t.furniture,W.x+ue,F+Ut*5,W.z+Kt/2+.9,Xt*.7,.16,1.6,14209732)}else if($t)for(let ee=0;ee<3;ee++){const Xt=16+i()*10,Kt=14+i()*8,rt=4+i()*7,ue=kt(["favela1","favela2","favela3"]),Ut=W.x+St(-20,20),qt=W.z+St(-20,20);Math.hypot(Ut-W.x,qt-W.z)<24&&t.addBuilding(Ut,qt,Xt,Kt,rt,ue,{y:F,setback:i()<.3?2.4:0})}else if(Se)for(let ee=0;ee<2;ee++){const Xt=22+i()*8,Kt=18+i()*6,rt=7+i()*7,ue=ee===0?-21:21;t.addBuilding(W.x+ue,W.z,Xt,Kt,rt,i()<.6?"house":"stucco",{y:F,parapet:!1}),d.push([W.x+ue,W.z,Xt,Kt,rt]),t.furniture.push(oc(W.x+ue-Xt/2-2,2.69,W.z-Kt/2-2,Xt+4,Kt+4,5136954))}else for(let ee=0;ee<2;ee++){const Xt=26+i()*8,Kt=22+i()*6,rt=9+i()*15,ue=ee===0?-21:21,Ut=i()<.35?"brick":i()<.5?"concrete":"stucco";t.addBuilding(W.x+ue,W.z,Xt,Kt,rt,Ut,{y:F,setback:i()<.25?3:0}),d.push([W.x+ue,W.z,Xt,Kt,rt]),p.push([W.x+ue,F+rt,W.z])}}const g=new Qt(2.4,1.2,2),_=new zt({color:9344153,roughness:.7,metalness:.35}),f=new We(g,_,Math.min(p.length,Math.floor(90*n))),m=new ge;for(let W=0;W<f.count;W++){const[bt,R,ht]=p[W];m.makeTranslation(bt,R+.6,ht),f.setMatrixAt(W,m)}f.castShadow=!0,a.add(f);const M=new Re(1.6,1.6,3.2,10),E=new zt({color:7040872,roughness:.9}),S=new We(M,E,Math.min(30,Math.floor(p.length/2)));for(let W=0;W<S.count;W++){const[bt,R,ht]=p[W*3%p.length];m.makeTranslation(bt+3,R+1.6,ht-2),S.setMatrixAt(W,m)}a.add(S);const w=[];for(const W of _i)for(let bt=Ct.z0+10;bt<Ct.z1;bt+=44)w.push([W+9.5,bt]),w.push([W-9.5,bt+22]);for(const W of Mi)for(let bt=Ct.x0+12;bt<Ct.x1;bt+=46)w.push([bt,W+9.5]),w.push([bt+23,W-9.5]);const T=new Re(.13,.18,7.2,6);T.translate(0,3.6,0);const x=new zt({color:4014663,roughness:.6,metalness:.65}),v=Math.min(w.length,Math.floor(w.length*n)),L=new We(T,x,v),A=new Qt(1.3,.18,.44);A.translate(.55,7.1,0);const I=new Ie({color:16769184,toneMapped:!1}),N=new We(A,I,v);for(let W=0;W<v;W++){const[bt,R]=w[W];m.makeTranslation(bt,2.68,R),L.setMatrixAt(W,m),N.setMatrixAt(W,m)}L.castShadow=!0,a.add(L,N);const k=[];for(const W of _i)for(const bt of Mi)k.push([W+8.2,bt+8.2]),k.push([W-8.2,bt-8.2]);const C=new Re(.1,.14,5.4,5);C.translate(0,2.7,0);const O=new We(C,x,k.length),Z=new Qt(.5,1.4,.4);Z.translate(0,5.1,0);const H=new We(Z,new zt({color:1843236,roughness:.6}),k.length);for(let W=0;W<k.length;W++)m.makeTranslation(k[W][0],2.68,k[W][1]),O.setMatrixAt(W,m),H.setMatrixAt(W,m);a.add(O,H);const V=[];for(let W=0;W<90;W++){const bt=kt(h);V.push([bt.x+St(-40,40),bt.z+(i()<.5?38:-38)])}const G=new Qt(2,.16,.65);G.translate(0,.45,0);const Y=new We(G,new zt({color:5916210,roughness:.9}),V.length),X=new Qt(2,.55,.1);X.translate(0,.85,-.28);const ct=new We(X,new zt({color:5916210,roughness:.9}),V.length);for(let W=0;W<V.length;W++)m.makeTranslation(V[W][0],2.68,V[W][1]),Y.setMatrixAt(W,m),ct.setMatrixAt(W,m);a.add(Y,ct);const Pt=[];for(let W=0;W<46;W++)Pt.push([-1040+i()*700,486+i()*26]);const j=new Re(.06,.06,2.4,4);j.translate(0,1.2,0);const D=new We(j,new zt({color:9077360}),Pt.length),yt=new yi(2.1,.7,8,1,!0);yt.translate(0,2.5,0);const ft=new We(yt,new zt({color:14178922,roughness:.9,side:Be}),Pt.length);for(let W=0;W<Pt.length;W++)m.makeTranslation(Pt[W][0],ut(Pt[W][0],Pt[W][1]),Pt[W][1]),D.setMatrixAt(W,m),ft.setMatrixAt(W,m),ft.setColorAt(W,new wt(kt([14178922,6211520,15253850,6195928])));a.add(D,ft);const at=new Qt(.8,.12,1.9),Wt=new We(at,new zt({color:15261900,roughness:.8}),40);for(let W=0;W<40;W++){const bt=-1040+i()*700,R=488+i()*22;m.makeTranslation(bt,ut(bt,R)+.3,R),Wt.setMatrixAt(W,m)}a.add(Wt);const Pe=[["LEONORA","O ESTADO DO GOLFO","#5ee7df",-260,480,.1],["RÁDIO MARÉ","104.7 FM · A NOITE É NOSSA","#ff5f8f",-690,-210,.25],["CASINO REI","SUA SORTE ESPERA","#ffc861",-500,460,.2]];for(const[W,bt,R,ht,se,$t]of Pe){const Se=pg(W,bt,R),F=new st(new ci(16,8),new Ie({map:Se,toneMapped:!1,side:Be})),ee=ut(ht,se);F.position.set(ht,ee+10,se),F.rotation.y=$t,a.add(F);const Xt=new zt({color:3817285,metalness:.6,roughness:.5});for(const Kt of[-5,5]){const rt=new st(new Re(.2,.26,10,6),Xt);rt.position.set(ht+Math.cos($t)*Kt,ee+5,se-Math.sin($t)*Kt),a.add(rt)}}const Gt=-320,oe=512;for(let W=0;W<12;W++){we(t.furniture,Gt,1,oe+W*5,8,.25,4.4,6969924);for(const bt of[-3.6,3.6])we(t.furniture,Gt+bt,.2,oe+W*5,.35,1.2,.35,4865842)}for(const[W,bt]of[[-790,495],[-540,500],[-950,492]]){const R=ut(W,bt);we(t.furniture,W,R+.1,bt,3.2,.3,3.2,14209212);for(const ht of[-1.3,1.3])for(const se of[-1.3,1.3])we(t.furniture,W+ht,R+.4,bt+se,.22,2.4,.22,13156524);we(t.furniture,W,R+2.8,bt,3,1.2,2.6,14178906),we(t.furniture,W,R+4,bt,3.6,.25,3.2,13156524)}const de=[],jt=new Map;for(let W=0;W<_i.length;W++)for(let bt=0;bt<Mi.length;bt++){const R={id:de.length,x:_i[W],z:Mi[bt],n:[],i:W,j:bt};de.push(R),jt.set(`${W},${bt}`,R)}for(let W=0;W<_i.length;W++)for(let bt=0;bt<Mi.length;bt++){const R=jt.get(`${W},${bt}`);for(const[ht,se]of[[1,0],[-1,0],[0,1],[0,-1]]){const $t=jt.get(`${W+ht},${bt+se}`);$t&&R.n.push({node:$t,dx:$t.x-R.x,dz:$t.z-R.z})}}const De=[{type:"sports",x:-380,z:322,rot:Math.PI*.5,owned:"starter"},{type:"sedan",x:-500,z:325,rot:Math.PI*.5},{type:"super",x:-400,z:430,rot:Math.PI*.5},{type:"police",x:-800,z:122,rot:0,police:!0},{type:"police",x:-812,z:122,rot:0,police:!0},{type:"ambulance",x:-900,z:122,rot:0},{type:"sedan",x:-700,z:122,rot:Math.PI},{type:"taxi",x:-600,z:212,rot:Math.PI},{type:"suv",x:-300,z:320,rot:0},{type:"sports",x:-980,z:12,rot:Math.PI*.5},{type:"tuner",x:-990,z:12,rot:Math.PI*.5},{type:"bike",x:-520,z:212,rot:Math.PI*.5},{type:"bus",x:-660,z:-132,rot:0},{type:"pickup",x:-300,z:210,rot:0},{type:"sedan",x:-340,z:380,rot:0},{type:"truck",x:-960,z:380,rot:0},{type:"boat",x:-300,z:570,rot:0},{type:"boat",x:0,z:600,rot:Math.PI*.3},{type:"jet",x:170,z:660,rot:0},{type:"plane",x:-640,z:-390,rot:.1},{type:"heli",x:-520,z:-330,rot:0}];for(let W=0;W<14;W++){const bt=kt(de),R=kt(bt.n);if(!R)continue;const ht=St(.25,.75),se=bt.x+R.dx*ht+(R.dz!==0?4.2:0)*1,$t=bt.z+R.dz*ht+(R.dx!==0?-4.2:0)*1,Se=kt(["sedan","hatch","suv","pickup","taxi","sports","bike"]);De.push({type:Se,x:se,z:$t,rot:Math.atan2(R.dx,R.dz)})}const _e=t.interactables;return _e.push({kind:"fishing",label:"Pescar no píer",x:Gt,z:oe+52,r:4.5,accent:"#5ee7df"}),_e.push({kind:"race",label:"Desafio de rua",x:-250,z:430,r:5,accent:"#ffc861"}),_e.push({kind:"beach",label:"Aula de surfe",x:-760,z:500,r:5,accent:"#5ee7df"}),{nodes:de,vehicleSpawns:De,spawn:{x:-430,z:458,rot:Math.PI},blocks:h,parkBlocks:u,billboards:Pe,minimap:{ox:Ct.x0,oz:Ct.z0,w:Ct.x1-Ct.x0,d:Ct.z1-Ct.z0},poiByCenter:c}}function oc(a,t,e,i,n,s){const r=Je(a,t,e+n,a+i,t,e+n,a+i,t,e,a,t,e,0,0,1,1);r.deleteAttribute("uv");const o=r.attributes.position.count,l=new Float32Array(o*3),c=new wt(s);for(let h=0;h<o;h++)l[h*3]=c.r,l[h*3+1]=c.g,l[h*3+2]=c.b;return r.setAttribute("color",new Ce(l,3)),r}function gg(){const a=document.createElement("canvas");a.width=128,a.height=256;const t=a.getContext("2d");t.fillStyle="#2c2e33",t.fillRect(0,0,128,256);for(let i=0;i<900;i++){const n=30+Math.random()*28;t.fillStyle=`rgb(${n},${n},${n+2})`,t.fillRect(Math.random()*128,Math.random()*256,2,2)}t.fillStyle="rgba(235,228,200,0.75)";for(let i=10;i<256;i+=54)t.fillRect(61,i,4,24);t.fillStyle="rgba(235,228,200,0.35)",t.fillRect(4,0,3,256),t.fillRect(121,0,3,256);const e=new Fi(a);return e.colorSpace=Oe,e.wrapS=e.wrapT=pn,e}function xg(a){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle=a,e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle="rgba(0,0,0,0.16)",e.fillRect(0,n,256,5),e.fillStyle="rgba(255,255,255,0.07)",e.fillRect(0,n+6,256,2);for(let n=0;n<300;n++)e.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,e.fillRect(Math.random()*256,Math.random()*256,3,3);const i=new Fi(t);return i.colorSpace=Oe,i.wrapS=i.wrapT=pn,i.repeat.set(3,3),i}function vg(a){const t=[];for(const e of a){const i=[],n=new wd(e.points.map(([l,c])=>new B(l,0,c))),s=Math.max(20,e.points.length*14);for(let l=0;l<=s;l++){const c=n.getPoint(l/s);i.push([c.x,c.z])}const r=e.width/2;let o=0;for(let l=0;l<i.length-1;l++){const[c,h]=i[l],[u,d]=i[l+1],p=u-c,g=d-h,_=Math.hypot(p,g);if(_<.001)continue;o+=_;const f=-g/_,m=p/_,M=c+f*r,E=h+m*r,S=c-f*r,w=h-m*r,T=u-f*r,x=d-m*r,v=u+f*r,L=d+m*r,A=ut(M,E)+.14,I=ut(S,w)+.14,N=ut(T,x)+.14,k=ut(v,L)+.14,C=(o-_)/9,O=o/9,Z=Je(M,A,E,S,I,w,T,N,x,v,k,L,0,C,1,O);t.push(Z)}}return t.length?ho(t):null}function _g(a,t,e){const i=[],n=[],s=[],r=gg(),o=[{points:[[-360,165],[-250,230],[-60,300],[180,350],[420,340],[650,300],[730,260]],width:15},{points:[[-420,-150],[-300,-280],[-100,-360],[140,-400],[380,-460],[520,-460]],width:15},{points:[[600,-430],[420,-600],[200,-700],[10,-760]],width:12},{points:[[-320,450],[-120,470],[80,495]],width:14},{points:[[-600,-150],[-615,-270],[-620,-320]],width:13},{points:[[-880,-330],[-760,-520],[-500,-690],[-220,-740]],width:11},{points:[[-980,0],[-900,150],[-860,350],[-840,-120]],width:10}],l=vg(o);if(l){const v=new zt({map:r,roughness:.82,metalness:.05}),L=new st(l,v);L.receiveShadow=!0,L.name="highways",a.add(L)}const c=o.map(v=>v.points);for(const v of ih){const L=(v.x0+v.x1)/2,A=(v.z0+v.z1)/2,I=v.x1-v.x0,N=v.z1-v.z0;t.addExtraBox(L,v.y-.5,A,I,.5,N,4869458,{rough:.9,collide:!1});for(const k of[-1,1])t.addExtraBox(L+k*(I/2-.1),v.y+.3,A,.16,1,N,10131342,{rough:.7});for(let k=v.z0+6;k<v.z1;k+=22)for(const C of[-1,1]){const O=new st(new Re(.55,.65,v.y-me+2,7),new zt({color:7040874,roughness:.95}));O.position.set(L+C*(I/2-1),(v.y+me)/2,k),a.add(O)}}const h=new ci(520,420);h.rotateX(-Math.PI/2);const u=document.createElement("canvas");u.width=512,u.height=420;const d=u.getContext("2d");d.fillStyle="#59574f",d.fillRect(0,0,512,420),d.fillStyle="#34353a";for(let v=0;v<4;v++)d.fillRect(0,60+v*96,512,20);for(let v=0;v<5;v++)d.fillRect(40+v*100,0,20,420);d.fillStyle="rgba(240,235,210,0.4)";for(let v=0;v<5;v++)for(let L=20;L<420;L+=26)d.fillRect(48+v*100,L,4,12);const p=new Fi(u);p.colorSpace=Oe;const g=new zt({map:p,roughness:.86}),_=new st(h,g);_.position.set($i.cx,2.17,$i.cz),_.receiveShadow=!0,a.add(_);const f=Mg(55);for(let v=0;v<16;v++){const L=$i.cx-210+f()*420,A=$i.cz-150+f()*300;if(Math.hypot(L-750,A-200)<30||Math.hypot(L-950,A-300)<30)continue;const I=18+f()*24,N=16+f()*22,k=5+f()*16;t.addBuilding(L,A,I,N,k,f()<.5?"old":f()<.5?"warehouse":"brick",{y:2.18,parapet:f()<.4})}const m=new Qt(6.2,2.6,2.5),M=new zt({roughness:.7,metalness:.35}),E=new We(m,M,80),S=new ge,w=[11881018,3829662,4885082,13081402,9071258];for(let v=0;v<80;v++){const L=Math.floor(v/10),I=1010+v%10*7.2,N=410+L*3.2,k=ut(I,N)+1.5+L%2*.4;S.makeTranslation(I,k,N),E.setMatrixAt(v,S),E.setColorAt(v,new wt(w[v*3%w.length]))}E.castShadow=E.receiveShadow=!0,a.add(E);for(const[v,L]of[[1030,480],[1090,440]]){const A=new Ee,I=new zt({color:13194810,roughness:.6,metalness:.4}),N=new Qt(.6,26,.6);for(const Z of[-4,4])for(const H of[-4,4]){const V=new st(N,I);V.position.set(Z,13,H),A.add(V)}const k=new st(new Qt(30,1.1,1.2),I);k.position.set(6,26,0),A.add(k);const C=new st(new Qt(.1,12,.1),new zt({color:2236962}));C.position.set(17,19,0),A.add(C);const O=new st(new Qt(3,1.4,2),new zt({color:2779786}));O.position.set(17,12.5,0),A.add(O),A.position.set(v,2.2,L),a.add(A),i.push({obj:A,type:"crane",speed:.04})}{const v=new Ee,L=new st(new Qt(22,7,58),new zt({color:2042419,roughness:.7,metalness:.4}));L.position.y=3;const A=new st(new Qt(21,.5,57),new zt({color:8010282}));A.position.y=6.7;const I=new st(new Qt(12,9,8),new zt({color:14210504}));I.position.set(0,11,22),v.add(L,A,I);for(let N=0;N<12;N++){const k=new st(new Qt(5.6,2.4,2.3),new zt({color:w[N%5],roughness:.7}));k.position.set((N%4-1.5)*5.8,8.3,-18+Math.floor(N/4)*6),v.add(k)}v.position.set(1130,me-.5,620),v.rotation.y=.15,a.add(v)}{const v=new Ee,L=new st(new Aa(16,.35,8,40),new zt({color:14211280,metalness:.5,roughness:.4}));v.add(L);const A=L.clone();A.position.z=1.2,v.add(A);for(let k=0;k<12;k++){const C=k/12*Math.PI*2,O=new st(new Qt(.2,16,.2),new zt({color:11053216,metalness:.5}));O.position.set(Math.cos(C)*8,Math.sin(C)*8,.6),O.rotation.z=C-Math.PI/2,v.add(O);const Z=new st(new Qt(2.2,1.6,1.8),new zt({color:[14178922,6203608,15253850,6211466][k%4],roughness:.6}));Z.position.set(Math.cos(C)*16.4,Math.sin(C)*16.4,.6),v.add(Z)}const I=new zt({color:9079424,metalness:.6,roughness:.4});for(const k of[-9,9]){const C=new st(new Qt(.5,34,.5),I);C.position.set(k,0,0),C.rotation.z=k>0?-.23:.23,v.add(C)}const N=new Ee;N.add(v),v.position.y=20,N.position.set(995,2.2,430),N.rotation.y=-.5,a.add(N),i.push({obj:v,type:"ferris",speed:.045}),t.addExtraBox(995,2.2,396,18,7,1.5,13207098,{rough:.9}),t.addExtraBox(986,2.2,396,1.2,9.5,1.2,9067050,{rough:.9}),t.addExtraBox(1004,2.2,396,1.2,9.5,1.2,9067050,{rough:.9})}const T=[];for(const v of as){const L=v.id==="farol"?2:6;for(let A=0;A<L;A++){const I=e()*Math.PI*2,N=(.25+e()*.5)*v.r,k=v.x+Math.cos(I)*N,C=v.z+Math.sin(I)*N;Math.hypot(k-80,C-810)<34||Math.hypot(k-350,C-900)<30||Math.hypot(k-575,C-1030)<40||T.push([k,C])}}for(const[v,L]of T){const A=ut(v,L);t.addBuilding(v,L,13+e()*8,11+e()*6,4.5+e()*2.5,e()<.6?"house":"favela2",{y:A,parapet:!1}),we(t.furniture,v,A+.1,L+8,6,.25,3,12101772)}for(const v of as){const L=e()*Math.PI*2,A=v.x+Math.cos(L)*(v.r*.85),I=v.z+Math.sin(L)*(v.r*.85);for(let N=0;N<7;N++)we(t.furniture,A+Math.cos(L)*N*4,me+.6,I+Math.sin(L)*N*4,4,.2,4,6969924)}{const A=ut(575,1032),I=new st(new Re(2.2,3.4,24,12),new zt({color:15262416,roughness:.85}));I.position.set(575,A+12,1032),I.castShadow=!0,a.add(I);for(let H=0;H<4;H++){const V=new st(new Re(2.5-H*.08,2.64-H*.08,2.2,12),new zt({color:12603450,roughness:.85}));V.position.set(575,A+4+H*5.6,1032),a.add(V)}const N=new st(new Re(2,2,2.4,10),new Ie({color:16771496,toneMapped:!1}));N.position.set(575,A+25,1032),a.add(N);const k=new st(new yi(2.8,2.4,10),new zt({color:3817285}));k.position.set(575,A+27.4,1032),a.add(k);const C=new Ee;C.position.set(575,A+25,1032);const O=new yi(4,40,12,1,!0);O.rotateZ(-Math.PI/2),O.translate(20,0,0);const Z=new Ie({color:16773304,transparent:!0,opacity:.16,side:Be,depthWrite:!1,blending:jn,toneMapped:!1});for(let H=0;H<2;H++){const V=new st(O,Z);V.rotation.y=H*Math.PI,C.add(V)}a.add(C),i.push({obj:C,type:"beam",speed:.35}),n.push({kind:"explore",label:"Subir no farol",x:575,z:1040,r:5,accent:"#ffc861",reward:450,story:"Do alto do farol, o mar de Leonora parece não ter fim."})}const x=[];for(let v=0;v<22;v++){const L=e()*Math.PI*2,A=Math.pow(e(),.7)*ei.r*.9,I=ei.cx+Math.cos(L)*A,N=ei.cz+Math.sin(L)*A;ut(I,N)>1&&ut(I,N)<5&&x.push([I,N])}for(const[v,L]of x.slice(0,12)){const A=ut(v,L);t.addBuilding(v,L,10+e()*5,9+e()*4,3.4+e()*1.8,e()<.7?"favela2":"brick",{y:A+.8,parapet:!1});for(const I of[-4,4])for(const N of[-3,3])we(t.furniture,v+I,A,L+N,.3,1.4,.3,5917242)}n.push({kind:"fishing",label:"Pescar no pântano",x:-900,z:-360,r:5,accent:"#5ee7df"}),n.push({kind:"explore",label:"Explorar o pântano",x:-1030,z:-520,r:6,accent:"#5ee7df",reward:320,story:"Entre os ciprestes, você encontra um barco afundado com um baú enferrujado."});{t.addBuilding(520,-540,54,34,16,"warehouse",{y:ut(520,-540),parapet:!0}),Ms(t.furniture,560,ut(560,-540),-550,2.2,34,9075302,10),Ms(t.furniture,560,ut(560,-540)+34,-550,2.4,3,5918788,10);for(let L=0;L<4;L++)Ms(t.furniture,440+L*12,ut(440+L*12,-470),-470,4.2,18,12103840,12);const v=[[720,-380,90,60,"#8a9a4a"],[790,-470,70,90,"#6e8a3a"],[560,-360,80,70,"#9a9a52"],[450,-420,60,90,"#7a8a40"],[700,-600,100,80,"#8a7a3a"],[520,-660,90,70,"#6e8a3a"]];for(const[L,A,I,N,k]of v){const C=xg(k),O=new ci(I,N);O.rotateX(-Math.PI/2);const Z=new st(O,new zt({map:C,roughness:.95}));Z.position.set(L,ut(L,A)+.35,A),Z.receiveShadow=!0,a.add(Z)}t.addBuilding(760,-640,26,20,8,"brick",{y:ut(760,-640),parapet:!1});for(let L=0;L<40;L++){const A=380+L*12,I=-700;we(t.furniture,A,ut(A,I)+.1,I,11,.16,2.2,4866616),we(t.furniture,A,ut(A,I)+.22,I-.7,11,.08,.1,6974058),we(t.furniture,A,ut(A,I)+.22,I+.7,11,.08,.1,6974058)}t.addExtraBox(650,ut(650,-700)+.4,-700,14,3.4,3,9056040,{rough:.7,metal:.3}),t.addExtraBox(660,ut(660,-700)+.4,-700,3.5,2.2,2.8,2764595,{rough:.6}),n.push({kind:"explore",label:"Explorar a usina",x:560,z:-520,r:6,accent:"#ffc861",reward:380,story:"A usina abandonada ainda cheira a açúcar queimado. Nos fundos, uma porta lacrada."})}{const A=ut(-30,-850);for(const Y of[-3,3])for(const X of[-3,3]){const ct=new st(new Re(.28,.4,26,6),new zt({color:6969924,roughness:.95}));ct.position.set(-30+Y,A+13,-850+X),ct.castShadow=!0,a.add(ct)}t.addExtraBox(-30,A+26,-850,9,.5,9,9075298,{rough:.9});for(const Y of[-4,4])t.addExtraBox(-30+Y,A+26.5,-850,.18,1.1,9,6969924);for(const Y of[-4,4])t.addExtraBox(-30,A+26.5,-850+Y,9,1.1,.18,6969924);for(let Y=0;Y<13;Y++)we(t.furniture,-30-3.6,A+Y*2,-850,1.6,.14,.6,8022610);n.push({kind:"explore",label:"Mirante da torre",x:-30,z:-844,r:5,accent:"#5ee7df",reward:520,story:"Do mirante, Leonora inteira se abre abaixo: cidade, pântano, plantações e mar."});const I=40,N=-1030,k=ut(I,N),C=new Aa(6,2.2,6,12,Math.PI),O=new st(C,new zt({color:4867648,roughness:1}));O.position.set(I,k+1,N),O.rotation.x=Math.PI,a.add(O);const Z=new st(new Lo(5.6,16),new Ie({color:197637}));Z.position.set(I,k+4.4,N-.4),a.add(Z),n.push({kind:"explore",label:"Entrar na caverna",x:I,z:N+7,r:5,accent:"#8f7cff",reward:600,story:"A caverna úmida guarda pinturas antigas e uma caixa de metal com dinheiro."});const H=-280,V=-730,G=new st(new ci(9,36),new Ie({color:12577007,transparent:!0,opacity:.55,side:Be}));G.position.set(H,ut(H,V)+16,V),G.rotation.x=-.18,a.add(G),n.push({kind:"explore",label:"Cachoeira de Kalaga",x:H,z:V+12,r:6,accent:"#5ee7df",reward:300,story:"A água gelada cai da rocha. Atrás da cortina, uma pequena gruta."}),t.addBuilding(-260,-700,16,12,5,"house",{y:ut(-260,-700),parapet:!1})}{const v=sc.cx,L=sc.cz,A=document.createElement("canvas");A.width=1024,A.height=256;const I=A.getContext("2d");I.fillStyle="#2c2e32",I.fillRect(0,0,1024,256),I.fillStyle="rgba(235,232,210,0.8)";for(let O=40;O<1024;O+=64)I.fillRect(O,122,32,5);I.fillRect(40,30,240,8),I.fillRect(40,218,240,8);for(let O=0;O<10;O++)I.fillRect(760+O*20,40+O*18,8,3);const N=new Fi(A);N.colorSpace=Oe;const k=new ci(330,52);k.rotateX(-Math.PI/2);const C=new st(k,new zt({map:N,roughness:.8}));C.position.set(v,5.12,L),C.receiveShadow=!0,a.add(C),t.addBuilding(v-120,L-60,60,40,15,"warehouse",{y:5}),t.addBuilding(v+30,L-80,80,26,12,"concrete",{y:5}),t.addExtraBox(v+100,5,L-70,10,26,10,14209732,{rough:.8}),t.addExtraBox(v+100,31,L-70,14,4,14,4878214,{rough:.6});for(let O=0;O<18;O++)we(t.furniture,v-150+O*18,5.05,L+30,.4,.3,.4,6219743);for(let O=0;O<22;O++)t.addExtraBox(v-160+O*16,5,L+46,.2,3.2,.2,9080714,{rough:.9})}return{animated:i,extraInteractables:n,vehicleSpawns:s,highwayPts:c}}function Mg(a){let t=a>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const lc={home:"#5ee7df",market:"#ffc861",clothes:"#ff5f8f",gym:"#54a8ff",food:"#ff9a5c",barber:"#e8e2d0",sleep:"#8f7cff",police:"#54a8ff",hospital:"#dff3f5",garage:"#ffc861",gunshop:"#ff5f8f",casino:"#ffc861",club:"#ff5f8f",bar:"#ffc861",marina:"#5ee7df",warehouse:"#ff5f8f",fishing:"#5ee7df",explore:"#8f7cff",race:"#ffc861",beach:"#5ee7df"};class yg{constructor(t,e){this.scene=t,this.engine=e,this.rng=Oa(90210),this.time=0,this.doorLights=[],this.interiorPOI=null,this.regionsData=null,this.vehicleSpawns=[],this.interactables=[],this.poiBounds=[],this.spawn={x:-430,z:458,rot:Math.PI},this.mapBase=null,this.bigMapDirty=!0,this.quality="high"}async build(t=()=>{}){const e=this.scene;t(4,"Esculpindo Leonora…"),this.terrain=jm(e,this.quality),await rn(),t(16,"Enchendo o oceano…"),this.water=eg(e),await rn(),t(24,"Plantando palmeiras…"),this.trees=ng(e,this.rng),await rn(),t(36,"Erguendo Vice City…");const i=new hg(e);this.sink=i;const n=mg(e,i,this.quality);this.city=n,this.spawn=n.spawn,await rn(),t(52,"Abrindo interiores…");for(const s of va)s.x>=Ct.x0&&s.x<=Ct.x1&&s.z>=Ct.z0&&s.z<=Ct.z1||ah(s,i);this.poiBounds=va.map(s=>({id:s.id,x:s.x,z:s.z,w:s.w,d:s.d,name:s.name,type:s.type})),await rn(),t(62,"Ligando o porto, o pântano e as ilhas…"),this.regionsData=_g(e,i,this.rng),await rn(),t(72,"Assentando ruas e prédios…"),i.finalize(),this.colliders=i.colliderList,this.colliderGrid=i.colliders,this.doorList=i.doorList,this.vehicleSpawns=[...n.vehicleSpawns,...this.regionsData.vehicleSpawns],this.interactables=[...i.interactables,...this.regionsData.extraInteractables],this.animated=this.regionsData.animated,await rn(),t(84,"Pintando o mapa…"),this.mapBase=ig(1024),this.mapPOIs=va.map(s=>({...s,kind:s.type})),this._bindDoors(),this._setupInteriorLights(),await rn(),t(92,"Ajustando a luz do fim de tarde…"),this.vehicleSpawns.push({type:"boat",x:200,z:700,rot:.4},{type:"boat",x:420,z:800,rot:-.4},{type:"boat",x:1e3,z:640,rot:.1},{type:"jet",x:300,z:720,rot:1.2},{type:"boat",x:-900,z:-280,rot:.8}),t(100,"Leonora está viva.")}_bindDoors(){for(const t of this.doorList)for(const e of t.panels)e.userData.baseX=e.position.x}_setupInteriorLights(){this.doorLights=[];for(let t=0;t<3;t++){const e=new Hc(16767400,0,22,1.6);e.castShadow=!1,this.scene.add(e),this.doorLights.push(e)}this.doorLights[1].color.set(12576767),this.doorLights[1].intensity=0,this.interiorAmbient=null}update(t,e){this.time+=t,this.water.update(t);for(const n of this.animated)n.type==="ferris"?n.obj.rotation.z+=t*n.speed:n.type==="crane"?n.obj.rotation.y=Math.sin(this.time*.2)*.25:n.type==="beam"&&(n.obj.rotation.y+=t*n.speed);for(const n of this.doorList){const s=Math.hypot(e.x-n.x,e.z-n.z);n.target=s<6?1:0,n.open+=(n.target-n.open)*Math.min(1,t*5);for(const r of n.panels){const o=Math.sign(r.userData.baseX)||1;r.position.x=r.userData.baseX+o*n.open*1.55}}let i=null;for(const n of this.poiBounds)if(Math.abs(e.x-n.x)<n.w/2+.5&&Math.abs(e.z-n.z)<n.d/2+.5){i=n;break}if(this.interiorPOI=i,i){const n=ut(i.x,i.z)+4.2,s=this.doorLights;s[0].position.set(i.x-4,n,i.z-2),s[1].position.set(i.x+5,n,i.z+3),s[2].position.set(i.x,n,i.z+1),s.forEach((r,o)=>{r.intensity+=((o===2?6:8)-r.intensity)*Math.min(1,t*4)})}else for(const n of this.doorLights)n.intensity+=(0-n.intensity)*Math.min(1,t*4)}setQuality(t){if(this.quality=t,this.trees){const e=t==="low"?.45:t==="medium"?.7:1;for(const i of this.trees.children)i.isInstancedMesh&&(i.count=Math.max(0,Math.floor((i.userData.fullCount??i.count)*e))),i.userData.fullCount=i.userData.fullCount??i.count}}nearestInteractable(t,e,i=4.5){let n=null,s=i;for(const r of this.interactables){const o=Math.hypot(t-r.x,e-r.z);o<Math.max(r.r||4,0)&&o<s&&(n=r,s=o)}return n}regionAt(t,e){return nh(t,e)}collidersNear(t,e,i=3){return this.colliderGrid.query(t,e,i)}resolveCollision(t,e,i){const n=this.colliderGrid.query(t,e,i,this._colBuf||(this._colBuf=[]));let s=t,r=e;for(const o of n){if(i<=0)break;const l=Rt(s,o.minX,o.maxX),c=Rt(r,o.minZ,o.maxZ);let h=s-l,u=r-c,d=Math.hypot(h,u);if(d>=i)continue;if(d<1e-4){const g=s-o.minX,_=o.maxX-s,f=r-o.minZ,m=o.maxZ-r,M=Math.min(g,_,f,m);M===g?s=o.minX-i:M===_?s=o.maxX+i:M===f?r=o.minZ-i:r=o.maxZ+i;continue}const p=(i-d)/d;s+=h*p,r+=u*p}return{x:s,z:r}}isWater(t,e){return ut(t,e)<me-.05}drawMap(t,e,i,n,s=!1){const r=this.mapBase,o=Cn;if(t.save(),!s){const g=(i.x+He)/o*1024,_=(i.z+He)/o*1024,f=Math.min(1024,Math.max(120,260/o*1024));t.fillStyle="#0b141d",t.fillRect(0,0,e,e),t.drawImage(r,g-f/2,_-f/2,f,f,0,0,e,e);const m=e/(f/1024*o);this._drawRoadOverlay(t,i.x,i.z,m,e,i.x,i.z);const M=(n.x-i.x)*m+e/2,E=(n.z-i.z)*m+e/2;M>-20&&M<e+20&&E>-20&&E<e+20&&(t.fillStyle="#f5c542",t.beginPath(),t.arc(M,E,5,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(245,197,66,0.5)",t.lineWidth=2,t.beginPath(),t.arc(M,E,9+Math.sin(this.time*4)*2,0,Math.PI*2),t.stroke());for(const S of this.mapPOIs){const w=(S.x-i.x)*m+e/2,T=(S.z-i.z)*m+e/2;w<0||w>e||T<0||T>e||(t.fillStyle=lc[S.type]||"#9ab",t.beginPath(),t.arc(w,T,2.3,0,Math.PI*2),t.fill())}t.translate(e/2,e/2),t.rotate(i.heading||0),t.fillStyle="#5ee7df",t.beginPath(),t.moveTo(0,-8),t.lineTo(5.5,6),t.lineTo(0,3),t.lineTo(-5.5,6),t.closePath(),t.fill(),t.restore();return}t.fillStyle="#0b141d",t.fillRect(0,0,e,e),t.drawImage(r,0,0,1024,1024,0,0,e,e);const l=e/o;t.globalAlpha=.85;for(const g of Ct.roadsX||[]);t.fillStyle="rgba(230,230,220,0.28)";const c=[-1050,-950,-850,-750,-650,-550,-450,-350],h=[-150,-50,50,150,250,350,450];for(const g of c)t.fillRect((g+He)*l,(Ct.z0+He)*l,2,(Ct.z1-Ct.z0)*l);for(const g of h)t.fillRect((Ct.x0+He)*l,(g+He)*l,(Ct.x1-Ct.x0)*l,2);t.fillRect((700+He)*l,(150+He)*l,300*l,2.5),t.fillRect((700+He)*l,(150+He)*l,2.5,200*l),t.globalAlpha=1,t.font="600 11px Inter, sans-serif",t.fillStyle="rgba(255,255,255,0.5)",t.textAlign="center";const u=[["VICE CITY",-680,140],["LEONIDA KEYS",300,900],["GRASSRIVERS",-950,-480],["PORT GELLHORN",850,300],["AMBROSIA",640,-460],["MOUNT KALAGA",-120,-900]];for(const[g,_,f]of u)t.fillText(g,(_+He)*l,(f+He)*l);for(const g of this.mapPOIs){const _=(g.x+He)*l,f=(g.z+He)*l;t.fillStyle=lc[g.type]||"#9ab",t.beginPath(),t.arc(_,f,4.5,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=1,t.stroke(),s&&(t.fillStyle="rgba(230,245,248,0.75)",t.font="9px Inter, sans-serif",t.textAlign="left",t.fillText(g.name,_+7,f+3))}if(n&&n.x!=null){const g=(n.x+He)*l,_=(n.z+He)*l;t.fillStyle="#f5c542",t.beginPath(),t.arc(g,_,7,0,Math.PI*2),t.fill(),t.strokeStyle="#f5c542",t.lineWidth=2,t.beginPath(),t.arc(g,_,13+Math.sin(this.time*4)*3,0,Math.PI*2),t.stroke(),t.fillStyle="#f5c542",t.font="700 10px Inter",t.textAlign="center",t.fillText("MISSÃO",g,_-18)}const d=(i.x+He)*l,p=(i.z+He)*l;t.save(),t.translate(d,p),t.rotate(i.heading||0),t.fillStyle="#5ee7df",t.beginPath(),t.moveTo(0,-8),t.lineTo(6,7),t.lineTo(0,3.5),t.lineTo(-6,7),t.closePath(),t.fill(),t.restore(),t.restore()}_drawRoadOverlay(t,e,i,n,s,...r){if(n<.05)return;const o=[-1050,-950,-850,-750,-650,-550,-450,-350],l=[-150,-50,50,150,250,350,450];t.save(),t.globalAlpha=.35,t.fillStyle="#d8d5c8";const c=e-s/n/2,h=i-s/n/2;for(const u of o){const d=s/n*.05;t.fillRect((u-c)*n,(Ct.z0-h)*n,Math.max(1,d*n*.3),(Ct.z1-Ct.z0)*n)}for(const u of l)t.fillRect((Ct.x0-c)*n,(u-h)*n,(Ct.x1-Ct.x0)*n,Math.max(1,2));t.restore()}}function rn(){return new Promise(a=>setTimeout(a,0))}const Ve={torso:new qi(.2,.36,4,8),hips:new qi(.19,.12,4,8),head:new Qe(.135,14,12),neck:new Re(.07,.08,.12,8),upperArm:new qi(.062,.2,3,6),lowerArm:new qi(.052,.2,3,6),hand:new Qe(.055,8,6),thigh:new qi(.082,.26,3,6),shin:new qi(.062,.3,3,6),foot:new Qt(.12,.09,.25),eye:new Qe(.02,6,5),brow:new Qt(.05,.012,.015),mouth:new Qt(.055,.012,.012),hairCap:new Qe(.142,12,9,0,Math.PI*2,0,Math.PI*.62),hairLong:new Qt(.25,.34,.1),beard:new Qe(.115,10,8,0,Math.PI*2,Math.PI*.5,Math.PI*.42),pistol:new Qt(.05,.1,.24),pistolGrip:new Qt(.05,.13,.07),dress:new Re(.2,.34,.5,10,1,!0)};function on(a,t=.82){return new zt({color:a,roughness:t,metalness:.02})}class Fa{constructor(t={}){this.gender=t.gender||"male",this.skin=t.skin??(this.gender==="female"?12158819:10252112),this.hairColor=t.hairColor??2365970,this.hairStyle=t.hairStyle??(this.gender==="female"?"long":"short"),this.beard=t.beard??this.gender==="male",this.colors={shirt:t.shirt??2833226,pants:t.pants??2435632,shoes:t.shoes??1382427,accent:t.accent??6219743},this.scale=this.gender==="female"?.94:1,this.materials={skin:on(this.skin,.72),hair:on(this.hairColor,.9),shirt:on(this.colors.shirt,.88),pants:on(this.colors.pants,.9),shoes:on(this.colors.shoes,.6),accent:on(this.colors.accent,.6),eye:on(1053720,.35),mouth:on(7028538,.8),metal:new zt({color:2764339,metalness:.8,roughness:.35})},this.walkPhase=0,this.time=Math.random()*10,this.state="idle",this.speedNorm=0,this.punchT=0,this.aim=!1,this.sitting=!1,this.driving=!1,this.swimming=!1,this.crouching=!1,this.dancing=!1,this.armed=!1,this.dead=!1,this.visibleDetail=!0,this.build()}build(){const t=this.materials,e=new Ee;this.root=e,e.scale.setScalar(this.scale);const i=new Ee;i.position.y=.92,e.add(i),this.body=i;const n=new st(Ve.hips,t.pants);n.position.y=-.02,i.add(n);const s=new st(Ve.torso,t.shirt);if(s.position.y=.26,s.scale.set(this.gender==="female"?.92:1.06,1,this.gender==="female"?.88:.94),s.castShadow=!0,i.add(s),this.torso=s,this.gender==="female"){const f=new st(Ve.dress,t.accent);f.position.y=-.12,f.scale.set(1,1.35,1),i.add(f),this.dressMesh=f}const r=new st(Ve.neck,t.skin);r.position.y=.53,i.add(r);const o=new Ee;o.position.y=.62,this.headPivot=o,i.add(o);const l=new st(Ve.head,t.skin);l.scale.set(.94,1.05,.98),l.castShadow=!0,o.add(l),this.head=l;for(const f of[-1,1]){const m=new st(Ve.eye,t.eye);m.position.set(f*.05,.024,.122),o.add(m);const M=new st(Ve.brow,t.hair);M.position.set(f*.05,.062,.122),M.rotation.z=f*-.08,o.add(M)}const c=new st(Ve.mouth,t.mouth);c.position.set(0,-.05,.126),o.add(c);const h=new st(new yi(.023,.05,5),t.skin);h.rotation.x=Math.PI/2,h.position.set(0,-.005,.137),o.add(h);const u=new st(Ve.hairCap,t.hair);if(u.position.y=.012,u.rotation.x=-.15,o.add(u),this.hairStyle==="long"){const f=new st(Ve.hairLong,t.hair);f.position.set(0,-.13,-.07),o.add(f);const m=new st(new Qt(.06,.28,.14),t.hair);m.position.set(-.12,-.1,.01),o.add(m);const M=m.clone();M.position.x=.12,o.add(M)}else if(this.hairStyle==="bun"){const f=new st(new Qe(.07,8,6),t.hair);f.position.set(0,.11,-.11),o.add(f)}else this.hairStyle==="bald"&&(u.visible=!1);if(this.beard){const f=new st(Ve.beard,t.hair);f.position.set(0,-.03,.01),f.scale.set(.96,.92,.96),o.add(f),this.beardMesh=f}for(const f of[-1,1]){const m=new st(new Qe(.032,6,5),t.skin);m.position.set(f*.132,-.01,0),o.add(m)}const d=f=>{const m=new Ee;m.position.set(f*.27*(this.gender==="female"?.92:1.05),.43,0),i.add(m);const M=new st(Ve.upperArm,t.shirt);M.position.y=-.13,M.castShadow=!0,m.add(M);const E=new Ee;E.position.y=-.28,m.add(E);const S=new st(Ve.lowerArm,t.skin);S.position.y=-.13,S.castShadow=!0,E.add(S);const w=new Ee;w.position.y=-.28,E.add(w);const T=new st(Ve.hand,t.skin);return w.add(T),{shoulder:m,elbow:E,hand:w}};this.armL=d(-1),this.armR=d(1),this.armL.shoulder.rotation.z=.07,this.armR.shoulder.rotation.z=-.07;const p=f=>{const m=new Ee;m.position.set(f*.11,-.03,0),i.add(m);const M=new st(Ve.thigh,t.pants);M.position.y=-.17,M.castShadow=!0,m.add(M);const E=new Ee;E.position.y=-.36,m.add(E);const S=new st(Ve.shin,t.pants);S.position.y=-.18,S.castShadow=!0,E.add(S);const w=new st(Ve.foot,t.shoes);return w.position.set(0,-.36,.05),E.add(w),{hip:m,knee:E,foot:w}};this.legL=p(-1),this.legR=p(1),this.weapon=new Ee;const g=new st(Ve.pistol,t.metal);g.position.set(0,-.02,.08);const _=new st(Ve.pistolGrip,new zt({color:1711393,roughness:.7}));_.position.set(0,-.09,-.02),_.rotation.x=.2,this.weapon.add(g,_),this.weapon.visible=!1,this.armR.hand.add(this.weapon),this.weapon.rotation.x=Math.PI/2,this.tattoo=new st(new Re(.065,.06,.18,6),t.accent),this.tattoo.position.y=-.12,this.tattoo.visible=!1,this.armL.shoulder.add(this.tattoo),this.root.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),this.torso.castShadow=!0}setOutfit(t={}){t.shirt!=null&&(this.colors.shirt=t.shirt,this.materials.shirt.color.set(t.shirt)),t.pants!=null&&(this.colors.pants=t.pants,this.materials.pants.color.set(t.pants)),t.shoes!=null&&(this.colors.shoes=t.shoes,this.materials.shoes.color.set(t.shoes)),t.hairColor!=null&&(this.hairColor=t.hairColor,this.materials.hair.color.set(t.hairColor)),t.accent!=null&&(this.colors.accent=t.accent,this.materials.accent.color.set(t.accent)),t.hairStyle!=null&&(this.hairStyle=t.hairStyle),t.beard!=null&&(this.beard=t.beard,this.beardMesh&&(this.beardMesh.visible=t.beard))}equipWeapon(t){this.armed=t,this.weapon.visible=t}setTattoo(t){this.tattoo.visible=t}update(t,e={}){this.time+=t;const i=e.state||"idle";this.state=i;const n=Rt(e.speedNorm??0,0,1.6);if(this.speedNorm=n,this.aim=!!e.aim,this.driving=i==="drive",this.sitting=i==="sit",this.swimming=i==="swim",this.crouching=i==="crouch",this.dancing=i==="dance",this.dead=i==="dead",this.dead){this.root.rotation.x=ae(this.root.rotation.x,-Math.PI/2.05,6,t),this.root.position.y=ae(this.root.position.y,.22,6,t);return}this.root.rotation.x=ae(this.root.rotation.x,0,8,t);const s=this.body,r=this.driving?.52:this.sitting?.55:this.crouching?.62:.92;let o=0,l=0,c=0,h=0,u=0,d=0,p=0,g=0,_=-.18,f=-.18,m=.07,M=-.07;if(this.swimming){s.rotation.x=ae(s.rotation.x,-1.25,6,t),s.position.y=ae(s.position.y,.55,6,t);const E=Math.sin(this.time*6);p=-1.2+E*.9,g=-1.2-E*.9,c=Math.sin(this.time*7)*.4,h=-c,this.armL.shoulder.rotation.x=p,this.armR.shoulder.rotation.x=g,this.armL.elbow.rotation.x=-.3,this.armR.elbow.rotation.x=-.3,this.legL.hip.rotation.x=c,this.legR.hip.rotation.x=h,this.legL.knee.rotation.x=.1,this.legR.knee.rotation.x=.1,this.headPivot.rotation.x=1.1;return}if(s.rotation.x=ae(s.rotation.x,this.driving||this.sitting?-.04:0,6,t),this.headPivot.rotation.x=ae(this.headPivot.rotation.x,0,6,t),this.driving)s.position.y=ae(s.position.y,r,8,t),c=-1.35,h=-1.35,u=1.45,d=1.45,p=-1.25,g=-1.25,_=-.55,f=-.55,m=-.25,M=.25;else if(this.sitting)s.position.y=ae(s.position.y,r,8,t),c=-1.45,h=-1.45,u=1.4,d=1.4,p=-.4,g=-.4,_=-.5,f=-.5,m=.18,M=-.18;else if(this.dancing)s.position.y=r+Math.abs(Math.sin(this.time*4.2))*.05,s.rotation.z=Math.sin(this.time*2.1)*.12,p=-2.2+Math.sin(this.time*4.2)*.5,g=-2.2-Math.sin(this.time*4.2)*.5,m=-.6,M=.6,_=-.5,f=-.5,c=Math.sin(this.time*4.2)*.25,h=-c;else if(this.crouching)s.position.y=ae(s.position.y,r,8,t),c=-.9,h=-.9,u=1.5,d=1.5,l=.32,p=-.6,g=-.6,_=-.7,f=-.7;else if(n>.04){this.walkPhase+=t*(4.4+n*4.6);const E=this.walkPhase,S=.42+n*.34;c=Math.sin(E)*S,h=-Math.sin(E)*S,u=Math.max(0,-Math.sin(E))*(.55+n*.55),d=Math.max(0,Math.sin(E))*(.55+n*.55),p=-Math.sin(E)*(.42+n*.42),g=Math.sin(E)*(.42+n*.42),_=-.25-n*.5,f=-.25-n*.5,o=Math.abs(Math.sin(E))*(.02+n*.035),l=n*.15,s.position.y=r+o}else s.position.y=ae(s.position.y,r+Math.sin(this.time*1.7)*.008,6,t),p=Math.sin(this.time*1.5)*.03,g=-Math.sin(this.time*1.5)*.03,_=-.2,f=-.2,s.rotation.z=ae(s.rotation.z,0,4,t);this.aim&&!this.driving&&!this.sitting&&(g=-1.5,f=-.05,M=.05,p=-.9,_=-1.2),s.rotation.x=ae(s.rotation.x,l-(this.driving?.05:0),8,t),this.dancing||(s.rotation.z=ae(s.rotation.z,0,4,t)),this.legL.hip.rotation.x=ae(this.legL.hip.rotation.x,c,18,t),this.legR.hip.rotation.x=ae(this.legR.hip.rotation.x,h,18,t),this.legL.knee.rotation.x=ae(this.legL.knee.rotation.x,u,18,t),this.legR.knee.rotation.x=ae(this.legR.knee.rotation.x,d,18,t),this.armL.shoulder.rotation.x=ae(this.armL.shoulder.rotation.x,p,16,t),this.armR.shoulder.rotation.x=ae(this.armR.shoulder.rotation.x,g,16,t),this.armL.elbow.rotation.x=ae(this.armL.elbow.rotation.x,_,14,t),this.armR.elbow.rotation.x=ae(this.armR.elbow.rotation.x,f,14,t),this.armL.shoulder.rotation.z=ae(this.armL.shoulder.rotation.z,m,12,t),this.armR.shoulder.rotation.z=ae(this.armR.shoulder.rotation.z,M,12,t),this.headPivot.rotation.y=ae(this.headPivot.rotation.y,e.headYaw||0,5,t),this.headPivot.rotation.x=ae(this.headPivot.rotation.x,0,5,t),e.lookYaw!=null&&(this.headPivot.rotation.y=Rt(e.lookYaw,-.9,.9))}punch(){this.punchT=.28}updatePunch(t){if(this.punchT>0){this.punchT-=t;const e=Rt(1-this.punchT/.28,0,1),i=Math.sin(e*Math.PI);this.armR.shoulder.rotation.x=-1.5*i,this.armR.elbow.rotation.x=-.12,this.armL.shoulder.rotation.x=.4*i}}dispose(){this.root.traverse(t=>{t.isMesh&&t.geometry?.dispose?.()})}}function yr(a,t=0){const e=[{shirt:2833226,pants:2435632,shoes:1382427},{shirt:9060154,pants:2764864,shoes:14210248},{shirt:14209732,pants:3820122,shoes:2762274},{shirt:4160090,pants:2894896,shoes:1711134},{shirt:13148234,pants:4867130,shoes:2761760},{shirt:9071288,pants:2763830,shoes:1710624},{shirt:4876954,pants:3159098,shoes:14736592},{shirt:14178938,pants:3814980,shoes:1710624}];return e[t%e.length]}function oa(a){const t=a==="female";return{id:a,name:t?"AYLA MORENO":"DIEGO VALENTE",short:t?"Ayla":"Diego",gender:t?"female":"male",health:100,stamina:100,hunger:78,thirst:74,energy:88,hygiene:82,fitness:t?62:55,weight:t?61:84,inventory:{food:1,water:1,medkit:1,fish:0,pistol:!1,ammo:t?12:24,rod:!1,taco:0,coffee:0,beer:0,energyDrink:0},clothes:{shirt:t?9060154:2833226,pants:t?2894902:2435632,shoes:1382427,hair:t?"long":"short",hairColor:t?2365970:1840144,beard:!t,tattoo:!1,accent:t?16736143:6219743}}}class Sg{constructor(t,e){this.scene=t,this.world=e,this.profiles=[oa("male"),oa("female")],this.active=0,this.characters=[];for(const n of this.profiles){const s=new Fa({gender:n.gender,shirt:n.clothes.shirt,pants:n.clothes.pants,shoes:n.clothes.shoes,hairStyle:n.clothes.hair,hairColor:n.clothes.hairColor,beard:n.clothes.beard,accent:n.clothes.accent});s.root.visible=!1,s.setTattoo(!1),t.add(s.root),this.characters.push(s)}this.char=this.characters[0],this.char.root.visible=!0,this.char.equipWeapon(!1);const i=e.spawn;this.x=i.x,this.z=i.z,this.y=ut(i.x,i.z),this.vy=0,this.heading=i.rot,this.moveHeading=i.rot,this.speed=0,this.airborne=!1,this.swimming=!1,this.crouching=!1,this.running=!1,this.sprinting=!1,this.moving=!1,this.vehicle=null,this.camYaw=this.heading-Math.PI,this.camPitch=.24,this.camDist=5.4,this.camDistTarget=5.4,this.cameraMode=0,this.aiming=!1,this.attackCooldown=0,this.shootCooldown=0,this.reloadTimer=0,this.staminaDrain=0,this.inVehicleCamera="chase",this.camLookTimer=0,this.shake=0,this.dead=!1,this.footTimer=0,this.lastVehicle=null,this.switching=0,this.punchHit=!1,this.camPos=new B,this.camTargetPos=new B,this.hitFlash=0,this.hasWeaponEquipped=!1,this.danceTimer=0}resetProfiles(){const t=[oa("male"),oa("female")];for(let e=0;e<2;e++){const i=this.profiles[e],n=t[e];i.health=n.health,i.stamina=n.stamina,i.hunger=n.hunger,i.thirst=n.thirst,i.energy=n.energy,i.hygiene=n.hygiene,i.fitness=n.fitness,i.weight=n.weight,i.inventory=n.inventory,i.clothes=n.clothes;const s=this.characters[e];s.setOutfit({shirt:n.clothes.shirt,pants:n.clothes.pants,shoes:n.clothes.shoes,accent:n.clothes.accent,hairColor:n.clothes.hairColor,beard:n.clothes.beard}),s.setTattoo(!1)}this.hasWeaponEquipped=!1,this.characters.forEach(e=>e.equipWeapon(!1))}applyProfiles(){for(let t=0;t<2;t++){const e=this.profiles[t],i=this.characters[t];i.setOutfit({shirt:e.clothes.shirt,pants:e.clothes.pants,shoes:e.clothes.shoes,accent:e.clothes.accent,hairColor:e.clothes.hairColor,beard:e.clothes.beard}),i.setTattoo(!!e.clothes.tattoo)}this.char=this.characters[this.active],this.characters.forEach((t,e)=>{t.root.visible=e===this.active})}get profile(){return this.profiles[this.active]}get identity(){return this.profile}get isDriving(){return!!this.vehicle}getStats(){return this.profile}addNutrient(t=0,e=0,i=0){const n=this.profile;n.hunger=Rt(n.hunger+t,0,100),n.thirst=Rt(n.thirst+e,0,100),n.energy=Rt(n.energy+i,0,100)}toggleWeapon(){return this.profile.inventory.pistol?(this.hasWeaponEquipped=!this.hasWeaponEquipped,this.char.equipWeapon(this.hasWeaponEquipped),this.hasWeaponEquipped):!1}equipWeapon(t){this.hasWeaponEquipped=t&&this.profile.inventory.pistol,this.char.equipWeapon(this.hasWeaponEquipped)}switchCharacter(t){if(this.vehicle)return!1;const e=this.char;e.root.visible=!1,this.active=(this.active+1)%2,this.char=this.characters[this.active];const i=this.profile;return this.char.setOutfit({shirt:i.clothes.shirt,pants:i.clothes.pants,shoes:i.clothes.shoes,accent:i.clothes.accent,hairColor:i.clothes.hairColor}),this.char.equipWeapon(this.hasWeaponEquipped&&i.inventory.pistol),this.hasWeaponEquipped=this.hasWeaponEquipped&&i.inventory.pistol,this.char.setTattoo(i.clothes.tattoo),this.char.root.position.set(this.x,this.y,this.z),this.char.root.rotation.y=this.heading,this.char.root.visible=!0,It.sfx("switch"),this.switching=1,!0}takeDamage(t,e,i=""){const n=this.profile;n.health=Rt(n.health-t,0,100),this.hitFlash=.35,this.shake=Math.min(.5,this.shake+.18),It.sfx("hit"),n.health<=0&&!this.dead&&(this.dead=!0,setTimeout(()=>e.onPlayerDown(i),900))}heal(t){this.profile.health=Rt(this.profile.health+t,0,100)}onCrash(t){this.shake=Math.min(.6,this.shake+t*.012),this.takeDamage(Math.min(14,t*.14),this.gameRef,"acidente")}setVehicle(t){this.vehicle=t,t?(t.enter(this),this.camYaw=t.heading+Math.PI,this.camPitch=.2,this.camDistTarget=Math.max(6.5,t.spec.l*1.4),t.kind==="bike"?(this.char.root.visible=!0,t.group.add(this.char.root),this.char.root.position.copy(t.cabinOffset),this.char.root.rotation.set(0,0,0)):this.char.root.visible=!1,(t.kind==="heli"||t.kind==="plane")&&(this.camDistTarget=14,this.camPitch=.3),this.hasWeaponEquipped=!1,this.char.equipWeapon(!1)):(this.char.root.visible=!0,this.scene.add(this.char.root),this.char.root.rotation.set(0,this.heading,0))}exitVehicle(){const t=this.vehicle;if(!t)return;this.vehicle=null,this.lastVehicle=t,t.exit();const e=t.heading+Math.PI/2;let i=t.x+Math.sin(e)*(t.spec.w/2+1.2),n=t.z+Math.cos(e)*(t.spec.w/2+1.2);const s=this.world.resolveCollision(i,n,.5);this.x=s.x,this.z=s.z,this.y=ut(this.x,this.z),this.y<me&&(this.y=this.y),this.heading=t.heading,this.char.root.visible=!0,this.scene.add(this.char.root),this.char.root.rotation.set(0,this.heading,0),this.camDistTarget=5.4,this.camPitch=.24,this.camYaw=this.heading+Math.PI}tryEnterVehicle(t,e){if(this.vehicle)return this.exitVehicle();let i=null,n=5.2;for(const s of e.vehicles){const r=Math.hypot(s.x-this.x,s.z-this.z);r<n&&(i=s,n=r)}return i?(i.ai&&(i.ai=null),!i.owned&&!i.occupied&&e.stolenVehicle(i),this.setVehicle(i),It.sfx("engineStart"),!0):!1}update(t,e,i){this.gameRef=i,this.attackCooldown=Math.max(0,this.attackCooldown-t),this.shootCooldown=Math.max(0,this.shootCooldown-t),this.reloadTimer=Math.max(0,this.reloadTimer-t),this.hitFlash=Math.max(0,this.hitFlash-t),this.shake=Math.max(0,this.shake-t*1.6),this.switching=Math.max(0,this.switching-t*.8);const n=e.consumeLook();(n.x||n.y)&&(this.camYaw-=n.x,this.camPitch=Rt(this.camPitch+n.y*.85,-.05,1.15),this.camLookTimer=2.2),this.camLookTimer=Math.max(0,this.camLookTimer-t),this.staminaDrain=Math.max(0,this.staminaDrain-t);const s=this.profile;s.hunger=Rt(s.hunger-t*.055,0,100),s.thirst=Rt(s.thirst-t*.075,0,100),s.energy=Rt(s.energy-t*.028,0,100),(s.hunger<10||s.thirst<8)&&(s.health=Rt(s.health-t*.4,0,100)),!this.dead&&(this.camDist=ae(this.camDist,this.camDistTarget,4,t),this.vehicle?this.updateVehicle(t,e,i):this.updateOnFoot(t,e,i),this.updateAnimation(t,i),this.updateCamera(t,e,i),i.statsChanged?.())}updateOnFoot(t,e,i){const n=this.profile,s=e.moveVector(),r=new Vt(-Math.sin(this.camYaw),-Math.cos(this.camYaw)),o=new Vt(-r.y,r.x);let l=r.x*s.z+o.x*s.x,c=r.y*s.z+o.y*s.x;const h=Math.hypot(l,c);h>.001&&(l/=h,c/=h),this.aiming=e.aimHeld&&this.hasWeaponEquipped,this.crouching=e.keys.has("crouch")&&h<.1&&!this.aiming;const u=n.stamina>6&&!this.aiming;this.sprinting=e.run&&h>.1&&u&&!this.crouching,this.running=(this.sprinting||e.run&&h>.1)&&u,this.sprinting?(n.stamina=Rt(n.stamina-t*13,0,100),this.staminaDrain=.4):this.staminaDrain<=0&&(n.stamina=Rt(n.stamina+t*(this.moving?5:12),0,100));let d=0;h>.08&&(d=this.crouching?1.3:this.aiming?1.7:this.sprinting?7.6:e.run?5.1:2.35,(n.energy<12||n.hunger<6)&&(d*=.6));const p=this.world.isWater(this.x+l*1.2,this.z+c*1.2);this.swimming=p&&ut(this.x,this.z)<me-.6,this.swimming&&(d=Math.min(d,2.1));const g=this.swimming?3:11;if(this.speed=ae(this.speed,d,g,t),h>.08){const T=Math.atan2(l,c);this.moveHeading=T,this.heading=Ji(this.heading,T,this.swimming?4:13,t)}this.moving=this.speed>.25;const _=Math.sin(this.heading)*this.speed*t,f=Math.cos(this.heading)*this.speed*t,m=this.x,M=this.z;this.x+=_,this.z+=f;const E=this.world.resolveCollision(this.x,this.z,.38);this.x=E.x,this.z=E.z,Math.hypot(this.x-m,this.z-M)<.001&&this.speed>1&&(this.speed*=.6);const w=ut(this.x,this.z);this.swimming?(this.y=me-.55+Math.sin(performance.now()*.002)*.03,this.vy=0,this.airborne=!1):(this.airborne||(this.y=w),e.keys.has("jump")&&!this.airborne&&!this.crouching&&n.stamina>5&&(this.vy=6.2,this.airborne=!0,n.stamina=Rt(n.stamina-7,0,100),It.sfx("jump")),this.airborne&&(this.vy-=19*t,this.y+=this.vy*t,this.y<=w&&(this.y=w,this.airborne=!1,this.vy<-5&&(It.sfx("land"),this.shake=Math.min(.25,-this.vy*.02)),this.vy=0))),this.moving&&!this.swimming&&!this.airborne&&(this.footTimer+=t*(this.sprinting?2.4:e.run?1.7:1.1),this.footTimer>.36&&(this.footTimer=0,It.footstep(this.sprinting||e.run))),e.keys.has("jump")&&this.swimming&&(this.y+=.15),this.attackCooldown<=0&&(this.aiming||this.hasWeaponEquipped)}updateVehicle(t,e,i){const n=this.vehicle,s=e.throttle(),r=e.steer(),o={throttle:s,steer:r,handbrake:e.handbrake,ascend:e.keys.has("jump"),descend:e.keys.has("crouch")};if(n.update(t,o,this.world,i.timeOfDay),this.x=n.x,this.z=n.z,this.y=n.group.position.y,this.heading=n.heading,n.kind==="bike"&&(this.heading=n.heading),n.speedKmh>60&&Math.random()<t*2&&(this.shake=Math.min(.12,this.shake+.012)),It.setEngine(Rt(Math.abs(n.speed)/n.spec.max,0,1),s),this.camLookTimer<=.2&&n.kind!=="boat"){const l=(n.kind==="heli"||n.kind==="plane",n.heading+Math.PI);this.camYaw=Ji(this.camYaw,l,1.8,t)}n.damage>.85&&Math.random()<t*.5&&(n.damage=Math.min(1,n.damage+.002)),n.fuel<=.01&&Math.abs(n.speed)>2&&(i.notify("Sem combustível!","bad"),n.speed*=.95)}updateAnimation(t,e){const i=this.char;let n="idle",s=0;if(this.vehicle?(n="drive",s=0):this.dead?n="dead":this.swimming?(n="swim",s=this.speed/2):this.crouching?n="crouch":this.danceTimer>0?(n="dance",this.danceTimer-=t):this.moving&&(n=this.speed>4.6?"run":"walk",s=this.speed/7.6),this.aiming&&(n=this.moving?"walk":"idle"),i.update(t,{state:n,speedNorm:s,aim:this.aiming}),i.updatePunch(t),this.vehicle?this.vehicle.kind==="bike"&&i.update(t,{state:"drive",aim:!1}):(i.root.position.set(this.x,this.y,this.z),i.root.rotation.y=this.heading),this.aiming&&!this.vehicle){const r=Cs(this.heading,this.camYaw+Math.PI);i.headPivot.rotation.y=Rt(r,-.8,.8)}}updateCamera(t,e,i){const n=i.engine.camera;let s=this.camDistTarget,r=1.55;const o=this.aiming&&!this.vehicle;if(this.vehicle){const w=this.vehicle;s=this.camDist,r=w.kind==="heli"?2.2:w.kind==="plane"?2.6:w.kind==="boat"?2:1.35;const T=this.inVehicleCamera;if(T==="close"){const x=Math.sin(w.heading),v=Math.cos(w.heading),L=new B(w.x+x*.6,w.group.position.y+r+.5,w.z+v*.6);n.position.lerp(L,Math.min(1,t*14));const A=new B(w.x+x*25,w.group.position.y+r+.1,w.z+v*25);n.lookAt(A);return}if(T==="orbit"){const x=performance.now()*18e-5,v=new B(w.x+Math.sin(x)*(s+4),w.group.position.y+3.2,w.z+Math.cos(x)*(s+4));n.position.lerp(v,Math.min(1,t*4)),n.lookAt(w.x,w.group.position.y+1.2,w.z);return}(w.kind==="heli"||w.kind==="plane")&&(s=Math.max(s,16),r=2.6)}else o&&(s=2.8);this.camDistTarget=this.vehicle?Rt(Math.max(6.5,this.vehicle.spec.l*1.35),6.5,18):o?3:5.4;const l=this.camPitch+(o?.05:0),c=Math.cos(l),h=Math.sin(this.camYaw)*c*s,u=Math.cos(this.camYaw)*c*s,d=Math.sin(l)*s;let p=this.x,g=this.z,_=this.y+r;if(this.vehicle&&(_=this.vehicle.group.position.y+r,p=this.vehicle.x,g=this.vehicle.z),o){const w=new Vt(-Math.cos(this.camYaw),Math.sin(this.camYaw));p+=w.x*.55,g+=w.y*.55}const f=new B(p+h,_+d,g+u),m=ut(f.x,f.z)+.55;f.y<m&&(f.y=m),this.shake>0&&(f.x+=(Math.random()-.5)*this.shake,f.y+=(Math.random()-.5)*this.shake,f.z+=(Math.random()-.5)*this.shake),this._camInit||(n.position.copy(f),this._camInit=!0),n.position.lerp(f,Math.min(1,t*(this.vehicle?9:12)));const M=this.vehicle?1.5:0,E=new B(p+Math.sin(this.heading)*M,_+(o?.05:.12),g+Math.cos(this.heading)*M);this._lookInit||(this._look=E.clone(),this._lookInit=!0),this._look.lerp(E,Math.min(1,t*9)),n.lookAt(this._look);const S=this.world.colliderGrid.query(n.position.x,n.position.z,1.2);for(const w of S)if(n.position.x>w.minX-.4&&n.position.x<w.maxX+.4&&n.position.z>w.minZ-.4&&n.position.z<w.maxZ+.4&&n.position.y<(w.top||999)){const T=(w.minX+w.maxX)/2,x=(w.minZ+w.maxZ)/2,v=n.position.x-T,L=n.position.z-x,A=Math.hypot(v,L)||1;n.position.x=T+v/A*(Math.max(w.maxX-w.minX,w.maxZ-w.minZ)/2+1.5),n.position.z=x+L/A*(Math.max(w.maxX-w.minX,w.maxZ-w.minZ)/2+1.5);break}}punch(t){this.attackCooldown>0||this.vehicle||(this.attackCooldown=.42,this.char.punch(),this.punchHit=!1,It.sfx("punch"),t.onPunch(this))}shoot(t){if(this.vehicle)return;const e=this.profile;if(e.inventory.pistol&&!(this.reloadTimer>0)){if(e.inventory.ammo<=0){this.shootCooldown<=0&&(It.sfx("error"),t.notify("Sem munição. Recarregue (X).","bad"),this.shootCooldown=.6);return}this.shootCooldown>0||(this.shootCooldown=.24,this.attackCooldown=.28,e.inventory.ammo--,this.shake=Math.min(.3,this.shake+.08),It.sfx("shot"),t.onShoot(this))}}reload(t){const e=this.profile;if(!(this.reloadTimer>0)){if(e.inventory.ammo>=24){t.notify("Carregador cheio.");return}this.reloadTimer=1.4,It.sfx("reload"),setTimeout(()=>{e.inventory.ammo=Math.min(24,e.inventory.ammo+12),t.notify("Recarregado."),t.statsChanged?.()},1400)}}rest(t){const e=this.profile;e.energy=100,e.stamina=100,e.health=Rt(e.health+t*9,0,100),e.hygiene=Rt(e.hygiene-t*.2,0,100)}get speedKmh(){return this.vehicle?this.vehicle.speedKmh:this.speed*3.6}respawn(t,e){this.x=t,this.z=e,this.y=ut(t,e),this.vy=0,this.airborne=!1,this.dead=!1,this.profile.health=Math.max(35,this.profile.health),this.vehicle=null,this.char.root.visible=!0,this.scene.add(this.char.root),this.char.root.rotation.set(0,this.heading,0)}}const cc={sedan:{kind:"car",w:1.9,l:4.5,h:1.45,max:36,accel:8.5,brake:20,turn:1.15,wr:.34,color:5925754,seats:4},hatch:{kind:"car",w:1.8,l:3.83,h:1.5,max:32,accel:8,brake:19,turn:1.28,wr:.32,color:13152330,seats:4},sports:{kind:"car",w:1.96,l:4.4,h:1.12,max:52,accel:15,brake:24,turn:1.3,wr:.35,color:13126202,seats:2},tuner:{kind:"car",w:1.9,l:4.2,h:1.1,max:46,accel:13,brake:22,turn:1.35,wr:.34,color:3836616,seats:2},super:{kind:"car",w:2.05,l:4.7,h:1.02,max:62,accel:19,brake:27,turn:1.22,wr:.36,color:15253850,seats:2},suv:{kind:"car",w:2.05,l:4.9,h:1.8,max:34,accel:7.5,brake:19,turn:1.02,wr:.42,color:3820090,seats:5},pickup:{kind:"car",w:2,l:5.2,h:1.7,max:33,accel:7.2,brake:18,turn:1,wr:.44,color:9067066,seats:3},taxi:{kind:"car",w:1.9,l:4.6,h:1.5,max:37,accel:9,brake:20,turn:1.16,wr:.34,color:15253818,seats:4},police:{kind:"car",w:2,l:4.7,h:1.55,max:44,accel:13,brake:23,turn:1.2,wr:.36,color:15265522,seats:4,siren:!0},ambulance:{kind:"car",w:2.1,l:5.2,h:2.1,max:36,accel:8,brake:19,turn:.95,wr:.42,color:15790836,seats:3},bus:{kind:"car",w:2.5,l:11.5,h:3.1,max:26,accel:4.5,brake:14,turn:.72,wr:.52,color:3832458,seats:20},truck:{kind:"car",w:2.4,l:8.2,h:2.8,max:27,accel:4.8,brake:15,turn:.78,wr:.5,color:8010290,seats:2},bike:{kind:"bike",w:.75,l:2.1,h:1.35,max:42,accel:12,brake:22,turn:1.7,wr:.33,color:2764339,seats:1},boat:{kind:"boat",w:2.7,l:7.2,h:1.9,max:30,accel:6.5,brake:7,turn:.8,wr:.1,color:15262936,seats:5},jet:{kind:"jet",w:1.2,l:3,h:1.2,max:36,accel:10,brake:6,turn:1.6,wr:.1,color:14174778,seats:1},heli:{kind:"heli",w:3.2,l:8.5,h:3,max:45,accel:9,brake:8,turn:1.2,wr:.2,color:2767434,seats:4},plane:{kind:"plane",w:9,l:10,h:3.2,max:70,accel:8,brake:6,turn:.85,wr:.3,color:15265522,seats:4}};function Xi(a,t=.45,e=.4){return new zt({color:a,metalness:t,roughness:e})}class Pa{constructor(t,e,i,n,s=0,r={}){this.scene=t,this.type=e,this.spec=cc[e]||cc.sedan,this.kind=this.spec.kind,this.x=i,this.z=n,this.rot=s,this.heading=s,this.vx=0,this.vz=0,this.speed=0,this.steerInput=0,this.damage=0,this.fuel=.75+Math.random()*.25,this.engineOn=!0,this.lightsOn=!1,this.sirenOn=!1,this.occupied=!1,this.driver=null,this.braking=!1,this.worldY=ut(i,n),this.wheels=[],this.frontWheels=[],this.bodyMat=Xi(this.spec.color,this.type==="super"||this.type==="sports"?.75:.4,this.type==="super"?.18:.42),this.detailColor=r.color||this.spec.color,this.group=new Ee,this.group.position.set(i,this.worldY,n),this.group.rotation.y=s,this.group.userData.vehicle=this,this.headlights=[],t.add(this.group),this.build(),this.altitude=0,this.lift=0,this.pitch=0,this.roll=0,this.sirenPhase=0,this.ai=null,this.name=r.name||this.type.toUpperCase(),this.stolen=!1,this.owned=r.owned||!1,this.lastCrash=0}build(){const t=this.spec,e=this.group,i=this.bodyMat,n=Xi(1448221,.5,.5),s=new Do({color:1714995,metalness:.35,roughness:.1,transparent:!0,opacity:.82,envMapIntensity:1.4}),r=new Ie({color:16773832,toneMapped:!1}),o=new Ie({color:16726586,toneMapped:!1}),l=Xi(10134698,.9,.18),c=t.w,h=t.l,u=t.h,d=(p,g,_,f,m,M,E)=>{const S=new st(new Qt(p,g,_),E);return S.position.set(f,m,M),S.castShadow=!0,S.receiveShadow=!0,e.add(S),S};if(this.kind==="car"){if(this.type==="bus"){d(c,u*.86,h,0,u*.55,0,i),d(c*.98,u*.36,h*.94,0,u*.86,0,s);for(let g=0;g<5;g++)d(c+.02,.25,.1,0,u*.35,-h/2+1.4+g*2.2,l);d(c*.7,.2,.15,0,u*1.02,-h*.42,l)}else if(this.type==="truck")d(c,u*.42,h*.32,0,u*.45,h*.34,i),d(c*.9,u*.42,h*.3,0,u*.85,h*.34,s),d(c*1.02,u*.6,h*.6,0,u*.62,-h*.17,Xi(9080724,.3,.6)),d(c*1.02,u*.05,h*.6,0,u*.94,-h*.17,l);else{const g=this.type==="sports"||this.type==="super"||this.type==="tuner",_=this.type==="suv"||this.type==="ambulance"||this.type==="pickup",f=t.wr+.18;d(c,.42,h,0,f+.2,0,i),d(c*.94,.3,h*.96,0,f+.5,0,i),g?(d(c*.82,.36,h*.4,0,f+.72,-h*.08,i),d(c*.72,.28,h*.34,0,f+.9,-h*.1,s),d(c*.9,.06,.4,0,f+.86,-h*.47,i),d(c*.85,.05,.35,0,f+.98,-h*.46,n),d(.08,.2,.2,-c*.35,f+.9,-h*.46,n),d(.08,.2,.2,c*.35,f+.9,-h*.46,n),d(c*.86,.1,h*.5,0,f+.38,0,n)):_?(d(c*.92,.55,h*.62,0,f+.7,-h*.04,i),d(c*.84,.36,h*.56,0,f+1.02,-h*.04,s),this.type==="pickup"&&d(c*.9,.36,h*.42,0,f+.52,-h*.28,n),d(c*.86,.08,h*.7,0,f+1.18,-h*.04,i)):(d(c*.86,.36,h*.5,0,f+.72,-h*.06,i),d(c*.78,.3,h*.44,0,f+.9,-h*.08,s),d(c*.84,.06,h*.56,0,f+1.02,-h*.06,i)),d(c*.98,.17,.22,0,f+.24,h/2-.07,l),d(c*.98,.17,.22,0,f+.24,-h/2+.07,l),d(c+.02,.08,h*.9,0,f+.32,0,n),this.headlights.push(d(.42,.14,.06,-c*.32,f+.42,h/2,r)),this.headlights.push(d(.42,.14,.06,c*.32,f+.42,h/2,r)),d(.36,.12,.05,-c*.34,f+.42,-h/2,o),d(.36,.12,.05,c*.34,f+.42,-h/2,o),d(.16,.1,.12,-c*.58,f+.78,h*.12,n),d(.16,.1,.12,c*.58,f+.78,h*.12,n),d(.42,.12,.04,0,f+.25,-h/2-.02,Xi(14211272,.1,.7))}if(this.type==="police"){const g=new Ie({color:16726586,toneMapped:!1});this.sirenBar=d(1,.14,.3,0,t.h*.98,-.1,g),this.sirenBar2=d(.45,.14,.3,.3,t.h*.98,-.1,new Ie({color:3828479,toneMapped:!1})),d(c*.6,.32,.08,0,.8,.1,new zt({color:1713456}))}this.type==="taxi"&&(d(.7,.22,.3,0,t.h*.95,-.1,new Ie({color:16767050,toneMapped:!1})),d(c*.7,.12,.1,0,.75,.15,n)),this.type==="ambulance"&&(d(c*.9,.25,h*.5,0,t.h*.92,-h*.05,new Ie({color:14170682})),this.sirenBar=d(.8,.13,.25,0,t.h*1.02,-.2,new Ie({color:16734778,toneMapped:!1})));const p=[[-c/2+.05,h*.3],[c/2-.05,h*.3],[-c/2+.05,-h*.3],[c/2-.05,-h*.3]];(this.type==="bus"||this.type==="truck")&&(p[1][1]=h*.34,p[3][1]=-h*.32);for(const[g,_]of p)this.addWheel(g,_,t.wr);this.cabinOffset=new B(0,.85,-.1)}else if(this.kind==="bike")this.addWheel(0,h*.42,.36,!0),this.addWheel(0,-h*.42,.36,!1),d(.16,.5,1.1,0,.55,0,i),d(.2,.22,.5,0,.85,.05,n),d(.5,.06,.12,0,1,.62,l),d(.1,.6,.12,0,.8,.58,l),d(.28,.35,.06,0,.65,-.62,i),this.headlights.push(d(.14,.1,.04,0,.92,.72,r)),this.cabinOffset=new B(0,.95,-.05);else if(this.kind==="boat"){d(c,.7,h,0,.35,0,i);const p=new st(new yi(c*.5,2.2,4),i);p.rotation.x=Math.PI/2,p.rotation.y=Math.PI/4,p.position.set(0,.4,h/2+.6),p.scale.set(1,1,.35),e.add(p),d(c*.78,.55,h*.42,0,1,-h*.12,i),d(c*.7,.32,h*.32,0,1.28,-h*.14,s),d(c*.9,.12,h*.7,0,.72,-h*.05,n),d(c*.7,.4,.12,0,.9,h*.34,s),this.headlights.push(d(.2,.12,.06,0,.85,h/2+1.2,r)),this.cabinOffset=new B(0,1.1,-h*.15),this.bobT=St(0,10)}else if(this.kind==="jet")d(c,.4,h,0,.25,0,i),d(c*.6,.3,h*.5,0,.55,-.2,i),d(.1,.5,.1,0,.75,.6,l),d(.5,.06,.1,0,1,.6,l),this.cabinOffset=new B(0,.7,-.1),this.bobT=St(0,10);else if(this.kind==="heli"){d(2.2,1.4,4.2,0,1,.2,i);const p=new st(new Qe(1,10,8,0,Math.PI*2,0,Math.PI/2),s);p.rotation.x=Math.PI/2,p.position.set(0,1.1,2.2),e.add(p),d(.5,.5,5,0,1.2,-3.2,i),d(.2,1.6,.8,0,1.8,-5.6,i),this.rotor=new Ee,this.rotor.position.set(0,2.1,.1);const g=Xi(2764339,.4,.5);for(let f=0;f<3;f++){const m=new st(new Qt(11,.08,.38),g);m.rotation.y=f/3*Math.PI*2,this.rotor.add(m)}e.add(this.rotor),this.tailRotor=new Ee,this.tailRotor.position.set(.25,1.75,-5.6);const _=new st(new Qt(.08,2.2,.2),g);this.tailRotor.add(_),e.add(this.tailRotor);for(const f of[-1.1,1.1])d(.15,.15,4.4,f,.25,.1,l);for(const f of[-1.1,1.1])d(.15,.7,.15,f,.5,1.4,l);this.cabinOffset=new B(0,1.55,.3),this.headlights.push(d(.25,.2,.1,0,1.1,2.9,r))}else if(this.kind==="plane"){d(1.6,1.5,9,0,1.3,0,i);const p=new st(new yi(.8,2.4,12),i);p.rotation.x=Math.PI/2,p.position.set(0,1.3,5.4),e.add(p),d(14,.2,2.2,0,1.4,.3,i),d(4,.15,1.2,0,1.5,-3.9,i),d(.2,2,1.2,0,2.2,-4.2,i),d(.3,1.7,1.7,0,1.7,-4.2,i),d(1.4,.4,.4,0,1.2,2.8,s),this.prop=new st(new Qt(.15,3.2,.1),Xi(2764339)),this.prop.position.set(0,1.3,6),e.add(this.prop);for(const g of[-4,4])d(.4,.6,1.2,g,.5,.2,n);this.cabinOffset=new B(0,1.9,1.2),this.altitude=0}for(const p of[-1,1]){const g=new Id(16773320,0,55,.42,.5,1.4);g.position.set(p*c*.3,.8,h/2),g.target.position.set(p*c*.5,0,h/2+20),e.add(g),e.add(g.target),this.headlights.push(g),this.spotlights=this.spotlights||[],this.spotlights.push(g)}this.sirenLight=new Hc(16720418,0,22,2),this.sirenLight.position.set(0,t.h+.4,0),e.add(this.sirenLight)}addWheel(t,e,i,n=!1){const s=new Ee;s.position.set(t,i,e);const r=new st(new Re(i,i,.26,12),Xi(1316376,.1,.85));r.rotation.z=Math.PI/2,r.castShadow=!0;const o=new st(new Re(i*.55,i*.55,.28,8),Xi(10133670,.8,.3));o.rotation.z=Math.PI/2,r.add(o),s.add(r),this.group.add(s);const l={pivot:s,tire:r,steer:n,r:i};return this.wheels.push(l),n&&this.frontWheels.push(l),l}setOccupied(t){this.occupied=t,t||(this.speed=0,this.vx=this.vz=0)}enter(t){this.occupied=!0,this.driver=t,this.engineOn=!0,this.spotlights?.forEach(e=>{e.intensity=this.lightsOn?20:0})}exit(){this.occupied=!1,this.driver=null,this.steerInput=0,this.spotlights?.forEach(t=>{t.intensity=0})}setLights(t){this.lightsOn=t,this.spotlights?.forEach(e=>{e.intensity=t?26:0})}setSiren(t){this.sirenOn=t,this.sirenLight&&(this.sirenLight.intensity=t?8:0)}get speedKmh(){return Math.abs(this.speed)*3.6}update(t,e,i,n=12){const s=this.spec,r=e.throttle||0,o=e.steer||0,l=!!e.handbrake;if(this.steerInput=o,(n<6.2||n>19.2)&&!this.lightsOn&&this.occupied&&this.setLights(!0),this.type==="police"&&this.occupied&&this.setSiren(!0),this.kind==="heli")return this.updateHeli(t,e,i);if(this.kind==="plane")return this.updatePlane(t,e,i);const h=Math.sin(this.heading),u=Math.cos(this.heading),d=Math.cos(this.heading),p=-Math.sin(this.heading);let g=this.vx*h+this.vz*u,_=this.vx*d+this.vz*p;if(this.kind==="boat"||this.kind==="jet"){const I=ut(this.x,this.z)<me-.15,N=s.max*(I?1:.15);I?g+=r*s.accel*t:g-=g*t*3,g-=g*Math.abs(g)*.0016*t,Math.abs(r)<.05&&(g-=g*.35*t),g=Rt(g,-s.max*.35,N),l&&(g-=g*2*t);const k=o*s.turn*Rt(Math.abs(g)/7,0,1)*t*Math.sign(g||1);this.heading+=k;const C=l?.2:.9;this.vx=Math.sin(this.heading)*g+d*_*(1-C),this.vz=Math.cos(this.heading)*g+p*_*(1-C),this.x+=this.vx*t,this.z+=this.vz*t;const O=ut(this.x,this.z);this.worldY=Math.max(me+.05,O),this.bobT=(this.bobT||0)+t;const Z=Math.sin(this.bobT*1.6)*.08+Math.sin(this.bobT*2.7)*.04;this.group.position.set(this.x,this.worldY+Z-.1,this.z),this.group.rotation.z=Math.sin(this.bobT*1.3)*.02+o*.04,this.group.rotation.x=Math.cos(this.bobT*1.1)*.015,this.group.rotation.y=this.heading,this.speed=g,this.damage=Math.min(1,this.damage+Math.abs(g)*t*4e-4),this.spotlights&&this.spotlights.forEach(H=>{H.intensity=this.lightsOn?18:0});return}let f=s.accel*(this.damage>.7?.55:1)*(this.fuel>.02?1:0);r>0?g+=f*r*t:r<0&&(g>.4?g+=s.brake*r*t:g+=f*.55*r*t),this.braking=r<-.1||l,g-=g*Math.abs(g)*55e-5*t,r===0&&(g-=g*.7*t),g=Rt(g,-s.max*.32,s.max),l&&(g-=g*3.2*t);const m=l?.9:this.kind==="bike"?6.5:5.2;_-=_*Math.min(1,m*t);const M=o*s.turn*Rt(Math.abs(g)/9,0,1)*(l?1.5:1)*t*Math.sign(g||1);this.heading+=M,this.rot=this.heading,this.vx=Math.sin(this.heading)*g+d*_,this.vz=Math.cos(this.heading)*g+p*_,this.x+=this.vx*t,this.z+=this.vz*t,this.speed=g,this.fuel=Math.max(0,this.fuel-Math.abs(r)*t*(55e-5+Math.abs(g)*4e-5));const E=ut(this.x,this.z);this.worldY=E;const S=this.x+Math.sin(this.heading)*1.4,w=this.z+Math.cos(this.heading)*1.4,T=ut(S,w),x=Math.atan2(T-E,1.4),v=ut(this.x+d*1.1,this.z+p*1.1),L=ut(this.x-d*1.1,this.z-p*1.1),A=Math.atan2(v-L,2.2)-o*Rt(Math.abs(g)/s.max,0,1)*.05;this.pitch=Le(this.pitch,-x,Math.min(1,t*8)),this.roll=Le(this.roll,-A,Math.min(1,t*8)),this.group.position.set(this.x,this.worldY+s.wr*.15,this.z),this.group.rotation.set(this.pitch,this.heading,this.roll);for(const I of this.wheels)I.tire.rotation.x+=g*t/I.r,I.steer&&(I.pivot.rotation.y=o*.45);if(this.resolveCollisions(i,t),this.sirenBar){this.sirenPhase+=t*8;const I=this.sirenOn;this.sirenBar.material.color.setHex(I&&Math.sin(this.sirenPhase)>0?16719904:4198416),this.sirenBar2&&this.sirenBar2.material.color.setHex(I&&Math.sin(this.sirenPhase)<0?2113791:1052736),this.sirenLight&&(this.sirenLight.color.setHex(Math.sin(this.sirenPhase)>0?16719904:2113791),this.sirenLight.intensity=I?6:0)}if(this.damage>.05){const I=Math.min(.7,this.damage*.9);this.bodyMat.color.copy(new wt(this.detailColor).multiplyScalar(1-I*.55))}this.altitude=0}resolveCollisions(t,e){const i=Math.max(this.spec.w,this.spec.l*.5)*.42,n=t.resolveCollision(this.x,this.z,i);if(Math.abs(n.x-this.x)>.001||Math.abs(n.z-this.z)>.001){const r=Math.abs(this.speed);if(this.x=n.x,this.z=n.z,this.vx*=.3,this.vz*=.3,this.speed*=.35,r>3){const o=Math.min(.35,r*.012);this.damage=Math.min(1,this.damage+o),this.driver?.onCrash&&this.driver.onCrash(r)}}const s=1620;this.x>s&&(this.x=s,this.vx=0),this.x<-s&&(this.x=-s,this.vx=0),this.z>s&&(this.z=s,this.vz=0),this.z<-s&&(this.z=-s,this.vz=0)}updateHeli(t,e,i){const n=this.spec,s=e.throttle||0,r=e.steer||0;this.rotor.rotation.y+=t*34,this.tailRotor.rotation.z+=t*40;const o=ut(this.x,this.z),l=Math.max(o,me)+1.4;e.ascend||e.descend||Math.max(this.altitude,0),this.altitude=Rt(this.altitude+(e.ascend?10:e.descend?-10:0)*t,0,90),this.speed+=s*n.accel*t,this.speed-=this.speed*.9*t,this.speed=Rt(this.speed,-n.max*.35,n.max),this.heading+=r*n.turn*t*(this.speed>3?1:.3),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t,this.group.position.set(this.x,l+this.altitude+1,this.z),this.group.rotation.y=this.heading,this.group.rotation.x=Le(this.group.rotation.x,-this.speed*.0015,t*2),this.group.rotation.z=Le(this.group.rotation.z,-r*.12,t*2),this.speedKmh,this.occupied&&this.spotlights&&this.spotlights.forEach(c=>{c.intensity=this.lightsOn?22:0})}updatePlane(t,e,i){const n=this.spec,s=e.steer||0,r=e.throttle||0,o=ut(this.x,this.z);this.speed+=(r>=0?7:-6)*t,this.speed=Rt(this.speed,0,n.max),this.speed>28?this.altitude=Math.min(140,this.altitude+(this.speed-28)*.12*t):this.altitude=Math.max(0,this.altitude-15*t),this.heading+=s*n.turn*t*Rt(this.speed/30,.2,1.2),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t,this.prop.rotation.z+=t*40,this.group.position.set(this.x,Math.max(o,me)+1+this.altitude,this.z),this.group.rotation.y=this.heading,this.group.rotation.x=Le(this.group.rotation.x,-this.altitude*.002,t),this.group.rotation.z=Le(this.group.rotation.z,-s*.2,t),this.resolveCollisions(i,t)}updateTraffic(t,e,i,n){if(this.occupied||(this.spec,!this.ai))return;const s=this.ai;if(Math.hypot(this.x-n.x,this.z-n.z)>420)return;const o=s.targetNode;if(!o)return;const l=o.x-this.x,c=o.z-this.z,h=Math.hypot(l,c);(h<6||s.stuck>12)&&this.pickNextNode(e,s);const u=s.targetNode.x+Math.cos(s.heading)*3.6,d=s.targetNode.z-Math.sin(s.heading)*3.6,p=Math.atan2(u-this.x,d-this.z);this.heading=Ji(this.heading,p,3.2,t);const g=s.targetNode.id%2===1&&(i*.9+s.targetNode.id)%18<9,_=h<16;let f=11;g&&_&&(f=0),this.isBlockedAhead(e)&&(f=0),s.turnSlow&&(f=Math.min(f,6)),this.speed+=Rt(f-this.speed,-14*t,7*t),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t;const m=ut(this.x,this.z);this.kind==="boat"&&m>me-.4&&(this.heading+=Math.PI*.5*t,this.speed*=.6),this.group.position.set(this.x,Math.max(m,this.kind==="boat"?me:m)+.05,this.z),this.group.rotation.set(0,this.heading,0);for(const M of this.wheels)M.tire.rotation.x+=this.speed*t/M.r;s.stuck=this.speed<.5?s.stuck+t:0,this.ai.distance+=this.speed*t,this.speedKmh}isBlockedAhead(t){const e=this.x+Math.sin(this.heading)*(this.spec.l*.5+4),i=this.z+Math.cos(this.heading)*(this.spec.l*.5+4),n=t.colliderGrid.query(e,i,1.8);for(const s of n)if(e>s.minX-1&&e<s.maxX+1&&i>s.minZ-1&&i<s.maxZ+1)return!0;return!1}pickNextNode(t,e){const i=e.targetNode,n=e.node;e.node=i,e.stuck=0,e.turnSlow=!1;const s=i.n.filter(l=>l.node!==n),r=s.length?s:i.n;if(!r.length)return;const o=kt(r);e.targetNode=o.node,e.heading=Math.atan2(o.node.x-i.x,o.node.z-i.z),e.turnSlow=Math.abs(Cs(e.heading,this.heading))>1.2}setAI(t,e){this.ai={node:t,targetNode:e,heading:Math.atan2(e.x-t.x,e.z-t.z),stuck:0,distance:0,turnSlow:!1},this.heading=this.ai.heading}repair(){this.damage=0,this.fuel=1,this.bodyMat.color.setHex(this.detailColor)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.isMesh&&t.geometry?.dispose?.()})}}function bg(a,t,e="high"){const i=e==="low"?22:e==="medium"?32:44,n=[];for(const s of t.slice(0,i)){const r=new Pa(a,s.type,s.x,s.z,s.rot,s);s.police&&(r.isPolice=!0),n.push(r)}return n}const wg=["Carlos","Rafael","Miguel","Eduardo","Bruno","Thiago","André","Lucas","Marcos","Paulo","Jorge","Vitor","Ivan","Hugo"],Eg=["Marina","Camila","Bianca","Renata","Sofia","Larissa","Clara","Bruna","Aline","Isabela","Nadia","Paula","Júlia","Elisa"],Tg=["Souza","Almeida","Rocha","Pereira","Mendes","Costa","Nogueira","Barros","Farias","Ramos","Duarte","Lima","Teixeira","Cardoso"],Ag=["garçom","mecânico","vendedor","motorista","segurança","enfermeiro","professor","cozinheiro","taxista","estivador","barbeiro","gerente","pescador","músico"],Rg=["simpático","desconfiado","apressado","calmo","nervoso","brincalhão","reservado","fofoqueiro"],Cg=["bem","cansado","irritado","animado","preocupado"],la={clear:["Esse sol de Leonora não perdoa.","Dia bonito, né? Aproveita a praia.","Calor de rachar. Eu já tô derretendo."],cloudy:["Acho que vai chover hoje.","Céu fechado... tomara que segure.","Nublado assim é até melhor pra trabalhar."],rain:["Essa chuva não para nunca.","Peguei o guarda-chuva errado, claro.","Rua molhada, cuidado ao dirigir."],storm:["Trovão desse jeito me deixa nervoso.","Melhor não sair na rua agora.","A cidade fica louca numa tempestade."],fog:["Neblina fechada no porto hoje.","Não dá pra ver nada na estrada.","Cuidado, tem neblina em Kalaga."]},ca={"VICE CITY":["Vice City nunca dorme. Só troca de freguês.","O centro tá cheio de turista hoje.","Fica esperto na praia de noite."],"LEONIDA KEYS":["As Keys são outro mundo, né?","Aqui o tempo passa devagar.","Já pescou na Ilha Coral?"],GRASSRIVERS:["Esse pântano tem mais jacaré que gente.","Não entra no mato sem lanterna.","Grassrivers é bonito de longe."],"PORT GELLHORN":["O porto tá morto desde a última greve.","Port Gellhorn tem história. E ferrugem.","Se for pro cais, olha onde pisa."],AMBROSIA:["A usina ainda dá emprego pra metade da cidade.","Cheiro de cana de manhã... bom demais.","Cuidado com os caminhões na rodovia."],"MOUNT KALAGA":["Kalaga é lindo, mas não se perde lá.","Já viu a cachoeira? Vale a caminhada.","De noite faz frio na serra."],LEONORA:["Bem-vindo a Leonora.","Terra de ninguém e de todo mundo."]},Pg=["A polícia tá atrás de você, né?","Ouvi sirene a noite toda.","Daqui a pouco aparece a cavalaria."],Lg=["Obrigado pela ajuda! Nunca vou esquecer.","Você é gente boa. Se precisar de algo, me procura.","Ainda bem que você apareceu."];class Ig{constructor(t,e,i={}){this.scene=t,this.world=e,this.female=Math.random()<.5;const n=this.female?kt(Eg):kt(wg);this.name=`${n} ${kt(Tg)}`,this.age=wn(19,71),this.job=kt(Ag),this.personality=kt(Rg),this.mood=kt(Cg),this.home=i.home||null,this.char=new Fa({gender:this.female?"female":"male",shirt:yr("",wn(0,7)).shirt,pants:yr("",wn(0,7)).pants,shoes:1711136,hairStyle:this.female?kt(["long","bun"]):kt(["short","short","bald"]),harness:void 0});const s=yr("",wn(0,7));this.char.setOutfit(s),this.char.equipWeapon(!1),this.char.setTattoo(Math.random()<.16),this.char.root.traverse(l=>{l.isMesh&&(l.castShadow=!1)}),this.scene.add(this.char.root),this.radius=.4,this.state="walk",this.stateTimer=St(2,7),this.heading=St(0,Math.PI*2),this.speed=0,this.walkSpeed=St(1.1,1.75),this.memory=new Map,this.knownPlayer=!1,this.relationship=i.relationship??wn(-10,15),this.met=!1,this.talking=!1,this.fleeing=0,this.homePoint=i.homePoint||{x:-700+St(-300,300),z:50+St(-150,350)},this.workPoint=i.workPoint||{x:-750+St(-250,250),z:100+St(-250,350)},this.routine=wn(0,3),this.dialogueCD=0,this.emotion=0,this.bodyTilt=0,this.personalSpace=St(.8,1.5),this.phoneUp=!1,this.phoneTimer=0,this.lod=1;const r=i.x??Ct.x0+40+St(0,620),o=i.z??Ct.z0+40+St(0,580);this.x=r,this.z=o,this.y=ut(r,o),this.char.root.position.set(r,this.y,o),this.pickTarget()}get region(){return nh(this.x,this.z)}pickTarget(){const t=Math.random();if(this.world.playerPos,t<.5)if(Math.random()<.5){const i=kt(_i)+kt([-9,9]),n=Rt(this.z+St(-90,90),Ct.z0+4,Ct.z1-4);this.target={x:i,z:n}}else{const i=kt(Mi)+kt([-9,9]),n=Rt(this.x+St(-90,90),Ct.x0+4,Ct.x1-4);this.target={x:n,z:i}}else if(t<.72)this.target={x:this.homePoint.x+St(-6,6),z:this.homePoint.z+St(-6,6)};else if(t<.88)this.target={x:this.workPoint.x+St(-8,8),z:this.workPoint.z+St(-8,8)};else{const e=kt(this.world.city?.blocks||[{x:-600,z:200}]);this.target={x:e.x+St(-30,30),z:e.z+St(-30,30)}}this.target=this.target||{x:this.x+10,z:this.z}}remember(t,e=!0){this.memory.set(t,e)}recall(t){return this.memory.get(t)}greet(t,e){if(this.dialogueCD>0||t.talking)return;this.dialogueCD=8;const i=this.region;let n;if((t.police?.wanted||0)>=3)n=kt(Pg);else if(this.memory.get("attacked"))n="Você de novo?! Fica longe de mim.";else if(this.memory.get("helped"))n=kt(Lg);else if(this.relationship>20)n=`Ei, ${e.profile.short}! Tudo bem?`;else{const r=t.weather?.type||"clear",o=[...la[r]||la.clear,...ca[i]||ca.LEONORA];n=kt(o)}this.met=!0,this.knownPlayer=!0,t.startDialogue(this,n),this.remember("lastTalk",t.day*24+t.timeOfDay)}reactToAttack(t,e){this.remember("attacked",!0),this.relationship=Rt(this.relationship-40,-100,100),this.fleeing=12,this.state="flee",this.emotion=1,t.notify(`${this.name} está apavorado(a).`,"bad");for(const i of t.npcs.list)i!==this&&pe(i.x,i.z,this.x,this.z)<22&&(i.remember("witnessedAttack",!0),i.relationship=Rt(i.relationship-18,-100,100),i.fleeing=Math.max(i.fleeing,6))}onHelped(t){this.relationship=Rt(this.relationship+30,-100,100),this.remember("helped",!0),this.memory.set("helpedDay",t.day)}dialogueOptions(t,e){const i=[];return i.push({text:"Como vai a vida?",action:"smalltalk"}),this.relationship>10&&i.push({text:"Precisa de ajuda?",action:"help"}),this.relationship<-10&&i.push({text:"Desculpa pelo que aconteceu.",action:"apologize"}),i.push({text:"O que está acontecendo na cidade?",action:"news"}),this.memory.get("askedJob")||i.push({text:"Onde você trabalha?",action:"job"}),i.push({text:"Até mais.",action:"bye"}),i}respond(t,e,i){const n=this.region,s=t.weather?.type||"clear",r=t.police?.wanted||0;switch(i){case"smalltalk":{const o=[`Sou ${this.name}, trabalho como ${this.job}. ${this.personality==="apressado"?"Tô meio sem tempo, desculpa.":"A vida em Leonora é assim: um dia de cada vez."}`,`Tô ${this.mood}. ${kt(la[s]||la.clear)}`,this.relationship>15?`Você é gente boa, ${e.profile.short}. Sempre bom te ver.`:`${kt(ca[n]||ca.LEONORA)}`];return kt(o)}case"help":return this.remember("offeredHelp",!0),kt(["Na verdade... se você puder me acompanhar até em casa, eu pago uma cerveja.","Meu carro tá na oficina. Se me der uma carona, eu agradeço.","Nada, não. Mas obrigado por perguntar. Isso já ajuda."]);case"apologize":return this.relationship=Rt(this.relationship+12,-100,100),this.relationship>0?"Tá... eu aceito. Mas não faça de novo.":"Vou pensar. Ainda tô chateado(a).";case"news":return kt([r>0?"Só se fala da confusão de hoje. A polícia tá por toda parte.":"Dizem que as facções tão brigando pelo porto.","A rádio falou de um assalto no centro. Ninguém viu nada, claro.",`A usina de Ambrosia vai demitir de novo. ${n==="AMBROSIA"?"Aqui todo mundo tá preocupado.":"Uma pena."}`,"O time da cidade perdeu de novo. A cidade inteira tá de mau humor."]);case"job":return this.remember("askedJob",!0),this.remember("job",this.job),`Eu trabalho como ${this.job}. ${this.job==="mecânico"?"Se precisar, a oficina do porto é boa.":"Paga pouco, mas dá pra viver."}`;case"bye":return this.relationship=Rt(this.relationship+1,-100,100),kt(["Até mais. Se cuida.","Falou. Boa sorte por aí.","Tchau, e cuidado com a rua."]);default:return"Hã?"}}update(t,e){if(this.dialogueCD=Math.max(0,this.dialogueCD-t),this.stateTimer-=t,this.phoneTimer-=t,this.talking){this.speed=ae(this.speed,0,8,t),this.char.update(t,{state:"idle",speedNorm:0,headYaw:0}),this.char.root.position.set(this.x,this.y,this.z),this.char.root.rotation.y=this.heading;return}this.phoneTimer<=0&&(this.phoneUp=Math.random()<.12,this.phoneTimer=St(4,12));const i=e.player,n=pe(this.x,this.z,i.x,i.z);if(this.fleeing>0){this.fleeing-=t;const o=this.x-i.x,l=this.z-i.z,c=Math.hypot(o,l)||1;this.target={x:this.x+o/c*30,z:this.z+l/c*30},this.state="flee"}else if(i.vehicle&&n<10&&Math.abs(i.vehicle.speed)>12){const o=i.vehicle,l=o.x-this.x,c=o.z-this.z,h=Math.hypot(l,c)||1;this.target={x:this.x-l/h*6,z:this.z-c/h*6},this.state="dodge",this.fleeing=.8}else this.stateTimer<=0&&(this.stateTimer=St(3,9),this.state=this.state==="idle"?"walk":Math.random()<.22?"idle":"walk",this.state==="walk"&&this.pickTarget());if(this.state==="walk"||this.state==="flee"||this.state==="dodge"){const o=this.target.x-this.x,l=this.target.z-this.z;if(Math.hypot(o,l)<.8)this.state="idle",this.stateTimer=St(1,4);else{const h=Math.atan2(o,l);this.heading=Ji(this.heading,h,7,t);const u=(this.state==="flee"?4.5:this.state==="dodge"?3.4:this.walkSpeed)*(this.phoneUp?.6:1);this.speed=ae(this.speed,u,6,t)}}else this.speed=ae(this.speed,0,8,t);if(ut(this.x+Math.sin(this.heading)*.8,this.z+Math.cos(this.heading)*.8)<me+.2&&this.state!=="flee"&&(this.target={x:this.x-Math.sin(this.heading)*12,z:this.z-Math.cos(this.heading)*12},this.heading+=Math.PI*.5),this.speed>.05){this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t;const o=this.world.resolveCollision(this.x,this.z,.34);(Math.abs(o.x-this.x)>.001||Math.abs(o.z-this.z)>.001)&&(this.x=o.x,this.z=o.z,this.heading+=1.2,this.speed*=.5,this.state!=="flee"&&(this.stateTimer=0,this.pickTarget()))}this.y=ut(this.x,this.z),this.y<me-.2&&(this.y=me-.2),this.x=Rt(this.x,-1600,1600),this.z=Rt(this.z,-1600,1600);const r=this.state==="idle"?"idle":this.speed>3.2?"run":"walk";this.char.update(t,{state:r,speedNorm:this.speed/4.5,aim:!1,headYaw:this.phoneUp?-.4:n<6?Rt(Cs(this.heading,Math.atan2(i.x-this.x,i.z-this.z)),-.7,.7):0}),this.char.root.position.set(this.x,this.y,this.z),this.char.root.rotation.y=this.heading,this.phoneUp&&(this.char.armR.shoulder.rotation.x=-1.75,this.char.armR.elbow.rotation.x=-1.15,this.char.headPivot.rotation.x=.25),n<3.4&&!i.vehicle&&this.dialogueCD<=0&&Math.random()<t*.5&&(this.dialogueCD=18,this.met=!0,e.startDialogue(this,kt(["Oi. Tudo bem?","Boa noite. Cuidado na rua.","Você é novo por aqui?","Bonito carro o seu... se for seu.",`Ei, ${i.profile.short==="Diego"?"amigo":"moça"}.`]),!0))}setLOD(t){t!==this.lod&&(this.lod=t,this.char.root.visible=t>0,t===1?this.char.head.visible=!1:t>=2&&(this.char.head.visible=!0))}dispose(){this.scene.remove(this.char.root),this.char.dispose?.()}}class Dg{constructor(t,e){this.scene=t,this.world=e,this.list=[],this.max=26,this.spawnTimer=0,this.nextId=0,this.homeSpots=[];for(let i=0;i<40;i++)this.homeSpots.push({x:Ct.x0+60+St(0,640),z:Ct.z0+40+St(0,480)})}setQuality(t){this.max=t==="low"?10:t==="medium"?16:t==="ultra"?34:26}populate(t,e=this.max){for(let i=0;i<e;i++)this.spawn(t,!0)}spawn(t,e=!1){if(this.list.length>=this.max)return null;let i,n;if(e){const l=St(0,Math.PI*2),c=St(30,130);i=t.x+Math.cos(l)*c,n=t.z+Math.sin(l)*c}else{const l=St(0,Math.PI*2),c=St(140,210);i=t.x+Math.cos(l)*c,n=t.z+Math.sin(l)*c}if(i=Rt(i,-1550,1550),n=Rt(n,-1550,1550),ut(i,n)<me+.1)return null;const s=this.world.collidersNear(i,n,1.5);for(const l of s)if(i>l.minX&&i<l.maxX&&n>l.minZ&&n<l.maxZ)return null;const r=kt(this.homeSpots),o=new Ig(this.scene,this.world,{x:i,z:n,home:r,homePoint:{x:r.x,z:r.z},workPoint:{x:kt(_i)+20,z:kt(Mi)+10},relationship:wn(-5,12)});return this.list.push(o),o}update(t,e){const i=e.player;this.spawnTimer-=t;for(let n=this.list.length-1;n>=0;n--){const s=this.list[n],r=pe(s.x,s.z,i.x,i.z);if(r>260&&!s.talking){s.dispose(),this.list.splice(n,1);continue}r>110?s.setLOD(0):r>55?s.setLOD(1):s.setLOD(2),r<90&&s.update(t,e)}this.spawnTimer<=0&&this.list.length<this.max&&(this.spawnTimer=.35,this.spawn(i,!1))}nearest(t,e,i=3){let n=null,s=i;for(const r of this.list){const o=pe(r.x,r.z,t,e);o<s&&(n=r,s=o)}return n}findByName(t){return this.list.find(e=>e.name===t)||null}dismiss(){for(const t of this.list)t.dispose();this.list.length=0}}const hc={dog:{size:.55,speed:4.2,color:9071178,water:!1,group:1,habitat:"city"},cat:{size:.4,speed:3.6,color:5918792,water:!1,group:1,habitat:"city"},horse:{size:1.1,speed:5.8,color:7031346,water:!1,group:2,habitat:"farm"},deer:{size:1,speed:6.4,color:9071178,water:!1,group:4,habitat:"forest"},boar:{size:.9,speed:5.2,color:3813416,water:!1,group:2,habitat:"swamp"},gator:{size:1,speed:2.2,color:3820074,water:!0,group:1,habitat:"swamp"},snake:{size:.5,speed:2.4,color:6978106,water:!1,group:1,habitat:"swamp"},bird:{size:.35,speed:8,color:14211280,water:!1,group:5,habitat:"coast",fly:!0},fish:{size:.35,speed:2.5,color:9083552,water:!0,group:6,habitat:"water"},shark:{size:1.1,speed:5.2,color:4872802,water:!0,group:1,habitat:"ocean"},dolphin:{size:.9,speed:6.2,color:8030870,water:!0,group:3,habitat:"ocean"},turtle:{size:.5,speed:1.4,color:4876874,water:!0,group:1,habitat:"coast"}};class Ng{constructor(t,e,i,n,s){this.scene=t,this.world=e,this.type=i,this.spec=hc[i]||hc.dog,this.scale=this.spec.size,this.x=n,this.z=s,this.y=this.spec.water?me:ut(n,s),this.heading=St(0,Math.PI*2),this.speed=0,this.state="graze",this.timer=St(2,6),this.target={x:n,z:s},this.phase=St(0,10),this.alert=0,this.dead=!1,this.flying=!!this.spec.fly,this.altitude=this.flying?St(14,30):0,this.build()}build(){const t=this.spec,e=new Ee;e.scale.setScalar(this.scale);const i=new zt({color:t.color,roughness:.92,flatShading:!0}),n=new zt({color:1710616,roughness:.9}),s=new zt({color:14196794,roughness:.7}),r=new Ie({color:657930});this.body=new Ee,e.add(this.body);const o=(l,c,h,u,d,p,g=i)=>{const _=new st(new Qt(l,c,h),g);return _.position.set(u,d,p),this.body.add(_),_};if(this.type==="dog"||this.type==="cat"||this.type==="horse"||this.type==="deer"||this.type==="boar"){const l=this.type==="horse"?2.2:this.type==="deer"?1.8:this.type==="boar"?1.4:1,c=this.type==="horse"?1.1:this.type==="deer"?.95:this.type==="boar"?.42:.45;o(.8,.7,l,0,c+.35,0,i),o(.55,.5,.7,0,c+.8,l/2+.1,i),o(.2,.18,.3,0,c+.75,l/2+.5,n);for(const d of[-1,1]){const p=new st(new Qe(.07,5,4),r);if(p.position.set(d*.2,c+.88,l/2+.38),this.body.add(p),this.type==="deer"){const g=new st(new Re(.03,.05,.7,4),n);g.position.set(d*.18,c+1.3,l/2+.05),g.rotation.z=d*-.3,this.body.add(g)}}this.legs=[];const h=l*.34;for(const d of[-1,1])for(const p of[-1,1]){const g=new st(new Re(.09,.07,c,5),i);g.position.set(d*.3,c/2,p*h),this.body.add(g),this.legs.push(g)}const u=new st(new Re(.05,.02,.7,4),i);if(u.position.set(0,c+.7,-l/2-.1),u.rotation.x=-.6,this.body.add(u),this.tail=u,this.type==="boar")for(const d of[-1,1]){const p=new st(new yi(.05,.32,4),new zt({color:15261896}));p.position.set(d*.18,c+.62,l/2+.45),p.rotation.x=.4,this.body.add(p)}}else if(this.type==="gator"){o(.9,.32,2.4,0,.16,0,i),o(.7,.3,1.5,0,.2,1.9,i),o(.45,.22,.8,0,.18,2.9,i);for(let c=0;c<6;c++){const h=new st(new yi(.07,.22,4),n);h.position.set(0,.36,-.9+c*.36),this.body.add(h)}for(let c=0;c<5;c++){const h=new st(new Qt(.3,.12,.45),i);h.position.set(c%2?.5:-.5,.08,-.9+c*.5),this.body.add(h)}const l=new st(new Qt(.26,.2,1.6),i);l.position.set(0,.2,-1.9),this.body.add(l),this.tail=l,this.legs=[]}else if(this.type==="snake"){this.segments=[];for(let l=0;l<7;l++){const c=new st(new Qe(.16-l*.012,6,4),i);c.position.set(0,.1,l*.24-.7),this.body.add(c),this.segments.push(c)}this.legs=[]}else if(this.type==="bird"){o(.3,.28,.5,0,0,0,i),o(.2,.2,.22,0,.16,.32,i),o(.1,.06,.18,0,.14,.5,s),this.wings=[];for(const l of[-1,1]){const c=new st(new Qt(.7,.04,.3),i);c.position.set(l*.4,.06,0),this.body.add(c),this.wings.push(c)}this.legs=[]}else{const l=this.type==="shark"?2.4:this.type==="dolphin"?1.9:this.type==="turtle"?.5:.7,c=this.type==="turtle"?new Qe(.5,8,6):new qi(.28,l,5,8),h=new st(c,this.type==="turtle"?new zt({color:4872754,roughness:1,flatShading:!0}):i);if(h.rotation.x=Math.PI/2,this.body.add(h),this.type==="shark"||this.type==="dolphin"){const u=new st(new yi(.2,.6,4),i);u.position.set(0,.42,0),u.rotation.z=0,this.body.add(u);const d=new st(new yi(.35,.6,4),i);d.position.set(0,0,-l*.62),d.rotation.x=-Math.PI/2,this.body.add(d)}if(this.type==="turtle"){const u=new st(new Qe(.18,6,5),new zt({color:6978122}));u.position.set(0,0,.42),this.body.add(u);for(const d of[-1,1])for(const p of[-1,1]){const g=new st(new Qt(.3,.08,.18),new zt({color:6978122}));g.position.set(d*.42,-.05,p*.25),g.rotation.z=d*.3,this.body.add(g)}}this.legs=[]}e.traverse(l=>{l.isMesh&&(l.castShadow=!1,l.receiveShadow=!1)}),this.group=e,e.position.set(this.x,this.y,this.z),this.scene.add(e)}update(t,e){this.timer-=t,this.phase+=t;const i=e.player,n=pe(this.x,this.z,i.x,i.z);if(this.timer<=0){this.timer=St(1.5,5),this.state=Math.random()<.6?"move":"idle";const o=St(0,Math.PI*2),l=St(6,26);this.target={x:this.x+Math.cos(o)*l,z:this.z+Math.sin(o)*l}}n<(this.type==="gator"||this.type==="shark"?6:8)&&this.state!=="flee"&&(this.type==="gator"||this.type==="shark"?(this.state="flee",this.timer=3,this.target={x:this.x+(this.x-i.x),z:this.z+(this.z-i.z)}):(this.state="flee",this.timer=3,this.target={x:i.x+(this.x-i.x)*2.2,z:i.z+(this.z-i.z)*2.2}));let s=0;if(this.state==="move"||this.state==="flee"){const o=this.target.x-this.x,l=this.target.z-this.z;Math.hypot(o,l)>.8&&(this.heading=Ji(this.heading,Math.atan2(o,l),5,t),s=this.spec.speed*(this.state==="flee"?1.5:.42))}this.speed=ae(this.speed,s,4,t),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t,this.x=Rt(this.x,-1600,1600),this.z=Rt(this.z,-1600,1600);let r;if(this.flying?(this.altitude=Rt(this.altitude+Math.sin(this.phase*.6)*t*3,12,40),r=Math.max(ut(this.x,this.z),0)+this.altitude):this.spec.water?r=me-(this.type==="turtle"?.15:.35)+Math.sin(this.phase*2)*.05:r=ut(this.x,this.z),this.y=r,this.group.position.set(this.x,r,this.z),this.group.rotation.y=this.heading,this.wings){const o=Math.sin(this.phase*14)*.5;this.wings[0].rotation.z=o,this.wings[1].rotation.z=-o}if(this.legs&&this.legs.length)for(let o=0;o<this.legs.length;o++)this.legs[o].rotation.x=Math.sin(this.phase*8+o*Math.PI/2)*Math.min(.7,this.speed*.18);if(this.tail&&(this.tail.rotation.y=Math.sin(this.phase*2.4)*.3),this.segments)for(let o=1;o<this.segments.length;o++)this.segments[o].position.x=Math.sin(this.phase*3+o*.7)*.14;(this.type==="fish"||this.type==="shark"||this.type==="dolphin")&&(this.group.rotation.z=Math.sin(this.phase*1.8)*.06),this.dead=!1}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.isMesh&&t.geometry.dispose()})}}class Ug{constructor(t,e){this.scene=t,this.world=e,this.list=[],this.max=34,this.spawnTimer=0}setQuality(t){this.max=t==="low"?12:t==="medium"?20:t==="ultra"?44:34}populate(t,e=24){for(let i=0;i<e;i++)this.spawn(t)}habitatPoint(t){const i=kt(["swamp","forest","farm","coast","water","city"]);let n,s;if(i==="swamp"){const r=St(0,Math.PI*2),o=St(0,ei.r);n=ei.cx+Math.cos(r)*o,s=ei.cz+Math.sin(r)*o}else if(i==="forest"){const r=St(0,Math.PI*2),o=St(80,Li.r);n=Li.cx+Math.cos(r)*o,s=Li.cz+Math.sin(r)*o}else if(i==="farm")n=bi.cx+St(-430,bi.r),s=bi.cz+St(-430,bi.r);else if(i==="coast")n=-1040+St(0,740),s=470+St(0,50);else if(i==="water"){const r=kt(as);n=r.x+St(-120,120),s=r.z+St(-120,120)}else n=CITY.x0+St(0,700),s=CITY.z0+St(0,560);return{x:n,z:s,r:i}}spawn(t){if(this.list.length>=this.max)return;const e=this.habitatPoint(t);let i;e.r==="swamp"?(i=kt(["gator","gator","snake","boar","bird","fish"]),ut(e.x,e.z)<me?i!=="fish"&&(i="gator"):i==="gator"&&(i="boar")):e.r==="forest"?i=kt(["deer","deer","boar","bird","snake"]):e.r==="farm"?i=kt(["horse","horse","dog","bird","deer"]):e.r==="coast"?(i=kt(["bird","bird","turtle","dog","cat"]),ut(e.x,e.z)<me&&(i=kt(["turtle","fish","dolphin"]))):e.r==="water"?i=kt(["fish","fish","dolphin","shark","turtle","bird"]):i=kt(["dog","dog","cat","cat","bird"]),i==="bird"&&(e.x=Rt(e.x,-1400,1400),e.z=Rt(e.z,-1400,1400));const n=new Ng(this.scene,this.world,i,e.x,e.z);this.list.push(n)}update(t,e){const i=e.player;this.spawnTimer-=t;for(let n=this.list.length-1;n>=0;n--){const s=this.list[n],r=pe(s.x,s.z,i.x,i.z);if(r>320){s.dispose(),this.list.splice(n,1);continue}s.group.visible=r<200,r<170&&s.update(t,e)}this.spawnTimer<=0&&this.list.length<this.max&&(this.spawnTimer=.6,this.spawn(i))}nearest(t,e,i=3){let n=null,s=i;for(const r of this.list){const o=pe(r.x,r.z,t,e);o<s&&!r.flying&&(n=r,s=o)}return n}dismiss(){for(const t of this.list)t.dispose();this.list.length=0}}const Og=[{shirt:1977146,pants:1581098,shoes:921619},{shirt:2373706,pants:1713200,shoes:921619}];class Fg{constructor(t,e,i,n){this.scene=t,this.world=e,this.char=new Fa({gender:Math.random()<.2?"female":"male",...kt(Og),hairStyle:"short",beard:!1}),this.char.equipWeapon(!0),this.char.root.traverse(s=>{s.isMesh&&(s.castShadow=!1)}),t.add(this.char.root),this.x=i,this.z=n,this.y=ut(i,n),this.heading=0,this.speed=0,this.state="chase",this.shootCD=St(.5,2),this.warnCD=0,this.dead=!1,this.char.root.position.set(i,this.y,n),this.health=100}update(t,e){const i=e.player,n=pe(this.x,this.z,i.x,i.z);if(this.dead){this.char.update(t,{state:"dead"});return}if(this.shootCD-=t,this.warnCD-=t,n>4.2){const s=Math.atan2(i.x-this.x,i.z-this.z);this.heading=Ji(this.heading,s,8,t);const r=n>40?5.2:n>10?4.4:3.2;this.speed=ae(this.speed,r,6,t),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t;const o=this.world.resolveCollision(this.x,this.z,.36);this.x=o.x,this.z=o.z,this.y=ut(this.x,this.z),this.char.update(t,{state:"run",speedNorm:.9,aim:!0})}else this.speed=ae(this.speed,0,8,t),this.heading=Ji(this.heading,Math.atan2(i.x-this.x,i.z-this.z),6,t),this.char.update(t,{state:"idle",speedNorm:0,aim:!0}),n<2.3&&e.police.tryArrest(e,t),this.shootCD<=0&&e.police.wanted>=3&&(this.shootCD=St(1.4,2.6),this.shootAt(e));this.char.root.position.set(this.x,this.y,this.z),this.char.root.rotation.y=this.heading}shootAt(t){const e=t.player;It.sfx("shot"),t.spawnTracer(this.x,this.y+1.3,this.z,e.x,e.y+1.2,e.z,16769162),Math.random()<.42&&e.takeDamage(St(4,9),t,"tiro da polícia")}dispose(){this.scene.remove(this.char.root),this.char.dispose?.()}}class zg{constructor(t,e){this.scene=t,this.world=e,this.wanted=0,this.heat=0,this.cops=[],this.cars=[],this.patrols=[],this.witnesses=0,this.lastCrimePos={x:0,z:0},this.searchTimer=0,this.arrestTimer=0,this.spawnTimer=0,this.crimeCooldown=0,this.spotTimer=0,this.unitCap=2,this.sirenLevel=0,this.searchArea=null,this.onArrestCooldown=0}clearWanted(){this.wanted=0,this.heat=0,this.searchTimer=0,this.searchArea=null,this.cops.forEach(t=>t.dispose()),this.cops.length=0;for(const t of this.cars)t.vehicle.dispose();this.cars.length=0,It.setSiren(0)}crime(t=1,e=null){if(this.onArrestCooldown>0)return;const i=this.wanted;this.wanted=Rt(this.wanted+t,0,6),this.heat=Math.min(100,this.heat+t*22),this.crimeCooldown=.6,e&&(this.lastCrimePos.x=e.x,this.lastCrimePos.z=e.z),this.searchTimer=0,this.unitCap=Math.min(12,1+this.wanted*2),this.wanted>i&&(It.setSiren(this.wanted>=2?1:.4),this.wanted>=4&&It.sfx("alarm"))}reportWitness(t){this.witnesses++,this.wanted<1&&this.crime(1,t)}update(t,e){this.crimeCooldown=Math.max(0,this.crimeCooldown-t),this.onArrestCooldown=Math.max(0,this.onArrestCooldown-t);const i=e.player;if(this.wanted===0){this.updatePatrols(t,e),It.setSiren(0),this.heat=Math.max(0,this.heat-t*.8);return}this.searchTimer+=t,this.spawnTimer-=t;const n=this.cops.filter(o=>!o.dead).length+this.cars.length*2;this.spawnTimer<=0&&n<this.unitCap&&(this.spawnTimer=Math.max(1.6,5-this.wanted*.5),this.spawnUnit(e));for(const o of this.cops)o.update(t,e);for(let o=this.cops.length-1;o>=0;o--){const l=this.cops[o];(l.dead||pe(l.x,l.z,i.x,i.z)>340)&&(l.dispose(),this.cops.splice(o,1))}for(let o=this.cars.length-1;o>=0;o--){const c=this.cars[o].vehicle;if(pe(c.x,c.z,i.x,i.z)>420){c.dispose(),this.cars.splice(o,1);continue}this.updatePursuitCar(t,c,i,e)}let s=999;for(const o of this.cops)s=Math.min(s,pe(o.x,o.z,i.x,i.z));for(const o of this.cars)s=Math.min(s,pe(o.vehicle.x,o.vehicle.z,i.x,i.z));It.setSiren(this.wanted>0?Rt(1-s/220,.15,1):0);for(const o of this.cars)pe(o.vehicle.x,o.vehicle.z,i.x,i.z)<3&&Math.abs(o.vehicle.speed)<5&&this.tryArrest(e,t);let r=!1;for(const o of this.cops)if(pe(o.x,o.z,i.x,i.z)<70){r=!0;break}for(const o of this.cars)if(pe(o.vehicle.x,o.vehicle.z,i.x,i.z)<70){r=!0;break}r||(this.searchTimer+=t*1.4,this.searchTimer>14&&(this.wanted=Math.max(0,this.wanted-1),this.searchTimer=6,e.notify(this.wanted>0?"A polícia perdeu seu rastro por enquanto.":"Você despistou a polícia.","gold"),this.wanted===0&&this.clearWanted())),this.arrestTimer=Math.max(0,this.arrestTimer-t*2)}tryArrest(t,e){this.wanted!==0&&(this.arrestTimer+=e,this.arrestTimer>.55&&(this.arrestTimer=0,t.onArrest()))}spawnUnit(t){const e=t.player,i=St(0,Math.PI*2),n=St(90,170);let s=e.x+Math.cos(i)*n,r=e.z+Math.sin(i)*n;if(s=Rt(s,-1500,1500),r=Rt(r,-1500,1500),!(ut(s,r)<me+.3))if(this.wanted>=3&&Math.random()<.55&&this.cars.length<3){const o=new Pa(this.scene,"police",s,r,St(0,6.28));o.isPolice=!0,o.setSiren(!0),this.cars.push({vehicle:o,shootCD:St(.5,1.5)})}else{const o=this.wanted>=4?2:1;for(let l=0;l<o&&this.cops.length<8;l++){const c=new Fg(this.scene,this.world,s+l*2,r);this.cops.push(c)}}}updatePursuitCar(t,e,i,n){const s=this.cars.find(_=>_.vehicle===e),r=i.x,o=i.z,l=r-e.x,c=o-e.z,h=Math.hypot(l,c),u=Math.atan2(l,c),d=Cs(e.heading,u),p=Rt(d*1.6,-1,1);e.heading=Ji(e.heading,u,4.5,t);let g=1;h<16&&(g=.25),Math.abs(d)>1.4&&(g=.45),e.damage>.8&&(g=.5),e.update(t,{throttle:g,steer:p,handbrake:!1},this.world,n.timeOfDay),e.setSiren(!0),h<26&&(s.shootCD-=t,s.shootCD<=0&&this.wanted>=3&&h<20&&(s.shootCD=St(2.4,4.2),It.sfx("shot"),n.spawnTracer(e.x,1.2,e.z,i.x,i.y+1.2,i.z,16769162),Math.random()<.3&&i.takeDamage(St(3,7),n,"tiro da polícia")))}spawnPatrol(t){const e=this.world.city?.nodes;if(!e||!e.length)return;const i=kt(e),n=kt(i.n);if(!n)return;const s=new Pa(this.scene,"police",i.x,i.z,Math.atan2(n.dx,n.dz));s.setAI(i,n.node),this.patrols.push(s)}updatePatrols(t,e){this.patrols.length<2&&this.spawnPatrol(e);for(let i=this.patrols.length-1;i>=0;i--){const n=this.patrols[i];if(pe(n.x,n.z,e.player.x,e.player.z)>460){n.dispose(),this.patrols.splice(i,1);continue}n.updateTraffic(t,this.world,e.timeOfDay,e.player),n.setSiren(!1)}}clearPatrols(){for(const t of this.patrols)t.dispose();this.patrols.length=0}dispose(){this.clearWanted(),this.clearPatrols()}}const Bg=[{shirt:2763310,pants:1711136,shoes:1053204},{shirt:6958890,pants:2368554,shoes:1053204},{shirt:3095082,pants:2237482,shoes:1053204}];class kg{constructor(t,e,i,n,s={}){this.scene=t,this.world=e,this.char=new Fa({gender:Math.random()<.15?"female":"male",...kt(Bg),hairStyle:"short",beard:!1}),this.char.equipWeapon(s.armed!==!1),this.char.root.traverse(r=>{r.isMesh&&(r.castShadow=!1)}),t.add(this.char.root),this.x=i,this.z=n,this.y=ut(i,n),this.heading=St(0,Math.PI*2),this.health=s.health??70,this.maxHealth=this.health,this.speed=0,this.shootCD=St(.8,2.2),this.dead=!1,this.deadTimer=0,this.armed=s.armed!==!1,this.name=s.name||kt(["Capanga","Segurança","Batedor","Motoca"]),this.hitFlash=0,this.char.root.position.set(i,this.y,n)}hit(t,e){this.dead||(this.health-=t,this.hitFlash=.15,It.sfx("hit"),e.spawnBlood(this.x,this.y+1.2,this.z),this.health<=0&&(this.dead=!0,this.char.update(.1,{state:"dead"}),e.notify(`${this.name} foi neutralizado.`,"gold"),e.missions.onKill(this,e),setTimeout(()=>this.dispose(),9e3)))}update(t,e){if(this.dead){this.deadTimer+=t,this.char.update(t,{state:"dead"}),this.char.root.position.set(this.x,this.y,this.z);return}this.hitFlash=Math.max(0,this.hitFlash-t),this.shootCD-=t;const i=e.player,n=pe(this.x,this.z,i.x,i.z);if(n>3.4){const s=Math.atan2(i.x-this.x,i.z-this.z);this.heading=Ji(this.heading,s,7,t);const r=this.armed&&n<18?2.2:4.2;this.speed=ae(this.speed,r,5,t),this.x+=Math.sin(this.heading)*this.speed*t,this.z+=Math.cos(this.heading)*this.speed*t;const o=this.world.resolveCollision(this.x,this.z,.34);this.x=o.x,this.z=o.z,this.y=ut(this.x,this.z),this.char.update(t,{state:"run",speedNorm:.8,aim:this.armed&&n<24})}else this.speed=ae(this.speed,0,8,t),this.char.update(t,{state:"idle",aim:this.armed}),this.shootCD<=0&&(this.shootCD=St(1.1,2.4),this.armed?(It.sfx("shot"),e.spawnTracer(this.x,this.y+1.25,this.z,i.x,i.y+1.2,i.z,16757866),Math.random()<.5&&i.takeDamage(St(4,10),e,"tiro de capanga")):(It.sfx("punch"),i.takeDamage(St(3,7),e,"briga")));this.char.root.position.set(this.x,this.y,this.z),this.char.root.rotation.y=this.heading,this.hitFlash>0?this.char.materials.shirt.emissive?.setHex?.(5579298):this.char.materials.shirt.emissive?.setHex?.(0)}dispose(){this.scene.remove(this.char.root),this.char.dispose?.()}}const Gg=[{id:"arrival",title:"CHEGADA",sub:"UM NOVO COMEÇO",intro:["Ayla: Diego. Você finalmente chegou.","Diego: O voo atrasou. E o dinheiro acabou.","Ayla: Então vamos arrumar os dois. Tem trabalho na oficina."],steps:[{type:"goto",x:-400,z:316,r:6,label:"Vá até o apartamento 3B"},{type:"talk",name:"AYLA",lines:["A cidade mudou desde que você foi embora.","Tem gente grande mexendo com o porto. E a gente vai entrar no jogo.","Primeiro, um serviço simples. O Turco tem um carro esperando na oficina."],next:!0},{type:"goto",x:-1e3,z:12,r:7,label:"Vá até a Oficina Turbo Norte"},{type:"talk",name:"TURCO",lines:["Esse tuner azul é seu por uma noite.","Leva ele pro porto e volta inteiro. Nada de polícia.","Uma batida e o negócio acaba."],next:!0}],reward:350},{id:"firstjob",title:"O PRIMEIRO SERVIÇO",sub:"CARRO POR ENCOMENDA",intro:["Ayla: Nada de adrenalina, Diego. Só dirigir."],steps:[{type:"deliver",vehicle:"tuner",x:-300,z:570,r:10,label:"Entregue o tuner no cais do porto"},{type:"talk",name:"TURCO",lines:["Perfeito. O cliente vai gostar.","Fica esperto: a cidade tá cheia de olhos. Aqui está sua parte."],next:!0}],reward:1200},{id:"debt",title:"DÍVIDA ANTIGA",sub:"PORT GELLHORN",intro:["Ayla: O Turco quer que você cobre uma dívida em Port Gellhorn.","Diego: Cobrança? Eu não sou capanga.","Ayla: Hoje você é."],steps:[{type:"goto",x:950,z:316,r:8,label:"Vá ao Bar do Porto"},{type:"talk",name:"BARMAN",lines:["O pessoal que te deve tá nos fundos.","Eles não vão entregar o dinheiro de bom grado.","Toma cuidado: são três."],next:!0},{type:"eliminate",count:3,x:970,z:285,r:16,label:"Neutralize os três capangas"},{type:"goto",x:950,z:310,r:7,label:"Volte ao bar e pegue a carteira"},{type:"interact",label:"Pegar a carteira",x:950,z:306,r:4}],reward:1800,wanted:1},{id:"keysrun",title:"ROTA DO CORAL",sub:"LEONIDA KEYS",intro:["Ayla: Um cliente nas Keys pagou adiantado por um barco.","Diego: E o barco é de quem?","Ayla: Agora é nosso."],steps:[{type:"goto",x:80,z:828,r:8,label:"Vá à Marina Coral"},{type:"talk",name:"MARINA",lines:["O barco tá atracado no píer oeste da cidade.","Segue a costa e não entra na área da guarda.","O cliente espera na Ilha Sereia."],next:!0},{type:"deliver",vehicle:"boat",x:350,z:970,r:18,label:"Leve o barco até a Ilha Sereia"},{type:"talk",name:"CLIENTE",lines:["Bonito barco. Rápido também?","Aqui está o combinado. E um extra pra você esquecer meu nome."],next:!0}],reward:2200,boat:!0},{id:"swamp",title:"O PACOTE DO PÂNTANO",sub:"GRASSRIVERS",intro:["Ayla: Apareceu um pacote no pântano. Não pergunte de quem.","Diego: Eu sempre pergunto.","Ayla: É por isso que você se mete em problema."],steps:[{type:"goto",x:-1030,z:-520,r:12,label:"Entre no pântano de Grassrivers"},{type:"interact",label:"Abrir a caixa enferrujada",x:-1030,z:-520,r:6},{type:"escape",stars:2,label:"Fuja da área e despiste a polícia"},{type:"goto",x:-400,z:316,r:7,label:"Volte ao apartamento 3B"},{type:"talk",name:"AYLA",lines:["Você tá com cara de quem viu jacaré de perto.","O pacote vale mais que o combinado. Bom trabalho."],next:!0}],reward:2800,wanted:1},{id:"casino",title:"NOITE DE SORTE",sub:"VICE CITY",intro:["Ayla: Tem uma mesa no Casino Rei do Sul esperando por nós.","Diego: Eu não sei jogar.","Ayla: Você não precisa saber. Só não fazer cara de quem perdeu."],steps:[{type:"goto",x:-500,z:118,r:8,label:"Vá ao Casino Rei do Sul"},{type:"interact",label:"Jogar na mesa (aposta $500)",x:-500,z:112,r:5,action:"gamble"},{type:"talk",name:"CRUPIÊ",lines:["A casa sempre ganha... quase sempre.","Boa noite, senhor. Leve o prêmio e não volte bêbado."],next:!0}],reward:1600},{id:"kalaga",title:"O SEGREDO DE KALAGA",sub:"MOUNT KALAGA",intro:["Ayla: Uma caixa de metal foi enterrada perto da caverna.","Diego: E quem te contou isso?","Ayla: Um homem que não vai contar de novo."],steps:[{type:"goto",x:40,z:-1012,r:12,label:"Vá até a caverna de Mount Kalaga"},{type:"interact",label:"Entrar na caverna",x:40,z:-1018,r:6},{type:"talk",name:"DIEGO",lines:["Pinturas antigas... e uma caixa de metal.","Tem dinheiro aqui. Muito mais do que a Ayla imaginava.","Melhor não contar tudo."],next:!0},{type:"goto",x:-120,z:-744,r:8,label:"Volte à Cabana Kalaga"}],reward:3200},{id:"portheist",title:"O PORTO É NOSSO",sub:"ASSALTO NO CAIS",intro:["Ayla: Hoje a gente deixa de ser entregador.","Diego: E vira o quê?","Ayla: Dono. Por uma noite."],steps:[{type:"goto",x:640,z:-436,r:8,label:"Vá ao Armazém 9 em Ambrosia"},{type:"talk",name:"AYLA",lines:["Os seguranças do porto têm um caminhão carregado.","A gente leva o caminhão e some antes do amanhecer.","Eu vou na frente. Você cobre."],next:!0},{type:"eliminate",count:4,x:950,z:300,r:20,label:"Neutralize a segurança do porto"},{type:"deliver",vehicle:"truck",x:640,z:-460,r:14,label:"Leve o caminhão de volta ao armazém"},{type:"escape",stars:4,label:"Fuja da polícia com o caminhão"},{type:"goto",x:-400,z:316,r:7,label:"Volte ao apartamento 3B"}],reward:5200,wanted:2},{id:"ambrosia",title:"DOCE COMO CANA",sub:"AMBROSIA",intro:["Ayla: O dinheiro do porto sumiu do banco.","Diego: Sumiu como?","Ayla: Alguém na usina sabe. E alguém vai responder."],steps:[{type:"goto",x:520,z:-520,r:10,label:"Vá até a Usina de Ambrosia"},{type:"talk",name:"GERENTE",lines:["Eu não sei de nada. Juro.","Tá bom! O dinheiro foi pro cassino. O Rei do Sul lava tudo.","Por favor, não me machuca."],next:!0},{type:"goto",x:-500,z:118,r:9,label:"Volte ao Casino Rei do Sul"},{type:"eliminate",count:3,x:-500,z:100,r:16,label:"Enfrente a segurança do cassino"},{type:"interact",label:"Abrir o cofre do cassino",x:-520,z:96,r:4},{type:"escape",stars:3,label:"Saia de Vice City sem ser pego"}],reward:6200,wanted:2},{id:"finale",title:"ÚLTIMA APOSTA",sub:"O FIM DA LINHA",intro:["Ayla: Eles vão vir atrás de nós. Todos.","Diego: Então a gente termina isso onde começou.","Ayla: Na praia. Ao amanhecer."],steps:[{type:"goto",x:-640,z:486,r:10,label:"Vá à praia de Vice City"},{type:"talk",name:"AYLA",lines:["O Rei do Sul mandou todo mundo.","Se a gente cair aqui, cai junto.","Por Leonora."],next:!0},{type:"eliminate",count:6,x:-640,z:470,r:24,label:"Resista à última onda de capangas"},{type:"escape",stars:5,label:"Despiste a resposta máxima da polícia"},{type:"goto",x:-400,z:316,r:8,label:"Volte para casa. Vivo."},{type:"talk",name:"AYLA",lines:["Você conseguiu. Nós conseguimos.","A cidade vai lembrar dessa noite.","Mas amanhã... amanhã a gente decide o que fazer com o resto da vida."],ending:!0}],reward:12e3,wanted:3}];class Hg{constructor(t,e){this.scene=t,this.world=e,this.missions=Gg,this.index=0,this.active=null,this.step=0,this.stepTimer=0,this.state="idle",this.marker=null,this.enemies=[],this.checkpoints=[],this.checkpointIndex=0,this.missionVehicle=null,this.veh=null,this.kills=0,this.startedWanted=0,this.startPayout=0,this.ended=!1,this.markerPulse=0,this.onDone=null,this.talked=!1,this.buildMarker()}buildMarker(){const t=new Ee,e=new st(new Re(1.1,1.7,40,16,1,!0),new Ie({color:16106818,transparent:!0,opacity:.18,side:Be,depthWrite:!1,blending:jn,toneMapped:!1}));e.position.y=20,t.add(e);const i=new st(new Qn(1.6,2.3,32),new Ie({color:16106818,transparent:!0,opacity:.75,side:Be,depthWrite:!1,toneMapped:!1}));i.rotation.x=-Math.PI/2,i.position.y=.2,t.add(i);const n=new st(new Qn(.4,.9,24),new Ie({color:16773296,transparent:!0,opacity:.6,side:Be,depthWrite:!1,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.22,t.add(n),this.markerRing=i,this.markerInner=n,this.markerBeam=e,t.visible=!1,this.scene.add(t),this.marker=t}get current(){return this.missions[this.index]||null}get hasMission(){return this.state==="active"}get objective(){if(!this.active||this.state!=="active")return null;const t=this.active.steps[this.step];return t?{label:t.label||"Objetivo",x:t.x,z:t.z,dist:t.x!=null?void 0:0,type:t.type,mission:this.active.title}:null}getMarked(){if(!this.active||this.state!=="active")return null;const t=this.active.steps[this.step];return t?{x:t.x??this.marker.position.x,z:t.z??this.marker.position.z}:null}startMission(t,e=this.index){if(this.state==="active")return!1;if(this.index=Rt(e,0,this.missions.length-1),this.active=this.missions[this.index],this.step=0,this.kills=0,this.state="active",this.ended=!1,t.showMissionBanner(this.active.title,this.active.sub),t.notify(`Nova missão: ${this.active.title}`,"gold"),this.active.intro){const i=this.active.intro.map(n=>{const[s,r]=n.includes(":")?[n.split(":")[0],n.slice(n.indexOf(":")+1).trim()]:["",n];return{name:s,text:r,duration:4200}});t.queueDialogue(null,i)}return this.active.wanted&&t.police.crime(this.active.wanted,t.player),this.beginStep(t),!0}beginStep(t){const e=this.active.steps[this.step];if(!e)return this.complete(t);if(this.stepTimer=0,this.talked=!1,this.marker.visible=e.x!=null,e.x!=null){const i=ut(e.x,e.z);this.marker.position.set(e.x,i,e.z)}if(this.enemies.forEach(i=>i.dispose()),this.enemies.length=0,this.checkpoints.forEach(i=>this.scene.remove(i.mesh)),this.checkpoints.length=0,this.checkpointIndex=0,e.type==="eliminate"){for(let i=0;i<e.count;i++){const n=St(0,Math.PI*2),s=St(4,e.r||14),r=e.x+Math.cos(n)*s,o=e.z+Math.sin(n)*s,l=new kg(this.scene,this.world,r,o,{health:60+this.index*6,armed:this.index>=2});this.enemies.push(l)}this.kills=0,t.notify(`${e.count} inimigos na área.`,"bad")}if(e.type==="deliver"){const i=t.player;this.missionVehicle=e.vehicle,!t.vehicles.filter(r=>r.type===e.vehicle||e.vehicle==="boat"&&r.kind==="boat").some(r=>pe(r.x,r.z,i.x,i.z)<90)&&e.vehicle&&!["boat","jet"].includes(e.vehicle)&&t.spawnVehicleNear(e.vehicle,i.x+12,i.z+8)}e.type==="interact"&&e.action,e.type==="escape"&&(this.startedWanted=t.police.wanted),e.type==="talk"&&(this.sayNext=!0,t.queueDialogue(e.name,e.lines,()=>this.onDialogueComplete(t),!1),this.stepTimer=-1)}onDialogueComplete(t){const e=this.active?.steps[this.step];e&&e.type==="talk"&&!this.talked&&(this.talked=!0,e.ending&&(this.ending=!0,t.onCampaignEnd(this.active)),this.advance(t))}advance(t){if(this.state==="active")if(this.step++,this.step>=this.active.steps.length)this.complete(t);else{const e=this.active.steps[this.step];e.label&&t.notify(e.label,"gold"),this.beginStep(t)}}complete(t){const e=this.active;this.state="done",this.marker.visible=!1,this.enemies.forEach(n=>n.dispose()),this.enemies.length=0,this.checkpoints.forEach(n=>this.scene.remove(n.mesh)),this.checkpoints.length=0;const i=e.reward||1e3;t.addMoney(i,`missão ${e.title}`),t.showMissionBanner("MISSÃO CONCLUÍDA",e.title),t.notify(`Recompensa: $${i.toLocaleString("pt-BR")}`,"gold"),It.sfx("success"),t.player.profile.fitness=Rt(t.player.profile.fitness+1,0,100),this.index++,this.active=null,this.missionVehicle=null,this.index>=this.missions.length&&(this.index=this.missions.length),t.onMissionCompleted?.(e)}fail(t,e="Missão falhou"){this.state==="active"&&(this.state="idle",this.marker.visible=!1,t.notify(e,"bad"),this.enemies.forEach(i=>i.dispose()),this.enemies.length=0,this.active=null,t.onMissionFailed?.())}onKill(t,e){if(this.state!=="active")return;if(this.active.steps[this.step]?.type==="eliminate"){this.kills++;const n=this.enemies.filter(s=>!s.dead).length;n===0?(e.notify("Área limpa.","gold"),this.advance(e)):e.notify(`Restam ${n} inimigos.`,"bad")}}onInteract(t){if(this.state!=="active")return!1;const e=this.active.steps[this.step];if(!e)return!1;const i=t.player;if(e.type==="interact"&&pe(i.x,i.z,e.x,e.z)<(e.r||5)){if(e.action==="gamble"){if(t.money<500)return t.notify("Você precisa de $500 para apostar.","bad"),!0;t.addMoney(-500,"aposta");const s=1200+Math.floor(Math.random()*900);setTimeout(()=>{t.addMoney(s,"prêmio do cassino"),t.notify(`Você ganhou $${s.toLocaleString("pt-BR")}!`,"gold"),t.notify("O crupiê está observando você.","bad")},900)}return this.advance(t),!0}return!1}update(t,e){if(this.markerPulse+=t,this.marker.visible){const s=Math.sin(this.markerPulse*3);this.markerRing.scale.setScalar(1+s*.08),this.markerRing.material.opacity=.55+s*.2,this.markerInner.rotation.z+=t*.7,this.markerBeam.material.opacity=.12+s*.05}if(this.state!=="active"){const s=this.missions[this.index];if(s&&!this.ended){const r=s.steps[0];r?.x!=null&&(this.marker.visible=!0,this.marker.position.set(r.x,ut(r.x,r.z),r.z))}return}for(const s of this.enemies)s.update(t,e);for(let s=this.enemies.length-1;s>=0;s--)this.enemies[s].dead&&this.enemies[s].deadTimer>9&&(this.enemies[s].dispose(),this.enemies.splice(s,1));const i=this.active.steps[this.step];if(!i)return;const n=e.player;switch(this.stepTimer+=t,i.type){case"goto":{pe(n.x,n.z,i.x,i.z)<(i.r||6)&&(It.sfx("ui"),this.advance(e));break}case"talk":break;case"eliminate":break;case"interact":{this.marker.visible=!0;break}case"deliver":{const s=n.vehicle,r=s&&pe(s.x,s.z,i.x,i.z)<(i.r||10);s&&!r&&i.x!=null&&(this.marker.visible=!0),r&&(!i.vehicle||s.type===i.vehicle||i.vehicle==="boat"&&s.kind==="boat"||i.vehicle==="truck"&&s.type==="truck")&&this.advance(e);break}case"escape":{const s=e.police.wanted;this.startedWanted===0&&s===0&&this.stepTimer>2&&(e.police.crime(i.stars||2,n),this.startedWanted=i.stars||2),s===0&&this.stepTimer>3&&(e.notify("Você despistou a polícia.","gold"),this.advance(e));break}case"race":{if(i.checkpoints){if(!this.checkpoints.length)for(const r of i.checkpoints){const o=new st(new Qn(3,4.2,24),new Ie({color:16106818,transparent:!0,opacity:.7,side:Be,depthWrite:!1,toneMapped:!1}));o.rotation.x=-Math.PI/2,o.position.set(r.x,ut(r.x,r.z)+.3,r.z),this.scene.add(o),this.checkpoints.push({mesh:o,x:r.x,z:r.z})}const s=this.checkpoints[this.checkpointIndex];s&&pe(n.x,n.z,s.x,s.z)<6&&(this.checkpointIndex++,this.checkpointIndex>=this.checkpoints.length?this.advance(e):this.marker.position.set(s.x,ut(s.x,s.z),s.z))}break}}if(["goto","deliver","interact","escape"].includes(i.type)&&i.x!=null)this.marker.visible=!0,this.marker.position.set(i.x,ut(i.x,i.z),i.z);else if(i.type==="eliminate"){const s=this.enemies.filter(r=>!r.dead);s.length?(this.marker.visible=!0,this.marker.position.set(s[0].x,0,s[0].z)):this.marker.visible=!1}else if(i.type==="race"&&this.checkpoints[this.checkpointIndex]){const s=this.checkpoints[this.checkpointIndex];this.marker.visible=!0,this.marker.position.set(s.x,ut(s.x,s.z),s.z)}}startNext(t){return this.index>=this.missions.length?(t.notify("Campanha concluída. Continue explorando Leonora!","gold"),!1):this.startMission(t,this.index)}dispose(){this.scene.remove(this.marker),this.enemies.forEach(t=>t.dispose()),this.checkpoints.forEach(t=>this.scene.remove(t.mesh))}}const Ft=a=>document.getElementById(a);class Vg{constructor(t){this.game=t,this.el={loading:Ft("loading"),loadFill:Ft("load-fill"),loadNote:Ft("load-note"),menu:Ft("menu"),hud:Ft("hud"),minimap:Ft("minimap"),bigmap:Ft("bigmap"),region:Ft("region-tag"),clock:Ft("clock-time"),day:Ft("clock-day"),money:Ft("money"),bank:Ft("bank-line"),wanted:Ft("wanted"),objective:Ft("objective"),objText:document.querySelector("#objective .obj-text"),objDist:document.querySelector("#objective .obj-dist"),banner:Ft("mission-banner"),mbTitle:document.querySelector(".mb-title"),mbSub:document.querySelector(".mb-sub"),prompt:Ft("prompt"),promptTxt:document.querySelector("#prompt .txt"),notif:Ft("notif-stack"),vehicleHud:Ft("vehicle-hud"),speed:Ft("speed-num"),gear:Ft("gear-text"),fuel:Ft("fuel-fill"),vehName:Ft("veh-name"),dialogue:Ft("dialogue"),dlgName:Ft("dlg-name"),dlgText:Ft("dlg-text"),dlgChoices:Ft("dlg-choices"),dlgPortrait:Ft("dlg-portrait"),phone:Ft("phone"),phoneHome:Ft("phone-home"),phoneContent:Ft("phone-content"),phoneClock:Ft("phone-clock"),pwTime:Ft("pw-time"),mapModal:Ft("map-modal"),pause:Ft("pausemenu"),settings:Ft("settings-modal"),credits:Ft("credits-modal"),arrest:Ft("arrest"),arrestSub:Ft("arrest-sub"),arrestFine:Ft("arrest-fine"),touch:Ft("touch-ui"),crosshair:Ft("crosshair"),letterbox:Ft("letterbox"),hint:Ft("hint"),bars:{health:Ft("bar-health"),stamina:Ft("bar-stamina"),hunger:Ft("bar-hunger"),thirst:Ft("bar-thirst")},menuVersion:Ft("menu-version")},this.minimapCtx=this.el.minimap.getContext("2d"),this.bigmapCtx=this.el.bigmap.getContext("2d"),this.t=0,this.mapTimer=0,this.bannerTimer=0,this.scriptQueue=[],this.scriptTimer=0,this.scriptOnDone=null,this.scriptsActive=!1,this.dialogueOpen=!1,this.phoneOpen=!1,this.lastNotif=new Map,this.wantedEls=[];for(let e=0;e<6;e++){const i=document.createElement("span");i.className="star",i.textContent="★",this.el.wanted.appendChild(i),this.wantedEls.push(i)}this.setupInput(),this._buildServiceModal(),this.fpsSamples=[],this.fps=60}setupInput(){const t=(r,o)=>{const l=Ft(r);l&&l.addEventListener("click",()=>{It.sfx("ui"),o()})};t("btn-play",()=>this.game.startNewGame()),t("btn-continue",()=>this.game.continueGame()),t("btn-settings",()=>this.openSettings()),t("btn-credits",()=>this.el.credits.classList.remove("hidden")),t("credits-close",()=>this.el.credits.classList.add("hidden")),t("btn-resume",()=>this.game.resume()),t("btn-save",()=>this.game.save()),t("btn-pause-settings",()=>this.openSettings()),t("btn-quit",()=>this.game.quitToMenu()),t("settings-close",()=>this.game.closeSettings()),t("map-close",()=>{this.el.mapModal.classList.add("hidden"),this.game.resume()}),t("phone-close-btn",()=>this.closePhone()),document.querySelectorAll("#quality-seg button").forEach(r=>{r.addEventListener("click",()=>{document.querySelectorAll("#quality-seg button").forEach(o=>o.classList.remove("on")),r.classList.add("on"),this.game.setQuality(r.dataset.q)})});const e=Ft("vol-range");e&&e.addEventListener("input",()=>{It.setVolume(e.value/100)});const i=Ft("sens-range");i&&i.addEventListener("input",()=>{this.game.input.sensitivity=i.value/100});const n=Ft("hints-toggle");n&&n.addEventListener("click",()=>{const r=!n.classList.contains("on");n.classList.toggle("on",r),n.textContent=r?"SIM":"NÃO",this.el.hint.style.display=r?"":"none"});const s=Ft("shadows-toggle");s&&s.addEventListener("click",()=>{const r=!s.classList.contains("on");s.classList.toggle("on",r),s.textContent=r?"SIM":"NÃO",this.game.toggleShadows(r)}),document.querySelectorAll(".app").forEach(r=>{r.addEventListener("click",()=>this.openApp(r.dataset.app))}),window.addEventListener("keydown",r=>{this.dialogueOpen&&(r.code==="Enter"||r.code==="Space")&&this.scriptsActive&&(r.preventDefault(),this.advanceScript())})}_buildServiceModal(){const t=document.createElement("div");t.id="service-modal",t.className="overlay hidden",t.innerHTML='<div class="service-card"><div class="map-head"><b id="svc-title">SERVIÇO</b><span id="svc-sub"></span><button id="svc-close" class="x">✕</button></div><div id="svc-body"></div><div class="svc-money" id="svc-money">$ 0</div></div>',document.body.appendChild(t);const e=document.createElement("style");e.textContent=`#service-modal{background:rgba(3,6,12,.78);z-index:61}
    .service-card{width:min(520px,92vw);max-height:88vh;overflow:auto;background:var(--panel-2);border:1px solid rgba(94,231,223,.2);border-radius:10px;padding:18px}
    .svc-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 12px;border-bottom:1px solid rgba(255,255,255,.06);font-size:12.5px;color:#d5e6ea}
    .svc-item small{display:block;color:#7f97a2;font-size:10.5px;margin-top:2px}
    .svc-item button{background:rgba(94,231,223,.14);border:1px solid rgba(94,231,223,.4);color:#bff7f2;padding:7px 12px;border-radius:4px;font-size:11px}
    .svc-item button:disabled{opacity:.35}
    .svc-item button:hover:not(:disabled){background:rgba(94,231,223,.28)}
    .svc-money{margin-top:12px;text-align:right;color:#b9ffcf;font-weight:700;font-size:14px}`,document.head.appendChild(e),Ft("svc-close").addEventListener("click",()=>this.closeService())}openService(t,e,i,n){this.serviceGame=n,Ft("svc-title").textContent=t,Ft("svc-sub").textContent=e||"";const s=Ft("svc-body");s.innerHTML="";const r=()=>{s.innerHTML="",Ft("svc-money").textContent=`Dinheiro: ${Ze(this.game.money)} · Banco: ${Ze(this.game.bank)}`;for(const o of i){const l=document.createElement("div");l.className="svc-item";const c=document.createElement("div");c.innerHTML=`${o.name}${o.desc?`<small>${o.desc}</small>`:""}`;const h=document.createElement("button");h.textContent=o.price!=null?Ze(o.price):o.action||"Usar",h.disabled=o.disabled||o.price!=null&&this.game.money<o.price,h.addEventListener("click",()=>{It.sfx("ui"),o.onSelect?.(),r()}),l.append(c,h),s.appendChild(l)}};this.serviceRefresh=r,r(),this.el.service=Ft("service-modal"),this.el.service.classList.remove("hidden"),this.pauseGame(!0)}closeService(){this.el.service?.classList.add("hidden"),this.pauseGame(!1)}pauseGame(t){this.game.paused=t,this.game.input.enabled=!t,t&&this.game.input.exitLock()}setPrompt(t,e="E"){if(!t){this.el.prompt.classList.add("hidden");return}this.el.prompt.classList.remove("hidden"),this.el.prompt.querySelector(".key").textContent=e,this.el.promptTxt.textContent=t}notify(t,e=""){const i=performance.now(),n=this.lastNotif.get(t)||0;if(i-n<1200)return;this.lastNotif.set(t,i);const s=document.createElement("div");for(s.className="notif "+e,s.textContent=t,this.el.notif.appendChild(s);this.el.notif.children.length>5;)this.el.notif.firstChild.remove();setTimeout(()=>{s.style.opacity="0",s.style.transition="opacity .4s",setTimeout(()=>s.remove(),420)},4200)}showMissionBanner(t,e){this.el.banner.classList.remove("hidden"),this.el.mbTitle.textContent=t,this.el.mbSub.textContent=e||"",this.bannerTimer=3.6,clearTimeout(this._bannerT),this._bannerT=setTimeout(()=>this.el.banner.classList.add("hidden"),3600)}showHUD(t){this.el.hud.classList.toggle("hidden",!t)}showMenu(t){this.el.menu.classList.toggle("hidden",!t)}setMenuContinue(t){const e=Ft("btn-continue");e&&(e.disabled=!t)}update(t,e){this.t+=t,this.mapTimer-=t,this.bannerTimer=Math.max(0,this.bannerTimer-t),this.updateScript(t);const i=e.player;if(!i)return;const n=i.profile;this.el.bars.health.style.transform=`scaleX(${n.health/100})`,this.el.bars.stamina.style.transform=`scaleX(${n.stamina/100})`,this.el.bars.hunger.style.transform=`scaleX(${n.hunger/100})`,this.el.bars.thirst.style.transform=`scaleX(${n.thirst/100})`;const s=e.timeOfDay,r=eh(s);this.el.clock.textContent=r,this.el.day.textContent=qm[e.day%7],this.el.pwTime.textContent=r,this.el.phoneClock.textContent=r,this.el.money.textContent=Ze(e.money),this.el.bank.textContent=`Banco: ${Ze(e.bank)}`,this.el.region.textContent=e.world.regionAt(i.x,i.z);for(let c=0;c<6;c++)this.wantedEls[c].classList.toggle("on",c<e.police.wanted),this.wantedEls[c].classList.toggle("flash",c<e.police.wanted&&c===e.police.wanted-1&&e.police.wanted>=4);this.el.wanted.classList.toggle("hidden",e.police.wanted===0);const o=e.missions.objective;if(o){this.el.objective.classList.remove("hidden"),this.el.objText.textContent=o.label;const c=Math.round(Math.hypot(o.x-i.x,o.z-i.z));this.el.objDist.textContent=`${o.mission} · ${c} m`}else{const c=e.missions.missions[e.missions.index];c&&e.missions.state!=="active"&&!e.missions.ended?(this.el.objective.classList.remove("hidden"),this.el.objText.textContent=`Próxima missão: ${c.title}`,this.el.objDist.textContent="Pressione E no marcador para começar"):this.el.objective.classList.add("hidden")}const l=i.vehicle;if(this.el.vehicleHud.classList.toggle("hidden",!l),l&&(this.el.speed.textContent=Math.round(Math.abs(l.speed)*3.6),this.el.gear.textContent=l.speed>.5?"D":l.speed<-.5?"R":"N",this.el.fuel.style.width=`${Math.max(0,l.fuel)*100}%`,this.el.vehName.textContent=l.name||l.type.toUpperCase()),this.el.crosshair.classList.toggle("hidden",!(i.aiming||i.hasWeaponEquipped&&!l)),this.mapTimer<=0){this.mapTimer=.12;const c=e.missions.getMarked()||{x:i.x+1e3,z:i.z+1e3};e.world.drawMap(this.minimapCtx,220,{x:i.x,z:i.z,heading:i.heading},c,!1),this.el.mapModal.classList.contains("hidden")||e.world.drawMap(this.bigmapCtx,900,{x:i.x,z:i.z,heading:i.heading},c,!0)}e.currentPrompt?this.setPrompt(e.currentPrompt.text,e.currentPrompt.key||"E"):this.setPrompt(null)}openMap(){this.el.mapModal.classList.remove("hidden");const t=this.game.player,e=this.game.missions.getMarked()||{x:t.x,z:t.z};this.game.world.drawMap(this.bigmapCtx,900,{x:t.x,z:t.z,heading:t.heading},e,!0),this.pauseGame(!0)}closeMap(){this.el.mapModal.classList.contains("hidden")||(this.el.mapModal.classList.add("hidden"),this.pauseGame(!1))}showDialogue(t,e,i=[],n){this.dialogueOpen=!0,this.el.dialogue.classList.remove("hidden"),this.el.dlgName.textContent=t||"—",this.el.dlgText.textContent=e,this.el.dlgPortrait.textContent=n||(t?t[0]:"?"),this.el.dlgChoices.innerHTML="";for(const s of i){const r=document.createElement("button");r.textContent=s.text,r.addEventListener("click",()=>{It.sfx("ui"),s.cb?s.cb():this.hideDialogue()}),this.el.dlgChoices.appendChild(r)}if(this.scriptQueue.length&&this.scriptsActive){const s=document.createElement("button");s.textContent="▸ continuar",s.addEventListener("click",()=>this.advanceScript()),this.el.dlgChoices.appendChild(s)}}hideDialogue(){this.dialogueOpen=!1,this.el.dialogue.classList.add("hidden")}queueScripted(t,e,i=!0){this.scriptQueue=t.map(n=>typeof n=="string"?{name:"",text:n,duration:3800}:n),this.scriptOnDone=e,this.scriptsActive=!0,this.scriptAuto=i,this.scriptTimer=0,this._nextScript()}_nextScript(){if(!this.scriptQueue.length){this.scriptsActive=!1,this.hideDialogue();const i=this.scriptOnDone;this.scriptOnDone=null,i?.();return}const t=this.scriptQueue.shift();this.scriptTimer=this.scriptAuto?(t.duration||3800)/1e3:9999,this.el.dialogue.classList.remove("hidden"),this.dialogueOpen=!0,this.el.dlgName.textContent=t.name||"—",this.el.dlgText.textContent=t.text,this.el.dlgPortrait.textContent=(t.name||"?")[0],this.el.dlgChoices.innerHTML="";const e=document.createElement("button");e.textContent="continuar ▸",e.addEventListener("click",()=>this.advanceScript()),this.el.dlgChoices.appendChild(e)}advanceScript(){this.scriptsActive&&this._nextScript()}updateScript(t){this.scriptsActive&&(this.el.dialogue.classList.contains("hidden")||this.scriptAuto&&(this.scriptTimer-=t,this.scriptTimer<=0&&this.advanceScript()))}togglePhone(){this.phoneOpen?this.closePhone():this.openPhone()}openPhone(){this.phoneOpen=!0,this.el.phone.classList.remove("hidden"),this.el.phoneHome.classList.remove("hidden"),this.el.phoneContent.classList.add("hidden"),this.pauseGame(!0),this.game.input.exitLock(),It.sfx("ui")}closePhone(){this.phoneOpen=!1,this.el.phone.classList.add("hidden"),this.el.phoneContent.classList.add("hidden"),this.el.phoneHome.classList.remove("hidden"),this.pauseGame(!1)}openApp(t){const e=this.el.phoneContent;this.el.phoneHome.classList.add("hidden"),e.classList.remove("hidden"),e.innerHTML="";const i=s=>{const r=document.createElement("div");r.className="p-head",r.innerHTML=`<button class="p-back">←</button><b>${s}</b>`,r.querySelector(".p-back").addEventListener("click",()=>{this.el.phoneHome.classList.remove("hidden"),e.classList.add("hidden")}),e.appendChild(r)},n=this.game;switch(t){case"map":{i("Mapa");const s=document.createElement("canvas");s.width=512,s.height=512,s.id="phone-map-canvas",e.appendChild(s);const r=n.player;n.world.drawMap(s.getContext("2d"),512,{x:r.x,z:r.z,heading:r.heading},n.missions.getMarked()||{x:r.x,z:r.z},!0);const o=document.createElement("div");o.className="p-card",o.innerHTML=`<div class="t">${n.world.regionAt(r.x,r.z)}</div><div class="m">${Math.round(r.x)}, ${Math.round(r.z)} · ${Ze(n.money)}</div>`,e.appendChild(o);const l=document.createElement("button");l.className="p-btn",l.textContent="Abrir mapa grande",l.addEventListener("click",()=>{this.closePhone(),this.openMap()}),e.appendChild(l);break}case"messages":{i("Mensagens");const s=n.messages;s.length||(e.innerHTML+='<div class="p-muted">Nenhuma mensagem ainda. Converse com NPCs e complete missões.</div>');for(const o of s){const l=document.createElement("div");l.className="p-card"+(o.unread?" unread":""),l.innerHTML=`<div class="t">${o.from}</div><div class="m">${o.text}</div>`,l.addEventListener("click",()=>{o.unread=!1,l.classList.remove("unread")}),e.appendChild(l)}const r=document.createElement("button");r.className="p-btn ghost",r.textContent="Mandar mensagem para Ayla",r.addEventListener("click",()=>{n.addMessage("AYLA",n.randomAylaLine()),this.openApp("messages")}),e.appendChild(r);break}case"social":{i("LeoGram");for(const s of n.social){const r=document.createElement("div");r.className="feed-post",r.innerHTML=`<div class="feed-top"><div class="feed-av"></div><b>@${s.user}</b></div><div class="feed-img">${s.tag}</div><div class="p-muted" style="margin-top:5px">${s.text}</div>`,e.appendChild(r)}break}case"bank":{i("Banco Leonora");const s=document.createElement("div");s.className="p-card",s.innerHTML=`<div class="p-muted">Saldo em conta</div><div class="balance-big">${Ze(n.bank)}</div><div class="p-muted">Carteira: ${Ze(n.money)}</div>`,e.appendChild(s);const r=document.createElement("button");r.className="p-btn",r.textContent="Depositar $1.000",r.addEventListener("click",()=>{if(n.money<1e3){n.notify("Dinheiro insuficiente.","bad");return}n.money-=1e3,n.bank+=1e3,n.addMessage("BANCO LEONORA","Depósito de $1.000 confirmado."),this.openApp("bank")}),e.appendChild(r);const o=document.createElement("button");o.className="p-btn ghost",o.style.marginLeft="8px",o.textContent="Sacar $1.000",o.addEventListener("click",()=>{if(n.bank<1e3){n.notify("Saldo insuficiente.","bad");return}n.bank-=1e3,n.money+=1e3,this.openApp("bank")}),e.appendChild(o);break}case"contacts":{i("Contatos");const s=[{name:"AYLA",note:"Parceira. Sempre com um plano."},{name:"TURCO",note:"Oficina Turbo Norte. Paga bem."},{name:"MARINA",note:"Aluga barcos nas Keys."},...n.npcs.list.slice(0,6).map(r=>({name:r.name,note:`${r.job} · ${r.personality}`}))];for(const r of s){const o=document.createElement("div");o.className="p-card",o.innerHTML=`<div class="t">${r.name}</div><div class="m">${r.note}</div>`,e.appendChild(o)}break}case"settings":{i("Ajustes");const s=document.createElement("div");s.className="p-card",s.innerHTML=`<div class="t">Qualidade: ${n.quality.toUpperCase()}</div><div class="m">Use o menu de pausa para gráficos, áudio e sensibilidade.</div>`,e.appendChild(s);const r=document.createElement("button");r.className="p-btn",r.textContent="Abrir configurações",r.addEventListener("click",()=>{this.closePhone(),this.openSettings()}),e.appendChild(r);break}case"camera":{i("Câmera");const s=document.createElement("canvas");s.width=320,s.height=180,s.style.width="100%",s.style.borderRadius="10px",e.appendChild(s);try{const o=n.engine.renderer.domElement;s.getContext("2d").drawImage(o,0,0,320,180)}catch{}const r=document.createElement("button");r.className="p-btn",r.textContent="Tirar foto",r.addEventListener("click",()=>{try{const o=n.engine.renderer.domElement,l=document.createElement("canvas");l.width=320,l.height=180,l.getContext("2d").drawImage(o,0,0,320,180),n.photos.push(l.toDataURL("image/jpeg",.7)),n.notify("Foto salva na galeria.","gold"),It.sfx("click")}catch{n.notify("Não foi possível tirar a foto.","bad")}}),e.appendChild(r);for(const o of n.photos.slice(-4)){const l=document.createElement("img");l.src=o,l.style.cssText="width:48%;border-radius:6px;margin:6px 1%;border:1px solid rgba(255,255,255,.1)",e.appendChild(l)}break}case"music":{i("Rádio"),["RÁDIO MARÉ — SYNTHWAVE","CALOR 102 — LATINA","NOITE FM — CHILL"].forEach((o,l)=>{const c=document.createElement("div");c.className="music-station"+(It.musicOn&&It.station===l?" active":""),c.innerHTML=`<span>${o}</span><button class="p-btn">${It.musicOn&&It.station===l?"Tocando":"Ouvir"}</button>`,c.querySelector("button").addEventListener("click",()=>{It.setStation(l),It.musicOn||It.toggleMusic(!0),this.openApp("music")}),e.appendChild(c)});const r=document.createElement("button");r.className="p-btn ghost",r.textContent=It.musicOn?"Desligar rádio":"Ligar rádio",r.addEventListener("click",()=>{It.toggleMusic(),this.openApp("music")}),e.appendChild(r);break}case"help":{i("Controles"),e.innerHTML+=`<div class="p-card"><div class="t">Teclado</div><div class="m">WASD mover · Shift correr · Espaço pular · E interagir · F entrar/sair · Tab celular · M mapa · 2 trocar personagem · Clique socar/atirar · Botão direito mirar · R câmera do veículo · H buzina · L faróis · G freio de mão · X recarregar · Esc pausa</div></div>
        <div class="p-card"><div class="t">Celular / Android</div><div class="m">Joystick esquerdo · arraste a tela para câmera · botões à direita para correr, pular, atacar, entrar em veículo, trocar personagem, mapa e celular.</div></div>`;break}default:i("Leonora OS"),e.innerHTML+='<div class="p-muted">Aplicativo indisponível.</div>'}}openSettings(){this.el.settings.classList.remove("hidden"),this.el.credits.classList.add("hidden"),this.pauseGame(!0)}showArrest(t,e){this.el.arrest.classList.remove("hidden"),this.el.arrestSub.textContent=t,this.el.arrestFine.textContent=e?`Multa: ${Ze(e)}`:""}hideArrest(){this.el.arrest.classList.add("hidden")}hideLoading(){this.el.loading.classList.add("hidden")}setLoading(t,e){this.el.loadFill.style.width=`${t}%`,e&&(this.el.loadNote.textContent=e)}showEnding(){const t=document.createElement("div");t.className="overlay",t.style.cssText="background:rgba(3,6,12,.92);z-index:75;flex-direction:column;text-align:center;padding:30px",t.innerHTML=`<div style="max-width:640px">
      <div style="color:var(--gold);letter-spacing:.4em;font-size:11px">FIM DA CAMPANHA</div>
      <h1 style="font-size:clamp(28px,6vw,64px);letter-spacing:.06em;margin:14px 0">VIDA CRIMINAL<span style="display:block;color:transparent;-webkit-text-stroke:1px var(--pink)">LEONORA</span></h1>
      <p style="color:#a9c1cb;line-height:1.6;font-size:13px">Diego e Ayla sobreviveram à guerra pelo porto. A cidade continua viva, com novos problemas e novas oportunidades.<br><br>O mundo aberto permanece liberado: missões secundárias, propriedades, corridas, pesca e exploração.</p>
      <button class="btn primary" style="margin:18px auto 0;text-align:center" id="end-continue">Continuar jogando</button>
    </div>`,document.body.appendChild(t),t.querySelector("#end-continue").addEventListener("click",()=>{t.remove(),this.pauseGame(!1)}),this.pauseGame(!0)}updateFPS(t){this.fpsSamples.push(1/Math.max(1e-4,t)),this.fpsSamples.length>30&&this.fpsSamples.shift(),this.fps=this.fpsSamples.reduce((e,i)=>e+i,0)/this.fpsSamples.length}}const ha="leonora-save-v1",Wg=["clear","clear","cloudy","cloudy","rain","storm","fog"],dc={clear:{cloud:.18,rain:0,fog:1},cloudy:{cloud:.62,rain:0,fog:.9},rain:{cloud:.86,rain:.55,fog:.72},storm:{cloud:.96,rain:1,fog:.55},fog:{cloud:.5,rain:.05,fog:.34}},uc=[{name:"Visual Cinza Chumbo",shirt:3884370,pants:2435634,shoes:1316892,accent:6219743},{name:"Camisa Coral",shirt:11749956,pants:2894902,shoes:14210248,accent:16762977},{name:"Verde Palmeira",shirt:4160090,pants:3159596,shoes:2237983,accent:14215344},{name:"Rosa Vice",shirt:14178954,pants:2761778,shoes:15788248,accent:6219743},{name:"Areia e Azul",shirt:14735040,pants:3559530,shoes:3813414,accent:5548287},{name:"Roxo Meia-Noite",shirt:6965914,pants:1973800,shoes:1184278,accent:16736143}];class Xg{constructor(){this.started=!1,this.paused=!1,this.talking=!1,this.quality=qg(),this.money=2450,this.bank=1200,this.day=1,this.timeOfDay=18.4,this.elapsed=0,this.envTimer=0,this.menuAngle=0,this.messages=[],this.social=[],this.photos=[],this.explored=new Set,this.vehicles=[],this.trafficVehicles=[],this.tracers=[],this.blood=[],this.race=null,this.awaitingArrest=!1,this.respawning=!1,this.ended=!1,this.currentPrompt=null,this.weather={type:"clear",cloud:.28,rain:0,fog:1,target:{...dc.clear},timer:110+Math.random()*80},this.engine=new Vm(document.getElementById("scene-container")),this.engine.setQuality(this.quality),this.ui=new Vg(this),this.input=new $m(this.engine.renderer.domElement),this.input.sensitivity=1,this.world=new yg(this.engine.scene,this.engine),this.world.quality=this.quality,this.seedMessages(),this.seedSocial(),this.bindInput(),this.bindMobile(),this.boot()}async boot(){const t=this.quality!=="high"&&this.quality!=="ultra";this.ui.setLoading(2,"Ligando os motores…"),await this.world.build((e,i)=>this.ui.setLoading(e,i)),this.ui.setLoading(94,"Acordando Leonora…"),this.player=new Sg(this.engine.scene,this.world),this.npcs=new Dg(this.engine.scene,this.world),this.animals=new Ug(this.engine.scene,this.world),this.police=new zg(this.engine.scene,this.world),this.missions=new Hg(this.engine.scene,this.world),this.npcs.setQuality(this.quality),this.animals.setQuality(this.quality),this.npcs.populate(this.player,t?10:20),this.animals.populate(this.player,t?12:22),this.resetVehicles(),this.assignTraffic(),this.applyQualityButtons(),this.ui.setLoading(100,"Leonora está viva."),await new Promise(e=>setTimeout(e,420)),this.ui.hideLoading(),this.ui.showMenu(!0),this.ui.setMenuContinue(!!localStorage.getItem(ha)),this.last=performance.now(),requestAnimationFrame(e=>this.loop(e))}bindInput(){const t=this.input;t.on("pause",()=>this.togglePause()),t.on("phone",()=>this.togglePhone()),t.on("map",()=>this.toggleMap()),t.on("switch",()=>this.switchCharacter()),t.on("interact",()=>this.onInteract()),t.on("enter",()=>this.enterVehicle()),t.on("attackDown",()=>this.attack()),t.on("attack",()=>this.attack()),t.on("reload",()=>this.player?.reload(this)),t.on("camera",()=>this.cycleCamera()),t.on("horn",()=>this.horn()),t.on("lights",()=>this.toggleLights()),t.on("weapon",()=>this.toggleWeapon()),t.on("confirm",()=>{this.awaitingArrest&&this.finishArrest()}),t.on("cameraWheel",e=>{this.player&&(this.player.camPitch=Rt(this.player.camPitch+Math.sign(e)*.06,-.02,1.1))})}bindMobile(){if(!(window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window))return;this.isTouch=!0,this.ui.el.touch.classList.remove("hidden"),this.input.bindActionButtons();const e=document.getElementById("phone-btn");e&&e.addEventListener("click",()=>this.togglePhone())}applyQualityButtons(){document.querySelectorAll("#quality-seg button").forEach(t=>{t.classList.toggle("on",t.dataset.q===this.quality)})}startNewGame(){this.player&&(It.init(),It.setVolume(Number(document.querySelector("#vol-range")?.value??65)/100),It.toggleMusic(!0),this.started=!0,this.paused=!1,this.talking=!1,this.ended=!1,this.money=2450,this.bank=1200,this.day=1,this.timeOfDay=18.4,this.explored.clear(),this.race=null,this.photos=[],this.seedMessages(),this.seedSocial(),this.player.resetProfiles(),this.player.active=0,this.player.applyProfiles(),this.player.hasWeaponEquipped=!1,this.player.dead=!1,this.player.vehicle=null,this.player.x=this.world.spawn.x,this.player.z=this.world.spawn.z,this.player.y=ut(this.player.x,this.player.z),this.player.heading=this.world.spawn.rot,this.player._camInit=!1,this.player._lookInit=!1,this.player.camYaw=this.player.heading+Math.PI,this.player.camPitch=.24,this.player.char.root.position.set(this.player.x,this.player.y,this.player.z),this.player.char.root.rotation.set(0,this.player.heading,0),this.police.wanted=0,this.police.heat=0,this.police.clearWanted(),this.police.clearPatrols(),this.missions.index=0,this.missions.state="idle",this.missions.active=null,this.missions.ended=!1,this.missions.marker.visible=!1,this.npcs.dismiss(),this.npcs.populate(this.player,this.quality==="low"?10:20),this.animals.dismiss(),this.animals.populate(this.player,this.quality==="low"?12:22),this.resetVehicles(),this.assignTraffic(),this.ui.closePhone?.(),this.ui.el.pause.classList.add("hidden"),this.ui.el.settings.classList.add("hidden"),this.ui.el.mapModal.classList.add("hidden"),this.ui.showMenu(!1),this.ui.showHUD(!0),this.ui.setPrompt(null),this.input.enabled=!0,this.input.clearKeys(),this.input.requestLock(),this.envTimer=0,this.notify("Bem-vindo a Leonora. Explore, dirija e sobreviva.","gold"),this.notify("Tab abre o celular · M abre o mapa · F entra em veículos",""),setTimeout(()=>{this.started&&!this.paused&&!this.talking&&this.missions.state!=="active"&&this.missions.startNext(this)},1100))}continueGame(){if(!this.player)return;const t=localStorage.getItem(ha);if(!t){this.notify("Nenhum progresso salvo.","bad");return}let e;try{e=JSON.parse(t)}catch{this.notify("O arquivo de save está corrompido.","bad");return}if(It.init(),It.setVolume(Number(document.querySelector("#vol-range")?.value??65)/100),It.toggleMusic(!0),this.started=!0,this.paused=!1,this.talking=!1,this.money=e.money??2450,this.bank=e.bank??0,this.day=e.day??1,this.timeOfDay=e.timeOfDay??18.4,this.explored=new Set(e.explored||[]),this.messages=e.messages||this.messages,e.profiles)for(let n=0;n<2;n++)e.profiles[n]&&(Object.assign(this.player.profiles[n],e.profiles[n]),this.player.profiles[n].inventory={...this.player.profiles[n].inventory,...e.profiles[n].inventory||{}},this.player.profiles[n].clothes={...this.player.profiles[n].clothes,...e.profiles[n].clothes||{}});this.player.active=e.activeProfile??0,this.player.dead=!1,this.player.vehicle=null,this.player.applyProfiles();const i=e.position||this.world.spawn;this.player.x=i.x,this.player.z=i.z,this.player.y=ut(i.x,i.z),this.player.heading=i.heading??0,this.player.camYaw=this.player.heading+Math.PI,this.player._camInit=!1,this.player._lookInit=!1,this.player.char.root.position.set(this.player.x,this.player.y,this.player.z),this.player.char.root.rotation.set(0,this.player.heading,0),e.quality&&hn[e.quality]&&this.setQuality(e.quality,!0),this.police.wanted=0,this.police.clearWanted(),this.police.clearPatrols(),this.missions.index=Rt(e.missionsIndex??0,0,this.missions.missions.length),this.missions.state="idle",this.missions.active=null,this.missions.marker.visible=!1,this.ui.showMenu(!1),this.ui.showHUD(!0),this.input.enabled=!0,this.input.clearKeys(),this.input.requestLock(),this.envTimer=0,this.notify(`Progresso carregado. ${eh(this.timeOfDay)} em Leonora.`,"gold")}save(t=!1){if(!this.player)return;const e={version:1,money:this.money,bank:this.bank,day:this.day,timeOfDay:this.timeOfDay,quality:this.quality,missionsIndex:this.missions.index,activeProfile:this.player.active,profiles:this.player.profiles,explored:[...this.explored],messages:this.messages.slice(-24),position:{x:this.player.x,z:this.player.z,heading:this.player.heading},savedAt:Date.now()};try{localStorage.setItem(ha,JSON.stringify(e)),this.ui.setMenuContinue(!0),t||(this.notify("Progresso salvo.","gold"),It.sfx("success"))}catch{this.notify("Não foi possível salvar (armazenamento cheio).","bad")}}quitToMenu(){this.started=!1,this.paused=!1,this.talking=!1,this.input.enabled=!1,this.input.exitLock(),It.stopEngine(),It.setSiren(0),this.ui.showHUD(!1),this.ui.el.pause.classList.add("hidden"),this.ui.el.settings.classList.add("hidden"),this.ui.el.mapModal.classList.add("hidden"),this.ui.closePhone?.(),this.ui.showMenu(!0),this.ui.setMenuContinue(!!localStorage.getItem(ha))}resume(){this.paused=!1,this.ui.el.pause.classList.add("hidden"),this.ui.el.settings.classList.add("hidden"),this.ui.dialogueOpen||(this.input.enabled=!0),this.input.requestLock()}closeSettings(){this.ui.el.settings.classList.add("hidden"),this.started&&this.resume()}togglePause(){if(this.started){if(!this.ui.el.settings.classList.contains("hidden")){this.closeSettings();return}if(!this.ui.el.mapModal.classList.contains("hidden")){this.ui.closeMap();return}if(this.ui.phoneOpen){this.ui.closePhone();return}if(this.paused){this.resume();return}this.ui.el.pause.classList.remove("hidden"),this.ui.pauseGame(!0),this.input.exitLock()}}togglePhone(){this.started&&(this.ui.phoneOpen?this.ui.closePhone():(this.ui.el.pause.classList.add("hidden"),this.ui.openPhone()))}toggleMap(){this.started&&(this.ui.el.mapModal.classList.contains("hidden")?this.ui.openMap():this.ui.closeMap())}setQuality(t,e=!1){hn[t]&&(this.quality=t,this.engine.setQuality(t),this.world.setQuality(t),this.npcs?.setQuality(t),this.animals?.setQuality(t),this.assignTraffic(),this.applyQualityButtons(),e||this.notify(`Qualidade gráfica: ${t.toUpperCase()}`,"gold"))}toggleShadows(t){this.engine.renderer.shadowMap.enabled=t,this.engine.sun.castShadow=t&&hn[this.quality].shadows,t||this.engine.scene.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),this.notify(t?"Sombras ativadas.":"Sombras desativadas.","gold")}loop(t){requestAnimationFrame(n=>this.loop(n));const e=Math.min(.05,Math.max(1e-4,(t-this.last)/1e3));this.last=t,this.elapsed+=e,this.started&&!this.paused&&this.update(e),this.started&&this.player&&this.ui.update(e,this),this.started||this.menuCamera(e),this.envTimer-=e,this.envTimer<=0&&(this.envTimer=.22,this.engine.setEnvironment(this.timeOfDay,this.weather.cloud,this.weather.rain,this.weather.fog));const i=this.started&&this.player?{x:this.player.x,y:this.player.y,z:this.player.z}:{x:-680,y:4,z:160};this.engine.update(e,i),this.engine.render()}menuCamera(t){this.menuAngle+=t*.045;const e=this.engine.camera,i=-640,n=168;e.position.set(i+Math.cos(this.menuAngle)*360,86+Math.sin(this.menuAngle*.6)*18,n+Math.sin(this.menuAngle)*360),e.lookAt(i,18,n)}update(t){const e=this.player;this.timeOfDay+=t*(24/2100),this.timeOfDay>=24&&(this.timeOfDay-=24,this.day++),this.updateWeather(t),this.updateRace(t),e.update(t,this.input,this),this.world.update(t,e),this.missions.update(t,this),this.police.update(t,this),this.npcs.update(t,this),this.animals.update(t,this),this.updateTraffic(t),this.updateEffects(t),this.updateInteractions(),!e.vehicle&&this.input.keys.has("jump")&&!e.airborne&&e.swimming;const i=ut(e.x+26,e.z)<me||ut(e.x-26,e.z)<me||ut(e.x,e.z+26)<me||ut(e.x,e.z-26)<me;It.update(t,{rain:this.weather.rain,nearOcean:i,night:this.engine.nightAmount||0})}updateWeather(t){const e=this.weather;if(e.timer-=t,e.timer<=0){e.timer=95+Math.random()*130;const i=kt(Wg);i!==e.type&&(e.type=i,e.target={...dc[i]},i==="storm"?(this.notify("Tempestade se aproximando de Leonora.","bad"),It.sfx("alarm")):i==="rain"?this.notify("Começou a chover.",""):i==="fog"&&this.notify("Neblina fechada sobre o estado.",""))}e.cloud=ae(e.cloud,e.target.cloud,.22,t),e.rain=ae(e.rain,e.target.rain,.18,t),e.fog=ae(e.fog,e.target.fog,.15,t)}updateTraffic(t){const e=this.player;for(const i of this.trafficVehicles){if(!i||i.disposed||i===e.vehicle||i.occupied||!i.ai)continue;const n=pe(i.x,i.z,e.x,e.z);i.group.visible=n<430,n<430&&i.updateTraffic(t,this.world,this.timeOfDay,e)}this.trafficVehicles=this.trafficVehicles.filter(i=>{if(!i||i.disposed)return!1;if(pe(i.x,i.z,e.x,e.z)>760){i.dispose();const n=this.vehicles.indexOf(i);return n>=0&&this.vehicles.splice(n,1),!1}return!0})}updateEffects(t){for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life-=t,i.life<=0?(this.engine.scene.remove(i.line),i.line.geometry.dispose(),i.line.material.dispose(),this.tracers.splice(e,1)):i.line.material.opacity=Math.max(0,i.life/i.maxLife)*.9}for(let e=this.blood.length-1;e>=0;e--){const i=this.blood[e];i.life-=t,i.vel.y-=12*t,i.mesh.position.x+=i.vel.x*t,i.mesh.position.y+=i.vel.y*t,i.mesh.position.z+=i.vel.z*t,i.mesh.position.y<ut(i.mesh.position.x,i.mesh.position.z)+.04&&(i.mesh.position.y=ut(i.mesh.position.x,i.mesh.position.z)+.04,i.vel.set(0,0,0)),i.mesh.scale.setScalar(Math.max(.05,i.life/i.maxLife)),i.life<=0&&(this.engine.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),this.blood.splice(e,1))}}updateInteractions(){const t=this.player;if(this.talking||this.paused){this.currentPrompt=null;return}let e=null;if(t.vehicle)e={text:`Sair do ${t.vehicle.name||t.vehicle.type}`,key:"F"};else{const i=this.missions.state==="active"?this.missions.active?.steps[this.missions.step]:null;if(i?.type==="interact"&&i.x!=null&&pe(t.x,t.z,i.x,i.z)<(i.r||5))e={text:i.label||"Interagir",key:"E"};else{const n=this.missions.missions[this.missions.index];if(this.missions.state!=="active"&&n&&!this.missions.ended&&n.steps[0]?.x!=null&&pe(t.x,t.z,n.steps[0].x,n.steps[0].z)<6)e={text:`Iniciar missão: ${n.title}`,key:"E"};else{const s=this.world.nearestInteractable(t.x,t.z,5);if(s)e={text:s.label,key:"E"};else{let r=null,o=5.2;for(const l of this.vehicles){if(l.disposed)continue;const c=pe(l.x,l.z,t.x,t.z);c<o&&(o=c,r=l)}if(r)e={text:`Entrar no ${r.name||r.type}`,key:"F"};else{const l=this.npcs.nearest(t.x,t.z,2.9);l&&(e={text:`Conversar com ${l.name.split(" ")[0]}`,key:"E"})}}}}}this.currentPrompt=e}onInteract(){if(!this.started||this.paused||this.talking)return;const t=this.player;if(t.vehicle){this.enterVehicle();return}if(this.missions.onInteract(this))return;const e=this.missions.missions[this.missions.index];if(this.missions.state!=="active"&&e&&!this.missions.ended&&e.steps[0]?.x!=null&&pe(t.x,t.z,e.steps[0].x,e.steps[0].z)<6){this.missions.startNext(this);return}const i=this.world.nearestInteractable(t.x,t.z,5);if(i){this.useService(i);return}const n=this.npcs.nearest(t.x,t.z,3);n&&(n.dialogueCD=10,this.startDialogue(n,this.npcOpeningLine(n),!1))}enterVehicle(){if(!(!this.started||this.paused||this.talking)){if(this.player.vehicle){this.player.exitVehicle(),this.input.setDriving(!1),It.stopEngine();return}this.player.tryEnterVehicle(this.world,this)&&(this.input.setDriving(!0),It.startEngine(),this.notify(`${this.player.vehicle.name||this.player.vehicle.type} em movimento.`,""))}}switchCharacter(){if(!(!this.started||this.paused||this.talking)){if(!this.player.switchCharacter(this)){this.player.vehicle&&this.notify("Saia do veículo para trocar de personagem.","bad");return}this.notify(`Agora você é ${this.player.profile.short}.`,"gold")}}attack(){if(!this.started||this.paused||this.talking)return;const t=this.player;if(t.vehicle){this.horn();return}if(!t.profile.inventory.pistol){t.punch(this);return}t.hasWeaponEquipped||t.aiming?t.shoot(this):t.attackCooldown<=0&&t.punch(this)}toggleWeapon(){if(!this.player)return;if(!this.player.profile.inventory.pistol){this.notify("Você não tem uma arma. Visite a Armariária Calibre.","bad");return}const t=this.player.toggleWeapon();this.notify(t?"Arma equipada.":"Arma guardada.","gold")}cycleCamera(){if(!this.player)return;const t=["chase","close","orbit"],e=t.indexOf(this.player.inVehicleCamera);this.player.inVehicleCamera=t[(e+1)%t.length],this.player.vehicle||(this.player.camPitch=this.player.camPitch>.7?.24:this.player.camPitch+.22),this.notify(`Câmera: ${this.player.inVehicleCamera.toUpperCase()}`,"")}horn(){if(this.player.vehicle){It.sfx("horn");for(const t of this.npcs.list)pe(t.x,t.z,this.player.x,this.player.z)<22&&(t.fleeing=Math.max(t.fleeing,1.2),t.state="dodge",t.target={x:t.x+(t.x-this.player.x),z:t.z+(t.z-this.player.z)})}}toggleLights(){const t=this.player.vehicle;t&&(t.setLights(!t.lightsOn),this.notify(t.lightsOn?"Faróis ligados.":"Faróis desligados.",""))}onPunch(t){const e=Math.sin(t.heading),i=Math.cos(t.heading);let n=!1;if(this.missions.state==="active")for(const s of this.missions.enemies){if(s.dead)continue;const r=s.x-t.x,o=s.z-t.z,l=Math.hypot(r,o);l<2.8&&(r*e+o*i)/Math.max(.001,l)>-.2&&(s.hit(20+t.profile.fitness*.16,this),n=!0)}for(const s of this.npcs.list){const r=s.x-t.x,o=s.z-t.z,l=Math.hypot(r,o);if(l<2.7&&(r*e+o*i)/Math.max(.001,l)>0){s.reactToAttack(this,t),this.police.reportWitness({x:t.x,z:t.z}),t.shake=.08,n=!0;break}}for(const s of this.vehicles)if(pe(s.x,s.z,t.x,t.z)<3.2){s.damage=Math.min(1,s.damage+.02),n=!0;break}n&&t.char.punch()}onShoot(t){const e=new B(-Math.sin(t.camYaw),0,-Math.cos(t.camYaw)).normalize(),i=new B(t.x,t.y+1.28,t.z);let n=null,s=1e9;if(this.missions.state==="active")for(const o of this.missions.enemies){if(o.dead)continue;const l=o.x-i.x,c=o.z-i.z,h=Math.hypot(l,c),u=(l*e.x+c*e.z)/Math.max(.001,h);h<64&&u>.965&&h<s&&(n=o,s=h)}for(const o of this.npcs.list){const l=o.x-i.x,c=o.z-i.z,h=Math.hypot(l,c),u=(l*e.x+c*e.z)/Math.max(.001,h);h<42&&u>.985&&h<s&&(n=o,s=h)}const r=n?new B(n.x,n.y+1.1,n.z):new B(i.x+e.x*60,i.y,i.z+e.z*60);this.spawnTracer(i.x,i.y,i.z,r.x,r.y,r.z,16765562),n?(n.hit?n.hit(34+t.profile.fitness*.1,this):(n.reactToAttack(this,t),this.police.reportWitness({x:t.x,z:t.z})),this.spawnBlood(r.x,r.y,r.z)):this.spawnBlood(r.x,Math.max(ut(r.x,r.z)+.1,r.y-.8),r.z,4),this.police.wanted===0&&Math.random()<.55&&this.police.reportWitness({x:t.x,z:t.z})}spawnTracer(t,e,i,n,s,r,o=16769162){const l=new ze().setFromPoints([new B(t,e,i),new B(n,s,r)]),c=new Nc({color:o,transparent:!0,opacity:.9,blending:jn,depthWrite:!1,toneMapped:!1}),h=new yd(l,c);h.frustumCulled=!1,this.engine.scene.add(h),this.tracers.push({line:h,life:.11,maxLife:.11})}spawnBlood(t,e,i,n=7){for(let s=0;s<n;s++){const r=new st(new Qe(St(.03,.08),5,4),new Ie({color:kt([9049622,12066848,6163982]),transparent:!0,opacity:.9,toneMapped:!1}));r.position.set(t,e,i),this.engine.scene.add(r),this.blood.push({mesh:r,vel:new B(St(-2.4,2.4),St(1.5,4.5),St(-2.4,2.4)),life:St(.5,1.1),maxLife:1.1})}}onPlayerDown(t=""){if(this.respawning)return;this.respawning=!0;const e=Math.min(this.money,Math.round(this.money*.1+150));this.money=Math.max(0,this.money-e),this.police.clearWanted(),this.input.enabled=!1,this.player.vehicle&&this.player.exitVehicle(),this.input.setDriving(!1),It.stopEngine(),this.notify(t?`Você apagou: ${t}.`:"Você apagou.","bad"),setTimeout(()=>{this.player.respawn(this.world.spawn.x,this.world.spawn.z),this.player.profile.health=45,this.player.dead=!1,this.player._camInit=!1,this.advanceTime(5),this.input.enabled=!this.paused,this.respawning=!1,this.notify(`Você acordou na clínica. Perdeu ${Ze(e)}.`,"bad")},1400)}onArrest(){if(this.awaitingArrest)return;this.awaitingArrest=!0;const t=Math.max(1,this.police.wanted),e=Math.min(this.money,280+t*240);this.money=Math.max(0,this.money-e),this.player.vehicle&&this.player.exitVehicle(),this.input.setDriving(!1),It.stopEngine(),this.police.clearWanted(),this.police.onArrestCooldown=8,this.ui.showArrest(`A polícia fechou o cerco com ${t} estrela(s) de procurado.`,e),this.ui.pauseGame(!0),this.input.exitLock()}finishArrest(){this.awaitingArrest&&(this.awaitingArrest=!1,this.ui.hideArrest(),this.player.respawn(-790,140),this.player.profile.health=Math.max(38,this.player.profile.health),this.player.dead=!1,this.player._camInit=!1,this.advanceTime(3),this.resume(),this.notify("Você pagou a fiança e saiu da delegacia.","bad"))}onCampaignEnd(){this.ended||(this.ended=!0,this.missions.ended=!0,setTimeout(()=>{this.ui.showEnding(),this.save(!0)},1800))}onMissionCompleted(t){t&&(this.addMessage("AYLA",`Missão "${t.title}" concluída. A cidade está começando a falar de nós.`),this.player.profile.inventory.pistol===!1&&this.missions.index>=3&&(this.player.profile.inventory.pistol=!0,this.player.profile.inventory.ammo=Math.max(12,this.player.profile.inventory.ammo),this.player.equipWeapon(!0),this.notify("Ayla deixou uma pistola na sua mochila. Tecla T para equipar.","gold")),this.save(!0))}onMissionFailed(){this.notify("Missão reiniciada. Volte ao marcador quando quiser tentar de novo.","bad")}stolenVehicle(t){t.stolen=!0,this.notify("Veículo levado. Espero que ninguém tenha visto.","bad"),Math.random()<.28&&this.police.reportWitness({x:this.player.x,z:this.player.z})}spawnVehicleNear(t,e,i){ut(e,i)<me+.1&&(e=this.player.x+St(-8,8),i=this.player.z+St(-8,8));const n=new Pa(this.engine.scene,t,e,i,St(0,Math.PI*2));return n.owned=!0,n.name=t.toUpperCase(),this.vehicles.push(n),n}addMoney(t){this.money=Math.max(0,this.money+t),t>0&&It.sfx("cash")}statsChanged(){}notify(t,e=""){this.ui.notify(t,e)}showMissionBanner(t,e){this.ui.showMissionBanner(t,e)}addMessage(t,e){this.messages.unshift({from:t,text:e,unread:!0,at:Date.now()}),this.messages.length>30&&(this.messages.length=30)}randomAylaLine(){return kt(["Tem um serviço novo esperando. Passa no apartamento quando puder.","A cidade tá nervosa hoje. Mantém a cabeça baixa.","Ouvi dizer que o porto está pagando bem por entregas rápidas.","Não esquece de comer e beber água, Diego. Herói faminto morre cedo.","Se a polícia te parar, não inventa. Só acelera."])}startDialogue(t,e,i=!1){if(this.talking||this.paused)return;this.talking=!0,this.input.enabled=!1,this.input.exitLock();const n=(s,r)=>{const o=[];if(r)for(const l of t.dialogueOptions(this,this.player))o.push({text:l.text,cb:()=>{const c=t.respond(this,this.player,l.action);l.action==="bye"?this.ui.showDialogue(t.name,c,[{text:"Encerrar conversa",cb:()=>this.endDialogue()}],t.name[0]):n(c,!1)}});else o.push({text:"Mais alguma coisa?",cb:()=>n(t.respond(this,this.player,"smalltalk"),!1)}),o.push({text:"Até mais.",cb:()=>this.endDialogue()});this.ui.showDialogue(t.name,s,o,t.name[0])};i?this.ui.showDialogue(t.name,e,[{text:"Conversar",cb:()=>n(e,!0)},{text:"Seguir em frente",cb:()=>this.endDialogue()}],t.name[0]):n(e,!0)}npcOpeningLine(t){return this.police.wanted>=2?"Você tá com a polícia atrás. Não fala comigo, por favor.":t.relationship>20?`Ei, ${this.player.profile.short}. De novo por aqui?`:kt(["Boa noite. Tudo tranquilo?","Precisa de alguma coisa?","Essa cidade não dorme, né?","Cuidado com quem você anda por aqui."])}endDialogue(){this.talking=!1,this.ui.hideDialogue(),this.paused||(this.input.enabled=!0)}queueDialogue(t,e,i=null,n=!0){if(!e)return;let s;typeof e=="string"?s=[{name:t||"",text:e,duration:4200}]:Array.isArray(e)?s=e.map(r=>typeof r=="string"?{name:t||"",text:r,duration:4200}:{name:r.name??t??"",text:r.text??"",duration:r.duration??4200}):s=[{name:t||"",text:String(e),duration:4200}],this.talking=!0,this.input.enabled=!1,this.input.exitLock(),this.ui.queueScripted(s,()=>{this.talking=!1,this.paused||(this.input.enabled=!0),i?.()},n)}useService(t){const e=t.kind,i=this.player,n=i.profile;switch(e){case"home":case"sleep":{this.ui.openService("CASA SEGURA","Recupere as energias e salve o jogo",[{name:"Dormir até as 07:00",desc:"Restaura vida, energia e resistência.",action:"Dormir",onSelect:()=>{i.rest(9),this.advanceToMorning(),this.ui.closeService(),this.notify("Você dormiu. A cidade acordou com você.","gold")}},{name:"Salvar progresso",desc:"Grava dinheiro, missões, roupas e localização.",action:"Salvar",onSelect:()=>this.save()},{name:"Depositar toda a carteira no banco",desc:"Protege seu dinheiro.",action:"Depositar",onSelect:()=>{if(this.money<=0){this.notify("Sua carteira está vazia.","bad");return}this.bank+=this.money,this.notify(`${Ze(this.money)} depositados.`,"gold"),this.money=0}},{name:"Trocar protagonista",desc:`Agora: ${n.short}.`,action:"Trocar",onSelect:()=>{this.player.switchCharacter(this)?this.notify(`Agora você é ${this.player.profile.short}.`,"gold"):this.notify("Não é possível trocar agora.","bad")}}],this);break}case"market":{this.ui.openService("MERCADO SOL","Mantimentos para a rua",[this.buyItem("Sanduíche",25,()=>{i.addNutrient(26,2,10),this.notify("Você comeu um sanduíche.","gold")},"Fome +26"),this.buyItem("Água gelada",12,()=>{i.addNutrient(1,30,4),this.notify("Sede +30","gold")},"Sede +30"),this.buyItem("Refrigerante energético",32,()=>{i.addNutrient(4,12,28),this.notify("Energia +28","gold")},"Energia +28"),this.buyItem("Kit médico",80,()=>{i.heal(45),this.notify("Vida +45","gold")},"Vida +45"),this.buyItem("Cantil para viagem",45,()=>{n.inventory.water+=1,this.notify("Cantil guardado.","gold")},"Item de inventário")],this);break}case"food":{this.ui.openService(t.label||"RESTAURANTE","Comida quente e conversa fiada",[this.buyItem("Prato do dia",34,()=>{i.addNutrient(42,10,16),this.notify("Refeição completa. Fome +42.","gold")},"Fome +42"),this.buyItem("Café forte",9,()=>{i.addNutrient(2,6,18),this.notify("Energia +18.","gold")},"Energia +18"),this.buyItem("Sobremesa da casa",18,()=>{i.addNutrient(14,2,6),this.notify("Doce demais. Valeu a pena.","gold")},"Fome +14")],this);break}case"clothes":{const s=uc.map(r=>({name:r.name,desc:"Muda a aparência do protagonista atual.",price:180,onSelect:()=>{this.money<180||(this.money-=180,n.clothes.shirt=r.shirt,n.clothes.pants=r.pants,n.clothes.shoes=r.shoes,n.clothes.accent=r.accent,i.applyProfiles(),this.notify(`Novo visual: ${r.name}.`,"gold"),It.sfx("pickup"))}}));s.push({name:n.clothes.tattoo?"Remover tatuagem":"Fazer tatuagem",desc:"Um detalhe a mais no braço.",price:260,onSelect:()=>{this.money<260||(this.money-=260,n.clothes.tattoo=!n.clothes.tattoo,i.applyProfiles(),this.notify(n.clothes.tattoo?"Tatuagem feita.":"Tatuagem removida.","gold"))}}),this.ui.openService("AYLA MODAS","Estilo para sobreviver na cidade",s,this);break}case"barber":{this.ui.openService("BARBEARIA DOM","Corte, barba e fofoca",[this.buyItem("Corte de cabelo",60,()=>{n.clothes.hairColor=kt([1840144,2759698,4861466,921104]),i.applyProfiles(),this.notify("Corte novo, mesma vida.","gold")},"Muda a cor do cabelo"),this.buyItem("Barba ou maquiagem",40,()=>{n.gender==="male"?n.clothes.beard=!n.clothes.beard:n.clothes.accent=kt(uc).accent,i.applyProfiles(),this.notify("Visual atualizado.","gold")},"Muda o rosto")],this);break}case"gym":{this.ui.openService("FERRO & FÚRIA","Suor hoje, resistência amanhã",[this.buyItem("Treino completo",40,()=>{n.fitness=Rt(n.fitness+2,0,100),n.stamina=Rt(n.stamina+25,0,100),n.energy=Rt(n.energy-12,0,100),i.heal(6),this.advanceTime(1),this.notify("Treino concluído. Condicionamento +2.","gold")},"Fitness +2, resistência +25"),this.buyItem("Aula de boxe",70,()=>{n.fitness=Rt(n.fitness+3,0,100),i.heal(10),this.advanceTime(1),this.notify("Você aprendeu a bater mais forte.","gold")},"Fitness +3")],this);break}case"hospital":{this.ui.openService("CLÍNICA LEONORA","Sem perguntas, sem polícia",[this.buyItem("Tratamento completo",150,()=>{i.heal(100),n.stamina=100,this.advanceTime(2),this.notify("Você está inteiro de novo.","gold"),this.ui.closeService()},"Restaura toda a vida"),this.buyItem("Analgésico",35,()=>{i.heal(25),this.notify("Vida +25.","gold")},"Vida +25")],this);break}case"police":{const s=this.police.wanted;this.ui.openService("12º DISTRITO","A lei de Leonora",[{name:"Pagar fiança",desc:s>0?`Encerra ${s} estrela(s) de procurado.`:"Você não é procurado.",price:s>0?360*s:0,disabled:s===0,onSelect:()=>{const r=360*s;if(this.money<r){this.notify("Dinheiro insuficiente para a fiança.","bad");return}this.money-=r,this.police.clearWanted(),this.notify("Fiança paga. Ficha limpa por enquanto.","gold"),this.ui.closeService()}},{name:"Consultar antecedentes",desc:`Procurado: ${s} estrela(s) · Calor: ${Math.round(this.police.heat)}%`,action:"Consultar",onSelect:()=>this.notify(`Procurado: ${s} estrela(s).`,s?"bad":"gold")}],this);break}case"garage":{const s=i.vehicle||this.vehicles.find(r=>pe(r.x,r.z,i.x,i.z)<9);this.ui.openService("OFICINA TURBO NORTE","Conserto, combustível e velocidade",[{name:"Reparar e abastecer",desc:s?`${s.name||s.type} · dano ${Math.round(s.damage*100)}%`:"Nenhum veículo por perto.",price:120,disabled:!s,onSelect:()=>{s&&(s.repair(),this.notify("Veículo reparado e tanque cheio.","gold"))}},{name:"Comprar tuner de rua",desc:"Um carro rápido e discreto.",price:900,onSelect:()=>{this.money<900||(this.money-=900,this.spawnVehicleNear("tuner",i.x+12,i.z+10),this.notify("O tuner está lá fora. Sem arranhões.","gold"))}},{name:"Comprar moto",desc:"Ágil no trânsito, frágil na batida.",price:600,onSelect:()=>{this.money<600||(this.money-=600,this.spawnVehicleNear("bike",i.x+8,i.z+8),this.notify("Moto entregue na porta.","gold"))}}],this);break}case"gunshop":{this.ui.openService("ARMARIA CALIBRE","Proteção pessoal, sem recibo",[{name:n.inventory.pistol?"Pistola já adquirida":"Comprar pistola 9mm",desc:"Marca registrada em outro nome.",price:n.inventory.pistol?0:650,disabled:n.inventory.pistol,onSelect:()=>{n.inventory.pistol=!0,n.inventory.ammo=Math.max(n.inventory.ammo,18),i.equipWeapon(!0),this.notify("Pistola equipada. Tecla T para guardar ou sacar.","gold")}},this.buyItem("Munição (18)",120,()=>{n.inventory.ammo=Math.min(48,n.inventory.ammo+18),this.notify("Munição comprada.","gold")},"Munição +18"),this.buyItem("Colete improvisado",280,()=>{n.health=100,this.notify("O colete ajudou. Vida restaurada.","gold")},"Vida cheia")],this);break}case"casino":{this.ui.openService("CASINO REI DO SUL","A casa sempre ganha... quase sempre",[{name:"Apostar $500 na mesa",desc:"Chance de levar $1.200 a $2.400.",price:500,disabled:this.money<500,onSelect:()=>{this.money-=500,this.ui.closeService(),setTimeout(()=>{if(Math.random()<.46){const s=1200+Math.floor(Math.random()*1200);this.money+=s,this.notify(`Você ganhou ${Ze(s)}!`,"gold"),It.sfx("success"),this.police.heat=Math.min(100,this.police.heat+6)}else this.notify("A banca levou sua aposta. Azar no jogo, sorte na rua.","bad")},900)}},{name:"Só observar a mesa",desc:"Ouvir conversas e procurar alvos.",action:"Observar",onSelect:()=>this.notify("Você ouve alguém falando de um carregamento no porto.","")}],this);break}case"club":{this.ui.openService("CLUBE VELVET","Luz baixa, música alta",[this.buyItem("Entrada + bebida",60,()=>{i.addNutrient(4,8,20),i.danceTimer=7,this.notify("Você dançou até esquecer os problemas.","gold")},"Energia +20, dança"),this.buyItem("Rodada para a casa",180,()=>{n.fitness=Rt(n.fitness+1,0,100),this.notify("Todo mundo gostou de você. Por enquanto.","gold");for(const s of this.npcs.list.slice(0,5))s.relationship=Rt(s.relationship+6,-100,100)},"NPCs +relação")],this);break}case"bar":{this.ui.openService(t.label||"BAR DO PORTO","Bebida gelada e informação quente",[this.buyItem("Cerveja",14,()=>{i.addNutrient(3,6,12),this.notify("Cerveja gelada. Sede +6.","gold")},"Energia +12"),this.buyItem("Dose de uísque",30,()=>{i.addNutrient(0,2,18),n.health=Rt(n.health-2,1,100),this.notify("Coragem líquida.","gold")},"Energia +18"),this.buyItem("Ouvir a conversa do balcão",20,()=>{this.notify(kt(["Dizem que o Armazém 9 recebe caminhão toda madrugada.","O Rei do Sul comprou metade do cais. Ninguém sabe com quê.","Tem um pacote enterrado perto da caverna de Kalaga."]),""),this.addMessage("FONTE ANÔNIMA","Informação comprada no balcão do bar.")},"Nova pista")],this);break}case"marina":{this.ui.openService("MARINA CORAL","O mar é a estrada mais rápida",[{name:"Alugar lancha",desc:"Uma lancha esperando no píer.",price:320,onSelect:()=>{if(this.money<320)return;this.money-=320;const s=this.findWaterNear(80,850);this.spawnVehicleNear("boat",s.x,s.z),this.notify("Lancha atracada no píer leste.","gold"),this.ui.closeService()}},{name:"Alugar jet ski",desc:"Rápido, radical e molhado.",price:180,onSelect:()=>{if(this.money<180)return;this.money-=180;const s=this.findWaterNear(80,850);this.spawnVehicleNear("jet",s.x,s.z),this.notify("Jet ski pronto na água.","gold"),this.ui.closeService()}}],this);break}case"warehouse":{this.ui.openService("ARMAZÉM 9","O coração logístico do porto",[{name:"Procurar carga esquecida",desc:"Talvez sobre algo útil.",action:"Procurar",onSelect:()=>{if(Math.random()<.5){const s=180+Math.floor(Math.random()*420);this.money+=s,this.notify(`Você achou ${Ze(s)} entre as caixas.`,"gold"),It.sfx("cash")}else this.notify("Nada além de ferrugem e papelão molhado.","")}},{name:"Subornar o vigia",desc:"Menos olhos na próxima entrega.",price:250,onSelect:()=>{this.police.heat=Math.max(0,this.police.heat-25),this.notify("O vigia vai olhar para o outro lado.","gold")}}],this);break}case"fishing":{n.inventory.rod?this.ui.openService("PESCA","Paciência, sol e sorte",[{name:"Lançar a linha",desc:`Peixes na mochila: ${n.inventory.fish}.`,action:"Pescar",onSelect:()=>{this.advanceTime(.5);const s=Math.random();if(s<.55){const r=1+Math.floor(Math.random()*3);n.inventory.fish+=r;const o=70*r+Math.floor(Math.random()*60);this.money+=o,this.notify(`Você pescou ${r} peixe(s) e vendeu por ${Ze(o)}.`,"gold"),It.sfx("pickup")}else s<.68?this.notify("Você fisgou uma bota velha. Clássico.",""):this.notify("Nada mordeu. O mar está de mau humor.","")}},{name:"Vender estoque de peixes",desc:`${n.inventory.fish} peixe(s) na mochila.`,action:"Vender",disabled:n.inventory.fish<=0,onSelect:()=>{const s=n.inventory.fish*90;this.money+=s,this.notify(`${n.inventory.fish} peixe(s) vendidos por ${Ze(s)}.`,"gold"),n.inventory.fish=0}}],this):this.ui.openService("PESCA","Você precisa de uma vara",[this.buyItem("Comprar vara de pesca",120,()=>{n.inventory.rod=!0,this.notify("Vara comprada. Volte e tente a sorte.","gold")},"Desbloqueia a pesca")],this);break}case"explore":{const s=`${e}:${t.x}:${t.z}`;if(this.explored.has(s)){this.notify("Você já explorou este lugar.","");return}this.explored.add(s);const r=t.reward||250;this.money+=r,this.advanceTime(.6),this.notify(t.story||"Você explorou o local e encontrou algo útil.","gold"),this.notify(`Recompensa: ${Ze(r)}`,"gold"),It.sfx("success"),this.save(!0);break}case"race":{this.startStreetRace();break}case"beach":{this.ui.openService("PRAIA DE VICE CITY","Aula de surfe com o instrutor local",[this.buyItem("Aula de surfe",50,()=>{n.stamina=100,n.fitness=Rt(n.fitness+2,0,100),i.addNutrient(0,4,-8),this.advanceTime(1.5),this.notify("Você pegou uma onda e sobreviveu. Resistência cheia.","gold")},"Resistência cheia, fitness +2")],this);break}case"hangar":{this.ui.openService("HANGAR","Asas para quem tem pressa",[{name:"Alugar avião",desc:"Deixe no aeroporto quando terminar.",price:800,onSelect:()=>{this.money<800||(this.money-=800,this.spawnVehicleNear("plane",-640,-390),this.notify("Avião liberado na pista.","gold"),this.ui.closeService())}}],this);break}default:this.notify(`${t.label||"Local"}: serviço disponível em breve.`,"");break}}buyItem(t,e,i,n=""){return{name:t,desc:n,price:e,onSelect:()=>{if(this.money<e){this.notify("Dinheiro insuficiente.","bad");return}this.money-=e,i(),It.sfx("pickup")}}}findWaterNear(t,e){for(let i=0;i<300;i+=12)for(let n=0;n<Math.PI*2;n+=Math.PI/6){const s=t+Math.cos(n)*i,r=e+Math.sin(n)*i;if(ut(s,r)<me-.5)return{x:s,z:r}}return{x:t,z:e}}startStreetRace(){if(this.race){this.notify("Você já está em uma corrida.","bad");return}const t=this.world.city?.nodes||[];if(!t.length)return;const e=[],i=new Set;for(;e.length<5&&i.size<t.length;){const s=kt(t);i.has(s.id)||(i.add(s.id),e.push({x:s.x,z:s.z}))}const n=e.map(s=>{const r=new st(new Qn(3.4,4.5,26),new Ie({color:16762977,transparent:!0,opacity:.75,side:Be,depthWrite:!1,toneMapped:!1}));return r.rotation.x=-Math.PI/2,r.position.set(s.x,ut(s.x,s.z)+.35,s.z),this.engine.scene.add(r),r});this.race={points:e,rings:n,index:0,time:0,limit:110},this.notify("CORRIDA DE RUA: 5 checkpoints em 110 segundos. Vai!","gold"),this.ui.showMissionBanner("CORRIDA DE RUA","Passe por todos os checkpoints"),It.sfx("ui")}updateRace(t){if(!this.race)return;const e=this.race;e.time+=t;const i=this.player,n=e.points[e.index];if(!n){this.endStreetRace(!0);return}const s=e.rings[e.index];s&&(s.rotation.z+=t*1.4,s.material.opacity=.55+Math.sin(e.time*4)*.18),pe(i.x,i.z,n.x,n.z)<7?(It.sfx("pickup"),e.index++,e.index>=e.points.length?this.endStreetRace(!0):this.notify(`Checkpoint ${e.index}/${e.points.length}`,"gold")):e.time>e.limit&&this.endStreetRace(!1)}endStreetRace(t){if(this.race){for(const e of this.race.rings)this.engine.scene.remove(e),e.geometry.dispose(),e.material.dispose();t?(this.money+=1500,this.notify(`Corrida vencida! Prêmio: ${Ze(1500)}`,"gold"),this.ui.showMissionBanner("CORRIDA VENCIDA",`+ ${Ze(1500)}`),It.sfx("success")):this.notify("Tempo esgotado. A rua cobra caro.","bad"),this.race=null}}advanceTime(t){for(this.timeOfDay+=t;this.timeOfDay>=24;)this.timeOfDay-=24,this.day++}advanceToMorning(){this.timeOfDay>=7&&this.day++,this.timeOfDay=7}resetVehicles(){for(const e of this.vehicles)e.dispose();this.vehicles.length=0,this.trafficVehicles.length=0;const t=bg(this.engine.scene,this.world.vehicleSpawns,this.quality);this.vehicles.push(...t)}assignTraffic(){const t=this.quality==="low"?6:this.quality==="medium"?10:this.quality==="ultra"?22:16,e=this.world.city?.nodes||[];if(!e.length)return;let i=0;const n=["sedan","hatch","taxi","suv","pickup","bike"];for(const s of this.vehicles){if(i>=t)break;if(s.ai||s.owned||s.isPolice||!n.includes(s.type)||s.x<Ct.x0-60||s.x>Ct.x1+60||s.z<Ct.z0-60||s.z>Ct.z1+60)continue;let r=null,o=1e9;for(const c of e){const h=pe(s.x,s.z,c.x,c.z);h<o&&(o=h,r=c)}if(!r)continue;const l=kt(r.n)?.node||kt(e);s.setAI(r,l),this.trafficVehicles.push(s),i++}this.trafficTarget=t}seedMessages(){this.messages=[{from:"AYLA",text:"Chegou bem? O apartamento 3B está aberto. Tem um carro esperando na oficina.",unread:!0,at:Date.now()-6e4},{from:"BANCO LEONORA",text:"Bem-vindo ao Banco Leonora. Seu saldo inicial é de $1.200.",unread:!1,at:Date.now()-12e4},{from:"DESCONHECIDO",text:"Se você está lendo isso, já sabe demais. Boa sorte na cidade.",unread:!0,at:Date.now()-18e4}]}seedSocial(){this.social=[{user:"vicecity.daily",tag:"#ViceCity",text:"Pôr do sol na praia de Leonora. A cidade nunca pareceu tão calma."},{user:"porto.gellhorn",tag:"#Porto",text:"Greve no cais pelo terceiro dia. Ninguém sabe quem está pagando."},{user:"kalaga.trails",tag:"#MountKalaga",text:"Trilha da cachoeira liberada. Levem água e não se percam."},{user:"ambrosia.usina",tag:"#Ambrosia",text:"Turno da noite cancelado de novo. Metade da cidade sem salário."},{user:"leo.motors",tag:"#Turbo",text:"Tuner azul visto perto da Oficina Turbo Norte. Motor cantando."}]}}function qg(){const a=window.matchMedia?.("(pointer: coarse)")?.matches||"ontouchstart"in window,t=navigator.deviceMemory||8,e=navigator.hardwareConcurrency||8;return a||t<=4?"low":e<=4?"medium":"high"}window.addEventListener("DOMContentLoaded",()=>{try{window.__leonora=new Xg}catch(a){console.error(a);const t=document.getElementById("load-note");t&&(t.textContent="Falha ao iniciar: "+(a?.message||a))}});
