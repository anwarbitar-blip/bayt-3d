var Ph=0,Yl=1,Ih=2;var ji=1,Lh=2,Us=3,Di=0,dn=1,Nn=2,ts=0,Fs=1,Zl=2,Jl=3,$l=4,Dh=5;var es=100,Nh=101,Uh=102,Fh=103,Bh=104,Oh=200,zh=201,kh=202,Gh=203,Kl=204,Ql=205,Hh=206,Vh=207,Wh=208,Xh=209,qh=210,Yh=211,Zh=212,Jh=213,$h=214,Ca=0,Pa=1,Ia=2,Es=3,La=4,Da=5,Na=6,Ua=7,jl=0,Kh=1,Qh=2,ni=0,tc=1,ec=2,nc=3,ic=4,sc=5,Br=6,rc=7;var ac=300,_i=301,Ni=302,Ui=303,Or=304,yn=1e3,Pn=1001,Fa=1002,Fe=1003,ho=1004;var oc=1005;var Ze=1006,jh=1007;var ns=1008;var pn=1009,lc=1010,cc=1011,Bs=1012,uo=1013,Xn=1014,Tn=1015,An=1016,fo=1017,po=1018,is=1020,hc=35902,uc=35899,dc=1021,fc=1022,qn=1023,Qn=1026,ii=1027,mo=1028,go=1029,Fi=1030,_o=1031;var xo=1033,zr=33776,kr=33777,Gr=33778,Hr=33779,vo=35840,yo=35841,Mo=35842,bo=35843,So=36196,Eo=37492,wo=37496,To=37488,Ao=37489,Vr=37490,Ro=37491,Co=37808,Po=37809,Io=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Bo=37816,Oo=37817,zo=37818,ko=37819,Go=37820,Ho=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,Wr=36285,Zo=36286;var ir=2300,Ba=2301,Ta=2302,Fl=2303,Bl=2400,Ol=2401,zl=2402;var tu=3200;var Jo=0,eu=1,Un="",Te="srgb",sr="srgb-linear",rr="linear",be="srgb";var Aa=7680;var nu=519,iu=512,su=513,ru=514,pc=515,au=516,ou=517,mc=518,gc=519,lu=35044;var _c="300 es",In=2e3,ws=2001;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cd.Float16Array=Float16Array);function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=Ts("canvas");return i.style.display="block",i}var Yc={},As=null;function xc(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=hu(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=hu(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in Yc||(Yc[t]=!0,Kt(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var du={[Ca]:Ca,[Ia]:Na,[La]:La,[Es]:Da,[Pa]:Pa,[Na]:Ia,[Ua]:Ua,[Da]:Es},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,Oa=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function hl(i,t,e){return(1-e)*i+e*t}function $o(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var St=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],_=n[s+3],d=r[a+0],p=r[a+1],v=r[a+2],R=r[a+3];if(_!==R||c!==d||h!==p||u!==v){let g=c*d+h*p+u*v+_*R;g<0&&(d=-d,p=-p,v=-v,R=-R,g=-g);let l=1-o;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);l=Math.sin(l*x)/S,o=Math.sin(o*x)/S,c=c*l+d*o,h=h*l+p*o,u=u*l+v*o,_=_*l+R*o}else{c=c*l+d*o,h=h*l+p*o,u=u*l+v*o,_=_*l+R*o;let x=1/Math.sqrt(c*c+h*h+u*u+_*_);c*=x,h*=x,u*=x,_*=x}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],_=r[a],d=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+u*_+c*p-h*d,t[e+1]=c*v+u*d+h*_-o*p,t[e+2]=h*v+u*p+o*d-c*_,t[e+3]=u*v-o*_-c*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),_=o(r/2),d=c(n/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=d*u*_+h*p*v,this._y=h*p*_-d*u*v,this._z=h*u*v+d*p*_,this._w=h*u*_-d*p*v;break;case"YXZ":this._x=d*u*_+h*p*v,this._y=h*p*_-d*u*v,this._z=h*u*v-d*p*_,this._w=h*u*_+d*p*v;break;case"ZXY":this._x=d*u*_-h*p*v,this._y=h*p*_+d*u*v,this._z=h*u*v+d*p*_,this._w=h*u*_-d*p*v;break;case"ZYX":this._x=d*u*_-h*p*v,this._y=h*p*_+d*u*v,this._z=h*u*v-d*p*_,this._w=h*u*_+d*p*v;break;case"YZX":this._x=d*u*_+h*p*v,this._y=h*p*_+d*u*v,this._z=h*u*v-d*p*_,this._w=h*u*_-d*p*v;break;case"XZY":this._x=d*u*_-h*p*v,this._y=h*p*_-d*u*v,this._z=h*u*v+d*p*_,this._w=h*u*_+d*p*v;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],_=e[10],d=n+o+_;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>_){let p=2*Math.sqrt(1+n-o-_);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>_){let p=2*Math.sqrt(1+o-n-_);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+_-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),_=2*(r*n-a*e);return this.x=e+c*h+a*_-o*u,this.y=n+c*u+o*h-r*_,this.z=s+c*_+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new $,Zc=new nn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],_=n[7],d=n[2],p=n[5],v=n[8],R=s[0],g=s[3],l=s[6],x=s[1],S=s[4],y=s[7],w=s[2],A=s[5],f=s[8];return r[0]=a*R+o*x+c*w,r[3]=a*g+o*S+c*A,r[6]=a*l+o*y+c*f,r[1]=h*R+u*x+_*w,r[4]=h*g+u*S+_*A,r[7]=h*l+u*y+_*f,r[2]=d*R+p*x+v*w,r[5]=d*g+p*S+v*A,r[8]=d*l+p*y+v*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],_=u*a-o*h,d=o*c-u*r,p=h*r-a*c,v=e*_+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/v;return t[0]=_*R,t[1]=(s*h-u*n)*R,t[2]=(o*n-s*a)*R,t[3]=d*R,t[4]=(u*e-s*c)*R,t[5]=(s*r-o*e)*R,t[6]=p*R,t[7]=(n*c-h*e)*R,t[8]=(a*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new Qt,Jc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var me=pd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Ts("canvas")),ls.width=t.width,ls.height=t.height;let s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var gd=0,pl=new $,sn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Ze,a=ns,o=qn,c=pn,h=i.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Os(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yn:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yn:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=ac;sn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],_=c[8],d=c[1],p=c[5],v=c[9],R=c[2],g=c[6],l=c[10];if(Math.abs(u-d)<.01&&Math.abs(_-R)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(_+R)<.1&&Math.abs(v+g)<.1&&Math.abs(h+p+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,y=(p+1)/2,w=(l+1)/2,A=(u+d)/4,f=(_+R)/4,E=(v+g)/4;return S>y&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=f/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=E/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-v)*(g-v)+(_-R)*(_-R)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(_-R)/x,this.z=(d-u)/x,this.w=Math.acos((h+p+l-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,u,_,d,p,v,R,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,_,d,p,v,R,g)}set(t,e,n,s,r,a,o,c,h,u,_,d,p,v,R,g){let l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=s,l[1]=r,l[5]=a,l[9]=o,l[13]=c,l[2]=h,l[6]=u,l[10]=_,l[14]=d,l[3]=p,l[7]=v,l[11]=R,l[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*_,v=o*u,R=o*_;e[0]=c*u,e[4]=-c*_,e[8]=h,e[1]=p+v*h,e[5]=d-R*h,e[9]=-o*c,e[2]=R-d*h,e[6]=v+p*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,p=c*_,v=h*u,R=h*_;e[0]=d+R*o,e[4]=v*o-p,e[8]=a*h,e[1]=a*_,e[5]=a*u,e[9]=-o,e[2]=p*o-v,e[6]=R+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,p=c*_,v=h*u,R=h*_;e[0]=d-R*o,e[4]=-a*_,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*u,e[9]=R-d*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,p=a*_,v=o*u,R=o*_;e[0]=c*u,e[4]=v*h-p,e[8]=d*h+R,e[1]=c*_,e[5]=R*h+d,e[9]=p*h-v,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*h,v=o*c,R=o*h;e[0]=c*u,e[4]=R-d*_,e[8]=v*_+p,e[1]=_,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=p*_+v,e[10]=d-R*_}else if(t.order==="XZY"){let d=a*c,p=a*h,v=o*c,R=o*h;e[0]=c*u,e[4]=-_,e[8]=h*u,e[1]=d*_+R,e[5]=a*u,e[9]=p*_-v,e[2]=v*_-p,e[6]=o*u,e[10]=R*_+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,xd)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Mi.crossVectors(n,_n),Mi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Mi.crossVectors(n,_n)),Mi.normalize(),Qr.crossVectors(_n,Mi),s[0]=Mi.x,s[4]=Qr.x,s[8]=_n.x,s[1]=Mi.y,s[5]=Qr.y,s[9]=_n.y,s[2]=Mi.z,s[6]=Qr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],_=n[5],d=n[9],p=n[13],v=n[2],R=n[6],g=n[10],l=n[14],x=n[3],S=n[7],y=n[11],w=n[15],A=s[0],f=s[4],E=s[8],O=s[12],T=s[1],m=s[5],M=s[9],C=s[13],I=s[2],P=s[6],N=s[10],D=s[14],F=s[3],U=s[7],z=s[11],W=s[15];return r[0]=a*A+o*T+c*I+h*F,r[4]=a*f+o*m+c*P+h*U,r[8]=a*E+o*M+c*N+h*z,r[12]=a*O+o*C+c*D+h*W,r[1]=u*A+_*T+d*I+p*F,r[5]=u*f+_*m+d*P+p*U,r[9]=u*E+_*M+d*N+p*z,r[13]=u*O+_*C+d*D+p*W,r[2]=v*A+R*T+g*I+l*F,r[6]=v*f+R*m+g*P+l*U,r[10]=v*E+R*M+g*N+l*z,r[14]=v*O+R*C+g*D+l*W,r[3]=x*A+S*T+y*I+w*F,r[7]=x*f+S*m+y*P+w*U,r[11]=x*E+S*M+y*N+w*z,r[15]=x*O+S*C+y*D+w*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],_=t[6],d=t[10],p=t[14],v=t[3],R=t[7],g=t[11],l=t[15],x=c*p-h*d,S=o*p-h*_,y=o*d-c*_,w=a*p-h*u,A=a*d-c*u,f=a*_-o*u;return e*(R*x-g*S+l*y)-n*(v*x-g*w+l*A)+s*(v*S-R*w+l*f)-r*(v*y-R*A+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],_=t[9],d=t[10],p=t[11],v=t[12],R=t[13],g=t[14],l=t[15],x=e*o-n*a,S=e*c-s*a,y=e*h-r*a,w=n*c-s*o,A=n*h-r*o,f=s*h-r*c,E=u*R-_*v,O=u*g-d*v,T=u*l-p*v,m=_*g-d*R,M=_*l-p*R,C=d*l-p*g,I=x*C-S*M+y*m+w*T-A*O+f*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=(o*C-c*M+h*m)*P,t[1]=(s*M-n*C-r*m)*P,t[2]=(R*f-g*A+l*w)*P,t[3]=(d*A-_*f-p*w)*P,t[4]=(c*T-a*C-h*O)*P,t[5]=(e*C-s*T+r*O)*P,t[6]=(g*y-v*f-l*S)*P,t[7]=(u*f-d*y+p*S)*P,t[8]=(a*M-o*T+h*E)*P,t[9]=(n*T-e*M-r*E)*P,t[10]=(v*A-R*y+l*x)*P,t[11]=(_*y-u*A-p*x)*P,t[12]=(o*O-a*m-c*E)*P,t[13]=(e*m-n*O+s*E)*P,t[14]=(R*S-v*w-g*x)*P,t[15]=(u*w-_*S+d*x)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,_=o+o,d=r*h,p=r*u,v=r*_,R=a*u,g=a*_,l=o*_,x=c*h,S=c*u,y=c*_,w=n.x,A=n.y,f=n.z;return s[0]=(1-(R+l))*w,s[1]=(p+y)*w,s[2]=(v-S)*w,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+l))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(v+S)*f,s[9]=(g-x)*f,s[10]=(1-(d+R))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let h=1/a,u=1/o,_=1/c;return kn.elements[0]*=h,kn.elements[1]*=h,kn.elements[2]*=h,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=_,kn.elements[9]*=_,kn.elements[10]*=_,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=In,c=!1){let h=this.elements,u=2*r/(e-t),_=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),v,R;if(c)v=r/(a-r),R=a*r/(a-r);else if(o===In)v=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===ws)v=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=_,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=R,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,c=!1){let h=this.elements,u=2/(e-t),_=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),v,R;if(c)v=1/(a-r),R=a/(a-r);else if(o===In)v=-2/(a-r),R=-(a+r)/(a-r);else if(o===ws)v=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=_,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=R,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cs=new $,kn=new ge,_d=new $(0,0,0),xd=new $(1,1,1),Mi=new $,Qr=new $,_n=new $,Kc=new ge,Qc=new nn,bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],_=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-_,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,jc=new $,hs=new nn,ci=new ge,jr=new $,Zs=new $,yd=new $,Md=new nn,th=new $(1,0,0),eh=new $(0,1,0),nh=new $(0,0,1),ih={type:"added"},bd={type:"removed"},us={type:"childadded",child:null},ml={type:"childremoved",child:null},gl=!0,_l=!0,Sn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new bn,n=new nn,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Qt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=gl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Zs,jr,this.up):ci.lookAt(jr,Zs,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ci),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),us.child=t,this.dispatchEvent(us),us.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let _=c[h];r(t.shapes,_)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),_=a(t.shapes),d=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),_.length>0&&(n.shapes=_),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=t}};Sn.DEFAULT_UP=new $(0,1,0);var en=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let R of t.hand.values()){let g=e.getJointPose(R,n),l=this._getHandJoint(h,R);g!==null&&(l.matrix.fromArray(g.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=g.radius),l.visible=g!==null}let u=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],d=u.position.distanceTo(_.position),p=.02,v=.005;h.inputState.pinching&&d>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=ud(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xl(a,r,t+1/3),this.g=xl(a,r,t),this.b=xl(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return me.workingToColorSpace(tn.copy(this),t),Math.round(ce(tn.r*255,0,255))*65536+Math.round(ce(tn.g*255,0,255))*256+Math.round(ce(tn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let _=a-o;switch(h=u<=.5?_/(a+o):_/(2-a-o),a){case n:c=(s-r)/_+(s<r?6:0);break;case s:c=(r-n)/_+2;break;case r:c=(n-s)/_+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Te){me.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(qi),Gn.s===0&&(Gn.h=qi.h),qi.s===0&&(qi.h=Gn.h);let n=hl(Gn.h,qi.h,e),s=hl(Gn.s,qi.s,e),r=hl(Gn.l,qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new se;se.NAMES=fu;var or=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new $,hi=new $,vl=new $,ui=new $,ds=new $,fs=new $,sh=new $,yl=new $,Ml=new $,bl=new $,Sl=new Ae,El=new Ae,wl=new Ae,lr=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),hi.subVectors(n,e),vl.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(hi),c=Hn.dot(vl),h=hi.dot(hi),u=hi.dot(vl),_=a*h-o*o;if(_===0)return r.set(0,0,0),null;let d=1/_,p=(h*c-o*u)*d,v=(a*u-o*c)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sl.setScalar(0),El.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(El,r.y),a.addScaledVector(wl,r.z),a}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),hi.subVectors(t,e),Hn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Hn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),yl.subVectors(t,n);let c=ds.dot(yl),h=fs.dot(yl);if(c<=0&&h<=0)return e.copy(n);Ml.subVectors(t,s);let u=ds.dot(Ml),_=fs.dot(Ml);if(u>=0&&_<=u)return e.copy(s);let d=c*_-u*h;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(ds,a);bl.subVectors(t,r);let p=ds.dot(bl),v=fs.dot(bl);if(v>=0&&p<=v)return e.copy(r);let R=p*h-c*v;if(R<=0&&h>=0&&v<=0)return o=h/(h-v),e.copy(n).addScaledVector(fs,o);let g=u*v-p*_;if(g<=0&&_-u>=0&&p-v>=0)return sh.subVectors(r,s),o=(_-u)/(_-u+(p-v)),e.copy(s).addScaledVector(sh,o);let l=1/(g+R+d);return a=R*l,o=d*l,e.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),ea.subVectors(this.max,Js),ps.subVectors(t.a,Js),ms.subVectors(t.b,Js),gs.subVectors(t.c,Js),!Tl(Ed,ps,ms,gs,ea)))return!1;bi.subVectors(ms,ps),Si.subVectors(gs,ms),Yi.subVectors(ps,gs);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Yi.z,Yi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Yi.z,0,-Yi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Yi.y,Yi.x,0];return Tl(e,ps,ms,gs,ea)?(na.crossVectors(bi,Si),e=[na.x,na.y,na.z],Tl(e,ps,ms,gs,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new $,new $,new $,new $,new $,new $,new $,new $],Vn=new $,ta=new ti,ps=new $,ms=new $,gs=new $,bi=new $,Si=new $,Yi=new $,Js=new $,ea=new $,na=new $,Zi=new $,Ed=[1,0,0,0,1,0,0,0,1];function Tl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=t.dot(Zi),h=e.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Ge=new $,ia=new St,wd=0,Le=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var cr=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Td=new ti,$s=new $,Al=new $,wi=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Al)),this.expandByPoint($s.copy(t.center).sub(Al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ad=0,Cn=new ge,Rl=new Sn,_s=new $,xn=new ti,Ks=new ti,Jn=new $,sa=new $,ra=new $,Je=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,xn.min),ra.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(sa.addVectors(xn.min,Ks.min),ra.addVectors(xn.max,Ks.max),xn.expandByPoint(sa),xn.expandByPoint(ra)):(xn.expandByPoint(Ks.min),xn.expandByPoint(Ks.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Jn.fromBufferAttribute(o,h),c&&(_s.fromBufferAttribute(t,h),Jn.add(_s)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new $,c[O]=new $;let u=new $,_=new $,d=new $,p=new St,v=new St,R=new St,g=new $,l=new $;function x(O,T,m){h[O]=h[T]=h[m]=1,u.fromBufferAttribute(n,O),_.fromBufferAttribute(n,T),d.fromBufferAttribute(n,m),p.fromBufferAttribute(r,O),v.fromBufferAttribute(r,T),R.fromBufferAttribute(r,m),_.sub(u),d.sub(u),v.sub(p),R.sub(p);let M=1/(v.x*R.y-R.x*v.y);isFinite(M)&&(g.copy(_).multiplyScalar(R.y).addScaledVector(d,-v.y).multiplyScalar(M),l.copy(d).multiplyScalar(v.x).addScaledVector(_,-R.x).multiplyScalar(M),o[O].add(g),o[T].add(g),o[m].add(g),c[O].add(l),c[T].add(l),c[m].add(l))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let O=0,T=S.length;O<T;++O){let m=S[O],M=m.start,C=m.count;for(let I=M,P=Math.min(t.count,M+C);I<P;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new $,w=new $,A=new $,f=new $;function E(O){A.fromBufferAttribute(s,O),f.copy(A);let T=o[O];y.copy(T),y.sub(A.multiplyScalar(A.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(f.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(f,y).normalize()),w.crossVectors(f,T);let M=w.dot(c[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,M)}for(let O=0,T=n.count;O<T;++O)h[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,h=new $,u=new $,_=new $;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),R=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,R),a.fromBufferAttribute(e,g),u.subVectors(a,r),_.subVectors(s,r),u.cross(_),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,g),o.add(u),c.add(u),h.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(R,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),_.subVectors(s,r),u.cross(_),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,_=o.normalized,d=new h.constructor(c.length*u),p=0,v=0;for(let R=0,g=c.length;R<g;R++){o.isInterleavedBufferAttribute?p=c[R]*o.data.stride+o.offset:p=c[R]*u;for(let l=0;l<u;l++)d[v++]=h[p++]}return new Le(d,u,_)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,_=h.length;u<_;u++){let d=h[u],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let _=0,d=h.length;_<d;_++){let p=h[_];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],_=r[h];for(let d=0,p=_.length;d<p;d++)u.push(_[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let _=a[h];this.addGroup(_.start,_.count,_.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cl=new $,Rd=new $,Cd=new Qt,Wn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cl.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pd=0,Ti=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Fs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Ql,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new $,Pl=new $,aa=new $,oa=new $,ur=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),c=-oa.dot(aa),h=oa.lengthSq(),u=Math.abs(1-a*a),_,d,p,v;if(u>0)if(_=a*c-o,d=a*o-c,v=r*u,_>=0)if(d>=-v)if(d<=v){let R=1/u;_*=R,d*=R,p=_*(_+a*d+2*o)+d*(a*_+d+2*c)+h}else d=r,_=Math.max(0,-(a*d+o)),p=-_*_+d*(d+2*c)+h;else d=-r,_=Math.max(0,-(a*d+o)),p=-_*_+d*(d+2*c)+h;else d<=-v?(_=Math.max(0,-(-a*r+o)),d=_>0?-r:Math.min(Math.max(-r,-c),r),p=-_*_+d*(d+2*c)+h):d<=v?(_=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+h):(_=Math.max(0,-(a*r+o)),d=_>0?r:Math.min(Math.max(-r,-c),r),p=-_*_+d*(d+2*c)+h);else d=a>0?-r:r,_=Math.max(0,-(a*d+o)),p=-_*_+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Pl).addScaledVector(aa,d),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,_=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(t.min.z-d.z)*_,c=(t.max.z-d.z)*_):(o=(t.max.z-d.z)*_,c=(t.min.z-d.z)*_),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,u=o.z,_=t.x-a.x,d=t.y-a.y,p=t.z-a.z,v=e.x-a.x,R=e.y-a.y,g=e.z-a.z,l=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(c),w=Math.abs(h),A=Math.abs(u),f,E,O,T,m,M,C,I,P,N,D,F;if(y>=w&&y>=A?(O=c,M=_,P=v,F=l,c>=0?(f=h,E=u,T=d,m=p,C=R,I=g,N=x,D=S):(f=u,E=h,T=p,m=d,C=g,I=R,N=S,D=x)):w>=A?(O=h,M=d,P=R,F=x,h>=0?(f=u,E=c,T=p,m=_,C=g,I=v,N=S,D=l):(f=c,E=u,T=_,m=p,C=v,I=g,N=l,D=S)):(O=u,M=p,P=g,F=S,u>=0?(f=c,E=h,T=_,m=d,C=v,I=R,N=l,D=x):(f=h,E=c,T=d,m=_,C=R,I=v,N=x,D=l)),O===0)return null;let U=f/O,z=E/O,W=1/O,X=T-U*M,K=m-z*M,G=C-U*P,Z=I-z*P,q=N-U*F,st=D-z*F,et=q*Z-st*G,dt=X*st-K*q,Bt=G*K-Z*X;if(s){if(et<0||dt<0||Bt<0)return null}else if((et<0||dt<0||Bt<0)&&(et>0||dt>0||Bt>0))return null;let vt=et+dt+Bt;if(vt===0)return null;let Ut=W*(et*M+dt*P+Bt*F);return(vt>0?Ut<0:Ut>0)?null:this.at(Ut/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rh=new ge,Ji=new ur,la=new wi,ah=new $,ca=new $,ha=new $,ua=new $,oh=new $,lh=new $,ch=new $,da=new St,fa=new St,pa=new St,Il=new Ae,ma=new Ae,hh=new $,ga=new $,ze=class extends Sn{constructor(t=new Je,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ma.setScalar(0);for(let h=0,u=a.length;h<u;h++){let _=c[h];_!==0&&(Il.fromBufferAttribute(a[h],e),o?ma.addScaledVector(Il,_):ma.addScaledVector(Il.sub(n),_))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(la.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(la,ah)===null||Ji.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,_=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,R=d.length;v<R;v++){let g=d[v],l=a[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,w=S;y<w;y+=3){let A=o.getX(y),f=o.getX(y+1),E=o.getX(y+2);s=_a(this,l,t,n,h,u,_,A,f,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),R=Math.min(o.count,p.start+p.count);for(let g=v,l=R;g<l;g+=3){let x=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=_a(this,a,t,n,h,u,_,x,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,R=d.length;v<R;v++){let g=d[v],l=a[g.materialIndex],x=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,w=S;y<w;y+=3){let A=y,f=y+1,E=y+2;s=_a(this,l,t,n,h,u,_,A,f,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),R=Math.min(c.count,p.start+p.count);for(let g=v,l=R;g<l;g+=3){let x=g,S=g+1,y=g+2;s=_a(this,a,t,n,h,u,_,x,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Id(i,t,e,n,s,r,a,o){let c;if(t.side===dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Di,o),c===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ga);return h<e.near||h>e.far?null:{distance:h,point:ga.clone(),object:i}}function _a(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,ca),i.getVertexAttribute("position",c,ha),i.getVertexAttribute("position",h,ua);let u=Id(i,t,e,n,ca,ha,ua,hh);if(u){let _=new $;lr.getBarycoord(hh,ca,ha,ua,_),s&&(i.getVertexAttribute("uv",o,da),i.getVertexAttribute("uv",c,fa),i.getVertexAttribute("uv",h,pa),u.uv=new St().addScaledVector(da,_.x).addScaledVector(fa,_.y).addScaledVector(pa,_.z)),r&&(i.getVertexAttribute("uv1",o,da),i.getVertexAttribute("uv1",c,fa),i.getVertexAttribute("uv1",h,pa),u.uv1=new St().addScaledVector(da,_.x).addScaledVector(fa,_.y).addScaledVector(pa,_.z)),a&&(i.getVertexAttribute("normal",o,oh),i.getVertexAttribute("normal",c,lh),i.getVertexAttribute("normal",h,ch),u.normal=new $().addScaledVector(oh,_.x).addScaledVector(lh,_.y).addScaledVector(ch,_.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new $,materialIndex:0};lr.getNormal(ca,ha,ua,d.normal),u.face=d,u.barycoord=_}return u}var dr=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Fe,u=Fe,_,d){super(null,a,o,c,h,u,s,r,_,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new ge,uh=new ge,xa=[],dh=new ti,Ld=new ge,Qs=new ze,js=new wi,pr=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ld)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),dh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),js.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),uh.multiplyMatrices(n,xs),Qs.matrixWorld=uh,Qs.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,mo,Tn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new wi,Dd=new St(.5,.5),va=new $,Ri=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],u=r[4],_=r[5],d=r[6],p=r[7],v=r[8],R=r[9],g=r[10],l=r[11],x=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(h-a,p-u,l-v,w-x).normalize(),s[1].setComponents(h+a,p+u,l+v,w+x).normalize(),s[2].setComponents(h+o,p+_,l+R,w+S).normalize(),s[3].setComponents(h-o,p-_,l-R,w-S).normalize(),n)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(h-c,p-d,l-g,w-y).normalize();else if(s[4].setComponents(h-c,p-d,l-g,w-y).normalize(),e===In)s[5].setComponents(h+c,p+d,l+g,w+y).normalize();else if(e===ws)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=Dd.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new ge,Ha=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mr=class extends sn{constructor(t=[],e=_i,n,s,r,a,o,c,h,u){super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ln=class extends sn{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends sn{constructor(t,e,n=Xn,s,r,a,o=Fe,c=Fe,h,u=Qn,_=1){if(u!==Qn&&u!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:_};super(d,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends mi{constructor(t,e=Xn,n=_i,s,r,a=Fe,o=Fe,c,h=Qn){let u={width:t,height:t,depth:1},_=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],_=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(_,2));function v(R,g,l,x,S,y,w,A,f,E,O){let T=y/f,m=w/E,M=y/2,C=w/2,I=A/2,P=f+1,N=E+1,D=0,F=0,U=new $;for(let z=0;z<N;z++){let W=z*m-C;for(let X=0;X<P;X++){let K=X*T-M;U[R]=K*x,U[g]=W*S,U[l]=I,h.push(U.x,U.y,U.z),U[R]=0,U[g]=0,U[l]=A>0?1:-1,u.push(U.x,U.y,U.z),_.push(X/f),_.push(1-z/E),D+=1}}for(let z=0;z<E;z++)for(let W=0;W<f;W++){let X=d+W+P*z,K=d+W+P*(z+1),G=d+(W+1)+P*(z+1),Z=d+(W+1)+P*z;c.push(X,K,Z),c.push(K,G,Z),F+=6}o.addGroup(p,F,O),p+=F,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ke=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],_=[],d=[],p=[],v=0,R=[],g=n/2,l=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(p,2));function x(){let y=new $,w=new $,A=0,f=(e-t)/n;for(let E=0;E<=r;E++){let O=[],T=E/r,m=T*(e-t)+t;for(let M=0;M<=s;M++){let C=M/s,I=C*c+o,P=Math.sin(I),N=Math.cos(I);w.x=m*P,w.y=-T*n+g,w.z=m*N,_.push(w.x,w.y,w.z),y.set(P,f,N).normalize(),d.push(y.x,y.y,y.z),p.push(C,1-T),O.push(v++)}R.push(O)}for(let E=0;E<s;E++)for(let O=0;O<r;O++){let T=R[O][E],m=R[O+1][E],M=R[O+1][E+1],C=R[O][E+1];(t>0||O!==0)&&(u.push(T,m,C),A+=3),(e>0||O!==r-1)&&(u.push(m,M,C),A+=3)}h.addGroup(l,A,0),l+=A}function S(y){let w=v,A=new St,f=new $,E=0,O=y===!0?t:e,T=y===!0?1:-1;for(let M=1;M<=s;M++)_.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),v++;let m=v;for(let M=0;M<=s;M++){let I=M/s*c+o,P=Math.cos(I),N=Math.sin(I);f.x=O*N,f.y=g*T,f.z=O*P,_.push(f.x,f.y,f.z),d.push(0,T,0),A.x=P*.5+.5,A.y=N*.5*T+.5,p.push(A.x,A.y),v++}for(let M=0;M<s;M++){let C=w+M,I=m+M;y===!0?u.push(I,I+1,C):u.push(I+1,I,C),E+=3}h.addGroup(l,E,y===!0?1:2),l+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Va=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new $,y=new $,w=new $;for(let A=0;A<e.length;A+=3)p(e[A+0],S),p(e[A+1],y),p(e[A+2],w),c(S,y,w,x)}function c(x,S,y,w){let A=w+1,f=[];for(let E=0;E<=A;E++){f[E]=[];let O=x.clone().lerp(y,E/A),T=S.clone().lerp(y,E/A),m=A-E;for(let M=0;M<=m;M++)M===0&&E===A?f[E][M]=O:f[E][M]=O.clone().lerp(T,M/m)}for(let E=0;E<A;E++)for(let O=0;O<2*(A-E)-1;O++){let T=Math.floor(O/2);O%2===0?(d(f[E][T+1]),d(f[E+1][T]),d(f[E][T])):(d(f[E][T+1]),d(f[E+1][T+1]),d(f[E+1][T]))}}function h(x){let S=new $;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){let x=new $;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=g(x)/2/Math.PI+.5,w=l(x)/Math.PI+.5;a.push(y,1-w)}v(),_()}function _(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],w=a[x+4],A=Math.max(S,y,w),f=Math.min(S,y,w);A>.9&&f<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function v(){let x=new $,S=new $,y=new $,w=new $,A=new St,f=new St,E=new St;for(let O=0,T=0;O<r.length;O+=9,T+=6){x.set(r[O+0],r[O+1],r[O+2]),S.set(r[O+3],r[O+4],r[O+5]),y.set(r[O+6],r[O+7],r[O+8]),A.set(a[T+0],a[T+1]),f.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),w.copy(x).add(S).add(y).divideScalar(3);let m=g(w);R(A,T+0,x,m),R(f,T+2,S,m),R(E,T+4,y,m)}}function R(x,S,y,w){w<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function l(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new St:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,s=[],r=[],a=[],o=new $,c=new ge;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new $)}r[0]=new $,a[0]=new $;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),_=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),_<=h&&(h=_,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),_=Math.sin(this.aRotation),d=c-this.aX,p=h-this.aY;c=d*u-p*_+this.aX,h=d*_+p*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Is{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,_){let d=(a-r)/h-(o-r)/(h+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+_)+(c-o)/_;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ph=new $,mh=new $,Ll=new yc,Dl=new yc,Nl=new yc,Ki=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new $){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),h=mh);let _=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(_),p),R=Math.pow(_.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);R<1e-4&&(R=1),v<1e-4&&(v=R),g<1e-4&&(g=R),Ll.initNonuniformCatmullRom(h.x,_.x,d.x,u.x,v,R,g),Dl.initNonuniformCatmullRom(h.y,_.y,d.y,u.y,v,R,g),Nl.initNonuniformCatmullRom(h.z,_.z,d.z,u.z,v,R,g)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(h.x,_.x,d.x,u.x,this.tension),Dl.initCatmullRom(h.y,_.y,d.y,u.y,this.tension),Nl.initCatmullRom(h.z,_.z,d.z,u.z,this.tension));return n.set(Ll.calc(c),Dl.calc(c),Nl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Nd(i,t){let e=1-i;return e*e*t}function Ud(i,t){return 2*(1-i)*i*t}function Fd(i,t){return i*i*t}function er(i,t,e,n){return Nd(i,t)+Ud(i,e)+Fd(i,n)}function Bd(i,t){let e=1-i;return e*e*e*t}function Od(i,t){let e=1-i;return 3*e*e*i*t}function zd(i,t){return 3*(1-i)*i*i*t}function kd(i,t){return i*i*i*t}function nr(i,t,e,n,s){return Bd(i,t)+Od(i,e)+zd(i,n)+kd(i,s)}var xr=class extends En{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends En{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y),nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends En{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends En{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends En{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends En{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y),er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],_=s[a>s.length-3?s.length-1:a+2];return n.set(gh(o,c.x,h.x,u.x,_.x),gh(o,c.y,h.y,u.y,_.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Ki,CubicBezierCurve:xr,CubicBezierCurve3:Xa,EllipseCurve:Is,LineCurve:vr,LineCurve3:qa,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Mr,SplineCurve:br}),Za=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sr=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vr(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new xr(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Is(t,e,n,s,r,a,o,c);if(this.curves.length>0){let _=h.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class extends Sr{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sr().fromJSON(s))}return this}};function Gd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=qd(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,_=c;for(let d=e;d<s;d+=e){let p=i[d],v=i[d+1];p<o&&(o=p),v<c&&(c=v),p>u&&(u=p),v>_&&(_=v)}h=Math.max(u-o,_-c),h=h!==0?32767/h:0}return Er(r,a,e,o,c,h,0),a}function pu(i,t,e,n,s){let r;if(s===sf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_h(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_h(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(Tr(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Kd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?Vd(i,n,s,r):Hd(i)){t.push(c.i,i.i,h.i),Tr(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Wd(Qi(i),t),Er(i,t,e,n,s,r,2)):a===2&&Xd(i,t,e,n,s,r):Er(Qi(i),t,e,n,s,r,1);break}}}function Hd(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,u=Math.min(s,r,a),_=Math.min(o,c,h),d=Math.max(s,r,a),p=Math.max(o,c,h),v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=_&&v.y<=p&&tr(s,o,r,c,a,h,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Vd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,_=r.y,d=a.y,p=Math.min(o,c,h),v=Math.min(u,_,d),R=Math.max(o,c,h),g=Math.max(u,_,d),l=kl(p,v,t,e,n),x=kl(R,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=l&&y&&y.z<=x;){if(S.x>=p&&S.x<=R&&S.y>=v&&S.y<=g&&S!==s&&S!==a&&tr(o,u,c,_,h,d,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=R&&y.y>=v&&y.y<=g&&y!==s&&y!==a&&tr(o,u,c,_,h,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=l;){if(S.x>=p&&S.x<=R&&S.y>=v&&S.y<=g&&S!==s&&S!==a&&tr(o,u,c,_,h,d,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=R&&y.y>=v&&y.y<=g&&y!==s&&y!==a&&tr(o,u,c,_,h,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ls(n,s)&&gu(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return Qi(e)}function Xd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tf(a,o)){let c=_u(a,o);a=Qi(a,a.next),c=Qi(c,c.next),Er(a,t,e,n,s,r,0),Er(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function qd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=pu(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(jd(h))}s.sort(Yd);for(let r=0;r<s.length;r++)e=Zd(s[r],e);return e}function Yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zd(i,t){let e=Jd(i,t);if(!e)return t;let n=_u(e,i);return Qi(n,n.next),Qi(e,e.next)}function Jd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=n&&_>r&&(r=_,a=e.x<e.next.x?e:e.next,_===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&mu(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let _=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(_<u||_===u&&(e.x>a.x||e.x===a.x&&$d(a,e)))&&(a=e,u=_)}e=e.next}while(e!==o);return a}function $d(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Kd(i,t,e,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qd(s)}function Qd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&mu(i,t,e,n,s,r,a,o)}function tf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ef(i,t)&&(wr(i,t)&&wr(t,i)&&nf(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Ls(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function gu(i,t,e,n){let s=Ma(Ue(i,t,e)),r=Ma(Ue(i,t,n)),a=Ma(Ue(e,n,i)),o=Ma(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||a===0&&ya(e,i,n)||o===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ma(i){return i>0?1:i<0?-1:0}function ef(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function nf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _u(i,t){let e=Gl(i.i,i.x,i.y),n=Gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _h(i,t,e,n){let s=Gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Hl=class{static triangulate(t,e,n=2){return Gd(t,e,n)}},vn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xh(t),vh(n,t);let a=t.length;e.forEach(xh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,vh(n,e[c]);let o=Hl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function xh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Dn=class i extends Je{constructor(t=new un([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,_=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,l=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:rf,S,y=!1,w,A,f,E;if(l){S=l.getSpacedPoints(u),y=!0,d=!1;let nt=l.isCatmullRomCurve3?l.closed:!1;w=l.computeFrenetFrames(u,nt),A=new $,f=new $,E=new $}d||(g=0,p=0,v=0,R=0);let O=o.extractPoints(h),T=O.shape,m=O.holes;!vn.isClockWise(T)&&(T=T.reverse());for(let nt=0,ut=m.length;nt<ut;nt++){let ct=m[nt];vn.isClockWise(ct)&&(m[nt]=ct.reverse())}function C(nt){let ct=10000000000000001e-36,gt=nt[0];for(let bt=1;bt<=nt.length;bt++){let ht=bt%nt.length,ft=nt[ht],Pt=ft.x-gt.x,Ot=ft.y-gt.y,qt=Pt*Pt+Ot*Ot,V=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(gt.x),Math.abs(gt.y)),Wt=ct*V*V;if(qt<=Wt){nt.splice(ht,1),bt--;continue}gt=ft}}C(T),m.forEach(C);let I=m.length,P=T;for(let nt=0;nt<I;nt++){let ut=m[nt];T=T.concat(ut)}function N(nt,ut,ct){return ut||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,ct)}let D=T.length;function F(nt,ut,ct){let gt,bt,ht,ft=nt.x-ut.x,Pt=nt.y-ut.y,Ot=ct.x-nt.x,qt=ct.y-nt.y,V=ft*ft+Pt*Pt,Wt=ft*qt-Pt*Ot;if(Math.abs(Wt)>Number.EPSILON){let jt=Math.sqrt(V),ye=Math.sqrt(Ot*Ot+qt*qt),Et=ut.x-Pt/jt,Ce=ut.y+ft/jt,Yt=ct.x-qt/ye,$t=ct.y+Ot/ye,k=((Yt-Et)*qt-($t-Ce)*Ot)/(ft*qt-Pt*Ot);gt=Et+ft*k-nt.x,bt=Ce+Pt*k-nt.y;let L=gt*gt+bt*bt;if(L<=2)return new St(gt,bt);ht=Math.sqrt(L/2)}else{let jt=!1;ft>Number.EPSILON?Ot>Number.EPSILON&&(jt=!0):ft<-Number.EPSILON?Ot<-Number.EPSILON&&(jt=!0):Math.sign(Pt)===Math.sign(qt)&&(jt=!0),jt?(gt=-Pt,bt=ft,ht=Math.sqrt(V)):(gt=ft,bt=Pt,ht=Math.sqrt(V/2))}return new St(gt/ht,bt/ht)}let U=[];for(let nt=0,ut=P.length,ct=ut-1,gt=nt+1;nt<ut;nt++,ct++,gt++)ct===ut&&(ct=0),gt===ut&&(gt=0),U[nt]=F(P[nt],P[ct],P[gt]);let z=[],W,X=U.concat();for(let nt=0,ut=I;nt<ut;nt++){let ct=m[nt];W=[];for(let gt=0,bt=ct.length,ht=bt-1,ft=gt+1;gt<bt;gt++,ht++,ft++)ht===bt&&(ht=0),ft===bt&&(ft=0),W[gt]=F(ct[gt],ct[ht],ct[ft]);z.push(W),X=X.concat(W)}let K;if(g===0)K=vn.triangulateShape(P,m);else{let nt=[],ut=[];for(let ct=0;ct<g;ct++){let gt=ct/g,bt=p*Math.cos(gt*Math.PI/2),ht=v*Math.sin(gt*Math.PI/2)+R;for(let ft=0,Pt=P.length;ft<Pt;ft++){let Ot=N(P[ft],U[ft],ht);dt(Ot.x,Ot.y,-bt),gt===0&&nt.push(Ot)}for(let ft=0,Pt=I;ft<Pt;ft++){let Ot=m[ft];W=z[ft];let qt=[];for(let V=0,Wt=Ot.length;V<Wt;V++){let jt=N(Ot[V],W[V],ht);dt(jt.x,jt.y,-bt),gt===0&&qt.push(jt)}gt===0&&ut.push(qt)}}K=vn.triangulateShape(nt,ut)}let G=K.length,Z=v+R;for(let nt=0;nt<D;nt++){let ut=d?N(T[nt],X[nt],Z):T[nt];y?(f.copy(w.normals[0]).multiplyScalar(ut.x),A.copy(w.binormals[0]).multiplyScalar(ut.y),E.copy(S[0]).add(f).add(A),dt(E.x,E.y,E.z)):dt(ut.x,ut.y,0)}for(let nt=1;nt<=u;nt++)for(let ut=0;ut<D;ut++){let ct=d?N(T[ut],X[ut],Z):T[ut];y?(f.copy(w.normals[nt]).multiplyScalar(ct.x),A.copy(w.binormals[nt]).multiplyScalar(ct.y),E.copy(S[nt]).add(f).add(A),dt(E.x,E.y,E.z)):dt(ct.x,ct.y,_/u*nt)}for(let nt=g-1;nt>=0;nt--){let ut=nt/g,ct=p*Math.cos(ut*Math.PI/2),gt=v*Math.sin(ut*Math.PI/2)+R;for(let bt=0,ht=P.length;bt<ht;bt++){let ft=N(P[bt],U[bt],gt);dt(ft.x,ft.y,_+ct)}for(let bt=0,ht=m.length;bt<ht;bt++){let ft=m[bt];W=z[bt];for(let Pt=0,Ot=ft.length;Pt<Ot;Pt++){let qt=N(ft[Pt],W[Pt],gt);y?dt(qt.x,qt.y+S[u-1].y,S[u-1].x+ct):dt(qt.x,qt.y,_+ct)}}}q(),st();function q(){let nt=s.length/3;if(d){let ut=0,ct=D*ut;for(let gt=0;gt<G;gt++){let bt=K[gt];Bt(bt[2]+ct,bt[1]+ct,bt[0]+ct)}ut=u+g*2,ct=D*ut;for(let gt=0;gt<G;gt++){let bt=K[gt];Bt(bt[0]+ct,bt[1]+ct,bt[2]+ct)}}else{for(let ut=0;ut<G;ut++){let ct=K[ut];Bt(ct[2],ct[1],ct[0])}for(let ut=0;ut<G;ut++){let ct=K[ut];Bt(ct[0]+D*u,ct[1]+D*u,ct[2]+D*u)}}n.addGroup(nt,s.length/3-nt,0)}function st(){let nt=s.length/3,ut=0;et(P,ut),ut+=P.length;for(let ct=0,gt=m.length;ct<gt;ct++){let bt=m[ct];et(bt,ut),ut+=bt.length}n.addGroup(nt,s.length/3-nt,1)}function et(nt,ut){let ct=nt.length;for(;--ct>=0;){let gt=ct,bt=ct-1;bt<0&&(bt=nt.length-1);for(let ht=0,ft=u+g*2;ht<ft;ht++){let Pt=D*ht,Ot=D*(ht+1),qt=ut+gt+Pt,V=ut+bt+Pt,Wt=ut+bt+Ot,jt=ut+gt+Ot;vt(qt,V,Wt,jt)}}}function dt(nt,ut,ct){c.push(nt),c.push(ut),c.push(ct)}function Bt(nt,ut,ct){Ut(nt),Ut(ut),Ut(ct);let gt=s.length/3,bt=x.generateTopUV(n,s,gt-3,gt-2,gt-1);Gt(bt[0]),Gt(bt[1]),Gt(bt[2])}function vt(nt,ut,ct,gt){Ut(nt),Ut(ut),Ut(gt),Ut(ut),Ut(ct),Ut(gt);let bt=s.length/3,ht=x.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);Gt(ht[0]),Gt(ht[1]),Gt(ht[3]),Gt(ht[1]),Gt(ht[2]),Gt(ht[3])}function Ut(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Gt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return af(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},rf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new St(r,a),new St(o,c),new St(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],_=t[n*3+2],d=t[s*3],p=t[s*3+1],v=t[s*3+2],R=t[r*3],g=t[r*3+1],l=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new St(a,1-c),new St(h,1-_),new St(d,1-v),new St(R,1-l)]:[new St(o,1-c),new St(u,1-_),new St(p,1-v),new St(g,1-l)]}};function af(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ar=class i extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var we=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,_=t/o,d=e/c,p=[],v=[],R=[],g=[];for(let l=0;l<u;l++){let x=l*d-a;for(let S=0;S<h;S++){let y=S*_-r;v.push(y,-x,0),R.push(0,0,1),g.push(S/o),g.push(1-l/c)}}for(let l=0;l<c;l++)for(let x=0;x<o;x++){let S=x+h*l,y=x+h*(l+1),w=x+1+h*(l+1),A=x+1+h*l;p.push(S,y,A),p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new de(v,3)),this.setAttribute("normal",new de(R,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rr=class i extends Je{constructor(t=new un([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(r,3)),this.setAttribute("uv",new de(a,2));function h(u){let _=s.length/3,d=u.extractPoints(e),p=d.shape,v=d.holes;vn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,l=v.length;g<l;g++){let x=v[g];vn.isClockWise(x)===!0&&(v[g]=x.reverse())}let R=vn.triangulateShape(p,v);for(let g=0,l=v.length;g<l;g++){let x=v[g];p=p.concat(x)}for(let g=0,l=p.length;g<l;g++){let x=p[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,l=R.length;g<l;g++){let x=R[g],S=x[0]+_,y=x[1]+_,w=x[2]+_;n.push(S,y,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return of(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function of(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ke=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],_=new $,d=new $,p=[],v=[],R=[],g=[];for(let l=0;l<=n;l++){let x=[],S=l/n,y=a+S*o,w=t*Math.cos(y),A=Math.sqrt(t*t-w*w),f=0;l===0&&a===0?f=.5/e:l===n&&c===Math.PI&&(f=-.5/e);for(let E=0;E<=e;E++){let O=E/e,T=s+O*r;_.x=-A*Math.cos(T),_.y=w,_.z=A*Math.sin(T),v.push(_.x,_.y,_.z),d.copy(_).normalize(),R.push(d.x,d.y,d.z),g.push(O+f,1-S),x.push(h++)}u.push(x)}for(let l=0;l<n;l++)for(let x=0;x<e;x++){let S=u[l][x+1],y=u[l][x],w=u[l+1][x],A=u[l+1][x+1];(l!==0||a>0)&&p.push(S,y,A),(l!==n-1||c<Math.PI)&&p.push(y,w,A)}this.setIndex(p),this.setAttribute("position",new de(v,3)),this.setAttribute("normal",new de(R,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gi=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],u=[],_=[],d=new $,p=new $,v=new $;for(let R=0;R<=n;R++){let g=a+R/n*o;for(let l=0;l<=s;l++){let x=l/s*r;p.x=(t+e*Math.cos(g))*Math.cos(x),p.y=(t+e*Math.cos(g))*Math.sin(x),p.z=e*Math.sin(g),h.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),v.subVectors(p,d).normalize(),u.push(v.x,v.y,v.z),_.push(l/s),_.push(R/n)}}for(let R=1;R<=n;R++)for(let g=1;g<=s;g++){let l=(s+1)*R+g-1,x=(s+1)*(R-1)+g-1,S=(s+1)*(R-1)+g,y=(s+1)*R+g;c.push(l,x,y),c.push(x,S,y)}this.setIndex(c),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ds=class i extends Je{constructor(t=new Mr(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new $,c=new $,h=new St,u=new $,_=[],d=[],p=[],v=[];R(),this.setIndex(v),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(p,2));function R(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),x(),l()}function g(S){u=t.getPointAt(S/e,u);let y=a.normals[S],w=a.binormals[S];for(let A=0;A<=s;A++){let f=A/s*Math.PI*2,E=Math.sin(f),O=-Math.cos(f);c.x=O*y.x+E*w.x,c.y=O*y.y+E*w.y,c.z=O*y.z+E*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,_.push(o.x,o.y,o.z)}}function l(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let w=(s+1)*(S-1)+(y-1),A=(s+1)*S+(y-1),f=(s+1)*S+y,E=(s+1)*(S-1)+y;v.push(w,A,E),v.push(A,f,E)}}function x(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)h.x=S/e,h.y=y/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yh(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let s in n)t[s]=n[s]}return t}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var xu={clone:ss,merge:an},cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cf,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},De=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $a=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,o=2*e-n;break;case zl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,c=2*n-e;break;case zl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,_=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),R=v*v,g=R*v,l=-d*g+2*d*R-d*v,x=(1+d)*g+(-1.5-2*d)*R+(-.5+d)*v+1,S=(-1-p)*g+(1.5+p)*R+.5*v,y=p*g-p*R;for(let w=0;w!==o;++w)r[w]=l*a[u+w]+x*a[h+w]+S*a[c+w]+y*a[_+w];return r}},ja=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),_=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*_+a[c+d]*u;return r}},to=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this.inTangents,_=this.outTangents;if(!u||!_){let v=(n-e)/(s-e),R=1-v;for(let g=0;g!==o;++g)r[g]=a[h+g]*R+a[c+g]*v;return r}let d=o*2,p=t-1;for(let v=0;v!==o;++v){let R=a[h+v],g=a[c+v],l=p*d+v*2,x=_[l],S=_[l+1],y=t*d+v*2,w=u[y],A=u[y+1],f=df(n,e,x,w,s);r[v]=vu(f,R,S,A,g)}return r}};function vu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function uf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function df(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=vu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=uf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ba(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Fl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ba(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ba(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&hd(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Jt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let _=o*n,d=_-n,p=_+n;for(let v=0;v!==n;++v){let R=e[_+v];if(R!==e[d+v]||R!==e[p+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let _=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[_+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ba;var Pi=class extends wn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ir;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)nn.slerpFlat(r,0,a,h-o,a,h,c);return r}},Cr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends wn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ir;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Sh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Sh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,_){return h.push(u,_),this},this.removeHandler=function(u){let _=h.indexOf(u);return _!==-1&&h.splice(_,2),this},this.getHandler=function(u){for(let _=0,d=h.length;_<d;_+=2){let p=h[_],v=h[_+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yu=new ao,Ns=class{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,oo=class extends Ns{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ra.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let _=ys.get(a);_===void 0&&(_=[],ys.set(a,_)),_.push({onLoad:e,onError:s})}return a}let o=Ts("img");function c(){u(),e&&e(this);let _=ys.get(this)||[];for(let d=0;d<_.length;d++){let p=_[d];p.onLoad&&p.onLoad(this)}ys.delete(this),r.manager.itemEnd(t)}function h(_){u(),s&&s(_),Ra.remove(`image:${t}`);let d=ys.get(this)||[];for(let p=0;p<d.length;p++){let v=d[p];v.onError&&v.onError(_)}ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Pr=class extends Ns{constructor(t){super(t)}load(t,e,n,s){let r=new sn,a=new oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ir=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ul=new ge,Eh=new $,wh=new $,lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eh),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new $,Ea=new nn,$n=new $,Lr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,Ea,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,Ea,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new $,Th=new St,Ah=new St,hn=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ah),e.subVectors(Ah,Th)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends lo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ur=class extends Ir{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ms=-90,bs=1,Li=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ms,bs,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ms,bs,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ms,bs,t,e);o.layers=this.layers,this.add(o);let c=new hn(Ms,bs,t,e);c.layers=this.layers,this.add(c);let h=new hn(Ms,bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,_=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(_,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},co=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",ff=new RegExp("["+bc+"]","g"),Sc="[^"+bc+"]",pf="[^"+bc.replace("\\.","")+"]",mf=/((?:WC+[\/:])*)/.source.replace("WC",Sc),gf=/(WCOD+)?/.source.replace("WCOD",pf),_f=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),vf=new RegExp("^"+mf+gf+_f+xf+"$"),yf=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],Wl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ff,"")}static parseTrackName(t){let e=vf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Wl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var Rh=new ge,Fr=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(Ch),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xl(t[s],this,n,e);return n.sort(Ch),n}};function Ch(i,t){return i.distance-t.distance}function Xl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xl(r[a],t,e,!0)}}var ql=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ec(i,t,e,n){let s=Mf(n);switch(e){case dc:return i*t;case mo:return i*t/s.components*s.byteLength;case go:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case _o:return i*t*2/s.components*s.byteLength;case fc:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case vo:case Mo:return Math.max(i,8)*Math.max(t,8)/2;case So:case Eo:case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Vr:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wr:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mf(i){switch(i){case pn:case lc:return{byteLength:1,components:1};case Bs:case cc:case An:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Xn:case uo:case Tn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sf(i){let t=new WeakMap;function e(c,h){let u=c.array,_=c.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,_),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,u){let _=h.array,d=h.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,_);else{d.sort(s);let p=0;for(let v=1;v<d.length;v++){let R=d[p],g=d[v];g.start<=R.start+R.count+1?R.count=Math.max(R.count,g.start+g.count-R.start):(++p,d[p]=g)}d.length=p+1;for(let v=0,R=d.length;v<R;v++){let g=d[v];i.bufferSubData(u,g.start*_.BYTES_PER_ELEMENT,_,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let _=t.get(c);(!_||_.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:r,remove:a,update:o}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mp=`#ifdef USE_ANISOTROPY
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,bp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Ef,alphahash_pars_fragment:wf,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:If,batching_pars_vertex:Lf,batching_vertex:Df,begin_vertex:Nf,beginnormal_vertex:Uf,bsdfs:Ff,iridescence_fragment:Bf,bumpmap_pars_fragment:Of,clipping_planes_fragment:zf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Hf,color_fragment:Vf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:qf,common:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Jf,displacementmap_vertex:$f,emissivemap_fragment:Kf,emissivemap_pars_fragment:Qf,colorspace_fragment:jf,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:ap,fog_pars_vertex:op,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:_p,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:yp,lights_physical_pars_fragment:Mp,lights_fragment_begin:bp,lights_fragment_maps:Sp,lights_fragment_end:Ep,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Ip,map_particle_fragment:Lp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Up,morphinstance_vertex:Fp,morphcolor_vertex:Bp,morphnormal_vertex:Op,morphtarget_pars_vertex:zp,morphtarget_vertex:kp,normal_fragment_begin:Gp,normal_fragment_maps:Hp,normal_pars_fragment:Vp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:$p,opaque_fragment:Kp,packing:Qp,premultiplied_alpha_fragment:jp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:hm,skinning_vertex:um,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:_m,transmission_pars_fragment:xm,uv_pars_fragment:vm,uv_pars_vertex:ym,uv_vertex:Mm,worldpos_vertex:bm,background_vert:Sm,background_frag:Em,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distance_vert:Im,distance_frag:Lm,equirect_vert:Dm,equirect_frag:Nm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Bm,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:km,meshmatcap_vert:Gm,meshmatcap_frag:Hm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:Jm,meshtoon_frag:$m,points_vert:Km,points_frag:Qm,shadow_vert:jm,shadow_frag:t0,sprite_vert:e0,sprite_frag:n0},rs=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ts});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===ns&&(e.minFilter=Ze),new Li(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Li(1,10,null),this._boxMesh=new ze(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,t,e){return new rs(i,{minFilter:ns,generateMipmaps:t,type:An,colorSpace:sr,depthBuffer:e})}function Gs(i,t,e){return new ei({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:dn,blending:ts,depthTest:!1,depthWrite:!1})}function Mu(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i0=256,Su=256,s0=512,Ac=class{constructor(t){this._cubeMapGenerator=new jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($o(6/r),16),i0),o=Math.min(2*a,Su),c=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=Ze);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r0());let d=this._blurMaterial.uniforms;return d.envMap.value=_.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(_.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_i||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($o(s),Su),s0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ri={basic:{uniforms:an([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:an([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:an([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:an([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:an([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:an([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:an([Ft.points,Ft.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:an([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:an([Ft.common,Ft.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:an([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:an([Ft.sprite,Ft.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:an([Ft.common,Ft.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:an([Ft.lights,Ft.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ri.physical={uniforms:an([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Ko={r:0,b:0,g:0},a0=new ge,Vu=new Qt;Vu.set(-1,0,0,0,1,0,0,0,1);function o0(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,c,h,u=null,_=0,d=null,p=new WeakMap,v=null;function R(w){let A=w.isScene===!0?w.background:null;if(A&&A.isTexture){let f=A.mapping;(f===_i||f===Ni||f===Ui||f===Or)&&w.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(w):A=t.get(A)}return A}function g(w){let A=w.background,f=p.get(w);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(w,f));let E=w.backgroundBlurriness;if(f.texture!==A||f.version!==A.pmremVersion||f.blurriness!==E){let O=A.image;if(!(O&&(A.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;v===null&&(v=new Ac(i)),f.renderTarget=v.fromTexture(A,E,f.renderTarget),f.texture!==A&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),A.addEventListener("dispose",f.onTextureDispose),f.texture=A),f.version=A.pmremVersion,f.blurriness=E}return f.renderTarget.texture}function l(w){let A=!1,f=R(w);f===null?S(a,o):f&&f.isColor&&(S(f,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,A){let f=R(A);f&&f.isCubeTexture?(h===void 0&&(h=new ze(new rn(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ss(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,O,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(A.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Vu),h.material.toneMapped=me.getTransfer(f.colorSpace)!==be,(u!==f||_!==f.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=f,_=f.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new ze(new we(2,2),new ei({name:"BackgroundMaterial",uniforms:ss(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=me.getTransfer(f.colorSpace)!==be,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||_!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,_=f.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function S(w,A){w.getRGB(Ko,Mc(i)),e.buffers.color.setClear(Ko.r,Ko.g,Ko.b,A,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(w,A=1){a.set(w),o=A,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:l,addToRenderList:x,dispose:y}}function l0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(m,M,C,I,P){let N=!1,D=_(m,I,C,M);r!==D&&(r=D,h(r.object)),N=p(m,I,C,P),N&&v(m,I,C,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(m,M,C,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function h(m){return i.bindVertexArray(m)}function u(m){return i.deleteVertexArray(m)}function _(m,M,C,I){let P=I.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let D=m.isInstancedMesh===!0?m.id:0,F=N[D];F===void 0&&(F={},N[D]=F);let U=F[C.id];U===void 0&&(U={},F[C.id]=U);let z=U[P];return z===void 0&&(z=d(c()),U[P]=z),z}function d(m){let M=[],C=[],I=[];for(let P=0;P<e;P++)M[P]=0,C[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:I,object:m,attributes:{},index:null}}function p(m,M,C,I){let P=r.attributes,N=M.attributes,D=0,F=C.getAttributes();for(let U in F)if(F[U].location>=0){let W=P[U],X=N[U];if(X===void 0&&(U==="instanceMatrix"&&m.instanceMatrix&&(X=m.instanceMatrix),U==="instanceColor"&&m.instanceColor&&(X=m.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function v(m,M,C,I){let P={},N=M.attributes,D=0,F=C.getAttributes();for(let U in F)if(F[U].location>=0){let W=N[U];W===void 0&&(U==="instanceMatrix"&&m.instanceMatrix&&(W=m.instanceMatrix),U==="instanceColor"&&m.instanceColor&&(W=m.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),P[U]=X,D++}r.attributes=P,r.attributesNum=D,r.index=I}function R(){let m=r.newAttributes;for(let M=0,C=m.length;M<C;M++)m[M]=0}function g(m){l(m,0)}function l(m,M){let C=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;C[m]=1,I[m]===0&&(i.enableVertexAttribArray(m),I[m]=1),P[m]!==M&&(i.vertexAttribDivisor(m,M),P[m]=M)}function x(){let m=r.newAttributes,M=r.enabledAttributes;for(let C=0,I=M.length;C<I;C++)M[C]!==m[C]&&(i.disableVertexAttribArray(C),M[C]=0)}function S(m,M,C,I,P,N,D){D===!0?i.vertexAttribIPointer(m,M,C,P,N):i.vertexAttribPointer(m,M,C,I,P,N)}function y(m,M,C,I){R();let P=I.attributes,N=C.getAttributes(),D=M.defaultAttributeValues;for(let F in N){let U=N[F];if(U.location>=0){let z=P[F];if(z===void 0&&(F==="instanceMatrix"&&m.instanceMatrix&&(z=m.instanceMatrix),F==="instanceColor"&&m.instanceColor&&(z=m.instanceColor)),z!==void 0){let W=z.normalized,X=z.itemSize,K=t.get(z);if(K===void 0)continue;let G=K.buffer,Z=K.type,q=K.bytesPerElement,st=Z===i.INT||Z===i.UNSIGNED_INT||z.gpuType===uo;if(z.isInterleavedBufferAttribute){let et=z.data,dt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,Bt=z.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let vt=0;vt<U.locationSize;vt++)l(U.location+vt,et.meshPerAttribute);m.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let vt=0;vt<U.locationSize;vt++)g(U.location+vt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let vt=0;vt<U.locationSize;vt++)S(U.location+vt,X/U.locationSize,Z,W,dt*q,(Bt+X/U.locationSize*vt)*q,st)}else{if(z.isInstancedBufferAttribute){for(let et=0;et<U.locationSize;et++)l(U.location+et,z.meshPerAttribute);m.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let et=0;et<U.locationSize;et++)g(U.location+et);i.bindBuffer(i.ARRAY_BUFFER,G);for(let et=0;et<U.locationSize;et++)S(U.location+et,X/U.locationSize,Z,W,X*q,X/U.locationSize*et*q,st)}}else if(D!==void 0){let W=D[F];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(U.location,W);break;case 3:i.vertexAttrib3fv(U.location,W);break;case 4:i.vertexAttrib4fv(U.location,W);break;default:i.vertexAttrib1fv(U.location,W)}}}}x()}function w(){O();for(let m in n){let M=n[m];for(let C in M){let I=M[C];for(let P in I){let N=I[P];for(let D in N)u(N[D].object),delete N[D];delete I[P]}}delete n[m]}}function A(m){if(n[m.id]===void 0)return;let M=n[m.id];for(let C in M){let I=M[C];for(let P in I){let N=I[P];for(let D in N)u(N[D].object),delete N[D];delete I[P]}}delete n[m.id]}function f(m){for(let M in n){let C=n[M];for(let I in C){let P=C[I];if(P[m.id]===void 0)continue;let N=P[m.id];for(let D in N)u(N[D].object),delete N[D];delete P[m.id]}}}function E(m){for(let M in n){let C=n[M],I=m.isInstancedMesh===!0?m.id:0,P=C[I];if(P!==void 0){for(let N in P){let D=P[N];for(let F in D)u(D[F].object),delete D[F];delete P[N]}delete C[I],Object.keys(C).length===0&&delete n[M]}}}function O(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:f,initAttributes:R,enableAttribute:g,disableUnusedAttributes:x}}function c0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function h0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==qn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let E=f===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==pn&&f!==Tn&&!E&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(Kt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:_,maxTextures:p,maxVertexTextures:v,maxTextureSize:R,maxCubemapSize:g,maxAttributes:l,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:A}}function u0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(_,d){let p=_.length!==0||d||n!==0||s;return s=d,n=_.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,d){e=u(_,d,0)},this.setState=function(_,d,p){let v=_.clippingPlanes,R=_.clipIntersection,g=_.clipShadows,l=i.get(_);if(!s||v===null||v.length===0||r&&!g)r?u(null):h();else{let x=r?0:n,S=x*4,y=l.clippingState||null;c.value=y,y=u(v,d,S,p);for(let w=0;w!==S;++w)y[w]=e[w];l.clippingState=y,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(_,d,p,v){let R=_!==null?_.length:0,g=null;if(R!==0){if(g=c.value,v!==!0||g===null){let l=p+R*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<l)&&(g=new Float32Array(l));for(let S=0,y=p;S!==R;++S,y+=4)a.copy(_[S]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,g}}var Eu=256,d0=3,f0=20,Wu=256,Xu=16,p0=3,m0=new $,g0=new se,ks=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=m0}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let _=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,R=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,R===null&&(t.background=c.getClearColor(g0));let g=new Li(n,s,u);return g.position.copy(o),g.update(c,t),c.autoClear=_,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=v,t.background=R,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eu,$o(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Ni?this._setSize(t.image.length===0?Eu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-d0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_0(),this._integrationMaterial=x0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-p0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Wu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function _0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wu}u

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
	`)}function x0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function v0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f0}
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
	`)}function y0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ui||p===Or)if(t.has(d)){let v=t.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let R=new rs(v.height);return R.fromEquirectangularTexture(i,d),t.set(d,R),d.addEventListener("dispose",h),o(R.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,v=p===Ui||p===Or,R=p===_i||p===Ni;if(v||R){let g=e.get(d),l=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==l)return n===null&&(n=new ks(i)),g=v?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return v&&x&&x.height>0||R&&x&&c(x)?(n===null&&(n=new ks(i)),g=v?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===Ui?d.mapping=_i:p===Or&&(d.mapping=Ni),d}function c(d){let p=0,v=6;for(let R=0;R<v;R++)d[R]!==void 0&&p++;return p===v}function h(d){let p=d.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function M0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function b0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let R=r.get(v);R&&(t.remove(R),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function h(v,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),e.memory.geometries++),R}function u(v){let R=v.attributes;for(let g in R)t.update(R[g],i.ARRAY_BUFFER)}function _(v){let R=v.index,g=v.attributes.position,l=0;if(g===void 0)return;let x=R!==null?R.count:g.count-1,S=g.count>=65535?hr:cr,y=new S(Math.ceil(x/3)*6,1),w=y.array;if(R!==null){let f=R.array;l=R.version;for(let E=0,O=0;E<x;E+=3){let T=f[E+0],m=f[E+1],M=f[E+2];w[O++]=T,w[O++]=m,w[O++]=m,w[O++]=M,w[O++]=M,w[O++]=T}}else{l=g.version;for(let f=0,E=0;f<x;f+=3){let O=f+0,T=f+1,m=f+2;w[E++]=O,w[E++]=T,w[E++]=T,w[E++]=m,w[E++]=m,w[E++]=O}}y.version=l;let A=r.get(v);A&&t.remove(A),r.set(v,y)}function d(v){let R=r.get(v);if(R){let g=v.index;g!==null&&R.version<g.version&&_(v)}else _(v);return r.get(v)}function p(){for(let v in s){let R=s[v].deref();R!==void 0&&c(R)}}return{get:h,update:u,getWireframeAttribute:d,dispose:p}}function S0(i,t,e){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function c(_,d){i.drawElements(n,d,r,_*a),e.update(d,n,1)}function h(_,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,_*a,p),e.update(d,n,p))}function u(_,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,_,0,p);let R=0;for(let g=0;g<p;g++)R+=d[g];e.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function E0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==_){let O=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;p===!0&&(S=1),v===!0&&(S=2),R===!0&&(S=3);let y=o.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*w*4*_),f=new ar(A,y,w,_);f.type=Tn,f.needsUpdate=!0;let E=S*4;for(let T=0;T<_;T++){let m=g[T],M=l[T],C=x[T],I=y*w*4*T;for(let P=0;P<m.count;P++){let N=P*E;p===!0&&(s.fromBufferAttribute(m,P),A[I+N+0]=s.x,A[I+N+1]=s.y,A[I+N+2]=s.z,A[I+N+3]=0),v===!0&&(s.fromBufferAttribute(M,P),A[I+N+4]=s.x,A[I+N+5]=s.y,A[I+N+6]=s.z,A[I+N+7]=0),R===!0&&(s.fromBufferAttribute(C,P),A[I+N+8]=s.x,A[I+N+9]=s.y,A[I+N+10]=s.z,A[I+N+11]=C.itemSize===4?s.w:1)}}d={count:_,texture:f,size:new St(y,w)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let R=0;R<h.length;R++)p+=h[R];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function T0(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,_=h.geometry,d=t.get(h,_);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var A0={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[Br]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function R0(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,u=new Je;u.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new de([0,2,0,0,2,0],2));let _=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(u,_),p=new Dr(-1,1,1,-1,0,1),v=null,R=null,g=!1,l,x=null,S=[],y=!1,w=performance.now();this.setSize=function(A,f){a.setSize(A,f),o!==null&&o.setSize(A,f),c!==null&&c.setSize(A,f);for(let E=0;E<S.length;E++){let O=S[E];O.setSize&&O.setSize(A,f)}},this.setEffects=function(A){S=A,y=S.length>0&&S[0].isRenderPass===!0;let f=a.width,E=a.height;S.length>0&&o===null&&(o=new Mn(f,E,{type:An,depthBuffer:!1,stencilBuffer:!1}),c=new Mn(f,E,{type:An,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&S.some(T=>T.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&h===null&&(h=new mi(f,E),r===!0&&(h.format=ii,h.type=is)),a.dispose(),a.depthTexture=O?h:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let T=0;T<S.length;T++){let m=S[T];m.setSize&&m.setSize(f,E),O&&m.needsDepthTexture===!0&&m.setDepthTexture&&m.setDepthTexture(h)}},this.begin=function(A,f){if(g||A.toneMapping===ni&&S.length===0)return!1;if(x=f,f!==null){let E=f.width,O=f.height;(a.width!==E||a.height!==O)&&this.setSize(E,O)}return y===!1&&A.setRenderTarget(a),l=A.toneMapping,A.toneMapping=ni,!0},this.hasRenderPass=function(){return y},this.end=function(A){A.toneMapping=l,g=!0;let f=performance.now(),E=(f-w)/1e3;w=f;let O=a,T=o;for(let m=0;m<S.length;m++){let M=S[m];M.enabled!==!1&&(M.render(A,T,O,E),M.needsSwap!==!1&&(O=T,T=T===o?c:o))}if(v!==A.outputColorSpace||R!==A.toneMapping){v=A.outputColorSpace,R=A.toneMapping,_.defines={},me.getTransfer(v)===be&&(_.defines.SRGB_TRANSFER="");let m=A0[R];m&&(_.defines[m]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=O.texture,A.setRenderTarget(x),A.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),_.dispose()}}var qu=new sn,Yu=new mi(1,1),Zu=new gr(1),Ju=new ar,$u=new Ga,Ku=new mr,wu=[],Tu=[],Au=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function D0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),qe(e,n)}}function N0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),qe(e,n)}}function U0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),qe(e,n)}}function F0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function il(i){return i.version===0&&(i.compareFunction=gc,i.needsUpdate=!0),i}function W0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=il(Yu):r=qu,e.setTexture2D(t||r,s)}function X0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=il(Zu):r=Ku,e.setTextureCube(t||r,s)}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ju,s)}function Z0(i){switch(i){case 5126:return C0;case 35664:return P0;case 35665:return I0;case 35666:return L0;case 35674:return D0;case 35675:return N0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return B0;case 35668:case 35672:return O0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return G0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function J0(i,t){i.uniform1fv(this.addr,t)}function $0(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function K0(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Q0(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function j0(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tg(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function eg(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ng(i,t){i.uniform1iv(this.addr,t)}function ig(i,t){i.uniform2iv(this.addr,t)}function sg(i,t){i.uniform3iv(this.addr,t)}function rg(i,t){i.uniform4iv(this.addr,t)}function ag(i,t){i.uniform1uiv(this.addr,t)}function og(i,t){i.uniform2uiv(this.addr,t)}function lg(i,t){i.uniform3uiv(this.addr,t)}function cg(i,t){i.uniform4uiv(this.addr,t)}function hg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=il(Yu):a=qu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ug(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$u,r[a])}function dg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=il(Zu):a=Ku;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function pg(i){switch(i){case 5126:return J0;case 35664:return $0;case 35665:return K0;case 35666:return Q0;case 35674:return j0;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}},Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}},Pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Pu(i,t){i.seq.push(t),i.map[t.id]=t}function mg(i,t,e){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),a=wc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Pu(e,h===void 0?new Rc(o,i,t):new Cc(o,i,t));break}else{let _=e.map[o];_===void 0&&(_=new Pc(o),Pu(e,_)),e=_}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);mg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gg=37297,_g=0;function xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Lu=new Qt;function vg(i){me._getMatrix(Lu,me.workingColorSpace,i);let t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Du(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(t),o)}else return r}function yg(i,t){let e=vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mg={[tc]:"Linear",[ec]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[Br]:"AgX",[rc]:"Neutral",[sc]:"Custom"};function bg(i,t){let e=Mg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new $;function Sg(){me.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function wg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qr(i){return i!==""}function Nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(Ag,Rg)}function Rg(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ic(e)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(Cg,Pg)}function Pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ig={[ji]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function Lg(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dg={[Ni]:"ENVMAP_MODE_REFRACTION"};function Ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ug={[jl]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function Fg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[i.combine]||"ENVMAP_BLENDING_NONE"}function Bg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Lg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ng(e),_=Fg(e),d=Eg(e),p=wg(r),v=s.createProgram(),R,g,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qr).join(`
`),R.length>0&&(R+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qr).join(`
`),g.length>0&&(g+=`
`)):(R=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),g=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?oe.tonemapping_pars_fragment:"",e.toneMapping!==ni?bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=Ic(a),a=Nu(a,e),a=Uu(a,e),o=Ic(o),o=Nu(o,e),o=Uu(o,e),a=Fu(a),o=Fu(o),e.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,R=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,g=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=l+R+a,S=l+g+o,y=Iu(s,s.VERTEX_SHADER,x),w=Iu(s,s.FRAGMENT_SHADER,S);s.attachShader(v,y),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(i.debug.checkShaderErrors){let m=s.getProgramInfoLog(v)||"",M=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(w)||"",I=m.trim(),P=M.trim(),N=C.trim(),D=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,y,w);else{let U=Du(s,y,"vertex"),z=Du(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+U+`
`+z)}else I!==""?Kt("WebGLProgram: Program Info Log:",I):(P===""||N==="")&&(F=!1);F&&(T.diagnostics={runnable:D,programLog:I,vertexShader:{log:P,prefix:R},fragmentShader:{log:N,prefix:g}})}s.deleteShader(y),s.deleteShader(w),f=new zs(s,v),E=Tg(s,v)}let f;this.getUniforms=function(){return f===void 0&&A(this),f};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(v,gg)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=w,this}var Og=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dc(t),e.set(t,n)),n}},Dc=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function zg(i){return i===Fi||i===Vr||i===Wr}function kg(i,t,e,n,s,r){let a=new Cs,o=new Lc,c=new Set,h=[],u=new Map,_=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return c.add(f),f===0?"uv":`uv${f}`}function v(f,E,O,T,m,M){let C=T.fog,I=m.geometry,P=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,N=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,D=t.get(f.envMap||P,N),F=d[f.type],U=n.precision;f.precision!==null&&(U=n.getMaxPrecision(f.precision),U!==f.precision&&Kt("WebGLProgram.getParameters:",f.precision,"not supported, using",U,"instead."));let z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=z!==void 0?z.length:0,X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let K,G,Z,q;if(F){let Nt=ri[F];K=Nt.vertexShader,G=Nt.fragmentShader}else{K=f.vertexShader,G=f.fragmentShader;let Nt=o.getVertexShaderStage(f),ae=o.getFragmentShaderStage(f);o.update(f,Nt,ae),Z=Nt.id,q=ae.id}let st=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),dt=m.isInstancedMesh===!0,Bt=m.isBatchedMesh===!0,vt=!!f.map,Ut=!!f.matcap,Gt=!!D,nt=Gt&&D.isPMREMTexture===!0,ut=!!f.aoMap,ct=!!f.lightMap,gt=!!f.bumpMap&&f.wireframe===!1,bt=!!f.normalMap,ht=!!f.displacementMap,ft=!!f.emissiveMap,Pt=!!f.metalnessMap,Ot=!!f.roughnessMap,qt=f.anisotropy>0,V=f.clearcoat>0,Wt=f.diffuseRoughness>0,jt=f.dispersion>0,ye=f.retroreflectivity>0,Et=f.iridescence>0,Ce=f.sheen>0,Yt=f.transmission>0,$t=qt&&!!f.anisotropyMap,k=V&&!!f.clearcoatMap,L=V&&!!f.clearcoatNormalMap,tt=V&&!!f.clearcoatRoughnessMap,pt=Wt&&!!f.diffuseRoughnessMap,lt=Et&&!!f.iridescenceMap,wt=Et&&!!f.iridescenceThicknessMap,Tt=Ce&&!!f.sheenColorMap,at=Ce&&!!f.sheenRoughnessMap,ot=!!f.specularMap,At=!!f.specularColorMap,kt=!!f.specularIntensityMap,Y=Yt&&!!f.transmissionMap,rt=Yt&&!!f.thicknessMap,xt=!!f.gradientMap,yt=!!f.alphaMap,It=f.alphaTest>0,Lt=!!f.alphaHash,Zt=!!f.extensions,_t=ni;f.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ee=nt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Vt={shaderID:F,shaderType:f.type,shaderName:f.name,vertexShader:K,fragmentShader:G,defines:f.defines,customVertexShaderID:Z,customFragmentShaderID:q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:U,batching:Bt,batchingColor:Bt&&m._colorsTexture!==null,instancing:dt,instancingColor:dt&&m.instanceColor!==null,instancingMorph:dt&&m.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:vt,matcap:Ut,envMap:Gt,envMapMode:Gt&&D.mapping,envMapPMREM:nt,envMapMaxLod:nt?ee.length-1:null,envMapSize:nt?ee[0].width:null,aoMap:ut,lightMap:ct,bumpMap:gt,normalMap:bt,displacementMap:ht,emissiveMap:ft,normalMapObjectSpace:bt&&f.normalMapType===eu,normalMapTangentSpace:bt&&f.normalMapType===Jo,packedNormalMap:bt&&f.normalMapType===Jo&&zg(f.normalMap.format),metalnessMap:Pt,roughnessMap:Ot,anisotropy:qt,anisotropyMap:$t,clearcoat:V,clearcoatMap:k,clearcoatNormalMap:L,clearcoatRoughnessMap:tt,diffuseRoughness:Wt,diffuseRoughnessMap:pt,dispersion:jt,retroreflection:ye,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:wt,sheen:Ce,sheenColorMap:Tt,sheenRoughnessMap:at,specularMap:ot,specularColorMap:At,specularIntensityMap:kt,transmission:Yt,transmissionMap:Y,thicknessMap:rt,gradientMap:xt,opaque:f.transparent===!1&&f.blending===Fs&&f.alphaToCoverage===!1,alphaMap:yt,alphaTest:It,alphaHash:Lt,combine:f.combine,mapUv:vt&&p(f.map.channel),aoMapUv:ut&&p(f.aoMap.channel),lightMapUv:ct&&p(f.lightMap.channel),bumpMapUv:gt&&p(f.bumpMap.channel),normalMapUv:bt&&p(f.normalMap.channel),displacementMapUv:ht&&p(f.displacementMap.channel),emissiveMapUv:ft&&p(f.emissiveMap.channel),metalnessMapUv:Pt&&p(f.metalnessMap.channel),roughnessMapUv:Ot&&p(f.roughnessMap.channel),anisotropyMapUv:$t&&p(f.anisotropyMap.channel),clearcoatMapUv:k&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:L&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(f.sheenRoughnessMap.channel),specularMapUv:ot&&p(f.specularMap.channel),specularColorMapUv:At&&p(f.specularColorMap.channel),specularIntensityMapUv:kt&&p(f.specularIntensityMap.channel),transmissionMapUv:Y&&p(f.transmissionMap.channel),thicknessMapUv:rt&&p(f.thicknessMap.channel),alphaMapUv:yt&&p(f.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(bt||qt),vertexNormals:!!I.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!I.attributes.uv&&(vt||yt),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||I.attributes.normal===void 0&&bt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:et,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:X,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:M.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:vt&&f.map.isVideoTexture===!0&&me.getTransfer(f.map.colorSpace)===be,decodeVideoTextureEmissive:ft&&f.emissiveMap.isVideoTexture===!0&&me.getTransfer(f.emissiveMap.colorSpace)===be,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Nn,flipSided:f.side===dn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Zt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&f.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function R(f){let E=[];if(f.shaderID?E.push(f.shaderID):(E.push(f.customVertexShaderID),E.push(f.customFragmentShaderID)),f.defines!==void 0)for(let O in f.defines)E.push(O),E.push(f.defines[O]);return f.isRawShaderMaterial===!1&&(g(E,f),l(E,f)),E.push(f.customProgramCacheKey),E.join()}function g(f,E){f.push(E.precision),f.push(E.outputColorSpace),f.push(E.envMapMode),f.push(E.envMapPMREM),f.push(E.envMapMaxLod),f.push(E.envMapSize),f.push(E.mapUv),f.push(E.alphaMapUv),f.push(E.lightMapUv),f.push(E.aoMapUv),f.push(E.bumpMapUv),f.push(E.normalMapUv),f.push(E.displacementMapUv),f.push(E.emissiveMapUv),f.push(E.metalnessMapUv),f.push(E.roughnessMapUv),f.push(E.anisotropyMapUv),f.push(E.clearcoatMapUv),f.push(E.clearcoatNormalMapUv),f.push(E.clearcoatRoughnessMapUv),f.push(E.diffuseRoughnessMapUv),f.push(E.iridescenceMapUv),f.push(E.iridescenceThicknessMapUv),f.push(E.sheenColorMapUv),f.push(E.sheenRoughnessMapUv),f.push(E.specularMapUv),f.push(E.specularColorMapUv),f.push(E.specularIntensityMapUv),f.push(E.transmissionMapUv),f.push(E.thicknessMapUv),f.push(E.combine),f.push(E.fogExp2),f.push(E.sizeAttenuation),f.push(E.morphTargetsCount),f.push(E.numSunLights),f.push(E.numDirLights),f.push(E.numPointLights),f.push(E.numSpotLights),f.push(E.numSpotLightMaps),f.push(E.numHemiLights),f.push(E.numRectAreaLights),f.push(E.numSunLightShadows),f.push(E.numDirLightShadows),f.push(E.numPointLightShadows),f.push(E.numSpotLightShadows),f.push(E.numSpotLightShadowsWithMaps),f.push(E.numLightProbeGrids),f.push(E.shadowMapType),f.push(E.toneMapping),f.push(E.numClippingPlanes),f.push(E.numClipIntersection),f.push(E.depthPacking)}function l(f,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function x(f){let E=d[f.type],O;if(E){let T=ri[E];O=xu.clone(T.uniforms)}else O=f.uniforms;return O}function S(f,E){let O=u.get(E);return O!==void 0?++O.usedTimes:(O=new Bg(i,E,f,s),h.push(O),u.set(E,O)),O}function y(f){if(--f.usedTimes===0){let E=h.indexOf(f);h[E]=h[h.length-1],h.pop(),u.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:R,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:A}}function Gg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,v,R,g,l){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:v,materialVariant:a(d),groupOrder:R,renderOrder:d.renderOrder,z:g,group:l},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=v,x.materialVariant=a(d),x.groupOrder=R,x.renderOrder=d.renderOrder,x.z=g,x.group=l),t++,x}function c(d,p,v,R,g,l,x){x.reversedDepth===!0&&(g=-g);let S=o(d,p,v,R,g,l);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):e.push(S)}function h(d,p,v,R,g,l){let x=o(d,p,v,R,g,l);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,p){e.length>1&&e.sort(d||Hg),n.length>1&&n.sort(p||Ou),s.length>1&&s.sort(p||Ou)}function _(){for(let d=t,p=i.length;d<p;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:_,sort:u}}function Vg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new zu,i.set(n,[a])):s>=r.length?(a=new zu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new se};break;case"SpotLight":e={position:new $,direction:new $,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qg=0;function Yg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zg(i){let t=new Wg,e=Xg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ge,a=new ge;function o(h){let u=0,_=0,d=0,p=0,v=0,R=0,g=0,l=0,x=0,S=0,y=0,w=0,A=0,f=0,E=0,O=0;h.sort(Yg);for(let m=0,M=h.length;m<M;m++){let C=h[m],I=C.color,P=C.intensity,N=C.distance,D=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fi?D=C.shadow.map.texture:D=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=I.r*P,_+=I.g*P,d+=I.b*P;else if(C.isSunLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[v]=z,n.sunShadowMap[v]=D;let W=U.getViewportCount();for(let X=0;X<W;X++)n.sunShadowMatrix[R+X]=U.getMatrix(X),n.sunShadowCascade[R+X]=U._cascadeData[X];R+=W,v++}n.sun[p]=F,p++}else if(C.isDirectionalLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=C.shadow.matrix,w++}n.directional[g]=F,g++}else if(C.isSpotLight){let F=t.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(I).multiplyScalar(P),F.distance=N,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[x]=F;let U=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,U.updateMatrices(C),C.castShadow&&O++),n.spotLightMatrix[x]=U.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=D,f++}x++}else if(C.isRectAreaLight){let F=t.get(C);F.color.copy(I).multiplyScalar(P),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=F,S++}else if(C.isPointLight){let F=t.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let U=C.shadow,z=e.get(C);z.shadowIntensity=U.intensity,z.shadowBias=U.bias,z.shadowNormalBias=U.normalBias,z.shadowRadius=U.radius,z.shadowMapSize=U.mapSize,z.shadowCameraNear=U.camera.near,z.shadowCameraFar=U.camera.far,n.pointShadow[l]=z,n.pointShadowMap[l]=D,n.pointShadowMatrix[l]=C.shadow.matrix,A++}n.point[l]=F,l++}else if(C.isHemisphereLight){let F=t.get(C);F.skyColor.copy(C.color).multiplyScalar(P),F.groundColor.copy(C.groundColor).multiplyScalar(P),n.hemi[y]=F,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=_,n.ambient[2]=d;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==l||T.spotLength!==x||T.rectAreaLength!==S||T.hemiLength!==y||T.numSunShadows!==v||T.numDirectionalShadows!==w||T.numPointShadows!==A||T.numSpotShadows!==f||T.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=l,n.hemi.length=y,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+E-O,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=O,T.sunLength=p,T.directionalLength=g,T.pointLength=l,T.spotLength=x,T.rectAreaLength=S,T.hemiLength=y,T.numSunShadows=v,T.numDirectionalShadows=w,T.numPointShadows=A,T.numSpotShadows=f,T.numSpotMaps=E,n.version=qg++)}function c(h,u){let _=0,d=0,p=0,v=0,R=0,g=0,l=u.matrixWorldInverse;for(let x=0,S=h.length;x<S;x++){let y=h[x];if(y.isSunLight){let w=n.sun[_];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(l),_++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(l),d++}else if(y.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(l),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(l),v++}else if(y.isRectAreaLight){let w=n.rectArea[R];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(l),a.identity(),r.copy(y.matrixWorld),r.premultiply(l),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),R++}else if(y.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(l),p++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(l),g++}}}return{setup:o,setupView:c,state:n}}function ku(i){let t=new Zg(i),e=[],n=[],s=[];function r(_){u.camera=_,e.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):e.push(_)}function o(_){n.push(_)}function c(){t.setup(e),s.sort((_,d)=>_.priority-d.priority||_.id-d.id)}function h(_){t.setupView(e,_)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Jg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ku(i),t.set(s,[o])):r>=a.length?(o=new ku(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
}`,Qg=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],jg=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Gu=new ge,Xr=new $,Tc=new $;function t_(i,t,e){let n=new Ri,s=new St,r=new St,a=new Ae,o=new $a,c=new Ka,h={},u=e.maxTextureSize,_={[Di]:dn,[dn]:Di,[Nn]:Nn},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:$g,fragmentShader:Kg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new Je;v.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new ze(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let l=this.type;this.render=function(A,f,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Lh&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let O=i.getRenderTarget(),T=i.getActiveCubeFace(),m=i.getActiveMipmapLevel(),M=i.state;M.setBlending(ts),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let C=l!==this.type;C&&f.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(P=>P.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,P=A.length;I<P;I++){let N=A[I],D=N.shadow;if(D===void 0){Kt("WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let F=D.getFrameExtents();s.multiply(F),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,D.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||C===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Us){if(N.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Mn(s.x,s.y,{format:Fi,type:An,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),D.map.texture.name=N.name+".shadowMap",D.map.depthTexture=new mi(s.x,s.y,Tn),D.map.depthTexture.name=N.name+".shadowMapDepth",D.map.depthTexture.format=Qn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe}else N.isPointLight?(D.map=new rs(s.x),D.map.depthTexture=new gr(s.x,Xn)):(D.map=new Mn(s.x,s.y),D.map.depthTexture=new mi(s.x,s.y,Xn)),D.map.depthTexture.name=N.name+".shadowMap",D.map.depthTexture.format=Qn,this.type===ji?(D.map.depthTexture.compareFunction=U?mc:pc,D.map.depthTexture.minFilter=Ze,D.map.depthTexture.magFilter=Ze):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();N.isPointLight!==!0&&D.updateMatrices(N,E);let W=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:E.layers;for(let X=0;X<z;X++){let K=D.getCamera(X);if(N.isPointLight){let G=D.camera,Z=D.matrix,q=N.distance||G.far;q!==G.far&&(G.far=q,G.updateProjectionMatrix()),Xr.setFromMatrixPosition(N.matrixWorld),G.position.copy(Xr),Tc.copy(G.position),Tc.add(Qg[X]),G.up.copy(jg[X]),G.lookAt(Tc),G.updateMatrixWorld(),Z.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Gu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Gu,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,X),i.clear();else{X===0&&(i.setRenderTarget(D.map),i.clear());let G=D.getViewport(X);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),M.viewport(a)}n=D.getFrustum(X),y(f,E,K,N,W,this.type)}D.isPointLightShadow!==!0&&this.type===Us&&x(D,E),D.needsUpdate=!1}l=this.type,g.needsUpdate=!1,i.setRenderTarget(O,T,m)};function x(A,f){let E=t.update(R);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Mn(s.x,s.y,{format:Fi,type:An}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(f,null,E,d,R,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(f,null,E,p,R,null)}function S(A,f,E,O){let T=null,m=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(m!==void 0)T=m;else if(T=E.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let M=T.uuid,C=f.uuid,I=h[M];I===void 0&&(I={},h[M]=I);let P=I[C];P===void 0&&(P=T.clone(),I[C]=P,f.addEventListener("dispose",w)),T=P}if(T.visible=f.visible,T.wireframe=f.wireframe,O===Us?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:_[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let M=i.properties.get(T);M.light=E}return T}function y(A,f,E,O,T,m){if(A.visible===!1)return;if(A.layers.test(T)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&m===Us)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let I=t.update(A),P=A.material;if(Array.isArray(P)){let N=I.groups;for(let D=0,F=N.length;D<F;D++){let U=N[D],z=P[U.materialIndex];if(z&&z.visible){let W=S(A,z,O,m);A.onBeforeShadow(i,A,f,E,I,W,U),i.renderBufferDirect(E,null,I,W,A,U),A.onAfterShadow(i,A,f,E,I,W,U)}}}else if(P.visible){let N=S(A,P,O,m);A.onBeforeShadow(i,A,f,E,I,N,null),i.renderBufferDirect(E,null,I,N,A,null),A.onAfterShadow(i,A,f,E,I,N,null)}}let C=A.children;for(let I=0,P=C.length;I<P;I++)y(C[I],f,E,O,T,m)}function w(A){A.target.removeEventListener("dispose",w);for(let E in h){let O=h[E],T=A.target.uuid;T in O&&(O[T].dispose(),delete O[T])}}}function e_(i,t){function e(){let Y=!1,rt=new Ae,xt=null,yt=new Ae(0,0,0,0);return{setMask:function(It){xt!==It&&!Y&&(i.colorMask(It,It,It,It),xt=It)},setLocked:function(It){Y=It},setClear:function(It,Lt,Zt,_t,ee){ee===!0&&(It*=_t,Lt*=_t,Zt*=_t),rt.set(It,Lt,Zt,_t),yt.equals(rt)===!1&&(i.clearColor(It,Lt,Zt,_t),yt.copy(rt))},reset:function(){Y=!1,xt=null,yt.set(-1,0,0,0)}}}function n(){let Y=!1,rt=!1,xt=null,yt=null,It=null;return{setReversed:function(Lt){if(rt!==Lt){let Zt=t.get("EXT_clip_control");Lt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),rt=Lt;let _t=It;It=null,this.setClear(_t)}},getReversed:function(){return rt},setTest:function(Lt){Lt?et(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Lt){xt!==Lt&&!Y&&(i.depthMask(Lt),xt=Lt)},setFunc:function(Lt){if(rt&&(Lt=du[Lt]),yt!==Lt){switch(Lt){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Lt}},setLocked:function(Lt){Y=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,rt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){Y=!1,xt=null,yt=null,It=null,rt=!1}}}function s(){let Y=!1,rt=null,xt=null,yt=null,It=null,Lt=null,Zt=null,_t=null,ee=null;return{setTest:function(Vt){Y||(Vt?et(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!Y&&(i.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,Nt,ae){(xt!==Vt||yt!==Nt||It!==ae)&&(i.stencilFunc(Vt,Nt,ae),xt=Vt,yt=Nt,It=ae)},setOp:function(Vt,Nt,ae){(Lt!==Vt||Zt!==Nt||_t!==ae)&&(i.stencilOp(Vt,Nt,ae),Lt=Vt,Zt=Nt,_t=ae)},setLocked:function(Vt){Y=Vt},setClear:function(Vt){ee!==Vt&&(i.clearStencil(Vt),ee=Vt)},reset:function(){Y=!1,rt=null,xt=null,yt=null,It=null,Lt=null,Zt=null,_t=null,ee=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,u={},_={},d={},p=new WeakMap,v=[],R=null,g=!1,l=null,x=null,S=null,y=null,w=null,A=null,f=null,E=new se(0,0,0),O=0,T=!1,m=null,M=null,C=null,I=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=F>=2);let z=null,W={},X=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),G=new Ae().fromArray(X),Z=new Ae().fromArray(K);function q(Y,rt,xt,yt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(Y,Lt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<xt;Zt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(rt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let st={};st[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Es),bt(!1),ht(Yl),et(i.CULL_FACE),ct(ts);function et(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function dt(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function Bt(Y,rt){return Y===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===rt&&d[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),d[i.DRAW_FRAMEBUFFER]=rt,d[i.READ_FRAMEBUFFER]=rt,!0):d[Y]===rt?!1:(i.bindFramebuffer(Y,rt),d[Y]=rt,!0)}function vt(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),d[Y]||null}function Ut(Y,rt){let xt=v,yt=!1;if(Y){xt=p.get(rt),xt===void 0&&(xt=[],p.set(rt,xt));let It=Y.textures;if(xt.length!==It.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Zt=It.length;Lt<Zt;Lt++)xt[Lt]=i.COLOR_ATTACHMENT0+Lt;xt.length=It.length,yt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(xt)}function Gt(Y){return R!==Y?(i.useProgram(Y),R=Y,!0):!1}let nt={[es]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};nt[Fh]=i.MIN,nt[Bh]=i.MAX;let ut={[Oh]:i.ZERO,[zh]:i.ONE,[kh]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(Y,rt,xt,yt,It,Lt,Zt,_t,ee,Vt){if(Y===ts){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),Y!==Dh){if(Y!==l||Vt!==T){if((x!==es||w!==es)&&(i.blendEquation(i.FUNC_ADD),x=es,w=es),Vt)switch(Y){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",Y);break}S=null,y=null,A=null,f=null,E.set(0,0,0),O=0,l=Y,T=Vt}return}It=It||rt,Lt=Lt||xt,Zt=Zt||yt,(rt!==x||It!==w)&&(i.blendEquationSeparate(nt[rt],nt[It]),x=rt,w=It),(xt!==S||yt!==y||Lt!==A||Zt!==f)&&(i.blendFuncSeparate(ut[xt],ut[yt],ut[Lt],ut[Zt]),S=xt,y=yt,A=Lt,f=Zt),(_t.equals(E)===!1||ee!==O)&&(i.blendColor(_t.r,_t.g,_t.b,ee),E.copy(_t),O=ee),l=Y,T=!1}function gt(Y,rt){Y.side===Nn?dt(i.CULL_FACE):et(i.CULL_FACE);let xt=Y.side===dn;rt&&(xt=!xt),bt(xt),Y.blending===Fs&&Y.transparent===!1?ct(ts):ct(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let yt=Y.stencilWrite;o.setTest(yt),yt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Pt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(Y){m!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),m=Y)}function ht(Y){Y!==Ph?(et(i.CULL_FACE),Y!==M&&(Y===Yl?i.cullFace(i.BACK):Y===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),M=Y}function ft(Y){Y!==C&&(D&&i.lineWidth(Y),C=Y)}function Pt(Y,rt,xt){Y?(et(i.POLYGON_OFFSET_FILL),(I!==rt||P!==xt)&&(I=rt,P=xt,a.getReversed()&&(rt=-rt,xt=-xt),i.polygonOffset(rt,xt))):dt(i.POLYGON_OFFSET_FILL)}function Ot(Y){Y?et(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function qt(Y){Y===void 0&&(Y=i.TEXTURE0+N-1),z!==Y&&(i.activeTexture(Y),z=Y)}function V(Y,rt,xt){xt===void 0&&(z===null?xt=i.TEXTURE0+N-1:xt=z);let yt=W[xt];yt===void 0&&(yt={type:void 0,texture:void 0},W[xt]=yt),(yt.type!==Y||yt.texture!==rt)&&(z!==xt&&(i.activeTexture(xt),z=xt),i.bindTexture(Y,rt||st[Y]),yt.type=Y,yt.texture=rt)}function Wt(){let Y=W[z];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function Et(){try{i.texSubImage2D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function k(){try{i.texStorage2D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function L(){try{i.texStorage3D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function tt(){try{i.texImage2D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function pt(){try{i.texImage3D(...arguments)}catch(Y){Jt("WebGLState:",Y)}}function lt(Y){return _[Y]!==void 0?_[Y]:i.getParameter(Y)}function wt(Y,rt){_[Y]!==rt&&(i.pixelStorei(Y,rt),_[Y]=rt)}function Tt(Y){G.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),G.copy(Y))}function at(Y){Z.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Z.copy(Y))}function ot(Y,rt){let xt=h.get(rt);xt===void 0&&(xt=new WeakMap,h.set(rt,xt));let yt=xt.get(Y);yt===void 0&&(yt=i.getUniformBlockIndex(rt,Y.name),i.uniformBlockBinding(rt,yt,yt),xt.set(Y,yt))}function At(Y,rt,xt){let It=h.get(rt).get(Y);c[It]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,xt),c[It]=xt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},_={},z=null,W={},d={},c={},p=new WeakMap,v=[],R=null,g=!1,l=null,x=null,S=null,y=null,w=null,A=null,f=null,E=new se(0,0,0),O=0,T=!1,m=null,M=null,C=null,I=null,P=null,G.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:dt,bindFramebuffer:Bt,getBoundFramebuffer:vt,drawBuffers:Ut,useProgram:Gt,setBlending:ct,setMaterial:gt,setFlipSided:bt,setCullFace:ht,setLineWidth:ft,setPolygonOffset:Pt,setScissorTest:Ot,activeTexture:qt,bindTexture:V,unbindTexture:Wt,compressedTexImage2D:jt,compressedTexImage3D:ye,texImage2D:tt,texImage3D:pt,pixelStorei:wt,getParameter:lt,updateUBOMapping:ot,uniformBlockBinding:At,texStorage2D:k,texStorage3D:L,texSubImage2D:Et,texSubImage3D:Ce,compressedTexSubImage2D:Yt,compressedTexSubImage3D:$t,scissor:Tt,viewport:at,reset:kt}}function n_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new St,u=new WeakMap,_=new Set,d,p=new WeakMap,v=new Set,R=new FinalizationRegistry(k=>v.delete(k)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(k,L){return g?new OffscreenCanvas(k,L):Ts("canvas")}function x(k,L,tt){let pt=1,lt=$t(k);if((lt.width>tt||lt.height>tt)&&(pt=tt/Math.max(lt.width,lt.height)),pt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let wt=Math.floor(pt*lt.width),Tt=Math.floor(pt*lt.height);d===void 0&&(d=l(wt,Tt));let at=L?l(wt,Tt):d;return at.width=wt,at.height=Tt,at.getContext("2d").drawImage(k,0,0,wt,Tt),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+wt+"x"+Tt+")."),at}else return"data"in k&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),k;return k}function S(k){return k.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function y(k){i.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(k,L,tt,pt,lt,wt=!1){if(k!==null){if(i[k]!==void 0)return i[k];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Tt;pt&&(Tt=t.get("EXT_texture_norm16"),Tt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=L;if(L===i.RED&&(tt===i.FLOAT&&(at=i.R32F),tt===i.HALF_FLOAT&&(at=i.R16F),tt===i.UNSIGNED_BYTE&&(at=i.R8),tt===i.UNSIGNED_SHORT&&Tt&&(at=Tt.R16_EXT),tt===i.SHORT&&Tt&&(at=Tt.R16_SNORM_EXT)),L===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(at=i.R8UI),tt===i.UNSIGNED_SHORT&&(at=i.R16UI),tt===i.UNSIGNED_INT&&(at=i.R32UI),tt===i.BYTE&&(at=i.R8I),tt===i.SHORT&&(at=i.R16I),tt===i.INT&&(at=i.R32I)),L===i.RG&&(tt===i.FLOAT&&(at=i.RG32F),tt===i.HALF_FLOAT&&(at=i.RG16F),tt===i.UNSIGNED_BYTE&&(at=i.RG8),tt===i.UNSIGNED_SHORT&&Tt&&(at=Tt.RG16_EXT),tt===i.SHORT&&Tt&&(at=Tt.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(at=i.RG8UI),tt===i.UNSIGNED_SHORT&&(at=i.RG16UI),tt===i.UNSIGNED_INT&&(at=i.RG32UI),tt===i.BYTE&&(at=i.RG8I),tt===i.SHORT&&(at=i.RG16I),tt===i.INT&&(at=i.RG32I)),L===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(at=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(at=i.RGB16UI),tt===i.UNSIGNED_INT&&(at=i.RGB32UI),tt===i.BYTE&&(at=i.RGB8I),tt===i.SHORT&&(at=i.RGB16I),tt===i.INT&&(at=i.RGB32I)),L===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),tt===i.UNSIGNED_INT&&(at=i.RGBA32UI),tt===i.BYTE&&(at=i.RGBA8I),tt===i.SHORT&&(at=i.RGBA16I),tt===i.INT&&(at=i.RGBA32I)),L===i.RGB&&(tt===i.UNSIGNED_SHORT&&Tt&&(at=Tt.RGB16_EXT),tt===i.SHORT&&Tt&&(at=Tt.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),L===i.RGBA){let ot=wt?rr:me.getTransfer(lt);tt===i.FLOAT&&(at=i.RGBA32F),tt===i.HALF_FLOAT&&(at=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(at=ot===be?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&Tt&&(at=Tt.RGBA16_EXT),tt===i.SHORT&&Tt&&(at=Tt.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function f(k,L){let tt;return k?L===null||L===Xn||L===is?tt=i.DEPTH24_STENCIL8:L===Tn?tt=i.DEPTH32F_STENCIL8:L===Bs&&(tt=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Xn||L===is?tt=i.DEPTH_COMPONENT24:L===Tn?tt=i.DEPTH_COMPONENT32F:L===Bs&&(tt=i.DEPTH_COMPONENT16),tt}function E(k,L){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==Fe&&k.minFilter!==Ze?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function O(k){let L=new WeakRef(k);n.get(k).__ref=L,v.add(L),R.register(k,L,L)}function T(k){let L=n.get(k).__ref;L!==void 0&&(v.delete(L),R.unregister(L))}function m(k){C(k.target)}function M(k){I(k.target)}function C(k){k.removeEventListener("dispose",m),T(k),N(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&_.delete(k)}function I(k){k.removeEventListener("dispose",M),T(k),F(k)}function P(){for(let k of v){let L=k.deref();L!==void 0&&(L.isRenderTarget===!0?I(L):C(L))}v.clear(),_.clear()}function N(k){let L=n.get(k);if(L.__webglInit===void 0)return;let tt=k.source,pt=p.get(tt);if(pt){let lt=pt[L.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&D(k),Object.keys(pt).length===0&&p.delete(tt)}n.remove(k)}function D(k){let L=n.get(k);i.deleteTexture(L.__webglTexture);let tt=k.source,pt=p.get(tt);delete pt[L.__cacheKey],a.memory.textures--}function F(k){let L=n.get(k);L.__depthDisposeCallback&&L.__depthDisposeCallback();let tt=k.depthTexture;if(tt&&tt.renderTarget===k&&C(tt),k.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(L.__webglFramebuffer[lt]))for(let wt=0;wt<L.__webglFramebuffer[lt].length;wt++)i.deleteFramebuffer(L.__webglFramebuffer[lt][wt]);else i.deleteFramebuffer(L.__webglFramebuffer[lt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[lt])}else{if(Array.isArray(L.__webglFramebuffer))for(let lt=0;lt<L.__webglFramebuffer.length;lt++)i.deleteFramebuffer(L.__webglFramebuffer[lt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let lt=0;lt<L.__webglColorRenderbuffer.length;lt++)L.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[lt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let pt=k.textures;for(let lt=0,wt=pt.length;lt<wt;lt++){let Tt=n.get(pt[lt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(pt[lt])}n.remove(k)}let U=0;function z(){U=0}function W(){return U}function X(k){U=k}function K(){let k=U;return k>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,k}function G(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.mipmapsAutoUpdate),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function Z(k,L){let tt=n.get(k);if(k.isVideoTexture&&Ce(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&tt.__version!==k.version){let pt=k.image;if(pt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(tt,k,L);return}}else k.isExternalTexture&&(tt.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+L)}function q(k,L){let tt=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&tt.__version!==k.version){ct(tt,k,L);return}else k.isExternalTexture&&(tt.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+L)}function st(k,L){let tt=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&tt.__version!==k.version){ct(tt,k,L);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+L)}function et(k,L){let tt=n.get(k);if(k.version>0&&tt.__version!==k.version){gt(tt,k,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+L)}let dt={[yn]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},Bt={[Fe]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[jh]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},vt={[iu]:i.NEVER,[gc]:i.ALWAYS,[su]:i.LESS,[pc]:i.LEQUAL,[ru]:i.EQUAL,[mc]:i.GEQUAL,[au]:i.GREATER,[ou]:i.NOTEQUAL};function Ut(k,L){let tt=L.magFilter,pt=L.minFilter;if(L.type===Tn&&L.format!==Qn&&L.format!==ii&&t.has("OES_texture_float_linear")===!1&&((tt!==Fe||pt!==Fe&&pt!==ho)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=Fe,pt=pt!==Fe&&pt!==Ze&&L.mipmaps.length>0?ho:Fe),i.texParameteri(k,i.TEXTURE_WRAP_S,dt[L.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,dt[L.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,dt[L.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Bt[tt]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Bt[pt]),L.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,vt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Fe||L.minFilter!==oc&&L.minFilter!==ns||L.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Gt(k,L){let tt=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",m),O(L));let pt=L.source,lt=p.get(pt);lt===void 0&&(lt={},p.set(pt,lt));let wt=G(L);if(wt!==k.__cacheKey){lt[wt]===void 0&&(lt[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),lt[wt].usedTimes++;let Tt=lt[k.__cacheKey];Tt!==void 0&&(lt[k.__cacheKey].usedTimes--,Tt.usedTimes===0&&D(L)),k.__cacheKey=wt,k.__webglTexture=lt[wt].texture}return tt}function nt(k,L,tt){return Math.floor(Math.floor(k/tt)/L)}function ut(k,L,tt,pt){let wt=k.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,tt,pt,L.data);else{wt.sort((kt,Y)=>kt.start-Y.start);let Tt=0;for(let kt=1;kt<wt.length;kt++){let Y=wt[Tt],rt=wt[kt],xt=Y.start+Y.count,yt=nt(rt.start,L.width,4),It=nt(Y.start,L.width,4);rt.start<=xt+1&&yt===It&&nt(rt.start+rt.count-1,L.width,4)===yt?Y.count=Math.max(Y.count,rt.start+rt.count-Y.start):(++Tt,wt[Tt]=rt)}wt.length=Tt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let kt=0,Y=wt.length;kt<Y;kt++){let rt=wt[kt],xt=Math.floor(rt.start/4),yt=Math.ceil(rt.count/4),It=xt%L.width,Lt=Math.floor(xt/L.width),Zt=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,Zt,_t,tt,pt,L.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function ct(k,L,tt){let pt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(pt=i.TEXTURE_3D);let lt=Gt(k,L),wt=L.source;e.bindTexture(pt,k.__webglTexture,i.TEXTURE0+tt);let Tt=n.get(wt);if(wt.version!==Tt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let _t=me.getPrimaries(me.workingColorSpace),ee=L.colorSpace===Un?null:me.getPrimaries(L.colorSpace),Vt=L.colorSpace===Un||_t===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let ot=x(L.image,!1,s.maxTextureSize);ot=Yt(L,ot);let At=r.convert(L.format,L.colorSpace),kt=r.convert(L.type),Y=A(L.internalFormat,At,kt,L.normalized,L.colorSpace,L.isVideoTexture);Ut(pt,L);let rt,xt=L.mipmaps,yt=L.isVideoTexture!==!0,It=Tt.__version===void 0||lt===!0,Lt=wt.dataReady,Zt=E(L,ot);if(L.isDepthTexture)Y=f(L.format===ii,L.type),It&&(yt?e.texStorage2D(i.TEXTURE_2D,1,Y,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Y,ot.width,ot.height,0,At,kt,null));else if(L.isDataTexture)if(xt.length>0){yt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,Y,xt[0].width,xt[0].height);for(let _t=0,ee=xt.length;_t<ee;_t++)rt=xt[_t],yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,kt,rt.data):e.texImage2D(i.TEXTURE_2D,_t,Y,rt.width,rt.height,0,At,kt,rt.data);L.generateMipmaps=!1}else yt?(It&&e.texStorage2D(i.TEXTURE_2D,Zt,Y,ot.width,ot.height),Lt&&ut(L,ot,At,kt)):e.texImage2D(i.TEXTURE_2D,0,Y,ot.width,ot.height,0,At,kt,ot.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){yt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Y,xt[0].width,xt[0].height,ot.depth);for(let _t=0,ee=xt.length;_t<ee;_t++)if(rt=xt[_t],L.format!==qn)if(At!==null)if(yt){if(Lt)if(L.layerUpdates.size>0){let Vt=Ec(rt.width,rt.height,L.format,L.type);for(let Nt of L.layerUpdates){let ae=rt.data.subarray(Nt*Vt/rt.data.BYTES_PER_ELEMENT,(Nt+1)*Vt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Nt,rt.width,rt.height,1,At,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,ot.depth,At,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Y,rt.width,rt.height,ot.depth,0,rt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,ot.depth,At,kt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Y,rt.width,rt.height,ot.depth,0,At,kt,rt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{yt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,Y,xt[0].width,xt[0].height);for(let _t=0,ee=xt.length;_t<ee;_t++)rt=xt[_t],L.format!==qn?At!==null?yt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Y,rt.width,rt.height,0,rt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,rt.width,rt.height,At,kt,rt.data):e.texImage2D(i.TEXTURE_2D,_t,Y,rt.width,rt.height,0,At,kt,rt.data)}else if(L.isDataArrayTexture)if(yt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Y,ot.width,ot.height,ot.depth),Lt)if(L.layerUpdates.size>0){let _t=Ec(ot.width,ot.height,L.format,L.type);for(let ee of L.layerUpdates){let Vt=ot.data.subarray(ee*_t/ot.data.BYTES_PER_ELEMENT,(ee+1)*_t/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ot.width,ot.height,1,At,kt,Vt)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,kt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,ot.width,ot.height,ot.depth,0,At,kt,ot.data);else if(L.isData3DTexture)yt?(It&&e.texStorage3D(i.TEXTURE_3D,Zt,Y,ot.width,ot.height,ot.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Y,ot.width,ot.height,ot.depth,0,At,kt,ot.data);else if(L.isFramebufferTexture){if(It)if(yt)e.texStorage2D(i.TEXTURE_2D,Zt,Y,ot.width,ot.height);else{let _t=ot.width,ee=ot.height;for(let Vt=0;Vt<Zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Y,_t,ee,0,At,kt,null),_t>>=1,ee>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==_t){_t.appendChild(ot),_.add(L),_t.onpaint=ae=>{let Ee=ae.changedElements;for(let $e of _)Ee.includes($e.image)&&($e.needsUpdate=!0)},_t.requestPaint();return}let ee;try{ee=_t.getElementImageDefaultSize(ot)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;_t.requestPaint();return}let Vt=Math.ceil(ee.width),Nt=Math.ceil(ee.height);if(Vt===0||Nt===0)return;(It||k.__width!==Vt||k.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=Vt,k.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Vt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(yt&&It){let _t=$t(xt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,Y,_t.width,_t.height)}for(let _t=0,ee=xt.length;_t<ee;_t++)rt=xt[_t],yt?Lt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,At,kt,rt):e.texImage2D(i.TEXTURE_2D,_t,Y,At,kt,rt);L.generateMipmaps=!1}else if(yt){if(It){let _t=$t(ot);e.texStorage2D(i.TEXTURE_2D,Zt,Y,_t.width,_t.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,kt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Y,At,kt,ot);S(L)&&L.mipmapsAutoUpdate===!0&&y(pt),Tt.__version=wt.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function gt(k,L,tt){if(L.image.length!==6)return;let pt=Gt(k,L),lt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+tt);let wt=n.get(lt);if(lt.version!==wt.__version||pt===!0){e.activeTexture(i.TEXTURE0+tt);let Tt=me.getPrimaries(me.workingColorSpace),at=L.colorSpace===Un?null:me.getPrimaries(L.colorSpace),ot=L.colorSpace===Un||Tt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let At=L.isCompressedTexture||L.image[0].isCompressedTexture,kt=L.image[0]&&L.image[0].isDataTexture,Y=[];for(let Nt=0;Nt<6;Nt++)!At&&!kt?Y[Nt]=x(L.image[Nt],!0,s.maxCubemapSize):Y[Nt]=kt?L.image[Nt].image:L.image[Nt],Y[Nt]=Yt(L,Y[Nt]);let rt=Y[0],xt=r.convert(L.format,L.colorSpace),yt=r.convert(L.type),It=A(L.internalFormat,xt,yt,L.normalized,L.colorSpace),Lt=L.isVideoTexture!==!0,Zt=wt.__version===void 0||pt===!0,_t=lt.dataReady,ee=E(L,rt);Ut(i.TEXTURE_CUBE_MAP,L);let Vt;if(L.isDepthTexture){if(It=f(L.format===ii,L.type),Zt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,rt.width,rt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,rt.width,rt.height,0,xt,yt,null)}else if(At){Lt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,It,rt.width,rt.height);for(let Nt=0;Nt<6;Nt++){Vt=Y[Nt].mipmaps;for(let ae=0;ae<Vt.length;ae++){let Ee=Vt[ae];L.format!==qn?xt!==null?Lt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,0,0,Ee.width,Ee.height,xt,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,It,Ee.width,Ee.height,0,Ee.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,0,0,Ee.width,Ee.height,xt,yt,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,It,Ee.width,Ee.height,0,xt,yt,Ee.data)}}}else{if(Vt=L.mipmaps,Lt&&Zt){Vt.length>0&&ee++;let Nt=$t(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(kt){Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Y[Nt].width,Y[Nt].height,xt,yt,Y[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,Y[Nt].width,Y[Nt].height,0,xt,yt,Y[Nt].data);for(let ae=0;ae<Vt.length;ae++){let $e=Vt[ae].image[Nt].image;Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,0,0,$e.width,$e.height,xt,yt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,It,$e.width,$e.height,0,xt,yt,$e.data)}}else{Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,xt,yt,Y[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,xt,yt,Y[Nt]);for(let ae=0;ae<Vt.length;ae++){let Ee=Vt[ae];Lt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,0,0,xt,yt,Ee.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,It,xt,yt,Ee.image[Nt])}}}S(L)&&L.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),wt.__version=lt.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function bt(k,L,tt,pt,lt,wt){let Tt=r.convert(tt.format,tt.colorSpace),at=r.convert(tt.type),ot=A(tt.internalFormat,Tt,at,tt.normalized,tt.colorSpace),At=n.get(L),kt=n.get(tt);if(kt.__renderTarget=L,!At.__hasExternalTextures){let Y=Math.max(1,L.width>>wt),rt=Math.max(1,L.height>>wt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,wt,ot,Y,rt,L.depth,0,Tt,at,null):e.texImage2D(lt,wt,ot,Y,rt,0,Tt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Et(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,lt,kt.__webglTexture,0,ye(L)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,lt,kt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(k,L,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,k),L.depthBuffer){let pt=L.depthTexture,lt=pt&&pt.isDepthTexture?pt.type:null,wt=f(L.stencilBuffer,lt),Tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(L),wt,L.width,L.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(L),wt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,wt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,k)}else{let pt=L.textures;for(let lt=0;lt<pt.length;lt++){let wt=pt[lt],Tt=r.convert(wt.format,wt.colorSpace),at=r.convert(wt.type),ot=A(wt.internalFormat,Tt,at,wt.normalized,wt.colorSpace);Et(L)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(L),ot,L.width,L.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(L),ot,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,ot,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(k,L,tt){let pt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(L.depthTexture);lt.__renderTarget=L;let wt=pt?L.depthTexture.image[0]:L.depthTexture.image;(!lt.__webglTexture||wt.width!==L.width||wt.height!==L.height)&&(wt.width=L.width,wt.height=L.height,L.depthTexture.needsUpdate=!0),pt?et(L.depthTexture,0):Z(L.depthTexture,0);let Tt=lt.__webglTexture,at=ye(L),ot=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,At=L.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Qn)Et(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Tt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Tt,0);else if(L.depthTexture.format===ii)Et(L)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ot,Tt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,ot,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(k){let L=n.get(k),tt=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let pt=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),pt){let lt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,pt.removeEventListener("dispose",lt)};pt.addEventListener("dispose",lt),L.__depthDisposeCallback=lt}L.__boundDepthTexture=pt}if(k.depthTexture&&!L.__autoAllocateDepthBuffer)if(tt)for(let pt=0;pt<6;pt++)ft(L.__webglFramebuffer[pt],k,pt);else k.texture.mipmaps.length>0?ft(L.__webglFramebuffer[0],k,0):ft(L.__webglFramebuffer,k,0);else if(tt){L.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[pt]),L.__webglDepthbuffer[pt]===void 0)L.__webglDepthbuffer[pt]=i.createRenderbuffer(),ht(L.__webglDepthbuffer[pt],k,!1);else{let lt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=L.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,wt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),ht(L.__webglDepthbuffer,k,!1);else{let lt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(k,L,tt){let pt=n.get(k);L!==void 0&&bt(pt.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&Pt(k)}function qt(k){let L=k.texture,tt=n.get(k),pt=n.get(L);k.addEventListener("dispose",M),O(k);let lt=k.textures,wt=k.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=L.version,a.memory.textures++),wt){tt.__webglFramebuffer=[];for(let at=0;at<6;at++)if(L.mipmaps.length>0){tt.__webglFramebuffer[at]=[];for(let ot=0;ot<L.mipmaps.length;ot++)tt.__webglFramebuffer[at][ot]=i.createFramebuffer()}else tt.__webglFramebuffer[at]=i.createFramebuffer()}else{if(L.mipmaps.length>0){tt.__webglFramebuffer=[];for(let at=0;at<L.mipmaps.length;at++)tt.__webglFramebuffer[at]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let at=0,ot=lt.length;at<ot;at++){let At=n.get(lt[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Et(k)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let at=0;at<lt.length;at++){let ot=lt[at];tt.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[at]);let At=r.convert(ot.format,ot.colorSpace),kt=r.convert(ot.type),Y=A(ot.internalFormat,At,kt,ot.normalized,ot.colorSpace,k.isXRRenderTarget===!0),rt=ye(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Y,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,tt.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(tt.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,L);for(let at=0;at<6;at++)if(L.mipmaps.length>0)for(let ot=0;ot<L.mipmaps.length;ot++)bt(tt.__webglFramebuffer[at][ot],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else bt(tt.__webglFramebuffer[at],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);S(L)?y(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let at=0,ot=lt.length;at<ot;at++){let At=lt[at],kt=n.get(At),Y=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Y=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,kt.__webglTexture),Ut(Y,At),bt(tt.__webglFramebuffer,k,At,i.COLOR_ATTACHMENT0+at,Y,0),S(At)&&y(Y)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(at=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,pt.__webglTexture),Ut(at,L),L.mipmaps.length>0)for(let ot=0;ot<L.mipmaps.length;ot++)bt(tt.__webglFramebuffer[ot],k,L,i.COLOR_ATTACHMENT0,at,ot);else bt(tt.__webglFramebuffer,k,L,i.COLOR_ATTACHMENT0,at,0);S(L)?y(at):L.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Pt(k)}function V(k){let L=k.textures;for(let tt=0,pt=L.length;tt<pt;tt++){let lt=L[tt];if(S(lt)&&lt.mipmapsAutoUpdate===!0){let wt=w(k),Tt=n.get(lt).__webglTexture;e.bindTexture(wt,Tt),y(wt),e.unbindTexture()}}}let Wt=[];function jt(k){if(k.samples>0){if(Et(k)===!1){let L=k.textures,tt=k.width,pt=k.height,lt=i.COLOR_BUFFER_BIT,wt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(k),at=L.length>1;if(at)for(let At=0;At<L.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let At=0;At<L.length;At++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[At]);let kt=n.get(L[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,tt,pt,0,0,tt,pt,lt,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+At),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Wt.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<L.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[At]);let kt=n.get(L[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function ye(k){return Math.min(s.maxSamples,k.samples)}function Et(k){let L=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ce(k){let L=a.render.frame;u.get(k)!==L&&(u.set(k,L),k.update())}function Yt(k,L){let tt=k.colorSpace,pt=k.format,lt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||tt!==sr&&tt!==Un&&(me.getTransfer(tt)===be?(pt!==qn||lt!==pn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",tt)),L}function $t(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=z,this.getTextureUnits=W,this.setTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=et,this.rebindTextures=Ot,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Et,this.dispose=P}function i_(i,t){function e(n,s=Un){let r,a=me.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===qn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Gr||n===Hr)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===yo||n===Mo||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===Eo||n===wo||n===To||n===Ao||n===Vr||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===Eo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===zo||n===ko||n===Go||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Yo||n===Wr||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new we(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,_=null,d=null,p=null,v=null,R=typeof XRWebGLBinding<"u",g=new Nc,l={},x=e.getContextAttributes(),S=null,y=null,w=[],A=[],f=new St,E=null,O=null,T=new hn;T.viewport=new Ae;let m=new hn;m.viewport=new Ae;let M=[T,m],C=new co,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=w[G];return Z===void 0&&(Z=new Ps,w[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=w[G];return Z===void 0&&(Z=new Ps,w[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=w[G];return Z===void 0&&(Z=new Ps,w[G]=Z),Z.getHandSpace()};function N(G){let Z=A.indexOf(G.inputSource);if(Z===-1)return;let q=w[Z];q!==void 0&&(q.update(G.inputSource,G.frame,h||a),q.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let G=0;G<w.length;G++){let Z=A[G];Z!==null&&(A[G]=null,w[G].disconnect(Z))}I=null,P=null,g.reset();for(let G in l)delete l[G];if(t.setRenderTarget(S),p=null,d=null,_=null,s=null,y=null,K.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(f.width,f.height,!1),O!==null){let G=O.camera;G.fov=O.fov,G.zoom=O.zoom,G.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(f),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,st=null,et=null;x.depth&&(et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=x.stencil?ii:Qn,st=x.stencil?is:Xn);let dt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};_=this.getBinding(),d=_.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Mn(d.textureWidth,d.textureHeight,{format:qn,type:pn,depthTexture:new mi(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Mn(p.framebufferWidth,p.framebufferHeight,{format:qn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(G){for(let Z=0;Z<G.removed.length;Z++){let q=G.removed[Z],st=A.indexOf(q);st>=0&&(A[st]=null,w[st].disconnect(q))}for(let Z=0;Z<G.added.length;Z++){let q=G.added[Z],st=A.indexOf(q);if(st===-1){for(let dt=0;dt<w.length;dt++)if(dt>=A.length){A.push(q),st=dt;break}else if(A[dt]===null){A[dt]=q,st=dt;break}if(st===-1)break}let et=w[st];et&&et.connect(q)}}function U(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Z=G.near,q=G.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(q=g.depthFar)),C.near=m.near=T.near=Z,C.far=m.far=T.far=q,(I!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,P=C.far),C.layers.mask=G.layers.mask|6,T.layers.mask=C.layers.mask&-5,m.layers.mask=C.layers.mask&-3;let st=G.parent,et=C.cameras;U(C,st);for(let dt=0;dt<et.length;dt++)U(et[dt],st);C.projectionMatrix.copy(T.projectionMatrix),C.projectionMatrixInverse.copy(T.projectionMatrixInverse),O===null&&G.isPerspectiveCamera&&(O={camera:G,fov:G.fov,zoom:G.zoom}),z(G,C,st)};function z(G,Z,q){q===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(q.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Oa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(G){return l[G]};let W=null;function X(G,Z){if(u=Z.getViewerPose(h||a),v=Z,u!==null){let q=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let st=!1;q.length!==C.cameras.length&&(C.cameras.length=0,st=!0);for(let vt=0;vt<q.length;vt++){let Ut=q[vt],Gt=null;if(p!==null)Gt=p.getViewport(Ut);else{let ut=_.getViewSubImage(d,Ut);Gt=ut.viewport,vt===0&&(t.setRenderTargetTextures(y,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(y))}let nt=M[vt];nt===void 0&&(nt=new hn,nt.layers.enable(vt),nt.viewport=new Ae,M[vt]=nt),nt.matrix.fromArray(Ut.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ut.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),vt===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),st===!0&&C.cameras.push(nt)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){_=n.getBinding();let vt=_.getDepthInformation(q[0]);vt&&vt.isValid&&vt.texture&&g.init(vt,s.renderState)}if(et&&et.includes("camera-access")&&R){t.state.unbindTexture(),_=n.getBinding();for(let vt=0;vt<q.length;vt++){let Ut=q[vt].camera;if(Ut){let Gt=l[Ut];Gt||(Gt=new _r,l[Ut]=Gt);let nt=_.getCameraImage(Ut);Gt.sourceTexture=nt}}}}for(let q=0;q<w.length;q++){let st=A[q],et=w[q];st!==null&&et!==void 0&&et.update(st,Z,h||a)}W&&W(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}let K=new Hu;K.setAnimationLoop(X),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},a_=new ge,Qu=new Qt;Qu.set(-1,0,0,0,1,0,0,0,1);function o_(i,t){function e(g,l){g.matrixAutoUpdate===!0&&g.updateMatrix(),l.value.copy(g.matrix)}function n(g,l){l.color.getRGB(g.fogColor.value,Mc(i)),l.isFog?(g.fogNear.value=l.near,g.fogFar.value=l.far):l.isFogExp2&&(g.fogDensity.value=l.density)}function s(g,l,x,S,y){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?r(g,l):l.isMeshLambertMaterial?(r(g,l),l.envMap&&(g.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(g,l),_(g,l)):l.isMeshPhongMaterial?(r(g,l),u(g,l),l.envMap&&(g.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(g,l),d(g,l),l.isMeshPhysicalMaterial&&p(g,l,y)):l.isMeshMatcapMaterial?(r(g,l),v(g,l)):l.isMeshDepthMaterial?r(g,l):l.isMeshDistanceMaterial?(r(g,l),R(g,l)):l.isMeshNormalMaterial?r(g,l):l.isLineBasicMaterial?(a(g,l),l.isLineDashedMaterial&&o(g,l)):l.isPointsMaterial?c(g,l,x,S):l.isSpriteMaterial?h(g,l):l.isShadowMaterial?(g.color.value.copy(l.color),g.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(g,l){g.opacity.value=l.opacity,l.color&&g.diffuse.value.copy(l.color),l.emissive&&g.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(g.map.value=l.map,e(l.map,g.mapTransform)),l.alphaMap&&(g.alphaMap.value=l.alphaMap,e(l.alphaMap,g.alphaMapTransform)),l.bumpMap&&(g.bumpMap.value=l.bumpMap,e(l.bumpMap,g.bumpMapTransform),g.bumpScale.value=l.bumpScale,l.side===dn&&(g.bumpScale.value*=-1)),l.normalMap&&(g.normalMap.value=l.normalMap,e(l.normalMap,g.normalMapTransform),g.normalScale.value.copy(l.normalScale),l.side===dn&&g.normalScale.value.negate()),l.displacementMap&&(g.displacementMap.value=l.displacementMap,e(l.displacementMap,g.displacementMapTransform),g.displacementScale.value=l.displacementScale,g.displacementBias.value=l.displacementBias),l.emissiveMap&&(g.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,g.emissiveMapTransform)),l.specularMap&&(g.specularMap.value=l.specularMap,e(l.specularMap,g.specularMapTransform)),l.alphaTest>0&&(g.alphaTest.value=l.alphaTest);let x=t.get(l),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qu),g.reflectivity.value=l.reflectivity,g.ior.value=l.ior,g.refractionRatio.value=l.refractionRatio),l.lightMap&&(g.lightMap.value=l.lightMap,g.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,g.lightMapTransform)),l.aoMap&&(g.aoMap.value=l.aoMap,g.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,g.aoMapTransform))}function a(g,l){g.diffuse.value.copy(l.color),g.opacity.value=l.opacity,l.map&&(g.map.value=l.map,e(l.map,g.mapTransform))}function o(g,l){g.dashSize.value=l.dashSize,g.totalSize.value=l.dashSize+l.gapSize,g.scale.value=l.scale}function c(g,l,x,S){g.diffuse.value.copy(l.color),g.opacity.value=l.opacity,g.size.value=l.size*x,g.scale.value=S*.5,l.map&&(g.map.value=l.map,e(l.map,g.uvTransform)),l.alphaMap&&(g.alphaMap.value=l.alphaMap,e(l.alphaMap,g.alphaMapTransform)),l.alphaTest>0&&(g.alphaTest.value=l.alphaTest)}function h(g,l){g.diffuse.value.copy(l.color),g.opacity.value=l.opacity,g.rotation.value=l.rotation,l.map&&(g.map.value=l.map,e(l.map,g.mapTransform)),l.alphaMap&&(g.alphaMap.value=l.alphaMap,e(l.alphaMap,g.alphaMapTransform)),l.alphaTest>0&&(g.alphaTest.value=l.alphaTest)}function u(g,l){g.specular.value.copy(l.specular),g.shininess.value=Math.max(l.shininess,1e-4)}function _(g,l){l.gradientMap&&(g.gradientMap.value=l.gradientMap)}function d(g,l){g.metalness.value=l.metalness,l.metalnessMap&&(g.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,g.metalnessMapTransform)),g.roughness.value=l.roughness,l.roughnessMap&&(g.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,g.roughnessMapTransform)),l.envMap&&(g.envMapIntensity.value=l.envMapIntensity)}function p(g,l,x){g.ior.value=l.ior,l.diffuseRoughness>0&&(g.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=l.diffuseRoughnessMap,e(l.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),l.sheen>0&&(g.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),g.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(g.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,g.sheenColorMapTransform)),l.sheenRoughnessMap&&(g.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,g.sheenRoughnessMapTransform))),l.clearcoat>0&&(g.clearcoat.value=l.clearcoat,g.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(g.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,g.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(g.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===dn&&g.clearcoatNormalScale.value.negate())),l.dispersion>0&&(g.dispersion.value=l.dispersion),l.retroreflectivity>0&&(g.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(g.iridescence.value=l.iridescence,g.iridescenceIOR.value=l.iridescenceIOR,g.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(g.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,g.iridescenceMapTransform)),l.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),l.transmission>0&&(g.transmission.value=l.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),l.transmissionMap&&(g.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,g.transmissionMapTransform)),g.thickness.value=l.thickness,l.thicknessMap&&(g.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=l.attenuationDistance,g.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(g.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(g.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=l.specularIntensity,g.specularColor.value.copy(l.specularColor),l.specularColorMap&&(g.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,g.specularColorMapTransform)),l.specularIntensityMap&&(g.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,l){l.matcap&&(g.matcap.value=l.matcap)}function R(g,l){let x=t.get(l).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(v(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(x,w);let A=t.render.frame;r[x.id]!==A&&(h(x),r[x.id]=A)}function c(x){let S=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(x){let S=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,f=y.length;A<f;A++){let E=y[A];if(Array.isArray(E))for(let O=0,T=E.length;O<T;O++)u(E[O],A,O,w);else u(E,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,y,w){if(d(x,S,y,w)===!0){let A=x.__offset,f=x.value;if(Array.isArray(f)){let E=0;for(let O=0;O<f.length;O++){let T=f[O],m=R(T,!0);_(T,x.__data,E),E+=m.storage/Float32Array.BYTES_PER_ELEMENT}}else _(f,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function _(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function d(x,S,y,w){let A=x.value,f=S+"_"+y;if(Array.isArray(A)){w[f]===void 0&&(w[f]=[]);let E=w[f],O=!1;for(let T=0;T<A.length;T++)p(A[T],E,T)===!0&&(O=!0);return O}return p(A,w,f)}function p(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let w=S[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function v(x){let S=x.uniforms,y=0,w=16;for(let f=0,E=S.length;f<E;f++){let O=Array.isArray(S[f])?S[f]:[S[f]];for(let T=0,m=O.length;T<m;T++){let M=O[T],C=Array.isArray(M.value)?M.value:[M.value],I=Array.isArray(S[f])||Array.isArray(M.value),P=y;for(let D=0,F=C.length;D<F;D++){let U=C[D],z=R(U,I),W=y%w,X=W%z.boundary,K=W+X;y+=X,K!==0&&w-K<z.storage&&(y+=w-K),D===0&&(P=y),y+=z.storage}let N=M.type==="int"?Int32Array:M.type==="uint"?Uint32Array:Float32Array;M.__data=new N((y-P)/Float32Array.BYTES_PER_ELEMENT),M.__offset=P}}let A=y%w;return A>0&&(y+=w-A),x.__size=y,x.__cache={},this}function R(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let S=x.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function l(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:l}}var c_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function h_(){return si===null&&(si=new dr(c_,16,16,Fi,An),si.name="DFG_LUT",si.minFilter=Ze,si.magFilter=Ze,si.wrapS=Pn,si.wrapT=Pn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var el=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:d=!1,outputBufferType:p=pn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let R=p,g=new Set([xo,_o,go]),l=new Set([pn,Xn,Bs,is,fo,po]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,A=null,f=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,m=!1,M=null,C=null,I=null,P=null;this._outputColorSpace=Te;let N=0,D=0,F=null,U=-1,z=null,W=new Ae,X=new Ae,K=null,G=new se(0),Z=0,q=e.width,st=e.height,et=1,dt=null,Bt=null,vt=new Ae(0,0,q,st),Ut=new Ae(0,0,q,st),Gt=!1,nt=new Ri,ut=new Ha,ct=!1,gt=!1,bt=new ge,ht=new $,ft=new Ae,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function qt(){return F===null?et:1}let V=n;function Wt(b,B){return e.getContext(b,B)}let jt,ye,Et,Ce,Yt,$t,k,L,tt,pt,lt,wt,Tt,at,ot,At,kt,Y,rt,xt,yt,It,Lt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),V===null){let B="webgl2";if(V=Wt(B,b),V===null)throw Wt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(b){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Jt("WebGLRenderer: "+b.message),b}function Zt(){jt=new M0(V),jt.init(),yt=new i_(V,jt),ye=new h0(V,jt,t,yt),Et=new e_(V,jt),ye.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),C=V.createFramebuffer(),I=V.createFramebuffer(),P=V.createFramebuffer(),Ce=new E0(V),Yt=new Gg,$t=new n_(V,jt,Et,Yt,ye,yt,Ce),k=new y0(T),L=new Sf(V),It=new l0(V,L),tt=new b0(V,L,Ce,It),pt=new T0(V,tt,L,It,Ce),Y=new w0(V,ye,$t),ot=new u0(Yt),lt=new kg(T,k,jt,ye,It,ot),wt=new o_(T,Yt),Tt=new Vg,at=new Jg(jt),kt=new o0(T,k,Et,pt,v,c),At=new t_(T,pt,ye),Lt=new l_(V,Ce,ye,Et),rt=new c0(V,jt,Ce),xt=new S0(V,jt,Ce),Ce.programs=lt.programs,T.capabilities=ye,T.extensions=jt,T.properties=Yt,T.renderLists=Tt,T.shadowMap=At,T.state=Et,T.info=Ce}R!==pn&&(O=new R0(R,e.width,e.height,o,s,r));let _t=new Uc(T,V);this.xr=_t,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let b=jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(b){b===void 0||b===et||(et=b,this.setSize(q,st,!1))},this.getSize=function(b){return b.set(q,st)},this.setSize=function(b,B,j=!0){if(_t.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,st=B,e.width=Math.floor(b*et),e.height=Math.floor(B*et),j===!0&&(e.style.width=b+"px",e.style.height=B+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(q*et,st*et).floor()},this.setDrawingBufferSize=function(b,B,j){q=b,st=B,et=j,e.width=Math.floor(b*j),e.height=Math.floor(B*j),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(R===pn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(W)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,B,j,Q){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,B,j,Q),Et.viewport(W.copy(vt).multiplyScalar(qt()).round())},this.getScissor=function(b){return b.copy(Ut)},this.setScissor=function(b,B,j,Q){b.isVector4?Ut.set(b.x,b.y,b.z,b.w):Ut.set(b,B,j,Q),Et.scissor(X.copy(Ut).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(b){Et.setScissorTest(Gt=b)},this.setOpaqueSort=function(b){dt=b},this.setTransparentSort=function(b){Bt=b},this.getClearColor=function(b){return b.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,j=!0){let Q=0;if(b){let J=!1;if(F!==null){let mt=F.texture.format;J=g.has(mt)}if(J){let mt=F.texture.type,Dt=l.has(mt),Mt=kt.getClearColor(),Ct=kt.getClearAlpha(),Ht=Mt.r,Xt=Mt.g,ie=Mt.b;Dt?(x[0]=Ht,x[1]=Xt,x[2]=ie,x[3]=Ct,V.clearBufferuiv(V.COLOR,0,x)):(S[0]=Ht,S[1]=Xt,S[2]=ie,S[3]=Ct,V.clearBufferiv(V.COLOR,0,S))}else Q|=V.COLOR_BUFFER_BIT}B&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),M=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),O!==null&&O.dispose(),kt.dispose(),Tt.dispose(),at.dispose(),$t.dispose(),Yt.dispose(),k.dispose(),pt.dispose(),tt.dispose(),It.dispose(),Lt.dispose(),lt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",xi),_t.removeEventListener("sessionend",Xs),Bn.stop()};function ee(b){b.preventDefault(),xc("WebGLRenderer: Context Lost."),m=!0}function Vt(){xc("WebGLRenderer: Context Restored."),m=!1;let b=Ce.autoReset,B=At.enabled,j=At.autoUpdate,Q=At.needsUpdate,J=At.type;Zt(),Ce.autoReset=b,At.enabled=B,At.autoUpdate=j,At.needsUpdate=Q,At.type=J}function Nt(b){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let B=b.target;B.removeEventListener("dispose",ae),Ee(B)}function Ee(b){$e(b),Yt.remove(b)}function $e(b){let B=Yt.get(b).programs;B!==void 0&&(B.forEach(function(j){lt.releaseProgram(j)}),(b.isShaderMaterial||b.isNodeMaterial)&&lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,j,Q,J,mt){B===null&&(B=Pt);let Dt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Mt=ll(b,B,j,Q,J);Et.setMaterial(Q,Dt);let Ct=j.index,Ht=1;if(Q.wireframe===!0){if(Ct=tt.getWireframeAttribute(j),Ct===void 0)return;Ht=2}let Xt=j.drawRange,ie=j.attributes.position,zt=Xt.start*Ht,ne=(Xt.start+Xt.count)*Ht;mt!==null&&(zt=Math.max(zt,mt.start*Ht),ne=Math.min(ne,(mt.start+mt.count)*Ht)),Ct!==null?(zt=Math.max(zt,0),ne=Math.min(ne,Ct.count)):ie!=null&&(zt=Math.max(zt,0),ne=Math.min(ne,ie.count));let _e=ne-zt;if(_e<0||_e===1/0)return;It.setup(J,Q,Mt,j,Ct);let ve,ue=rt;if(Ct!==null&&(ve=L.get(Ct),ue=xt,ue.setIndex(ve)),J.isMesh)Q.wireframe===!0?(Et.setLineWidth(Q.wireframeLinewidth*qt()),ue.setMode(V.LINES)):ue.setMode(V.TRIANGLES);else if(J.isLine){let Me=Q.linewidth;Me===void 0&&(Me=1),Et.setLineWidth(Me*qt()),J.isLineSegments?ue.setMode(V.LINES):J.isLineLoop?ue.setMode(V.LINE_LOOP):ue.setMode(V.LINE_STRIP)}else J.isPoints?ue.setMode(V.POINTS):J.isSprite&&ue.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))ue.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Me=J._multiDrawStarts,Rt=J._multiDrawCounts,Oe=J._multiDrawCount,pe=Ct?L.get(Ct).bytesPerElement:1,On=Yt.get(Q).currentProgram.getUniforms();for(let Ve=0;Ve<Oe;Ve++)On.setValue(V,"_gl_DrawID",Ve),ue.render(Me[Ve]/pe,Rt[Ve])}else if(J.isInstancedMesh)ue.renderInstances(zt,_e,J.count);else if(j.isInstancedBufferGeometry){let Me=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Rt=Math.min(j.instanceCount,Me);ue.renderInstances(zt,_e,Rt)}else ue.render(zt,_e)};function ki(b,B,j,Q){M!==null&&b.isNodeMaterial&&M.setObject(Q,b),ct===!0&&ot.setState(b,j,!1),b.transparent===!0&&b.side===Nn&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,vi(b,B,Q),b.side=Di,b.needsUpdate=!0,vi(b,B,Q),b.side=Nn):vi(b,B,Q)}this.compile=function(b,B,j=null){j===null&&(j=b),M!==null&&M.renderStart(b,B,j),A=at.get(j),A.init(B),E.push(A),j.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),b!==j&&b.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),M!==null&&M.updateLights(A.state.lightsArray),gt=this.localClippingEnabled,ct=ot.init(this.clippingPlanes,gt),ct===!0&&ot.setGlobalState(this.clippingPlanes,B),M!==null&&At.render(A.state.shadowsArray,j,B);let Q=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let mt=J.material;if(mt)if(Array.isArray(mt))for(let Dt=0;Dt<mt.length;Dt++){let Mt=mt[Dt];ki(Mt,j,B,J),Q.add(Mt)}else ki(mt,j,B,J),Q.add(mt)}),A=E.pop(),M!==null&&M.renderEnd(),Q},this.compileAsync=function(b,B,j=null){let Q=this.compile(b,B,j);return new Promise(J=>{function mt(){if(Q.forEach(function(Dt){let Ct=Yt.get(Dt).currentProgram;(Ct===void 0||Ct.isReady())&&Q.delete(Dt)}),Q.size===0){J(b);return}setTimeout(mt,10)}jt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Gi=null;function Rn(b){Gi&&Gi(b)}function xi(){Bn.stop()}function Xs(){Bn.start()}let Bn=new Hu;Bn.setAnimationLoop(Rn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(b){Gi=b,_t.setAnimationLoop(b),b===null?Bn.stop():Bn.start()},_t.addEventListener("sessionstart",xi),_t.addEventListener("sessionend",Xs),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;M!==null&&M.renderStart(b,B);let j=_t.enabled===!0&&_t.isPresenting===!0,Q=O!==null&&(F===null||j)&&O.begin(T,F);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(B),B=_t.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,B,F),A=at.get(b,E.length),A.init(B),A.state.textureUnits=$t.getTextureUnits(),E.push(A),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ut.setFromArrayCamera(B):nt.setFromProjectionMatrix(bt,In,B.reversedDepth),gt=this.localClippingEnabled,ct=ot.init(this.clippingPlanes,gt),w=Tt.get(b,f.length),w.init(),f.push(w),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Dt=T.xr.getDepthSensingMesh();Dt!==null&&Hi(Dt,B,-1/0,T.sortObjects)}Hi(b,B,0,T.sortObjects),w.finish(),M!==null&&M.updateLights(A.state.lightsArray),T.sortObjects===!0&&w.sort(dt,Bt),Ot=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Ot&&kt.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ct===!0&&ot.beginShadows();let J=A.state.shadowsArray;if(At.render(J,b,B),ct===!0&&ot.endShadows(),(Q&&O.hasRenderPass())===!1){let Dt=w.opaque,Mt=w.transmissive;if(A.setupLights(),B.isArrayCamera){let Ct=B.cameras;if(Mt.length>0)for(let Ht=0,Xt=Ct.length;Ht<Xt;Ht++){let ie=Ct[Ht];qs(Dt,Mt,b,ie)}Ot&&kt.render(b);for(let Ht=0,Xt=Ct.length;Ht<Xt;Ht++){let ie=Ct[Ht];Jr(w,b,ie,ie.viewport)}}else Mt.length>0&&qs(Dt,Mt,b,B),Ot&&kt.render(b),Jr(w,b,B)}F!==null&&D===0&&($t.updateMultisampleRenderTarget(F),$t.updateRenderTargetMipmap(F)),Q&&O.end(T),b.isScene===!0&&b.onAfterRender(T,b,B),It.resetDefaultState(),U=-1,z=null,E.pop(),E.length>0?(A=E[E.length-1],$t.setTextureUnits(A.state.textureUnits),ct===!0&&ot.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,M!==null&&M.renderEnd()};function Hi(b,B,j,Q){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Dt=B.isArrayCamera?ut:nt;if(!b.frustumCulled||b.intersectsFrustum(Dt)){Q&&ft.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);let Mt=pt.update(b),Ct=b.material;Ct.visible&&w.push(b,Mt,Ct,j,ft.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let Dt=B.isArrayCamera?ut:nt;if(!b.frustumCulled||b.intersectsFrustum(Dt)){let Mt=pt.update(b),Ct=b.material;if(Q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ft.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ft.copy(Mt.boundingSphere.center)),ft.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(Ct)){let Ht=Mt.groups;for(let Xt=0,ie=Ht.length;Xt<ie;Xt++){let zt=Ht[Xt],ne=Ct[zt.materialIndex];ne&&ne.visible&&w.push(b,Mt,ne,j,ft.z,zt,B)}}else Ct.visible&&w.push(b,Mt,Ct,j,ft.z,null,B)}}}let mt=b.children;for(let Dt=0,Mt=mt.length;Dt<Mt;Dt++)Hi(mt[Dt],B,j,Q)}function Jr(b,B,j,Q){let{opaque:J,transmissive:mt,transparent:Dt}=b;A.setupLightsView(j),ct===!0&&ot.setGlobalState(T.clippingPlanes,j),Q&&Et.viewport(W.copy(Q)),J.length>0&&Vi(J,B,j),mt.length>0&&Vi(mt,B,j),Dt.length>0&&Vi(Dt,B,j),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function qs(b,B,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Q.id]===void 0){let zt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Q.id]=new Mn(1,1,{generateMipmaps:!0,type:zt?An:pn,minFilter:ns,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let mt=A.state.transmissionRenderTarget[Q.id],Dt=Q.viewport||W;mt.setSize(Dt.z*T.transmissionResolutionScale,Dt.w*T.transmissionResolutionScale);let Mt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(mt),T.getClearColor(G),Z=T.getClearAlpha(),Z<1&&T.setClearColor(16777215,.5),T.clear(),Ot&&kt.render(j);let Xt=T.toneMapping;T.toneMapping=ni;let ie=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),A.setupLightsView(Q),ct===!0&&ot.setGlobalState(T.clippingPlanes,Q),Vi(b,j,Q),$t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ne=0,_e=B.length;ne<_e;ne++){let ve=B[ne],{object:ue,geometry:Me,material:Rt,group:Oe}=ve;if(Rt.side===Nn&&ue.layers.test(Q.layers)){let pe=Rt.side;Rt.side=dn,Rt.needsUpdate=!0,$r(ue,j,Q,Me,Rt,Oe),Rt.side=pe,Rt.needsUpdate=!0,zt=!0}}zt===!0&&($t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt))}T.setRenderTarget(Mt,Ct,Ht),T.setClearColor(G,Z),ie!==void 0&&(Q.viewport=ie),T.toneMapping=Xt}function Vi(b,B,j){let Q=B.isScene===!0?B.overrideMaterial:null;for(let J=0,mt=b.length;J<mt;J++){let Dt=b[J],{object:Mt,geometry:Ct,group:Ht}=Dt,Xt=Dt.material;Xt.allowOverride===!0&&Q!==null&&(Xt=Q),Mt.layers.test(j.layers)&&$r(Mt,B,j,Ct,Xt,Ht)}}function $r(b,B,j,Q,J,mt){M!==null&&J.isNodeMaterial&&M.setObject(b,J),b.onBeforeRender(T,B,j,Q,J,mt),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(T,B,j,Q,b,mt),J.transparent===!0&&J.side===Nn&&J.forceSinglePass===!1?(J.side=dn,J.needsUpdate=!0,T.renderBufferDirect(j,B,Q,J,b,mt),J.side=Di,J.needsUpdate=!0,T.renderBufferDirect(j,B,Q,J,b,mt),J.side=Nn):T.renderBufferDirect(j,B,Q,J,b,mt),b.onAfterRender(T,B,j,Q,J,mt)}function as(b){let B=0;for(let j of b)j.texture!==null&&B++;return B}function vi(b,B,j){B.isScene!==!0&&(B=Pt);let Q=Yt.get(b),J=A.state.lights,mt=A.state.shadowsArray,Dt=J.state.version,Mt=lt.getParameters(b,J.state,mt,B,j,A.state.lightProbeGridArray),Ct=lt.getProgramCacheKey(Mt),Ht=Q.programs;Q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,Q.fog=B.fog;let Xt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Q.envMap=k.get(b.envMap||Q.environment,Xt),Q.envMapRotation=Q.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",ae),Ht=new Map,Q.programs=Ht,Q.programVariants=new Map);let ie=Ht.get(Ct);if(ie!==void 0){if(Q.currentProgram===ie&&Q.lightsStateVersion===Dt)return Ys(b,Mt),ie}else Mt.uniforms=lt.getUniforms(b),M!==null&&b.isNodeMaterial&&M.build(b,j,Mt),b.onBeforeCompile(Mt,T),ie=lt.acquireProgram(Mt,Ct),Ht.set(Ct,ie),Q.uniforms=Mt.uniforms;let zt=Q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=ot.uniform),Ys(b,Mt),Q.needsLights=H(b),Q.lightsStateVersion=Dt,Q.needsLights&&(zt.ambientLightColor.value=J.state.ambient,zt.sunLights.value=J.state.sun,zt.sunLightShadows.value=J.state.sunShadow,zt.directionalLights.value=J.state.directional,zt.directionalLightShadows.value=J.state.directionalShadow,zt.spotLights.value=J.state.spot,zt.spotLightShadows.value=J.state.spotShadow,zt.rectAreaLights.value=J.state.rectArea,zt.ltc_1.value=J.state.rectAreaLTC1,zt.ltc_2.value=J.state.rectAreaLTC2,zt.pointLights.value=J.state.point,zt.pointLightShadows.value=J.state.pointShadow,zt.hemisphereLights.value=J.state.hemi,zt.sunShadowMatrix.value=J.state.sunShadowMatrix,zt.sunShadowCascade.value=J.state.sunShadowCascade,zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,zt.spotLightMatrix.value=J.state.spotLightMatrix,zt.spotLightMap.value=J.state.spotLightMap,zt.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.numLightProbeGrids=as(A.state.lightProbeGridArray),Q.currentProgram=ie,Q.uniformsList=null,ie}function li(b,B,j,Q,J){let mt=Yt.get(b),Dt=mt.currentProgram.id+","+Q+","+J,Mt=mt.programVariants.get(Dt);return Mt===void 0?(Mt=vi(b,B,j),mt.programVariants.set(Dt,Mt)):(mt.currentProgram=Mt,mt.uniformsList=null,mt.outputColorSpace=Q,mt.toneMapping=J),Mt}function os(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=zs.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Ys(b,B){let j=Yt.get(b);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ll(b,B,j,Q,J){B.isScene!==!0&&(B=Pt),$t.resetTextureUnits();let mt=B.fog,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?B.environment:null,Mt=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:me.workingColorSpace,Ct=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ht=k.get(Q.envMap||Dt,Ct),Xt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ie=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),zt=!!j.morphAttributes.position,ne=!!j.morphAttributes.normal,_e=!!j.morphAttributes.color,ve=ni;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(ve=T.toneMapping);let ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Me=ue!==void 0?ue.length:0,Rt=Yt.get(Q),Oe=A.state.lights;if(ct===!0&&(gt===!0||b!==z)){let Pe=b===z&&Q.id===U;ot.setState(Q,b,Pe)}let pe=!1,On=!1;Q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Oe.state.version||J.isBatchedMesh&&Rt.batching===!1||!J.isBatchedMesh&&Rt.batching===!0||J.isBatchedMesh&&Rt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Rt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Rt.instancing===!1||!J.isInstancedMesh&&Rt.instancing===!0||J.isSkinnedMesh&&Rt.skinning===!1||!J.isSkinnedMesh&&Rt.skinning===!0||J.isInstancedMesh&&Rt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Rt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Rt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Rt.instancingMorph===!1&&J.morphTexture!==null||Rt.envMap!==Ht||Q.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==ot.numPlanes||Rt.numIntersection!==ot.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==ie||Rt.morphTargets!==zt||Rt.morphNormals!==ne||Rt.morphColors!==_e||Rt.morphTargetsCount!==Me||Rt.numLightProbeGrids!==as(A.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==Mt||Rt.toneMapping!==ve)&&(On=!0):(pe=!0,Rt.__version=Q.version);let Ve=Rt.currentProgram;(pe===!0||On===!0)&&(Ve=On===!0?li(Q,B,J,Mt,ve):vi(Q,B,J),M&&Q.isNodeMaterial&&M.onUpdateProgram(Q,Ve,Rt));let Kr=!1,yi=!1,Xi=!1,xe=Ve.getUniforms(),Ye=Rt.uniforms;if(Et.useProgram(Ve.program)&&(Kr=!0,yi=!0,Xi=!0),Q.id!==U&&(U=Q.id,yi=!0),Kr||z!==b){Et.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),xe.setValue(V,"projectionMatrix",b.projectionMatrix),xe.setValue(V,"viewMatrix",b.matrixWorldInverse);let We=xe.map.cameraPosition;We!==void 0&&We.setValue(V,ht.setFromMatrixPosition(b.matrixWorld)),ye.logarithmicDepthBuffer&&xe.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&xe.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),z!==b&&(z=b,yi=!0,Xi=!0)}if(Rt.needsLights&&(Oe.state.sunShadowMap.length>0&&xe.setValue(V,"sunShadowMap",Oe.state.sunShadowMap,$t),Oe.state.directionalShadowMap.length>0&&xe.setValue(V,"directionalShadowMap",Oe.state.directionalShadowMap,$t),Oe.state.spotShadowMap.length>0&&xe.setValue(V,"spotShadowMap",Oe.state.spotShadowMap,$t),Oe.state.pointShadowMap.length>0&&xe.setValue(V,"pointShadowMap",Oe.state.pointShadowMap,$t)),J.isSkinnedMesh){xe.setOptional(V,J,"bindMatrix"),xe.setOptional(V,J,"bindMatrixInverse");let Pe=J.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(V,"boneTexture",Pe.boneTexture,$t))}J.isBatchedMesh&&(xe.setOptional(V,J,"batchingTexture"),xe.setValue(V,"batchingTexture",J._matricesTexture,$t),xe.setOptional(V,J,"batchingIdTexture"),xe.setValue(V,"batchingIdTexture",J._indirectTexture,$t),xe.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&xe.setValue(V,"batchingColorTexture",J._colorsTexture,$t));let zn=j.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Y.update(J,j,Ve),(yi||Rt.receiveShadow!==J.receiveShadow)&&(Rt.receiveShadow=J.receiveShadow,xe.setValue(V,"receiveShadow",J.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&B.environment!==null&&(Ye.envMapIntensity.value=B.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=h_()),yi){if(xe.setValue(V,"toneMappingExposure",T.toneMappingExposure),Rt.needsLights&&Wi(Ye,Xi),mt&&Q.fog===!0&&wt.refreshFogUniforms(Ye,mt),wt.refreshMaterialUniforms(Ye,Q,et,st,A.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Pe=y,We=0;for(let Zn of A.state.lightProbeGridArray)Zn.texture!==null&&(Pe.textures[We]=Zn.texture,Pe.min[We]=Zn.boundingBox.min,Pe.max[We]=Zn.boundingBox.max,Pe.resolution[We]=Zn.resolution,Pe.intensity[We]=Zn.intensity,We++);for(let Zn in Pe)Pe[Zn].length=We;Ye.probesSH.value=Pe.textures,Ye.probesMin.value=Pe.min,Ye.probesMax.value=Pe.max,Ye.probesResolution.value=Pe.resolution,Ye.probesIntensity.value=Pe.intensity}zs.upload(V,os(Rt),Ye,$t)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(zs.upload(V,os(Rt),Ye,$t),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&xe.setValue(V,"center",J.center),xe.setValue(V,"modelViewMatrix",J.modelViewMatrix),xe.setValue(V,"normalMatrix",J.normalMatrix),xe.setValue(V,"modelMatrix",J.matrixWorld),Q.uniformsGroups!==void 0){let Pe=Q.uniformsGroups;for(let We=0,Zn=Pe.length;We<Zn;We++){let qc=Pe[We];Lt.update(qc,Ve),Lt.bind(qc,Ve)}}return Ve}function Wi(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function H(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(b,B,j){let Q=Yt.get(b);Q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Yt.get(b.texture).__webglTexture=B,Yt.get(b.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let j=Yt.get(b);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,j=0){F=b,N=B,D=j;let Q=null,J=!1,mt=!1;if(b){let Mt=Yt.get(b);if(Mt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),W.copy(b.viewport),X.copy(b.scissor),K=b.scissorTest,Et.viewport(W),Et.scissor(X),Et.setScissorTest(K),U=-1;return}else if(Mt.__webglFramebuffer===void 0)$t.setupRenderTarget(b);else if(Mt.__hasExternalTextures)$t.rebindTextures(b,Yt.get(b.texture).__webglTexture,Yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xt=b.depthTexture;if(Mt.__boundDepthTexture!==Xt){if(Xt!==null&&Yt.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(mt=!0);let Ht=Yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[B])?Q=Ht[B][j]:Q=Ht[B],J=!0):b.samples>0&&$t.useMultisampledRTT(b)===!1?Q=Yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?Q=Ht[j]:Q=Ht,W.copy(b.viewport),X.copy(b.scissor),K=b.scissorTest}else W.copy(vt).multiplyScalar(et).round(),X.copy(Ut).multiplyScalar(et).round(),K=Gt;if(j!==0&&(Q=C),Et.bindFramebuffer(V.FRAMEBUFFER,Q)&&Et.drawBuffers(b,Q),Et.viewport(W),Et.scissor(X),Et.setScissorTest(K),J){let Mt=Yt.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,Mt.__webglTexture,j)}else if(mt){let Mt=B;for(let Ct=0;Ct<b.textures.length;Ct++){let Ht=Yt.get(b.textures[Ct]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ct,Ht.__webglTexture,j,Mt)}}else if(b!==null&&j!==0){let Mt=Yt.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,j)}U=-1};function it(b){let B=Yt.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=ye.textureFormatReadable(b.format),B.__typeReadable=ye.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,j,Q,J,mt,Dt,Mt=0){if(!(b&&b.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Ht=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ct);try{let Xt=b.textures[Mt],ie=Xt.format,zt=Xt.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let ne=it(Xt);if(ne.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-Q&&j>=0&&j<=b.height-J&&V.readPixels(B,j,Q,J,yt.convert(ie),yt.convert(zt),mt)}finally{Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,B,j,Q,J,mt,Dt,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(B>=0&&B<=b.width-Q&&j>=0&&j<=b.height-J){let Ht=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ct);let Xt=b.textures[Mt],ie=Xt.format,zt=Xt.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let ne=it(Xt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,_e),V.bufferData(V.PIXEL_PACK_BUFFER,mt.byteLength,V.STREAM_READ),V.readPixels(B,j,Q,J,yt.convert(ie),yt.convert(zt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ht);let ve=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await uu(V,ve,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,_e),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,mt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(_e),V.deleteSync(ve),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,j=0){let Q=Math.pow(2,-j),J=Math.floor(b.image.width*Q),mt=Math.floor(b.image.height*Q),Dt=B!==null?B.x:0,Mt=B!==null?B.y:0;$t.setTexture2D(b,0),Et.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Dt,Mt,J,mt),Et.unbindTexture()},this.copyTextureToTexture=function(b,B,j=null,Q=null,J=0,mt=0){let Dt,Mt,Ct,Ht,Xt,ie,zt,ne,_e,ve=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(j!==null)Dt=j.max.x-j.min.x,Mt=j.max.y-j.min.y,Ct=j.isBox3?j.max.z-j.min.z:1,Ht=j.min.x,Xt=j.min.y,ie=j.isBox3?j.min.z:0;else{let xe=Math.pow(2,-J);Dt=Math.floor(b.width*xe),Mt=Math.floor(b.height*xe),b.isDataArrayTexture?Ct=ve.depth:b.isData3DTexture?Ct=Math.floor(ve.depth*xe):Ct=1,Ht=0,Xt=0,ie=0}Q!==null?(zt=Q.x,ne=Q.y,_e=Q.z):(zt=0,ne=0,_e=0);let ue=yt.convert(B.format),Me=yt.convert(B.type),Rt;B.isData3DTexture?($t.setTexture3D(B,0),Rt=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Rt=V.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Rt=V.TEXTURE_2D),Et.activeTexture(V.TEXTURE0),Et.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),Et.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Et.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);let Oe=Et.getParameter(V.UNPACK_ROW_LENGTH),pe=Et.getParameter(V.UNPACK_IMAGE_HEIGHT),On=Et.getParameter(V.UNPACK_SKIP_PIXELS),Ve=Et.getParameter(V.UNPACK_SKIP_ROWS),Kr=Et.getParameter(V.UNPACK_SKIP_IMAGES);Et.pixelStorei(V.UNPACK_ROW_LENGTH,ve.width),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ve.height),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,Ht),Et.pixelStorei(V.UNPACK_SKIP_ROWS,Xt),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,ie);let yi=b.isDataArrayTexture||b.isData3DTexture,Xi=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let xe=Yt.get(b),Ye=Yt.get(B),zn=Yt.get(xe.__renderTarget),Pe=Yt.get(Ye.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,zn.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let We=0;We<Ct;We++)yi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(b).__webglTexture,J,ie+We),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,mt,_e+We)),V.blitFramebuffer(Ht,Xt,Ht+Dt,Xt+Mt,zt,ne,zt+Dt,ne+Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Yt.has(b)){let xe=Yt.get(b),Ye=Yt.get(B);Et.bindFramebuffer(V.READ_FRAMEBUFFER,I),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,P);for(let zn=0;zn<Ct;zn++)yi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.__webglTexture,J,ie+zn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xe.__webglTexture,J),Xi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ye.__webglTexture,mt,_e+zn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ye.__webglTexture,mt),J!==0?V.blitFramebuffer(Ht,Xt,Ht+Dt,Xt+Mt,zt,ne,zt+Dt,ne+Mt,V.COLOR_BUFFER_BIT,V.NEAREST):Xi?V.copyTexSubImage3D(Rt,mt,zt,ne,_e+zn,Ht,Xt,Dt,Mt):V.copyTexSubImage2D(Rt,mt,zt,ne,Ht,Xt,Dt,Mt);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Xi?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(Rt,mt,zt,ne,_e,Dt,Mt,Ct,ue,Me,ve.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Rt,mt,zt,ne,_e,ve.width,ve.height,Ct,ue,ve.data):V.texSubImage3D(Rt,mt,zt,ne,_e,Dt,Mt,Ct,ue,Me,ve):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,mt,zt,ne,Dt,Mt,ue,Me,ve.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,mt,zt,ne,ve.width,ve.height,ue,ve.data):V.texSubImage2D(V.TEXTURE_2D,mt,zt,ne,Dt,Mt,ue,Me,ve);Et.pixelStorei(V.UNPACK_ROW_LENGTH,Oe),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pe),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,On),Et.pixelStorei(V.UNPACK_SKIP_ROWS,Ve),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,Kr),mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Rt),Et.unbindTexture()},this.initRenderTarget=function(b){Yt.get(b).__webglFramebuffer===void 0&&$t.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$t.setTextureCube(b,0):b.isData3DTexture?$t.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$t.setTexture2DArray(b,0):$t.setTexture2D(b,0),Et.unbindTexture()},this.resetState=function(){N=0,D=0,F=null,Et.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var sl=class extends ze{constructor(t,e,n,s=128){if(e<=0||n<=0||s<=0)throw new Error("THREE.GroundedSkybox: height, radius, and resolution must be positive.");let r=new ke(n,2*s,s);r.scale(1,1,-1);let a=r.getAttribute("position"),o=new $;for(let c=0;c<a.count;++c)if(o.fromBufferAttribute(a,c),o.y<0){let h=-e*3/2,u=o.y<h?-e/o.y:1-o.y*o.y/(3*h*h);o.multiplyScalar(u),o.toArray(a.array,3*c)}a.needsUpdate=!0,super(r,new Ai({map:t,depthWrite:!1}))}};var Bi={version:1,units:"m",frames:{W:{o:[0,0],deg:0},B:{o:[-1.15,9.45],deg:-20.5}},levels:{ground:0,slab:3,floor1:3.3,ceil1:6.3,roof:6.65,parapet:7.26,tower:9},notes:"Room sizes from the written plan. Door, window, parapet and roof-room sizes are estimates from photos.",walls:[{id:"e-kb-front",a:[0,0],b:[2.17,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kitchen",a:[2.17,0],b:[6.425,0],t:.2,z0:3,z1:6.3,m:["render","kitchen"],ops:[{k:"win",s0:1.36,s1:3.03,z0:4.39,z1:5.51}]},{id:"e-step",a:[6.425,0],b:[6.425,1.43],t:.2,z0:3,z1:6.3,m:["render","kitchen"]},{id:"e-salon",a:[6.425,1.43],b:[12.44,1.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:2.275,s1:3.975,z0:4.43,z1:5.53}]},{id:"e-sb-front",a:[12.44,1.43],b:[15.226,1.43],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-side",a:[15.226,1.43],b:[15.226,11.45],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-p1",a:[15.226,2.15],b:[15.226,2.75],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p2",a:[15.226,6.33],b:[15.226,6.93],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p3",a:[15.226,9.65],b:[15.226,10.25],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-w1a",a:[15.226,11.45],b:[13.25,11.45],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-w1b",a:[13.25,11.45],b:[12.2,11.45],t:.2,z0:3,z1:6.3,m:["paint","render"]},{id:"e-parents",f:"B",a:[12.79,6.92],b:[12.79,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.48,s1:2.88,z0:4.35,z1:5.45}]},{id:"e-parents-back",f:"B",a:[12.79,11.43],b:[8.43,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.39,s1:2.99,z0:3.3,z1:5.6}]},{id:"e-fbath",f:"B",a:[8.43,11.43],b:[5.93,11.43],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:1.08,s1:1.68,z0:4.75,z1:5.3,leafs:1},{k:"win",s0:1.13,s1:1.63,z0:5.72,z1:6.08,leafs:1}]},{id:"e-son-back",f:"B",a:[5.93,11.43],b:[1.63,11.43],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"bdoor",s0:1.53,s1:3.13,z0:3.3,z1:5.6}]},{id:"e-son",f:"B",a:[1.63,11.43],b:[1.63,6.47],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:2.03,s1:3.43,z0:4.35,z1:5.45}]},{id:"e-daughter",f:"B",a:[1.63,6.47],b:[1.63,2.78],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.22,s1:2.62,z0:4.35,z1:5.45}]},{id:"t-far",f:"B",a:[6.07,2.78],b:[1.63,2.78],t:.1,z0:0,z1:6.3,m:["wallpaper","stairwall"]},{id:"t-far2",f:"B",a:[6.07,2.68],b:[1.05,2.68],t:.1,z0:0,z1:6.3,m:["stairwall","stairwall"]},{id:"t-far3",f:"B",a:[1.63,2.78],b:[1.05,2.78],t:.1,z0:0,z1:6.3,m:["render","render"]},{id:"t-far4",f:"B",a:[1.05,2.78],b:[0,2.78],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"],ops:[{k:"win",s0:.55,s1:1.05,z0:3.1,z1:4.6,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:3.1,z1:4.6,leafs:1,plain:1}]},{id:"t-near1",f:"B",a:[0,0],b:[1.05,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-near2",f:"B",a:[1.05,0],b:[3.363,0],t:.2,z0:0,z1:6.3,m:["render","stairwall"]},{id:"t-near3g",f:"B",a:[3.363,0],b:[4.53,0],t:.2,z0:0,z1:3,m:["render","stairwall"]},{id:"t-near3",f:"B",a:[3.363,0],b:[6.07,0],t:.2,z0:3,z1:6.3,m:["bath","stairwall"]},{id:"e-recess",a:[2,8.27],b:[2,6.75],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.5,s1:.9,z0:4.9,z1:5.45,leafs:1}]},{id:"e-pantry-end",a:[2,6.75],b:[0,6.75],t:.2,z0:3,z1:6.3,m:["render","marble"]},{id:"e-pantry",a:[0,6.75],b:[0,4.01],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:.84,s1:1.87,z0:4.59,z1:5.58}]},{id:"e-kb-low2",a:[0,4.01],b:[0,2.06],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kb-pillar",a:[0,2.06],b:[0,1.22],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-kb-low1",a:[0,1.22],b:[0,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"i-balc-pantry",a:[.2,4.01],b:[2.17,4.01],t:.15,z0:3.3,z1:6.3,m:["render","marble"]},{id:"i-k-balc",a:[2.32,.2],b:[2.32,4.08],t:.15,z0:3.3,z1:6.3,m:["kitchen","render"],ops:[{k:"gdoor",s0:2.7,s1:3.55,z0:3.3,z1:5.45,hinge:1}]},{id:"i-k-pantry",a:[2.32,4.08],b:[2.32,5.93],t:.15,z0:3.3,z1:6.3,m:["kitchen","marble"],ops:[{k:"fold",s0:.7,s1:1.47,z0:3.3,z1:5.4}]},{id:"i-pantry-gb",a:[2.32,5.93],b:[2.32,6.75],t:.12,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-k-gb",a:[2.32,5.93],b:[5,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","bath"]},{id:"i-k-hall",a:[5,5.93],b:[6.36,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","paint"],ops:[{k:"glazed",s0:.3,s1:1.15,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-k-salon",a:[6.22,5.93],b:[6.22,1.43],t:.2,z0:3.3,z1:6.3,m:["kitchen","paint"]},{id:"i-salon-hall",a:[6.36,5.78],b:[7.9,5.78],t:.28,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.36,s1:1.21,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-salon-winter",a:[7.9,5.78],b:[12.2,5.78],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"iwin",s0:1.6,s1:3.2,z0:4.2,z1:5.449999999999999}]},{id:"i-winter-hall",a:[7.9,5.91],b:[7.9,9.83],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.5,s1:2.4,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-winter-back0",a:[7.77,9.83],b:[8.05,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-winter-back",a:[8.05,9.83],b:[12.2,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-salon-balc",a:[12.4,1.63],b:[12.4,5.84],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.5,s1:3.1,z0:3.3,z1:5.6}]},{id:"i-winter-balc",a:[12.4,5.84],b:[12.4,9.88],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.25,s1:2.85,z0:3.3,z1:5.6}]},{id:"i-pbath-balc",a:[12.4,9.88],b:[12.4,11.25],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.45,s1:.95,z0:4.9,z1:5.5,leafs:1}]},{id:"i-gb-hall",a:[5.05,6.03],b:[4.64,7.29],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.32,s1:1.04,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-entry",f:"B",a:[6.2,0],b:[6.2,2.74],t:.13,z0:3.3,z1:6.3,m:["paint","stairwall"],ops:[{k:"iron",s0:.32,s1:1.57,z0:3.3,z1:5.52,hinge:1,swing:-1}]},{id:"i-entry2",f:"B",a:[6.2,2.74],b:[6.2,3.36],t:.13,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-corr-door",f:"B",a:[6.2,3.3],b:[8.3,3.3],t:.12,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.5,s1:1.4,z0:3.3,z1:5.4,hinge:0,swing:1}]},{id:"i-daughter-corr",f:"B",a:[6.2,3.36],b:[6.2,6.42],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.9,s1:2.75,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-daughter-son",f:"B",a:[1.83,6.42],b:[6.2,6.42],t:.1,z0:3.3,z1:6.3,m:["paint","marble"]},{id:"i-son-corr",f:"B",a:[5.93,6.52],b:[5.93,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","marble"],ops:[{k:"panel",s0:.25,s1:1.1,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-son-bath",f:"B",a:[5.93,7.95],b:[5.93,11.23],t:.1,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-corr-bath",f:"B",a:[5.93,7.95],b:[8.53,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.45,s1:1.2,z0:3.3,z1:5.35,hinge:0,swing:1}]},{id:"i-pbath-corr",f:"B",a:[8.53,3.6],b:[8.53,6.34],t:.1,z0:3.3,z1:6.3,m:["bath","paint"]},{id:"i-parents-corr",f:"B",a:[8.53,6.34],b:[8.53,8],t:.1,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.28,s1:1.13,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-parents-bath",f:"B",a:[8.53,8],b:[8.53,11.23],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-pbath-parents",f:"B",a:[8.53,6.28],b:[11.75,6.28],t:.12,z0:3.3,z1:6.3,m:["bath","paint"],ops:[{k:"panel",s0:.22,s1:.92,z0:3.3,z1:5.3,hinge:0,swing:-1}]},{id:"sb1",f:"B",a:[5.93,11.43],b:[5.93,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb2",f:"B",a:[5.93,13.13],b:[1.63,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb3",f:"B",a:[1.63,13.13],b:[1.63,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb4",f:"B",a:[1.95,13.13],b:[1.63,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"pb1",f:"B",a:[12.79,11.43],b:[12.79,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb2",f:"B",a:[12.79,13.13],b:[8.35,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb3",f:"B",a:[8.35,13.13],b:[8.35,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb4",f:"B",a:[12.79,13.13],b:[12.47,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"g-work-side",f:"B",a:[1.63,11.43],b:[1.63,2.78],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-back",f:"B",a:[6.2,11.43],b:[1.63,11.43],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-front",f:"B",a:[6.2,2.88],b:[6.2,11.43],t:.15,z0:0,z1:3,m:["block","plaster"],ops:[{k:"black",s0:1.9,s1:2.8,z0:0,z1:2.1,hinge:0,swing:1}]},{id:"g-low",f:"B",a:[12.79,11.43],b:[6.2,11.43],t:.15,z0:0,z1:1.3,m:["block","block"]},{id:"g-ent",f:"B",a:[1.1,.2],b:[1.1,2.58],t:.22,z0:0,z1:.55,m:["stone","stone"]},{id:"r-far",f:"B",a:[6.2,2.78],b:[0,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof"},{id:"r-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:.55,s1:1.05,z0:6.45,z1:7.9,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:6.45,z1:7.9,leafs:1,plain:1}]},{id:"r-near",f:"B",a:[0,0],b:[6.2,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"black",s0:4.85,s1:5.7,z0:6.65,z1:8.6,hinge:0,swing:-1}]},{id:"r-back",f:"B",a:[6.2,0],b:[6.2,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:1.7,s1:2.2,z0:7.5,z1:8.05,leafs:1,plain:1}]}],rooms:[{id:"kitchen",name:"\u0627\u0644\u0645\u0637\u0628\u062E",size:"5.73 \xD7 3.90",at:[4.3,3],floor:"woodtile",poly:[[2.25,.1],[6.32,.1],[6.32,5.99],[2.25,5.99]]},{id:"pantry",name:"\u0627\u0644\u0645\u0648\u0646\u0629",size:"2.34 \xD7 1.97",at:[1.2,5.4],floor:"woodtile",poly:[[.1,4.08],[2.25,4.08],[2.25,6.65],[.1,6.65]]},{id:"kbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0645\u0637\u0628\u062E",size:"3.81 \xD7 1.97",at:[1.1,2.2],floor:"balcony",out:1,poly:[[.1,.1],[2.25,.1],[2.25,4.08],[.1,4.08]]},{id:"salon",name:"\u0627\u0644\u0635\u0627\u0644\u0648\u0646",size:"5.78 \xD7 4.15",at:[9,3.6],floor:"tile",poly:[[6.32,1.5],[12.3,1.5],[12.3,5.85],[6.32,5.85]]},{id:"winter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",size:"4.30 \xD7 3.92",at:[9.2,8.6],floor:"tile",poly:[[7.84,5.85],[12.3,5.85],[12.3,9.88],[7.84,9.88]]},{id:"sbalc",name:"\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",size:"9.87 \xD7 2.80",at:[13.7,6.5],floor:"balcony",out:1,poly:[[12.3,1.5],[15.1,1.5],[15.1,11.35],[12.3,11.35]]},{id:"gbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[3.3,6.9],floor:"bathfloor",poly:[[2.1,5.99],[5,5.99],[5,6.05],[6.13,.1,"B"],[3.4,.1,"B"],[2.1,8.3]]},{id:"hall",name:"\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",size:"2.76 \xD7 3.42",at:[6.4,7.8],floor:"tile",poly:[[5,6.05],[5,5.99],[6.32,5.99],[6.32,5.85],[7.84,5.85],[7.84,9.72],[6.13,3.36,"B"],[6.13,.1,"B"]]},{id:"corr",name:"\u0643\u0648\u0631\u064A\u062F\u0648\u0631 \u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645",size:"2.24 \u0639\u0631\u0636",at:[7.2,5.2,"B"],floor:"tile",poly:[[6.13,3.36,"B"],[8.35,3.36,"B"],[8.48,3.55,"B"],[8.48,8,"B"],[5.88,8,"B"],[5.88,6.47,"B"],[6.13,6.47,"B"]]},{id:"daughter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",size:"4.24 \xD7 3.64",at:[4.6,4.9,"B"],floor:"tile",poly:[[1.73,2.73,"B"],[6.13,2.73,"B"],[6.13,6.47,"B"],[1.73,6.47,"B"]]},{id:"son",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.70 \xD7 4.00",at:[3.9,8.8,"B"],floor:"tile",poly:[[1.73,6.47,"B"],[5.88,6.47,"B"],[5.88,11.33,"B"],[1.73,11.33,"B"]]},{id:"fbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",size:"3.23 \xD7 2.50",at:[6.8,9,"B"],floor:"bathfloor",ceil:5.55,poly:[[5.88,8,"B"],[8.48,8,"B"],[8.48,11.33,"B"],[5.88,11.33,"B"]]},{id:"parents",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.82 \xD7 4.06",at:[9.9,7.3,"B"],floor:"tile",poly:[[8.48,6.34,"B"],[11.7,6.34,"B"],[13.2,11.38],[12.69,6.92,"B"],[12.69,11.33,"B"],[8.48,11.33,"B"]]},{id:"pbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[9.9,5.2,"B"],floor:"bathfloor",poly:[[8,9.88],[12.3,9.88],[12.3,11.35],[11.75,6.34,"B"],[8.48,6.34,"B"],[8.48,3.63,"B"]]},{id:"sonbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.10 \xD7 1.55",at:[3.5,12.2,"B"],floor:"balcony",out:1,poly:[[1.7,11.33,"B"],[5.85,11.33,"B"],[5.85,13.05,"B"],[1.7,13.05,"B"]]},{id:"parbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.15 \xD7 1.55",at:[10.6,12.2,"B"],floor:"balcony",out:1,poly:[[8.43,11.33,"B"],[12.7,11.33,"B"],[12.7,13.05,"B"],[8.43,13.05,"B"]]}],outline:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"],[6.1,2.78,"B"],[6.1,0,"B"],[3.363,0,"B"],[2,6.75],[0,6.75]],roofRail:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"]],roofRail2:[[3.363,0,"B"],[2,6.75],[0,6.75],[0,0]],stairs:{f:"B",x0:1.53,x1:4.53,far:.2,near:6.07,risers:11,low:[.2,1.33],high:[1.45,2.58]},columns:[["C1",.1,1.59,1],["C2",.1,5.99,1],["C3",2.225,1.59,1],["C4",2.225,5.99,1],["C5",6.325,1.59,1],["C6",6.325,5.99,1],["C7",7.926,1.59,0],["C8",7.926,5.9,1],["C9",7.926,9.1,1],["C10",12.23,2.45,1],["C11",12.23,6.2,1],["C12",12.23,9.5,1],["C13",15.126,2.45,1],["C14",15.126,6.235,1],["C15",15.126,9.548,1],["C16",1.73,3.2,1,"B"],["C17",6.1,3.3,1,"B"],["C18",1.73,6.5,1,"B"],["C19",6.1,6.9,1,"B"],["C20",1.73,11,1,"B"],["C21",6.1,11,1,"B"],["C22",4,6.5,1,"B"],["C23",8.5,7.6,1,"B"],["C24",8.5,11,1,"B"],["C25",12.69,7.5,1,"B"],["C26",12.69,11,1,"B"]],wallW1:{a:[15.226,11.45],b:[12,11.45],t:.2}};var Bc=Math.PI/180;function mn(i){let t=Bi.frames[i||"W"],e=t.deg*Bc,n=Math.cos(e),s=Math.sin(e);return{c:n,s,p:(r,a)=>[t.o[0]+n*r-s*a,t.o[1]+s*r+n*a],a:e}}var ai=i=>mn(i[2]).p(i[0],i[1]),fe=(i,t,e)=>new $(i,e,-t),Fc=class{constructor(){this.list=[]}chart(t,e,n,s){let r={mat:t,g:e,w:Math.max(n,.02),h:Math.max(s,.02),q:[]};return this.list.push(r),r}quad(t,e,n,s,r,a,o,c){let h=n.distanceTo(s),u=n.distanceTo(a),_=this.chart(t,e,h,u);return this.add(_,[n,s,r,a],[[0,0],[h,0],[h,u],[0,u]],o),_}add(t,e,n,s){t.q.push({v:e,st:n,uv:s||n,i:[0,1,2,0,2,3]})}poly(t,e,n,s,r,a=0){let o=n.map(l=>new St(l[0],l[1]));vn.area(o)<0&&o.reverse();let c=o.map(l=>l.x),h=o.map(l=>l.y),u=Math.min(...c),_=Math.min(...h),d=this.chart(t,e,Math.max(...c)-u,Math.max(...h)-_),p=vn.triangulateShape(o,[]),v=[];for(let l of p)r?v.push(l[0],l[1],l[2]):v.push(l[0],l[2],l[1]);let R=Math.cos(-a),g=Math.sin(-a);return d.q.push({v:o.map(l=>fe(l.x,l.y,s)),st:o.map(l=>[l.x-u,l.y-_]),uv:o.map(l=>[R*l.x-g*l.y,g*l.x+R*l.y]),i:v}),d}pack(t,e){let n=[...this.list].sort((o,c)=>c.h*(c.ps||1)-o.h*(o.ps||1)),s=2,r=2,a=0;for(let o of n){let c=t*(o.ps||1);o.pw=Math.ceil(o.w*c)+1,o.ph=Math.ceil(o.h*c)+1,s+o.pw+3>e&&(s=2,r+=a+3,a=0),o.x=s,o.y=r,s+=o.pw+3,a=Math.max(a,o.ph)}if(this.used=r+a,this.size=e,this.px=t,this.used>e)throw new Error("atlas overflow "+this.used)}geometries(){let t={};for(let n of this.list){let s=n.mat+"|"+n.g,r=t[s]||(t[s]={pos:[],nor:[],uv:[],uv1:[],idx:[]});for(let a of n.q){let o=r.pos.length/3,c=new $().subVectors(a.v[a.i[1]],a.v[a.i[0]]).cross(new $().subVectors(a.v[a.i[2]],a.v[a.i[0]])).normalize();a.v.forEach((h,u)=>{r.pos.push(h.x,h.y,h.z),r.nor.push(c.x,c.y,c.z),r.uv.push(a.uv[u][0],a.uv[u][1]),r.uv1.push((n.x+.5+a.st[u][0]/n.w*(n.pw-1))/this.size,(n.y+.5+a.st[u][1]/n.h*(n.ph-1))/this.size)});for(let h of a.i)r.idx.push(o+h)}}let e={};for(let n in t){let s=t[n],r=new Je;r.setAttribute("position",new de(s.pos,3)),r.setAttribute("normal",new de(s.nor,3)),r.setAttribute("uv",new de(s.uv,2)),r.setAttribute("uv1",new de(s.uv1,2)),r.setIndex(s.idx),e[n]=r}return e}},ju={kitchen:3.3,bath:3.3,marble:3.3,wallpaper:3.3,paint:3.3,stairwall:0};function td(i=Bi){let t=new Fc,e=[],n=[],s=[],r=[],a=[],o=(T,m,M,C={})=>(e.push({geo:T,mat:m,g:M,...C}),T),c=i.walls.map(T=>{let m=mn(T.f),M=m.p(...T.a),C=m.p(...T.b),I=Math.hypot(C[0]-M[0],C[1]-M[1]);return{o:T,a:M,L:I,dx:(C[0]-M[0])/I,dy:(C[1]-M[1])/I}});function h(T,m,M,C,I,P,N,D){for(let F of[-.02,.02]){let U=m[0]+M*(P+F)-C*I/2,z=m[1]+C*(P+F)+M*I/2;for(let W of c){if(W.o===T||W.o.z0>N+.31||W.o.z1<D-.01)continue;let X=U-W.a[0],K=z-W.a[1],G=X*W.dx+K*W.dy,Z=-X*W.dy+K*W.dx;if(G>=-.001&&G<=W.L+.001&&Z>=-.001&&Z<=W.o.t+.001)return!0}}return!1}function u(T){let m=mn(T.f),M=m.p(...T.a),C=m.p(...T.b),I=Math.hypot(C[0]-M[0],C[1]-M[1]),P=(C[0]-M[0])/I,N=(C[1]-M[1])/I,D=T.g||(T.z1<=3?"ground":"first"),F=T.t,U=(ht,ft,Pt)=>fe(M[0]+P*ht-N*ft,M[1]+N*ht+P*ft,Pt),z={A:M,dx:P,dy:N,t:F,L:I,z0:T.z0,g:D,X:U,ang:Math.atan2(N,P)},W=T.ops||[],X=T.z0,K=T.z1,G=[...new Set([0,I,...W.flatMap(ht=>[ht.s0,ht.s1])])].sort((ht,ft)=>ht-ft),Z=[...new Set([X,K,...W.flatMap(ht=>[ht.z0,ht.z1])])].filter(ht=>ht>=X&&ht<=K).sort((ht,ft)=>ht-ft),q=(ht,ft)=>W.some(Pt=>Pt.s0<ht&&ht<Pt.s1&&Pt.z0<ft&&ft<Pt.z1),st=M[0]*P+M[1]*N,et=T.m,dt=t.chart(et[0],D,I,K-X),Bt=t.chart(et[1],D,I,K-X),vt=ju[et[0]]??0,Ut=ju[et[1]]??0;for(let ht=0;ht<G.length-1;ht++){let ft=G[ht],Pt=G[ht+1],Ot=null,qt=(V,Wt)=>{t.add(dt,[U(ft,0,V),U(Pt,0,V),U(Pt,0,Wt),U(ft,0,Wt)],[[ft,V-X],[Pt,V-X],[Pt,Wt-X],[ft,Wt-X]],[[st+ft,V-vt],[st+Pt,V-vt],[st+Pt,Wt-vt],[st+ft,Wt-vt]]),t.add(Bt,[U(Pt,F,V),U(ft,F,V),U(ft,F,Wt),U(Pt,F,Wt)],[[I-Pt,V-X],[I-ft,V-X],[I-ft,Wt-X],[I-Pt,Wt-X]],[[-st-Pt,V-Ut],[-st-ft,V-Ut],[-st-ft,Wt-Ut],[-st-Pt,Wt-Ut]])};for(let V=0;V<Z.length-1;V++)q((ft+Pt)/2,(Z[V]+Z[V+1])/2)?(Ot&&qt(...Ot),Ot=null):Ot=Ot?[Ot[0],Z[V+1]]:[Z[V],Z[V+1]];Ot&&qt(...Ot)}let Gt=et[0]==="band"?"band":et[0]==="render"?"render":"paint",nt=(ht,ft,Pt,Ot,qt=Gt)=>t.quad(qt,D,ht,ft,Pt,Ot),ut=.004;!T.noEnds&&!h(T,M,P,N,F,0,X,K)&&nt(U(ut,F,X),U(ut,0,X),U(ut,0,K),U(ut,F,K),et[1]==="block"?"block":Gt),!T.noEnds&&!h(T,M,P,N,F,I,X,K)&&nt(U(I-ut,0,X),U(I-ut,F,X),U(I-ut,F,K),U(I-ut,0,K),et[0]==="block"?"block":Gt),nt(U(0,0,K),U(I,0,K),U(I,F,K),U(0,F,K),K<4?et[0]:"cut"),X>0&&X!==3.3&&X!==6.3&&nt(U(0,F,X),U(I,F,X),U(I,0,X),U(0,0,X));for(let ht of W){let{s0:ft,s1:Pt,z0:Ot,z1:qt}=ht;nt(U(ft,0,Ot),U(ft,F,Ot),U(ft,F,qt),U(ft,0,qt)),nt(U(Pt,F,Ot),U(Pt,0,Ot),U(Pt,0,qt),U(Pt,F,qt)),nt(U(ft,F,qt),U(Pt,F,qt),U(Pt,0,qt),U(ft,0,qt)),Ot>X+.01&&nt(U(ft,0,Ot),U(Pt,0,Ot),U(Pt,F,Ot),U(ft,F,Ot))}if(K===6.3)for(let[ht,ft]of et.entries())ft==="kitchen"&&(_(z,0,I,ht?F:-.03,ht?F+.03:0,6.3-.075,6.3-0,"wood"),_(z,0,I,ht?F:-.05,ht?F+.05:0,6.3-.028,6.3,"wood"));if(X>=2.9&&K===6.3&&!T.noEnds){for(let[ht,ft]of et.entries())if(["paint","marble","wallpaper"].includes(ft)){let Pt=W.filter(V=>V.z0<=3.3+.01&&V.k!=="win"&&V.k!=="iwin").sort((V,Wt)=>V.s0-Wt.s0),Ot=.01,qt=(V,Wt)=>{Wt-V>.06&&_(z,V,Wt,ht?F:-.012,ht?F+.012:0,3.3,3.3+.08,"skirt")};for(let V of Pt)qt(Ot,V.s0-.08),Ot=V.s1+.08;qt(Ot,I-.01);for(let V of Pt)if(V.k!=="bdoor"&&ft==="paint"){let Wt=V.hinge?V.s0-.2:V.s1+.2;Wt>.1&&Wt<I-.1&&_(z,Wt-.06,Wt+.06,ht?F:-.01,ht?F+.01:0,3.3+1.15,3.3+1.23,"white",.004)}}}let ct=(ht,ft,Pt,Ot,qt={})=>{let V=F/2;s.push({a:[M[0]+P*ht-N*V,M[1]+N*ht+P*V],b:[M[0]+P*ft-N*V,M[1]+N*ft+P*V],r:V,z0:Pt,z1:Ot,...qt})},gt=0;for(let ht of[...W].sort((ft,Pt)=>ft.s0-Pt.s0))ht.s0>gt&&ct(gt,ht.s0,X,K),gt=Math.max(gt,ht.s1),ht.k==="win"||ht.k==="iwin"?ct(ht.s0,ht.s1,X,K):(ht.z0>X+.01&&ct(ht.s0,ht.s1,X,ht.z0),ht.z1<K&&ct(ht.s0,ht.s1,ht.z1,K));gt<I&&ct(gt,I,X,K);let bt={A:M,dx:P,dy:N,t:F,L:I,z0:X,g:D,X:U,ang:Math.atan2(N,P)};for(let ht of W)d(T,ht,bt,ct)}function _(T,m,M,C,I,P,N,D,F=0){let U=F?Be(M-m,N-P,I-C,F):new rn(M-m,N-P,I-C);U.rotateY(T.ang);let z=T.X((m+M)/2,(C+I)/2,(P+N)/2);return U.translate(z.x,z.y,z.z),o(U,D,T.g)}function d(T,m,M,C){let{s0:I,s1:P,z0:N,z1:D}=m,F=M.t;if(m.k==="win"||m.k==="bdoor"){let X=m.k==="bdoor";_(M,I-.09,P+.09,-.03,.04,D,D+.09,"trim"),_(M,I-.09,I,-.03,.04,N,D,"trim"),_(M,P,P+.09,-.03,.04,N,D,"trim"),X||_(M,I-.09-.03,P+.09+.03,-.07,.06,N-.06,N,"trim"),_(M,I,P,.1-.02,.1+.05,D-.05,D,"alu"),_(M,I,P,.1-.02,.1+.05,N,N+(X?.03:.05),"alu"),_(M,I,I+.05,.1-.02,.1+.05,N,D,"alu"),_(M,P-.05,P,.1-.02,.1+.05,N,D,"alu");let K=m.leafs||2;if(X){let G=(P-I-.1)/2;for(let Z of[0,1])n.push({kind:"bal",hinge:M.X(Z?P-.05:I+.05,.1+.015,N+.03),ang:M.ang+(Z?Math.PI:0),w:G,h:D-N-.09,dir:Z?1:-1,g:M.g,pair:T.id+I,name:T.id});s.push({...p(M,I,P,N,D),door:T.id+I})}else{for(let G=1;G<K;G++){let Z=I+(P-I)*G/K;_(M,Z-.03,Z+.03,.1-.01,.1+.045,N,D,"alu")}o(v(M,I,P,.1+.02,N,D),"glass",M.g)}!m.plain&&!X&&g(M,I,P,N+(X?.03:0),D-(X?.05:0),X),F>.15&&!X&&_(M,I-.02,P+.02,F-.01,F+.05,N-.03,N,"marbleS")}else if(m.k==="iwin"){_(M,I-.02,P+.02,-.03,F+.03,D-.06,D+.02,"blackwood"),_(M,I-.02,P+.02,-.03,F+.03,N-.02,N+.06,"blackwood");for(let z of[I-.02,(I+P)/2-.03,P-.04])_(M,z,z+.06,-.03,F+.03,N,D,"blackwood");o(v(M,I,P,F/2,N,D),"frost",M.g)}else{let U=m.k==="iron",z=m.k==="black",W=U?"iron":z?"blackmetal":m.k==="gdoor"?"alu":"wood",X=z||m.k==="gdoor"?.05:.075;for(let[st,et]of[[-.02,0],[F,F+.02]])_(M,I-X,I+.02,st,et,N,D+X,W),_(M,P-.02,P+X,st,et,N,D+X,W),_(M,I+.02,P-.02,st,et,D-.02,D+X,W);_(M,I,I+.03,0,F,N,D,W),_(M,P-.03,P,0,F,N,D,W),_(M,I+.03,P-.03,0,F,D-.03,D,W);let K=m.swing||1,G=K>0?F-.02:.02,Z=m.hinge,q=Z?P-.035:I+.035;if(U){let et=P-I-.07-.86;n.push({kind:"iron",hinge:M.X(q,G,N),ang:M.ang+(Z?Math.PI:0),w:.86,h:D-N-.035,dir:(Z?-1:1)*K,g:M.g,pair:T.id+I,name:T.id}),n.push({kind:"iron2",hinge:M.X(Z?I+.035:P-.035,G,N),ang:M.ang+(Z?0:Math.PI),w:et,h:D-N-.035,dir:0,g:M.g,pair:null,name:T.id})}else n.push({kind:m.k,hinge:M.X(q,G,N),ang:M.ang+(Z?Math.PI:0),w:P-I-.07,h:D-N-.035,dir:(Z?-1:1)*K,g:M.g,pair:T.id+I,name:T.id});s.push({...p(M,I,P,N,D),door:T.id+I})}}let p=(T,m,M,C,I)=>{let P=T.t/2;return{a:[T.A[0]+T.dx*m-T.dy*P,T.A[1]+T.dy*m+T.dx*P],b:[T.A[0]+T.dx*M-T.dy*P,T.A[1]+T.dy*M+T.dx*P],r:.05,z0:C,z1:I}};function v(T,m,M,C,I,P){let N=new we(M-m,P-I);N.rotateY(T.ang);let D=T.X((m+M)/2,C,(I+P)/2);return N.translate(D.x,D.y,D.z),N}function R(T,m,M,C=4){for(let I=0;I<m.length-1;I++){let P=new $().subVectors(m[I+1],m[I]),N=P.length(),D=new Ke(M,M,N,C,1,!0);D.applyQuaternion(new nn().setFromUnitVectors(new $(0,1,0),P.normalize())),D.translate((m[I].x+m[I+1].x)/2,(m[I].y+m[I+1].y)/2,(m[I].z+m[I+1].z)/2),T.push(D)}}function g(T,m,M,C,I){let P=[],N=Math.max(3,Math.round((M-m)/.13)),D=.035;for(let U=0;U<=N;U++){let z=m+.02+(M-m-.04)*U/N;R(P,[T.X(z,D,C),T.X(z,D,I)],.007)}for(let U of[C+.06,I-.06])R(P,[T.X(m,D,U),T.X(M,D,U)],.008);let F=(C+I)/2;for(let U=1;U<N;U+=2){let z=m+.02+(M-m-.04)*U/N,W=(M-m)/N*.8;for(let X of[-1,1]){let K=[];for(let G=0;G<=10;G++){let Z=G/10*Math.PI*2;K.push(T.X(z+W*Math.cos(Z)*.8,D,F+X*W*1.4+W*1.2*Math.sin(Z)))}R(P,K,.006,3)}}o(fn(P),"ironwork",T.g)}function l(T,m,M,C){let I=[],P=M-m,N=[[0,0],[.12,0],[.25,.07],[.42,.125],[.58,.09],[.72,.015],[.86,-.02],[1,0]];for(let D=0;D<T.length-1;D++){let F=ai(T[D]),U=ai(T[D+1]),z=Math.hypot(U[0]-F[0],U[1]-F[1]),W=(U[0]-F[0])/z,X=(U[1]-F[1])/z;R(I,[fe(F[0],F[1],M),fe(U[0],U[1],M)],.02,8),R(I,[fe(F[0],F[1],m+.07),fe(U[0],U[1],m+.07)],.012);let K=Math.round(z/.115);for(let G=0;G<=K;G++){let Z=F[0]+W*z*G/K,q=F[1]+X*z*G/K;R(I,N.map(([st,et])=>fe(Z+X*et,q-W*et,m+P*st)),.0085,4)}}o(fn(I),"ironwork",C)}i.walls.forEach(u);for(let T of i.rooms){let m=T.poly.map(ai),M=T.poly[0][2]==="B"?i.frames.B.deg*Bc:0;t.poly(T.floor,"first",m,3.3,!0,M),t.poly(T.out?"render":"ceil","roof",m,(T.ceil||6.3)-.006,!1,M),r.push({p:m,z:3.3})}let x=i.outline.map(ai),S=t.poly("soffit","ground",x,3,!1);t.poly("roof","roof",x.map(T=>T),6.65,!0),r.push({p:x,z:6.65});function y(T,m){let M=T.map(ai),C=M.length;for(let I=0;I<C-1;I++){let P=M[I],N=M[I+1],D=Math.hypot(N[0]-P[0],N[1]-P[1]),F=(N[0]-P[0])/D,U=(N[1]-P[1])/D,z=.06,W=(q,st,et)=>(st[0]-q[0])*(et[1]-st[1])-(st[1]-q[1])*(et[0]-st[0]),X=I>0&&W(M[I-1],P,N)>0||I===0?z:-z-.2+.2,K=I<C-2&&W(P,N,M[I+2])>0||I===C-2?z:-z,G=[P[0]+U*z-F*(X>0?z:-z),P[1]-F*z-U*(X>0?z:-z)],Z=[N[0]+U*z+F*(K>0?z:-z),N[1]-F*z+U*(K>0?z:-z)];u({id:"par",a:G,b:Z,t:.26,z0:6.3-.01,z1:7.26,m:["band","band"],g:"roof",noEnds:1})}}y(i.roofRail),y(i.roofRail2);let w=(T,m)=>mn("B").p(T,m);{let m=[w(-.14,-.14),w(6.34,-.14),w(6.34,2.92),w(-.14,2.92)];t.poly("band","roof",m,9,!0),t.poly("band","roof",m,8.48,!1);for(let M=0;M<4;M++){let C=m[M],I=m[(M+1)%4];t.quad("band","roof",fe(...C,8.48),fe(...I,8.48),fe(...I,9),fe(...C,9))}}for(let[T,m]of[[0,.2],[2.58,2.78]]){let M=new un;M.moveTo(0,1.36);for(let N=0;N<=12;N++){let D=N/12*Math.PI/2;M.lineTo(1*Math.sin(D),1.36-.75*(1-Math.cos(D)))}M.lineTo(1.06,0),M.lineTo(1.35,0),M.lineTo(1.35,1.36);let C=new Dn(M,{depth:m-T,bevelEnabled:!1});C.applyMatrix4(new ge().makeRotationY(mn("B").a));let I=w(0,m),P=fe(I[0],I[1],0);C.translate(P.x,0,P.z),o(C,"render","ground")}{let T=i.stairs,m=T.risers,M=(T.x1-T.x0)/(m-1),C=(F,U,z,W,X,K,G,Z)=>{let q=[w(F,z),w(U,z),w(U,W),w(F,W)];t.poly(G,Z,q,K,!0,mn("B").a);for(let st=0;st<4;st++){let et=q[st],dt=q[(st+1)%4];t.quad(G,Z,fe(...et,X),fe(...dt,X),fe(...dt,K),fe(...et,K),null)}return q},I=(F,U,z,W,X)=>{let K=(z-U)/m;for(let Ut=1;Ut<m;Ut++){let Gt=W<0?[T.x1-M*Ut,T.x1-M*(Ut-1)]:[T.x0+M*(Ut-1),T.x0+M*Ut],nt=U+K*Ut;C(Gt[0],Gt[1],F[0],F[1],nt-K,nt-.03,"stone2",X),C(Gt[0]-(W>0?.03:0),Gt[1]+(W<0?.03:0),F[0],F[1],nt-.03,nt,"terrazzo",X)}let G=W<0?[T.x1,T.x0]:[T.x0,T.x1],Z=U-.1,q=z-K-.1,st=w(G[0],F[0]),et=w(G[0],F[1]),dt=w(G[1],F[1]),Bt=w(G[1],F[0]),vt=[fe(...st,Z),fe(...et,Z),fe(...dt,q),fe(...Bt,q)];W<0?t.quad("stairwall",X,vt[1],vt[0],vt[3],vt[2]):t.quad("stairwall",X,vt[0],vt[1],vt[2],vt[3]);for(let Ut of F){let Gt=w(G[0],Ut),nt=w(G[1],Ut),ut=[fe(...Gt,Z),fe(...nt,q),fe(...nt,z-K),fe(...Gt,U)],ct=t.chart("stairwall",X,3.4,2),gt=Ut===F[0]==W>0;ct.q.push({v:ut,st:[[0,0],[3,1.3],[3,1.8],[0,.4]],uv:[[0,0],[3,1.3],[3,1.8],[0,.4]],i:gt?[0,1,2,0,2,3]:[0,2,1,0,3,2]})}a.push({f:"B",x0:T.x0,x1:T.x1,y:F,z0:W<0?z:U,z1:W<0?U:z,n:m})},P=(F,U,z,W)=>{let X=C(F,U,.18,2.6,z-.16,z,"terrazzo",W);t.poly("stairwall",W,X,z-.161,!1),r.push({p:X,z})};I(T.high,0,1.65,-1,"first"),P(T.far,T.x0,1.65,"first"),I(T.low,1.65,3.3,1,"first"),P(T.x1,T.near+.1,3.3,"first");let N=3.3+(6.65-3.3)/2;I(T.high,3.3,N,-1,"first"),P(T.far,T.x0,N,"first"),I(T.low,N,6.65,1,"roof"),P(T.x1,T.near,6.65,"roof"),r.push({p:[w(4.5,-.3),w(6.1,-.3),w(6.1,.3),w(4.5,.3)],z:6.65}),t.poly("terrazzo","ground",[w(4.3,1.3),w(6.2,1.3),w(6.2,2.68),w(4.3,2.68)],.02,!0,mn("B").a),s.push({a:w(T.x1,1.4),b:w(T.x0,1.4),r:.05,z0:0,z1:8.4}),s.push({a:w(T.x1+.02,1.45),b:w(T.x1+.02,2.6),r:.05,z0:6.65-.2,z1:6.65+2});let D=[];for(let F of[1.5,2,2.55])R(D,[fe(...w(T.x1+.03,F),6.65),fe(...w(T.x1+.03,F),6.65+.95)],.018,8);for(let F of[.5,.95])R(D,[fe(...w(T.x1+.03,1.5),6.65+F),fe(...w(T.x1+.03,2.55),6.65+F)],.018,8);o(fn(D),"ironwork","roof")}let A=(T,m,M,C,I,P,N,D,F,U)=>{let z=mn(I),W=C?[[m-.1,M-D/2],[m+.1,M-D/2],[m+.1,M+D/2],[m-.1,M+D/2]]:[[m-D/2,M-.1],[m+D/2,M-.1],[m+D/2,M+.1],[m-D/2,M+.1]],X=W.map(K=>z.p(...K));for(let K=0;K<4;K++)t.quad(U,F,fe(...X[K],P),fe(...X[(K+1)%4],P),fe(...X[(K+1)%4],N),fe(...X[K],N),[[0,P],[(K%2,.2),P],[.2,N],[0,N]]);return X},f=[];for(let[T,m,M,C,I]of i.columns){let P=A(T,m,M,C,I,0,3,.8,"col","concrete"),N=mn(I).p(m,M);f.push({n:T,c:N,al:C,f:I});let D=C?[0,.3]:[.3,0],F=mn(I),U=F.p(m-D[0],M-D[1]),z=F.p(m+D[0],M+D[1]);s.push({a:U,b:z,r:.1,z0:0,z1:3})}u({id:"W1",...i.wallW1,z0:0,z1:3,m:["concrete","concrete"],g:"col"});{let T=[];for(let m=0;m<25;m++){let M=.35+m*.6;if(M>15)break;let C=M<6.4?.2:1.63,I=M<2?6.6:M<7.5?6.2:11.2,P=new rn(.12,.04,I-C);P.translate(M,2.985,-(C+I)/2),T.push(P)}o(fn(T),"concreteV","ground")}let E=3.92,O=4.47;l([[.1,4.01],[.1,2.06]],E,O,"first"),l([[.1,1.22],[.1,.1],[2.17,.1]],E,O,"first"),l([[12.44,1.53],[15.126,1.53],[15.126,2.15]],E,O,"first"),l([[15.126,2.75],[15.126,6.33]],E,O,"first"),l([[15.126,6.93],[15.126,9.65]],E,O,"first"),l([[15.126,10.25],[15.126,11.25]],E,O,"first"),l([[5.85,11.43,"B"],[5.85,13.05,"B"],[1.95,13.05,"B"]],E,O,"first"),l([[1.7,12.85,"B"],[1.7,11.43,"B"]],E,O,"first"),l([[12.71,11.43,"B"],[12.71,12.85,"B"]],E,O,"first"),l([[12.47,13.05,"B"],[8.43,13.05,"B"],[8.43,11.43,"B"]],E,O,"first");{let T=t.poly("ground","ground",[[-20,-24],[24,-24],[24,20],[-20,20]],0,!0);T.ps=.35}return d_(o,ai),{ch:t,parts:e,doors:n,solids:s,floors:r,ramps:a,cols:f,add:o}}function Be(i,t,e,n=.02,s=2){n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let r=new rn(i,t,e,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,c=new $,h=new $,u=[i/2,t/2,e/2],_=s*2+1,d=(p,v)=>{let R=Math.round((p/v+1)/2*_);return R<=s?-v+n*(R/s):v-n*((_-R)/s)};for(let p=0;p<a.count;p++){c.set(d(a.getX(p),u[0]),d(a.getY(p),u[1]),d(a.getZ(p),u[2])),h.set(Math.max(-u[0]+n,Math.min(u[0]-n,c.x)),Math.max(-u[1]+n,Math.min(u[1]-n,c.y)),Math.max(-u[2]+n,Math.min(u[2]-n,c.z)));let v=c.clone().sub(h);v.lengthSq()>1e-12&&(v.normalize(),c.copy(h).addScaledVector(v,n),o.setXYZ(p,v.x,v.y,v.z)),a.setXYZ(p,c.x,c.y,c.z)}return r}function fn(i){let t=0,e=0;for(let d of i)t+=d.attributes.position.count,e+=d.index?d.index.count:d.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e),o=0,c=0,h=i.length&&i.every(d=>d.attributes.color),u=h?new Float32Array(t*3):null;for(let d of i){let p=d.attributes.position.count;if(n.set(d.attributes.position.array,o*3),s.set(d.attributes.normal.array,o*3),d.attributes.uv&&r.set(d.attributes.uv.array,o*2),h&&u.set(d.attributes.color.array,o*3),d.index)for(let v=0;v<d.index.count;v++)a[c++]=d.index.array[v]+o;else for(let v=0;v<p;v++)a[c++]=o+v;o+=p}let _=new Je;return _.setAttribute("position",new Le(n,3)),_.setAttribute("normal",new Le(s,3)),_.setAttribute("uv",new Le(r,2)),h&&_.setAttribute("color",new Le(u,3)),_.setIndex(new Le(a,1)),_}function d_(i,t){let e=(r,a,o,c,h,u,_)=>{let d=t([r,a,_]),p=new Ke(o,o,h-c,20);p.translate(d[0],(c+h)/2,-d[1]),i(p,u,"roof")},n=Bi.frames.B.deg*Bc,s=(r,a,o,c,h,u,_,d=0)=>{let p=new rn(c,h,u);d&&p.rotateX(d),p.rotateY(n);let v=t([r,a,"B"]);p.translate(v[0],o,-v[1]),i(p,_,"roof")};e(4.1,3.2,.13,6.65,6.65+1.55,"silver");for(let r of[-.2,.2])e(4.1+r,3.2,.09,6.65+1.5,6.65+2.1,"ironwork");e(9.6,8.3,.13,6.65,6.65+1.3,"pvc"),e(9.6,8.3,.12,6.65+1.3,6.65+2.8,"ironwork"),e(7.1,1.9,.1,6.65,6.65+1.35,"pvc"),s(9.45,5.4,6.65+1,1.9,.06,1.95,"pv",-.72);{let r=new Ke(.26,.26,2.1,24);r.rotateZ(Math.PI/2),r.rotateY(n);let a=t([9.45,4.45,"B"]);r.translate(a[0],6.65+1.85,-a[1]),i(r,"pvc","roof")}for(let r of[8.6,10.3])s(r,4.6,6.65+.8,.04,1.6,.04,"silver"),s(r,6.1,6.65+.2,.04,.4,.04,"silver");for(let r=0;r<3;r++){s(3+r*1.16,9.4,6.65+.85,1.12,.04,2.1,"pv",-.5);for(let a of[-.5,.5])s(3+r*1.16+a,8.6,6.65+.65,.04,1.3,.04,"silver"),s(3+r*1.16+a,10.2,6.65+.2,.04,.4,.04,"silver")}{let r=Be(1,.85,1,.05);r.rotateY(n);let a=t([5.5,1.9,"B"]);r.translate(a[0],9+.5,-a[1]),i(r,"silver","roof")}}function ed(i,t,e){let n={},s=(d,p,v,R,g)=>{p.translate(v,R,g),(n[d]=n[d]||[]).push(p)},r=(d,p,v)=>new rn(d,p,v),o=i.startsWith("iron"),c=o?"iron":i==="black"?"blackmetal":i==="bal"||i==="gdoor"?"alu":"wood",h=i==="bal"?.06:.1,u=(d,p)=>{s(c,r(h,p-d,.04),h/2,(d+p)/2,0),s(c,r(h,p-d,.04),t-h/2,(d+p)/2,0)},_=(d,p=.1)=>s(c,r(t-2*h,p,.04),t/2,d,0);if(i==="fold"){for(let p=0;p<7;p++)s("wood",r(t/7*.97,e,.02),t*(p+.5)/7,e/2,p%2*.006);return s("brass",r(.02,.12,.03),t-.06,1.05,.025),s("brass",r(.02,.12,.03),t-.06,1.05,-.02),n}if(i==="black"){s(c,r(t,e,.04),t/2,e/2,0);for(let d of[-1,1])for(let p of[e*.27,e*.73])s(c,Be(t-.2,e*.4,.012,.005,1),t/2,p,d*(.04/2+.004))}else if(i==="bal"){u(0,e),_(.05),_(e-.05),_(e*.38,.05),s("glass",r(t-2*h,e-.2,.006),t/2,e/2,0);let d=5;for(let p=1;p<d;p++)s("ironwork",r(.012,e-.1,.012),h+(t-2*h)*p/d,e/2,-.024);for(let p of[.25,e*.5,e-.25])s("ironwork",r(t-2*h,.014,.01),t/2,p,-.026)}else if(i==="gdoor")u(0,e),_(.3,.6),_(e-.05),s("frost",r(t-2*h,e-.7,.006),t/2,e/2+.25,0);else{u(0,e),_(.1,.2),_(e-.06,.12),_(.93,.12);let d=t-2*h,p=(v,R,g=h,l=t-h)=>{s(c,r(l-g,R-v,.018),(g+l)/2,(v+R)/2,0);for(let x of[-1,1])s(c,Be(l-g-.07,R-v-.07,.014,.006,1),(g+l)/2,(v+R)/2,x*.012)};if(i==="glazed"){p(.2,.5),s(c,r(d,.06,.04),t/2,.53,0),p(.56,.87);let v=.99,R=e-.12;s("frost",r(d,R-v,.006),t/2,(v+R)/2,0),s(c,r(.045,R-v,.04),t/2,(v+R)/2,0);for(let g of[1/3,2/3])s(c,r(d,.045,.04),t/2,v+(R-v)*g,0);{let g=new un,l=.15;g.moveTo(h,e-.02),g.lineTo(h,R-l),g.quadraticCurveTo(t/2,R+l*.95,t-h,R-l),g.lineTo(t-h,e-.02),g.closePath();let x=new Dn(g,{depth:.04-.004,bevelEnabled:!1,curveSegments:16});x.translate(0,0,-.04/2+.002),s(c,x,0,0,0)}}else if(t<.5)p(.2,.87),p(.99,e-.12);else if(o){let v=t/2;s(c,r(.08,e-.3,.04),v,e/2,0);for(let[R,g]of[[.2,.87],[.99,1.45],[1.53,e-.12]])for(let[l,x]of[[h,v-.04],[v+.04,t-h]])p(R,g,l,x);s(c,r(d,.08,.04),t/2,1.49,0)}else{let v=t/2,R=1.46,g=e-.1,l=.16;s(c,r(.07,e-.78,.04),v,.62+(e-.72)/2,0),s(c,r(d,.08,.04),v,1.42,0),s(c,r(d,.08,.04),v,.56,0),s("frost",r(d,g-R,.006),v,(R+g)/2,0);let x=new un;x.moveTo(h,e-.02),x.lineTo(h,g-l),x.quadraticCurveTo(v,g+l*.95,t-h,g-l),x.lineTo(t-h,e-.02),x.closePath();let S=new Dn(x,{depth:.04-.004,bevelEnabled:!1,curveSegments:16});S.translate(0,0,-.04/2+.002),s(c,S,0,0,0);let y=(w,A,f,E)=>{s(c,r(E-f,A-w,.016),(f+E)/2,(w+A)/2,0);for(let O of[-1,1]){let T=E-f-.05,m=A-w-.05,M=new Ke(.5,.5,1,4,1),C=new un,I=T/2,P=m/2;C.moveTo(-I,-P),C.lineTo(I,-P),C.lineTo(I,P),C.lineTo(-I,P),C.closePath();let N=new Dn(C,{depth:.002,bevelEnabled:!0,bevelSize:-.028,bevelOffset:0,bevelThickness:.011,bevelSegments:2});O<0&&N.rotateY(Math.PI),s(c,N,(f+E)/2,(w+A)/2,O*.008);for(let D of[w+.007,A-.007])s(c,Be(E-f,.014,.014,.005,1),(f+E)/2,D,O*.013);for(let D of[f+.007,E-.007])s(c,Be(.014,A-w,.014,.005,1),D,(w+A)/2,O*.013)}};for(let[w,A]of[[h,v-.035],[v+.035,t-h]])y(.6,.97,w,A),y(1.05,1.38,w,A);s(c,r(d,.08,.04),v,1.01,0),y(.2,.52,h,t-h)}}if(t>.5||i==="bal")for(let d of[-1,1]){let p=t-h/2,v=1.03,R=i==="bal"?"alu":"brass";s(R,r(.035,.2,.008),p,v,d*(.04/2+.004));let g=new Ke(.009,.009,.045,10);g.rotateX(Math.PI/2),s(R,g,p,v+.03,d*(.04/2+.025)),s(R,Be(.12,.018,.016,.006,1),p-.05,v+.03,d*(.04/2+.045))}if(!o&&t>.5&&i!=="fold"&&i!=="bal"){for(let d of[.22,e/2,e-.22]){let p=new Ke(.009,.009,.09,10);s("brass",p,.002,d,.04/2+.006)}for(let d of[-1,1])s("black",r(.006,.018,.002),t-h/2,1-.045,d*(.04/2+.0095));for(let d of[-1,1])for(let[p,v]of i==="glazed"?[[.2,.5],[.56,.87]]:[])s(c,Be(t-2*h-.16,v-p-.16,.012,.005,1),t/2,(p+v)/2,d*.02);if(i==="glazed"){let p=e-.12;for(let v of[-1,1])for(let R=0;R<2;R++)for(let g=0;g<3;g++){let l=R?t/2+.022:h,x=R?t-h:t/2-.022,S=.99+(p-.99)*g/3+(g?.022:0),y=.99+(p-.99)*(g+1)/3-(g<2?.022:0),w=.011;for(let A of[l+w/2,x-w/2])s(c,r(w,y-S,.01),A,(S+y)/2,v*.009);for(let A of[S+w/2,y-w/2])s(c,r(x-l,w,.01),(l+x)/2,A,v*.009)}}}return n}function f_(i){let t=new Float32Array(65536),e=i*9301+49297;for(let n=0;n<65536;n++)e=e*16807%2147483647,t[n]=e/2147483647;return t}var zc=[1,2,3,4,5].map(f_);function nd(i,t,e,n){let s=zc[n%5],r=Math.floor(i),a=Math.floor(t),o=i-r,c=t-a,h=o*o*(3-2*o),u=c*c*(3-2*c),_=p=>(p%e+e)%e,d=(p,v)=>s[_(p)*157+_(v)*311+n*77&65535];return(d(r,a)*(1-h)+d(r+1,a)*h)*(1-u)+(d(r,a+1)*(1-h)+d(r+1,a+1)*h)*u}function le(i,t,e,n,s=0){let r=.5,a=0,o=0;for(let c=0;c<n;c++)a+=r*nd(i*e,t*e,e,s+c),o+=r,r*=.55,e*=2;return a/o}var Oc=(i,t,e)=>i+(t-i)*e,kc=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Qe=(i,t,e)=>(e=kc((e-i)/(t-i)),e*e*(3-2*e)),Ne=(i,t,e)=>[Oc(i[0],t[0],e),Oc(i[1],t[1],e),Oc(i[2],t[2],e)];function Re(i,t,e,n={}){let s=document.createElement("canvas"),r=document.createElement("canvas"),a=document.createElement("canvas");for(let v of[s,r,a])v.width=i,v.height=t;let o=new ImageData(i,t),c=new ImageData(i,t),h=new ImageData(i,t),u=new Float32Array(i*t);for(let v=0;v<t;v++)for(let R=0;R<i;R++){let g=v*i+R,l=e((R+.5)/i,1-(v+.5)/t);o.data.set([l[0],l[1],l[2],255],g*4),u[g]=l[3]||0;let x=(l[4]??.8)*255;h.data.set([255,x,0,255],g*4)}let _=n.bump??1;for(let v=0;v<t;v++)for(let R=0;R<i;R++){let g=v*i+R,l=(u[v*i+(R+1)%i]-u[v*i+(R-1+i)%i])*_,x=(u[(v-1+t)%t*i+R]-u[(v+1)%t*i+R])*_,S=1/Math.hypot(l,x,1);c.data.set([(-l*S*.5+.5)*255,(-x*S*.5+.5)*255,(S*.5+.5)*255,255],g*4)}s.getContext("2d").putImageData(o,0,0),r.getContext("2d").putImageData(c,0,0),a.getContext("2d").putImageData(h,0,0);let d=(v,R)=>{let g=new Ln(v);return g.wrapS=g.wrapT=yn,g.anisotropy=8,R&&(g.colorSpace=Te),g.repeat.set(1/n.w,1/n.h),g},p=new De({map:d(s,1),normalMap:d(r),roughnessMap:d(a),roughness:1,metalness:n.metal||0});return n.ns&&p.normalScale.setScalar(n.ns),p}var Yn=(i,t,e,n,s)=>{let r=i*e%1,a=t*n%1;return Math.min(Qe(0,s*e,Math.min(r,1-r)),Qe(0,s*n,Math.min(a,1-a)))},Oi=(i,t,e,n,s)=>{let r=zc[s],a=Math.floor(i*e),o=Math.floor(t*n);return r[a*131+o*517+s*31&65535]};function ln(i,t,e,n,s=0){let r=zc[s%5],a=i*e,o=t*n,c=Math.floor(a),h=Math.floor(o),u=a-c,_=o-h,d=u*u*(3-2*u),p=_*_*(3-2*_),v=(R,g)=>r[(R%e+e)%e*157+(g%n+n)%n*311+s*77&65535];return(v(c,h)*(1-d)+v(c+1,h)*d)*(1-p)+(v(c,h+1)*(1-d)+v(c+1,h+1)*d)*p}function Zr(i,t,e,n,s=6){let r=ln(i,t,4,3,1)*.5+ln(i,t,9,4,2)*.2,a=(i*9+r*2.2)%1,o=Math.pow(a<.82?a/.82:(1-a)/.18,2.2),c=ln(i,t,90,5,3),h=ln(i,t,210,9,4),u=ln(i,t,256,26,0),_=ln(i,t,3,2,2),d=.72-.42*o+(c-.5)*.34+(h-.5)*.3+(_-.5)*.3,p=Ne(e,n,kc(d,-.25,1.2)),v=u>.8?1-(u-.8)*1.5:1;return[p[0]*v,p[1]*v*.995,p[2]*v*.985]}var oi=(i,t,e,n={})=>{let s=Re(512,512,(r,a)=>{let o=r*e,c=a*e,h=Math.floor(o),u=Math.floor(c),_=(h+u)%2,d=Math.sin(o%1*3.1416),p=Math.sin(c%1*3.1416),v=_?d*.7+.3*p:p*.7+.3*d,R=ln(r,a,128,6,1)*.5+ln(r,a,6,128,2)*.5,g=.8+.16*v+(R-.5)*.3+(le(r,a,5,3)-.5)*.08;return[Math.min(255,i[0]*g*1.1),Math.min(255,i[1]*g*1.1),Math.min(255,i[2]*g*1.1),v,n.r||.9]},{w:t,h:t,bump:n.b||1.1});return n.side&&(s.side=2),s};function id(i){let t=i?384:512,e=i?768:1024,n={},s=(l,x,S,y,w,A=2)=>Re(t,t,(f,E)=>{let O=le(f,E,4,4),T=le(f,E,y,3,2),m=1+(O-.5)*S;return[l[0]*m,l[1]*m,l[2]*m,T,x]},{w:A,h:A,bump:3,ns:w});n.render=Re(e,e,(l,x)=>{let S=le(l,x,4,4),y=le(l,x,96,3,2),w=Math.pow(le(l,x,170,2,4),1.5),A=.985+(S-.5)*.05+(y-.5)*.09;return[233*A,218*A,184*A,y*.8+w*.7,.86+.1*(y-.5)]},{w:1.5,h:1.5,bump:2.6,ns:.9}),n.yard=Re(e,e,(l,x)=>{let S=le(l,x,7,4,1),y=le(l,x,60,3,2),w=Qe(.64,.74,le(l,x,110,2,3)),A=Qe(.62,.68,le(l,x,42,2,4)),f=Math.abs(le(l,x,5,4,3)-.5),E=Qe(.006,0,f)*Qe(.45,.6,le(l,x,4,2,1)),O=128*(.86+(S-.5)*.3+(y-.5)*.5-w*.3+A*.22-E*.4+.06);return[O,O,O,y*.9+A*.5-w*.7-E*1.1,.9]},{w:1.9,h:1.9,bump:3.2}),n.paint=Re(e,e,(l,x)=>{let S=le(l,x,3,3),y=le(l,x,128,2,1)*.7+le(l,x,40,2,3)*.3,w=.99+(S-.5)*.018+(y-.5)*.02;return[236*w,230*w,212*w,y,.6+(S-.5)*.12]},{w:1,h:1,bump:2,ns:.8}),n.ceil=s([240,238,230],.92,.03,48,.1),n.stairwall=s([232,222,190],.8,.04,64,.2),n.band=s([212,200,172],.9,.1,48,.5),n.plaster=s([205,198,182],.92,.08,48,.4),n.cut=s([120,112,100],.95,.1,40,.4,1),n.concrete=Re(t,t,(l,x)=>{let S=le(l,x,4,5),y=nd(l*10,x*3,10,1),w=Qe(0,.03,Math.min(l*5%1,1-l*5%1)),A=ln(l,x,160,10,1),f=Qe(.74,.82,le(l,x,70,2,3)),E=Ne([146,139,125],[190,183,167],S),O=(.9+.1*w)*(.94+.12*A)*(1-f*.28);return[E[0]*O,E[1]*O,E[2]*O,w*.6+y*.3+A*.35-f*.8+le(l,x,60,2)*.4,.9]},{w:1,h:2,bump:2.4}),n.concreteV=s([150,142,126],.95,.15,40,.5,1),n.soffit=Re(t,t,(l,x)=>{let S=Yn(l,x,1,5,.006),y=le(l,x,5,5),w=Ne([138,130,114],[176,168,148],y);return[w[0]*(.75+.25*S),w[1]*(.75+.25*S),w[2]*(.75+.25*S),S+y*.4,.95]},{w:.6,h:1,bump:2}),n.roof=s([184,175,156],.93,.3,40,.5,5),n.stone=s([166,152,130],.95,.5,16,1.2,1.2),n.stone2=s([196,190,176],.5,.2,48,.15,1),n.block=Re(e,e,(l,x)=>{let S=Math.floor(x*10),y=(l+S%2*.1)%1,w=Yn(y,x,5,10,.0025),A=.9+.14*Oi(y,x,5,10,2),f=le(l,x,32,3),E=Ne([150,142,128],[222,216,203],w);return[E[0]*A*(.94+.12*f),E[1]*A*(.94+.12*f),E[2]*A*(.94+.12*f),w+f*.25,.95]},{w:2,h:2,bump:3}),n.terrazzo=Re(e,e,(l,x)=>{let S=le(l,x,110,2,1),y=le(l,x,70,2,3),w=le(l,x,150,1,2),A=[150,142,134];S>.56&&(A=[196,190,182]),y>.6&&(A=[104,92,86]),w>.72&&(A=[222,216,206]);let f=.97+.06*le(l,x,4,3);return[A[0]*f,A[1]*f,A[2]*f,.5,.34]},{w:1,h:1,bump:0}),n.tile=Re(e,e,(l,x)=>{let S=Yn(l,x,2,2,.0016),y=.985+.03*Oi(l,x,2,2,1),w=le(l,x,5,5),A=Ne([178,168,150],Ne([220,211,194],[231,224,209],w),S);return[A[0]*y,A[1]*y,A[2]*y,S,S>.9?.11+.05*le(l,x,9,3,2):.8]},{w:1.2,h:1.2,bump:1.5}),n.woodtile=Re(e,e,(l,x)=>{let S=Yn(l,x,3,3,.0011),y=72,w=Math.floor(l*y),A=Oi(l,(x+w*.37)%1,y,5,3),f=Qe(0,.16,Math.min(l*y%1,1-l*y%1)),E=ln(l,x,256,14,1),O=.84+.22*A+(E-.5)*.16,T=[156*O,104*O,66*O];return T=Ne([188,142,100],T,.35+.65*f),T=Ne([104,74,52],T,S),[T[0],T[1],T[2],S*.8+f*.1,S>.9?.2:.7]},{w:1,h:1,bump:1}),n.balcony=Re(e,e,(l,x)=>{let S=Yn(l,x,4,4,.002),y=.95+.08*Oi(l,x,4,4,1),w=le(l,x,30,3),A=Ne([140,128,112],Ne([196,182,160],[212,200,180],w),S);return[A[0]*y,A[1]*y,A[2]*y,S,.5]},{w:1.2,h:1.2,bump:1.5}),n.bathfloor=Re(e,e,(l,x)=>{let S=Yn(l,x,5,5,.002),y=.9+.18*Oi(l,x,5,5,1),w=le(l,x,20,4),A=Ne([104,72,60],Ne([126,76,60],[152,98,78],w),S);return[A[0]*y,A[1]*y,A[2]*y,S,.3]},{w:1,h:1,bump:1.5}),n.kitchen=Re(e,e*2,(l,x)=>{let S=x*3,y=le(l,x,64,2),w=Yn(l,S%1.2/1.2,3,6,.002),A=Math.abs(S-1.02)<.045;if(S<.975){let f=Math.floor(S*72),E=Qe(0,.16,Math.min(S*72%1,1-S*72%1)),O=.86+.2*Oi((l+f*.31)%1,S/3,5,216,3)+(ln(S/3,l,512,14,1)-.5)*.14,T=[184*O,138*O,96*O];return T=Ne([206,166,122],T,.4+.6*E),T=Ne([150,116,84],T,w),[...T,w*.8+E*.1,.18]}if(A){let f=(S-.975)/.09;if(f<.16||f>.84)return[150,112,78,.9,.3];let E=l*10%1,O=Math.floor(l*10),T=E<.56,m=Math.min(E<.56?Math.min(E,.56-E):Math.min(E-.56,1-E),.1),M=Oi(l,.5,10,1,2);return[...m<.025?[120,92,70]:T?Ne([112,74,48],[138,92,60],M):Ne([214,204,186],[186,160,126],M),m<.025?0:.7,.25]}if(S<2.1){let f=Yn(l,(S-1.06)/1.04%1,3,4,.002),E=.985+.03*Math.sin(S*160+le(l,x,8,2)*8);return[...Ne([196,184,162],[232*E,222*E,200*E],f),f,.22]}return[238,231,212,y*.15,.8]},{w:1.2,h:3,bump:1.3}),n.bath=Re(e,e*2,(l,x)=>{let S=x*3,y=Yn(l,S/1.2%1,4,4,.002),w=Math.abs(S-1.24)<.04;if(S<1.2){let A=le(l,x,16,4);return[...Ne([150,120,104],Ne([168,114,92],[192,140,116],A),y),y,.2]}if(w)return[120,70,54,.7,.2];if(S<2.2){let A=Yn(l,(S-1.28)/1.2%1,4,4,.002);return[...Ne([204,196,184],[236,230,218],A),A,.2]}return[238,234,222,.3,.8]},{w:1.2,h:3,bump:1.3}),n.velvet2=Re(t,t,(l,x)=>{let S=ln(l,x,170,24,1)*.5+ln(l,x,24,170,2)*.5,y=[184*(.9+.2*S),158*(.9+.2*S),116*(.9+.2*S)];for(let[w,A,f,E]of[[4,.1,.2,1],[3,.55,.6,3]]){let O=(l*w+A)%1,T=(x*w+f)%1,m=Oi((l+A/w)%1,(x+f/w)%1,w,w,E),M=.2+.4*m,C=Math.abs(O-M-.06)<.05+.03*m&&Math.abs(T-.5)<.035+.05*m,I=Math.abs(O-M+.08)<.03&&Math.abs(T-.42)<.05;(C||I)&&m>.3&&(y=[112,82,52].map(P=>P*(.85+.3*S)))}return[...y,S,.85]},{w:.8,h:.8,bump:.9}),n.lace2=new De({roughness:.95,transparent:!0,depthWrite:!1,side:2});{let l=document.createElement("canvas");l.width=l.height=256;let x=l.getContext("2d"),S=x.createImageData(256,256);for(let w=0;w<65536;w++){let A=w%256,f=w>>8,E=A%3===0||f%3===0?1:.55,O=(A+(f>>6)%2*32)%64-32,T=f%64-32,m=Math.hypot(O,T)<7;S.data.set(m?[120,70,56,225]:[240,233,216,150*E+18],w*4)}x.putImageData(S,0,0);let y=new Ln(l);y.colorSpace=Te,y.wrapS=y.wrapT=yn,y.repeat.set(5,6),y.anisotropy=8,n.lace2.map=y}n.marble=Re(e,e,(l,x)=>{let S=(l*2+x)%1,y=le(l,x,5,5,1),w=Qe(.52,.66,le(l,x,9,3,3)),A=Math.abs((S+(y-.5)*.5+1)%1-.5),f=Math.abs((l*3+x*2+(y-.5)*.9+.3)%1-.5),E=Math.max(Qe(.016,0,A),Qe(.01,0,f)*.7)*w,O=Yn(l,x,2,2,9e-4),T=Ne([238,235,228],[120,116,112],E*.85);return[...Ne([206,202,194],T,O),O,.12]},{w:1.2,h:2.4,bump:.7}),n.wallpaper=Re(e,e,(l,x)=>{let S=Ne([222,188,160],[228,196,168],le(l,x,30,2));for(let[y,w,A,f]of[[3,.2,.3,.11],[4,.6,.1,.07],[5,.35,.75,.05]]){let E=(l*y+w)%1-.5,O=(x*y+A)%1-.5,T=Math.hypot(E,O)/y;(Math.abs(T-f*.5)<.0025||T<.006)&&(S=[240,214,190])}return[...S,.4,.8]},{w:1.6,h:1.6,bump:.3}),n.wood=Re(e,e,(l,x)=>[...Zr(l,x,[92,48,25],[158,92,50]),ln(l,x,210,9,4)*.5,.24],{w:.6,h:1.2,bump:.35}),n.darkwood=Re(t,t,(l,x)=>[...Zr(l,x,[30,18,17],[52,33,30]),.5,.3],{w:.6,h:1.2,bump:.2});let r=(l,x,S,y,w=0)=>new De({color:new se().setRGB(l/255,x/255,S/255,Te),roughness:y,metalness:w});n.trim=r(228,220,200,.7),n.marbleS=r(232,226,214,.25),n.alu=r(38,36,36,.4,.4),n.ironwork=r(22,22,23,.55,.4),n.blackwood=r(26,23,22,.3),n.iron=Re(t,t,(l,x)=>[...Zr(l,x,[62,32,22],[84,46,32]),le(l,x,60,2),.38],{w:.5,h:1,bump:.5}),n.blackmetal=r(30,30,32,.5,.3),n.brass=r(176,140,80,.3,1),n.chrome=r(200,200,200,.2,1),n.white=r(236,234,228,.35),n.glass=new De({color:9413544,roughness:.03,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,envMapIntensity:1.6,side:2}),n.frost=new De({color:14212312,roughness:.5,transparent:!0,opacity:.72,depthWrite:!1,side:2}),n.silver=r(190,190,190,.3,.9),n.pv=r(16,22,44,.15,.3),n.rust=r(112,66,42,.9),n.pvc=r(206,206,200,.5),n.skirt=r(226,219,204,.35),n.ceramic=r(244,243,238,.12),n.black=r(20,18,18,.14),n.teal=r(40,128,132,.3),n.plush=oi([126,24,46],.12,40,{b:.9,r:.85}),n.fringe=r(140,152,112,.95),n.fringe.side=2,n.drapeB2=oi([96,76,54],.2,64,{b:.8}),n.drapeB2.side=2,n.granite=s([34,34,36],.14,.5,90,.02,1),n.plastic=r(214,194,158,.45),n.steel=r(150,152,154,.28,.9),n.stove=r(30,34,32,.35,.5),n.soil=r(70,52,40,.95),n.pot=r(150,92,66,.8),n.wheat=r(190,156,96,.9),n.cush=oi([128,30,34],.16,64),n.cush2=oi([214,198,170],.16,64),n.foam=oi([120,104,86],.16,64),n.skirtR=oi([120,26,30],.2,64,{b:.8}),n.drape=oi([200,178,142],.2,64,{b:.8}),n.drapeB=oi([146,104,78],.2,64,{b:.8}),n.drapeP=oi([232,188,160],.2,64,{b:.8}),n.drapeY=oi([226,202,140],.2,64,{b:.8}),n.lace=new De({color:16052454,roughness:.95,transparent:!0,opacity:.62,depthWrite:!1,side:2});for(let l of["drape","drapeB","drapeP","drapeY","skirtR"])n[l].side=2;n.ceramic.side=2,n.oak=Re(t,t,(l,x)=>[...Zr(l,x,[176,124,76],[206,158,106]),le(l,x,40,2),.38],{w:.6,h:1.2,bump:.5}),n.lightwood=Re(t,t,(l,x)=>[...Zr(l,x,[196,158,112],[220,188,144]),.5,.5],{w:.8,h:1.6,bump:.2});let a=(l,x,S,y)=>Re(t,t,(w,A)=>{let f=w*2%1-.5,E=A*2%1-.5,O=(Math.floor(w*2)+Math.floor(A*2))%2,T=Math.hypot(f,E*.8),m=Math.atan2(E,f),M=.3+.1*Math.cos(m*6)+.04*Math.cos(m*12),C=le(w,A,20,3),I=Qe(.02,-.02,T-M)-Qe(.02,-.02,T-M*.62)*.8+Qe(.02,-.02,T-.07);O&&(I=Qe(.06,.02,Math.abs(Math.sin(f*9+Math.sin(E*12)*1.2)*.3-E*.5)));let P=Ne(l,x,kc(I*.9+(C-.5)*.35)),N=.92+.08*Math.sin(w*900);return[P[0]*N,P[1]*N,P[2]*N,C*.5+I*.2,.9]},{w:S,h:S,bump:y});n.brocade=a([62,40,26],[168,138,92],.7,1),n.velvet=Re(t,t,(l,x)=>{let S=l*4%1-.5,y=x*4%1-.5,w=Math.min(1,Math.hypot(S,y)*2),A=le(l,x,40,2),f=.86+.14*Math.sqrt(w);return[206*f,180*f,140*f,w*1.2+A*.2,.9]},{w:.5,h:.5,bump:5}),n.stripe=Re(e,t,(l,x)=>{let S=l*4%1,y=ln(l,x,200,90,2),w=ln(l,x,256,12,1),A=S<.42?[58,42,37]:S<.46?[214,200,176]:S<.54?[96,80,68]:S<.58?[214,200,176]:S<.8?[74,56,48]:S<.83?[196,178,150]:S<.96?[104,88,76]:[204,188,162],f=.84+.2*y+.1*w;return[A[0]*f,A[1]*f,A[2]*f,y*.6+w*.4,.95]},{w:.6,h:.3,bump:1.4}),n.blanketP=a([150,26,70],[236,206,214],1.1,.6),n.blanketF=a([238,214,206],[196,90,104],1.2,.6),n.cloth=a([178,164,126],[206,192,156],.4,.3);let o=(l,x,S,y)=>{let w=document.createElement("canvas");w.width=l,w.height=x;let A=w.getContext("2d");A.fillStyle=S,A.fillRect(0,0,l,x),y(A,l,x);let f=A.getImageData(0,0,l,x);for(let O=0;O<f.data.length;O+=4){let T=.86+.24*Math.random();f.data[O]*=T,f.data[O+1]*=T,f.data[O+2]*=T}A.putImageData(f,0,0);let E=new Ln(w);return E.colorSpace=Te,E.anisotropy=8,new De({map:E,roughness:.98})},c=7,h=()=>(c=c*16807%2147483647)/2147483647,u=(l,x,S,y,w,A,f=6)=>{for(let E=0;E<f;E++){let O=E/f*6.283;l.save(),l.translate(x,S),l.rotate(O),l.beginPath(),l.moveTo(0,0),l.quadraticCurveTo(y*.45,-y*.34,y,0),l.quadraticCurveTo(y*.45,y*.34,0,0),l.fillStyle=w,l.fill(),l.strokeStyle=A,l.lineWidth=y*.04,l.stroke(),l.restore()}l.beginPath(),l.arc(x,S,y*.17,0,7),l.fillStyle=A,l.fill()},_=(l,x,S,y)=>{l.strokeStyle=S,l.lineWidth=y,l.lineCap="round",l.beginPath(),l.moveTo(...x[0]);for(let w=1;w<x.length;w+=2)l.quadraticCurveTo(...x[w],...x[w+1]);l.stroke()},d=(l,x,S,y,w,A)=>{l.save(),l.translate(x,S),l.rotate(w),l.beginPath(),l.ellipse(y*.5,0,y*.5,y*.18,0,0,7),l.fillStyle=A,l.fill(),l.restore()},p=(l,x,S,y,w,A)=>{l.strokeStyle=A,l.lineWidth=w,l.strokeRect(y,y,x-2*y,S-2*y)};n.rugHall=o(512,768,"#3d4526",(l,x,S)=>{p(l,x,S,16,18,"#2b331b"),p(l,x,S,34,7,"#8d6c42");for(let[y,w,A]of[[150,180,62],[360,330,70],[170,500,66],[350,660,56]])u(l,y,w,A,"#b39258","#6e4f2c");_(l,[[90,740],[40,560],[170,500],[330,430],[360,330],[300,220],[150,180],[120,90],[230,60]],"#8a6239",7),_(l,[[440,720],[470,600],[350,660],[260,600],[300,520]],"#8a6239",6);for(let y=0;y<22;y++)d(l,70+h()*370,70+h()*620,46,h()*6,y%2?"#9b8450":"#6c5c33")}),n.rugCorr=o(256,1024,"#39432a",(l,x,S)=>{p(l,x,S,10,12,"#262f1a"),p(l,x,S,24,5,"#8d6c42");for(let y=0;y<6;y++)u(l,y%2?170:86,100+y*164,34,"#9f8a5a","#5d4a2b");for(let y=0;y<26;y++)d(l,50+h()*150,60+h()*900,30,h()*6,"#5f6a40")}),n.rugSalon=o(768,512,"#c9b48f",(l,x,S)=>{p(l,x,S,12,24,"#7b2323");for(let[y,w,A]of[[170,150,60],[390,300,72],[620,170,58],[200,390,52],[600,400,54]])u(l,y,w,A,"#8c2f2a","#5e1d1a",9);_(l,[[60,460],[90,300],[170,150],[300,90],[390,300],[500,440],[620,170],[700,90],[720,60]],"#7c5238",6),_(l,[[80,90],[250,300],[200,390],[420,500],[600,400]],"#7c5238",5);for(let y=0;y<34;y++)d(l,60+h()*640,50+h()*400,38,h()*6,y%3?"#93683f":"#9c3b33")});let v=(l,x,S,y,w,A)=>o(l,x,S,f=>{p(f,l,x,14,26,y),p(f,l,x,40,5,w),p(f,l,x,60,18,A),p(f,l,x,80,4,w);for(let E=0;E<90;E++){let O=E%4,T=E/90*4%1,m=O%2?O===1?l-60:60:60+T*(l-120),M=O%2?60+T*(x-120):O?x-60:60;u(f,m,M,10,w,y,5)}f.save(),f.translate(l/2,x/2);for(let[E,O]of[[.36,y],[.33,w],[.3,A],[.2,w],[.17,y],[.08,w]]){f.beginPath();for(let T=0;T<=64;T++){let m=T/64*6.283,M=1+.1*Math.cos(m*12);f.lineTo(Math.cos(m)*l*E*M,Math.sin(m)*x*E*M)}f.fillStyle=O,f.fill()}f.restore();for(let E=0;E<60;E++)d(f,95+h()*(l-190),95+h()*(x-190),20,h()*6,E%2?w:A)});n.rugWinter=v(768,640,"#8c8176","#5c5148","#c9bfae","#7a6d61"),n.rugParents=o(768,1172,"#46523f",(l,x,S)=>{for(let E=0;E<5200;E++)l.fillStyle=["#3a4636","#55604a","#2f3a2e","#4e5a46"][E%4],l.fillRect(h()*x,h()*S,3+h()*9,2+h()*5);let y=(E,O,T,m,M)=>{let C=["1111111","1000001","1011101","1010101","1010111","1010000","1011111"],I=Math.round(T/(8*M));for(let P=0;P<I;P++)for(let N=0;N<7;N++)for(let D=0;D<8;D++)if(D<7?C[N][D]==="1":N===6){let F=(P*8+D)*T/(I*8),U=N*M;l.fillRect(m?E+U:E+F,m?O+F:O+U,m?M+.4:T/(I*8)+.6,m?T/(I*8)+.6:M+.4)}},w=(E,O,T)=>{l.strokeStyle=T,l.lineWidth=O,l.strokeRect(E+O/2,E+O/2,x-2*E-O,S-2*E-O)},A=(E,O)=>{let T=O*7;w(E-3,T+6,"#a5834f"),l.fillStyle="#3a2b1c",y(E,E,x-2*E,0,O),y(E,S-E-T,x-2*E,0,O),y(E,E+T,S-2*E-2*T,1,O),y(x-E-T,E+T,S-2*E-2*T,1,O)};w(0,12,"#39452f"),w(12,20,"#1c2338"),l.fillStyle="#b9a077";for(let E=0;E<S;E+=17)d(l,14,E+6,15,.7,"#b9a077"),d(l,x-30,E+6,15,.7,"#b9a077");for(let E=0;E<x;E+=17)d(l,E,16,15,.7,"#b9a077"),d(l,E,S-28,15,.7,"#b9a077");w(32,40,"#a5834f");let f=(E,O)=>{l.fillStyle="#4a2f22",l.beginPath(),l.ellipse(E,O,11,15,0,0,7),l.fill(),l.fillStyle="#c9a868",l.beginPath(),l.ellipse(E,O,6,9,0,0,7),l.fill(),l.fillStyle="#1c2338",l.beginPath(),l.arc(E,O,3,0,7),l.fill()};for(let E=52;E<S-30;E+=36)f(52,E),f(x-52,E);for(let E=88;E<x-60;E+=36)f(E,52),f(E,S-52);w(72,18,"#1c2338");for(let E=80;E<S-70;E+=20)d(l,76,E,12,1,"#8a4a34"),d(l,x-86,E,12,1,"#8a4a34");for(let E=80;E<x-70;E+=20)d(l,E,78,12,1,"#8a4a34"),d(l,E,S-84,12,1,"#8a4a34");A(94,5);for(let E of[S*.3,S*.7]){l.save(),l.translate(x/2-170,E-150);let O=x,T=340,m=300;l.fillStyle="#a5834f",l.fillRect(0,0,T,46),l.fillRect(0,m-46,T,46),l.fillRect(0,0,46,m),l.fillRect(T-46,0,46,m),l.fillStyle="#3a2b1c",y(6,6,T-12,0,5),y(6,m-41,T-12,0,5),y(6,46,m-92,1,5),y(T-41,46,m-92,1,5),l.fillStyle="#a5834f",l.fillRect(T/2-62,m/2-62,124,124),u(l,T/2,m/2,54,"#6b4630","#2c1f17",8),u(l,T/2,m/2,30,"#c9a868","#3a2b1c",8),l.restore()}}),n.rugKitchen=o(512,768,"#3e4a38",(l,x,S)=>{let y=["#56624a","#2a3226","#8a8462","#3e4a38"];for(let w=0;w<7;w++)l.fillStyle=y[w%4],l.fillRect(40+w*18,40+w*26,x-80-w*36,S-80-w*52);for(let w=0;w<9;w++)l.fillStyle=y[(w+2)%4],l.fillRect(190,230+w*34,132,15)}),n.rugPink=o(512,512,"#d9a98a",l=>{for(let x=0;x<60;x++)u(l,h()*512,h()*512,20,"#cf9a7a","#e4bfa4")}),n.tray=o(256,440,"#ece6da",(l,x,S)=>{p(l,x,S,8,3,"#cdbfa8");for(let y=0;y<16;y++)d(l,128,220,92,y*.393,y%2?"#2f4048":"#4b5f58");u(l,98,176,52,"#a4324a","#e6b9bd",8),u(l,160,206,46,"#c2607a","#f0d5d2",8),u(l,112,262,48,"#8f2a44","#dca4ae",8),u(l,160,282,30,"#5a5d8c","#b9bcd6",7)}),n.tray.roughness=.2;let R=(l,x,S)=>{let y=o(l,x,"#efe9dc",S);return y.roughness=.5,y},g=(l,x,S,y)=>{l.fillStyle="#1d3a3c",l.beginPath(),l.arc(x/2,S*.4,x*.3,0,7),l.fill(),l.fillStyle=y===1?"#e0b95e":"#dfe6e2",l.beginPath(),l.arc(x*.56,S*.36,x*.13,0,7),l.fill();for(let w=0;w<16;w++)d(l,x*.5+(h()-.5)*x*.4,S*(.55+h()*.3),x*.22,-1.6+(h()-.5)*1.6,["#35584a","#6c8a6a","#24423c"][w%3])};for(let l of[0,1,2])n["pic"+l]=R(192,256,(x,S,y)=>g(x,S,y,l));return n.picTall=R(160,400,(l,x,S)=>{for(let y=0;y<7;y++)u(l,40+h()*80,50+y*36,26,["#d98a5a","#e6c08a","#c9665a"][y%3],"#7a4a30");for(let y=0;y<14;y++)d(l,80+(h()-.5)*60,180+h()*150,46,-1.6+(h()-.5),"#8a9a6a");l.fillStyle="#a8b2b4",l.fillRect(52,330,56,50)}),n.picSq=R(256,200,(l,x,S)=>{l.fillStyle="#2c3a44",l.fillRect(0,0,x,S),l.strokeStyle="#c9a865",l.lineWidth=5,l.strokeRect(14,14,x-28,S-28);for(let y=0;y<6;y++)l.beginPath(),l.arc(60+y*28,100+Math.sin(y*2)*18,20,.3*y,2.6+.5*y),l.stroke()}),n.goldframe=r(140,112,64,.4,.5),n.mirror=new De({color:13620950,roughness:.04,metalness:1}),n.leafy=r(52,92,44,.5),n.leafy.side=2,n.bulb=new De({color:16774108,roughness:.4}),n.hive=r(206,202,186,.7),n.hive2=r(120,160,176,.7),n}var Fn=i=>{let t=fn(i);if(i[0].attributes.color){let e=new Float32Array(t.attributes.position.count*3),n=0;for(let s of i)e.set(s.attributes.color.array,n),n+=s.attributes.color.array.length;t.setAttribute("color",new Le(e,3))}return t},sd=11,re=()=>(sd=sd*16807%2147483647)/2147483647,gn=()=>(re()+re()+re()-1.5)*.9,cn=$;function al(i,t=.9){let e=new De({map:i,alphaTest:.3,side:2,roughness:1,vertexColors:!0});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 radiance*=.06;irradiance*=vec3(1.05,1.,.8);
#endif`)},e}function Vc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ln(n);return s.colorSpace=Te,s.anisotropy=4,s}var Gc=(i,t,e,n,s)=>Vc(256,256,r=>{r.lineCap="round";for(let a=0;a<(s?16:9);a++){let o=-1.57+(re()-.5)*(s?2.6:2.2),c=90+re()*110,h=128+(re()-.5)*30,u=236,_=h+Math.cos(o)*c,d=u+Math.sin(o)*c;r.strokeStyle="#4b3b28",r.lineWidth=s?2.5:2,r.beginPath(),r.moveTo(h,u),r.quadraticCurveTo(h,u-c*.4,_,d),r.stroke();for(let p=0;p<i;p++){let v=.2+.8*re(),R=h+(_-h)*v,g=u+(d-u)*v,l=o+(re()-.5)*(s?1.5:2.4),x=t*(.6+.7*re());r.save(),r.translate(R,g),r.rotate(l),r.fillStyle=n[re()*n.length|0],r.beginPath(),r.ellipse(x/2,0,x/2,e*(.7+.5*re()),0,0,7),r.fill(),r.restore()}}});function Hc(i,t,e,n,s,r,a=.55,o=-1){for(let c=0;c<e;c++){let h;do h=new cn(re()*2-1,re()*2-1,re()*2-1);while(h.length()>1||h.length()<a||h.y<o);let u=new cn(h.x*n,h.y*s,h.z*n).add(t),_=r*(.7+.6*re()),d=new we(_,_);d.translate(0,_*.3,0);let p=new nn().setFromEuler(new bn((re()-.5)*1.8,re()*6.28,(re()-.5)*1.8));d.applyQuaternion(p),d.translate(u.x,u.y,u.z);let v=new cn(h.x,h.y*1.1+.25,h.z).normalize(),R=d.attributes.normal;for(let x=0;x<4;x++)R.setXYZ(x,v.x,v.y,v.z);let g=Math.min(1,Math.max(.28,(.5+h.y*.5)*.75+.35*h.length()-.05)),l=new Float32Array(12);for(let x=0;x<4;x++)l[x*3]=g*(.95+.15*re()),l[x*3+1]=g,l[x*3+2]=g*.82;d.setAttribute("color",new Le(l,3)),i.push(d)}}function zi(i,t,e,n,s,r=6,a=.06){let o=e.clone().sub(t),c=o.length(),h=new Ke(s,n,c,r,n>.05?4:1,!0),u=h.attributes.position,_=gn()*a*c,d=gn()*a*c;h.translate(0,c/2,0);for(let p=0;p<u.count;p++){let v=u.getY(p)/c,R=Math.sin(v*3.14);u.setX(p,u.getX(p)+_*R),u.setZ(p,u.getZ(p)+d*R)}h.applyQuaternion(new nn().setFromUnitVectors(new cn(0,1,0),o.clone().normalize())),h.translate(t.x,t.y,t.z),h.computeVertexNormals(),i.push(h)}function rd(i,t,e,n,s,r,a){let o=t.clone().addScaledVector(e,n);if(zi(i,t,o,s,s*.68,s>.04?8:s>.012?5:3,.1),!r)return;let c=r>2?3:2+(re()>.4?1:0);for(let h=0;h<c;h++){let u=e.clone().add(new cn(gn()*1.35,gn()*.8+a,gn()*1.35)).normalize();rd(i,h?t.clone().lerp(o,.55+.45*re()):o,u,n*(.62+.24*re()),s*(h?.5:.66),r-1,a)}}function ol(i,t){let e=new en;i.add(e);let n=[],s=(R,g,l={})=>{let x=new ze(R,g);return x.castShadow=l.cast!==!1,x.receiveShadow=l.recv!==!1,e.add(x),x},r=R=>(R.envMap=t,R.envMapRotation.y=Math.PI/2,n.push(R),R),a=r(new De({color:7035464,roughness:.95,map:Vc(128,256,(R,g,l)=>{let x=R.createImageData(g,l);for(let S=0;S<g*l;S++){let y=S%g/g,w=(S/g|0)/l,A=le(y,w*.3,16,3),f=110+150*A;x.data.set([f,f*.95,f*.9,255],S*4)}R.putImageData(x,0,0)})}));a.map.wrapS=a.map.wrapT=yn,a.map.repeat.set(2,3);let o=r(new De({color:7694170,roughness:.95})),c=r(al(Gc(46,34,1.5,["#3f5a2c","#4d6a33","#33491f","#5b7638"],1))),h=r(al(Gc(34,22,4,["#5d6b45","#73805a","#4a5737","#8a9472"]))),u=r(al(Gc(40,17,4.2,["#4a5a30","#3b4926","#62703f","#556636"]))),_=(R,g,l=0)=>new cn(R,l,-g);{let R=[],g=[];for(let[l,x,S,y]of[[-7.3,3,4.6,1.5],[-9.5,7.8,5.6,2],[-13.5,2.2,6.2,2.3],[1.5,-19,6.6,2.3],[-6,-23,6.8,2.4]]){let w=_(l,x,-.1),A=_(l+gn()*.3,x+gn()*.3,S*.62);zi(g,w,A,.05+S*.018,.04+S*.011,9,.05);for(let f=0;f<7;f++){let E=f*.9+re();zi(g,A.clone().add(new cn(0,-re()*S*.1,0)),A.clone().add(new cn(Math.cos(E)*y*.6,S*.14+re()*.3,Math.sin(E)*y*.6)),.05,.02,5,.1)}Hc(R,A.clone().add(new cn(0,S*.16,0)),Math.round(520*y),y,S*.22,.5,.25,-.5)}s(Fn(g),a),s(Fn(R),c)}{let R=[],g=[];for(let[l,x,S]of[[17.5,-2.6,4.2],[19.5,2.5,3.9],[20.5,7.5,4.1],[18.6,12,3.8]]){let y=_(l,x,-.1),w=_(l+gn()*.2,x+gn()*.2,S*.33);zi(g,y,w,.17,.13,9,.1);for(let A=0;A<5;A++){let f=A*1.26+re()*.5,E=w.clone().add(new cn(Math.cos(f)*S*.24,S*(.2+.15*re()),Math.sin(f)*S*.24));zi(g,w,E,.08,.035,6,.15),Hc(R,E,190,S*.25,S*.21,.42,.2)}}s(Fn(g),a),s(Fn(R),h)}{let R=[];for(let[g,l,x,S]of[[-4.6,10.3,4,4],[-6.3,9.4,3.8,4],[-7.6,12.6,4.5,4],[-3,14,4.2,4],[17.3,4.9,3.6,4],[-12.2,-9.3,5.5,5],[-13,-5.6,5.2,5]])for(let y=0;y<2;y++){let w=new cn(gn()*.35,1,gn()*.35).normalize();rd(R,_(g+y*.15,l,-.1),w,x*.3,x*.016,S,.16)}s(Fn(R),o)}{let R=[];for(let[g,l,x,S]of[[13.9,-.7,.8,1.1],[15.3,-.4,.9,1.5],[16.6,-1.2,.9,1.3],[-2.7,3.6,1,.95],[-3.4,2.2,.7,.8],[-5.2,-4.2,.8,.9],[-11.4,-11.6,1,1.2],[8.5,-10.2,.9,1.1],[11,-8.6,.8,.9]])Hc(R,_(g,l,S*.42),360,x,S*.6,.3,.25,-.6);s(Fn(R),u)}{let R=[];for(let g=0;g<60;g++){let l=.1+.24*re()*re(),x=new Ar(l,2),S=x.attributes.position,y=re()*9;for(let E=0;E<S.count;E++){let O=S.getX(E)/l,T=S.getY(E)/l,m=S.getZ(E)/l,M=1+.28*Math.sin(O*2.3+y)*Math.sin(T*2.9+y*2)+.16*Math.sin(m*4.1+y*3)*Math.cos(O*3.7);S.setXYZ(E,O*M*l*1.2,T*M*l*.72,m*M*l)}let w=Fn([x]);w.deleteAttribute("normal"),w.computeVertexNormals(),w.rotateY(re()*6);let A=g/60,f=g<36?[7.9+A*13.5,-3.2-A*4.5+gn()*.5]:[-3.6+gn()*2,5.4+gn()*1.8];w.translate(f[0],l*.3,-f[1]),R.push(w)}s(Fn(R),r(new De({color:11772548,roughness:1})))}let d=Vc(128,128,R=>{for(let g=0;g<46;g++){let l=64+(re()-.5)*70,x=l+(re()-.5)*44,S=50+re()*70;R.strokeStyle=["#5f7a33","#748c40","#4c662a","#8c9450"][re()*4|0],R.lineWidth=2.4,R.beginPath(),R.moveTo(l,128),R.quadraticCurveTo(l,128-S*.6,x,128-S),R.stroke()}}),p=r(al(d)),v=[];ol.grass=R=>{let g=document.createElement("canvas");g.width=g.height=220;let l=g.getContext("2d",{willReadFrequently:!0});l.drawImage(R,0,0,220,220);let x=l.getImageData(0,0,220,220).data;for(let m=0;m<26e3&&v.length<5200;m++){let M=-20+44*re(),C=-24+44*re(),I=((219-((C+24)/44*219|0))*220+((M+20)/44*219|0))*4;x[I+1]>x[I]+4&&Math.hypot(M-2,C+2)<21.5&&!(M>-2&&M<14.5&&C>-.5&&C<10)&&v.push([M,C])}let S=new we(.34,.2);S.translate(0,.095,0);let y=S.clone();y.rotateY(1.57);let w=Fn([S,y]),A=w.attributes.normal;for(let m=0;m<A.count;m++)A.setXYZ(m,0,1,0);w.setAttribute("color",new Le(new Float32Array(A.count*3).fill(1),3));let f=new pr(w,p,v.length),E=new ge,O=new nn,T=new se;v.forEach(([m,M],C)=>{let I=.6+re()*.9;E.compose(_(m,M,-.01),O.setFromAxisAngle(new cn(0,1,0),re()*6),new cn(I,I*(.7+.6*re()),I)),f.setMatrixAt(C,E),f.setColorAt(C,T.setRGB(.75+.4*re(),.8+.3*re(),.6+.3*re()))}),f.receiveShadow=!0,e.add(f)};{let R=[],g=_(5.2,-17.5),l=8,x=A=>.24-.13*A/l,S=[[1,1],[1,-1],[-1,-1],[-1,1]],y=(A,f)=>new cn(g.x+S[A%4][0]*x(f),f,g.z+S[A%4][1]*x(f));for(let A=0;A<4;A++){zi(R,y(A,0),y(A,l),.022,.018,4,0);for(let f=0;f<20;f++)zi(R,y(A+f%2,f*.4),y(A+1-f%2,f*.4+.4),.01,.01,3,0)}zi(R,new cn(g.x,7,g.z),new cn(g.x-1.1,7.5,g.z+.5),.03,.03,6,0),s(Fn(R),r(new De({color:12166468,roughness:.6,metalness:.2})));let w=new ke(.16,16,10);w.scale(1.7,.55,.9),w.translate(g.x-1.25,7.5,g.z+.55),s(w,r(new De({color:11975356,roughness:.35,metalness:.5})))}{let R=[],g=[];for(let[l,x]of[[6.6,-15.4],[7.35,-15.1]]){let S=_(l,x),y=new rn(.56,.92,.66,1,1,1),w=y.attributes.position;for(let f=0;f<w.count;f++)w.getY(f)<0&&(w.setX(f,w.getX(f)*.8),w.setZ(f,w.getZ(f)*.78));y.computeVertexNormals(),y.translate(S.x,.56,S.z),R.push(y);let A=new Ke(.36,.36,.6,20,1,!1,-.95,1.9);A.scale(1,1,.55),A.rotateZ(Math.PI/2),A.rotateX(-Math.PI/2),A.translate(S.x,.98,S.z),R.push(A);for(let f of[-1,1]){let E=new Ke(.1,.1,.05,18);E.rotateZ(Math.PI/2),E.translate(S.x+f*.25,.1,S.z+.27),g.push(E)}}s(Fn(R),r(new De({color:3107672,roughness:.55}))),s(Fn(g),r(new De({color:1842204,roughness:.8})))}return{grp:e,setLight:R=>{for(let g of n)g.envMapIntensity=R}}}function Wc(i){let t=$,e=(m,M,C,I=20)=>new Ke(m,M,C,I);function n(m,M,C,I,P=3.3){let N=mn(m),D=N.p(M,C),F=N.a+I*Math.PI/180,U=new ge().makeRotationY(F+Math.PI/2);U.setPosition(D[0],P,-D[1]);let z={m:U,g(W,X,K=0,G=0,Z=0,q=0,st=0,et=0){return(q||st||et)&&W.applyMatrix4(new ge().makeRotationFromEuler(new bn(q,st,et))),W.translate(K,G,Z),W.applyMatrix4(U),i.add(W,X,"furn"),z},b(W,X,K,G,Z=0,q=0,st=0,et=.008){let dt=Be(W,X,K,et,et>.03?3:2);return s(dt,W,X,K),z.g(dt,G,Z,q+X/2,st)},solid(W,X,K,G=0,Z=0){let q=Math.min(W,X)/2,st=Math.max(W,X)/2-q,et=W>X?new t(G-st,0,Z):new t(G,0,Z-st),dt=W>X?new t(G+st,0,Z):new t(G,0,Z+st);return et.applyMatrix4(U),dt.applyMatrix4(U),i.solids.push({a:[et.x,-et.z],b:[dt.x,-dt.z],r:q*.96,z0:P,z1:P+K,furn:1}),z}};return z}function s(m){let M=m.attributes.position,C=m.attributes.normal,I=m.attributes.uv;for(let P=0;P<M.count;P++){let N=Math.abs(C.getX(P)),D=Math.abs(C.getY(P)),F=Math.abs(C.getZ(P));D>=N&&D>=F?I.setXY(P,M.getX(P),M.getZ(P)):N>F?I.setXY(P,M.getZ(P),M.getY(P)):I.setXY(P,M.getX(P),M.getY(P))}}let r=(m,M,C,I,P,N,D)=>{let F=new we(P,N,10,10);F.rotateX(-Math.PI/2),n(m,M,C,I).g(F,D,0,.014,0);let U=new rn(P+.004,.01,N+.004);n(m,M,C,I).g(U,"foam",0,.007,0)},a=(m,M,C,I=6.3)=>{n(m,M,C,0,I).g(e(.05,.05,.025),"white",0,-.014,0).g(e(.004,.004,.42,6),"white",0,-.23,0).g(e(.02,.02,.05,12),"white",0,-.45,0).g(new ke(.035,14,10),"bulb",0,-.5,0)};function o(m,M,C,I,P,N,D=0,F=.1,U=9){let z=U*6,W=14,X=new we(1,1,z,W),K=X.attributes.position,G=C-M;for(let Z=0;Z<K.count;Z++){let q=K.getX(Z)+.5,st=K.getY(Z)+.5,et=q,dt=1;if(D){let vt=st>.4?(st-.4)/.6:(.4-st)/.4*.35;dt=.3+.7*Math.pow(vt,1.3),et=D>0?1-(1-q)*dt:q*dt}K.setXYZ(Z,M+et*G,I+st*(P-I),F+Math.sin(q*U*6.283)*.028*(.5+.5*dt)+.01*Math.sin(q*23+st*5))}X.computeVertexNormals(),m.g(X,N)}function c(m,M,C,I,P,N,D){let z=new we(1,1,80,30),W=z.attributes.position,X=1.02;for(let K=0;K<W.count;K++){let G=W.getX(K)+.5,Z=I+(W.getY(K)+.5)*(P-I),q=Z>X?(Z-X)/(P-X):Math.max(0,(X-Z)/(X-I+.01)),st=Z>X?.16+.84*Math.pow(q,.8):.16+.2*Math.pow(q,.6),et=M+(C-M)*G*st,dt=Z>X?Math.sin(q*1.57)*0:0;W.setXYZ(K,et,Z-(Z>X?(1-q)*q*G*.34:0),D+.03*Math.sin(G*50)*(.35+.65*st)+.008*Math.sin(G*17+Z*4)+dt)}if(C<M){let K=z.index.array;for(let G=0;G<K.length;G+=3){let Z=K[G];K[G]=K[G+1],K[G+1]=Z}}z.computeVertexNormals(),m.g(z,N)}function h(m,M,C,I,P,N,D,F,U={}){let z=n(m,M,C,I),W=P/2+.3;if(U.val){let X=U.side||1,K=new we(1,1,70,26),G=K.attributes.position;for(let q=0;q<G.count;q++){let st=G.getX(q)+.5,et=1-(G.getY(q)+.5),dt=X>0?st:1-st,Bt=.24+.16*Math.sin(Math.min(1,dt*1.05)*Math.PI*.92)+.3*Math.pow(dt,3.2)+(dt<.07?.13:0),vt=Math.sin((et*1-.34*Math.sin(dt*Math.PI*.95))*24)*.016*Math.min(1,et*5)*(dt<.9&&dt>.07?1:0),Ut=dt>=.9||dt<=.07?.022*Math.sin(dt*95):0;G.setXYZ(q,(st-.5)*2*W,N-et*Bt,.205+vt+Ut+.02*Math.sin(et*3.1)*(dt<.9?1:0))}K.computeVertexNormals(),z.g(K,U.val),z.b(2*W,.02,.2,U.val,0,N-.01,.1,.004);for(let q of[-1,1])z.b(.012,.36,.2,U.val,q*W,N-.36,.1,.004);let Z=U.bot2??D;c(z,-X*W,X*W*.12,Z,N-.05,F,.125),z.g(new gi(.07,.012,8,22),"drape",-X*(W-.07),1.02,.13,Math.PI/2),z.g(e(.012,.012,.1,10),"goldframe",-X*(W+.02),1.04,.06,Math.PI/2),o(z,X*W*.62,X*W,Z,N-.05,"drapeB2",0,.1,5),U.lace!==0&&o(z,-P/2-.1,P/2+.1,D+.05,N-.05,"lace2",0,.045,16);return}else{z.g(e(.014,.014,2*W+.1,10),U.rod||"black",0,N+.02,.11,0,0,Math.PI/2);for(let X of[-1,1])z.g(new ke(.03,12,8),U.rod||"black",X*(W+.06),N+.02,.11)}o(z,-W,-.02,D,N,F,-1,.11),o(z,.02,W,D,N,F,1,.11),U.lace!==0&&o(z,-P/2-.05,P/2+.05,D+.05,N-.05,"lace",0,.045,14)}let u=(m,M,C,I,P)=>m.b(P?.012:.1,P?.1:.012,.02,"brass",M,C-(P?.05:.006),I+.01,.004);function _(m,M,C,I,P,N,D={}){let F=n(m,M,C,I),U=D.d||.85,z=D.sh||.42,W=D.bh||.85,X=Math.max(1,Math.round(P/.72)),K=D.arm??.16;F.b(P,z-.16,U-.04,D.base||N,0,.05,0,.03);let G=P-2*K;for(let Z=0;Z<X;Z++){let q=-G/2+G*(Z+.5)/X;F.b(G/X-.008,.17,U-.2,N,q,z-.13,.08,.05),F.b(G/X-.008,W-z+.08,.2,N,q,z-.04,-U/2+.13,.07)}if(K)for(let Z of[-1,1])F.b(K,D.ah||.62,U-.02,N,Z*(P/2-K/2),.03,0,.06);return(D.cush||[]).forEach(([Z,q,st])=>F.g(Be(.4,.4,.13,.06,3),q,Z,z+.22,-U/2+.34,-.3,st||0,.1)),D.pass||F.solid(P,U,W),F}function d(m,M,C,I,P,N,D,F={}){let U=M+2*P,z=C+N,W=44,X=48,K=new we(1,1,W,X),G=K.attributes.position,Z=K.attributes.uv,q=.05,st=(Bt,vt)=>{if(Bt<=0)return[Bt,0];let Ut=q*1.57;return Bt<Ut?[q*Math.sin(Bt/q),q*(1-Math.cos(Bt/q))]:[q+vt*(Bt-Ut),q+(Bt-Ut)]};for(let Bt=0;Bt<G.count;Bt++){let vt=G.getX(Bt),Ut=.5-G.getY(Bt),Gt=vt*U,nt=Ut*z,ut=Math.abs(Gt),[ct,gt]=st(ut-M/2+q,.06),[bt,ht]=st(nt-C+q,.05),ft=Math.sign(Gt)*(M/2-q+ct),Pt=-C/2+C-q+bt,Ot=Math.min(P,Math.hypot(gt,ht)>P?P:Math.max(gt,ht)+Math.min(gt,ht)*.15),qt=Math.min(1,Ot/.12),V=.006*Math.sin(Gt*9+nt*5)+.005*Math.sin(Gt*17-nt*11+1)+.004*Math.sin(nt*23+Gt*7),Wt=qt*.014*Math.sin(nt*19+1.3)*Math.sign(Gt)*(gt>.03?1:0),jt=qt*.014*Math.sin(Gt*19)*(ht>.03?1:0);G.setXYZ(Bt,ft+Wt,I-Ot+V*(1-qt)+(F.up||0),Pt+(F.z||0)+jt),F.um?Z.setXY(Bt,Gt,nt):Z.setXY(Bt,vt+.5,1-Ut)}let et=K.index.array;if(K.computeVertexNormals(),K.attributes.normal.getY(Math.floor(G.count/2))<0){for(let Bt=0;Bt<et.length;Bt+=3){let vt=et[Bt];et[Bt]=et[Bt+1],et[Bt+1]=vt}K.computeVertexNormals()}return m.g(K,D),m}let p=(m,M,C,I,P,N,D={})=>{let F=new un,U=M/2+.03,z=(G,Z)=>{let q=C+Z,st=I+Z;F.lineTo(-U*G,q),D.plain?F.quadraticCurveTo(0,st+(st-q),U*G,q):(F.quadraticCurveTo(-U*.86*G,q+.015,-U*.8*G,q+.06),F.quadraticCurveTo(-U*.62*G,q+.07,-U*.5*G,st-.07),F.quadraticCurveTo(0,st+.07,U*.5*G,st-.07),F.quadraticCurveTo(U*.62*G,q+.07,U*.8*G,q+.06),F.quadraticCurveTo(U*.86*G,q+.015,U*G,q))};F.moveTo(-U,0),z(1,0),F.lineTo(U,0),m.g(new Dn(F,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),N,0,D.y||0,P);let W=new un,K=U*.8;W.moveTo(-K,D.in||.5),W.lineTo(-K,C-.1),W.quadraticCurveTo(0,(I-.1)*2-(C-.1),K,C-.1),W.lineTo(K,D.in||.5),W.closePath(),m.g(new Dn(W,{depth:.012,bevelEnabled:!0,bevelSize:.016,bevelThickness:.01,bevelSegments:2,curveSegments:14}),N,0,D.y||0,P+.052)};function v(m,M,C,I,P,N,D,F={}){let U=n(m,M,C,I),z=2;U.b(P,.3,z,D,0,.05,0,.02),U.b(P-.03,.2,z-.03,"cush2",0,.33,0,.07);let W=P>1.3?2:1;if(F.under)d(U,P,z-.02,.545,.24,.2,F.under,{um:1}),d(U,P-.16,1.62,.552,0,0,N,{z:.14}),U.g(Be(P-.2,.1,.36,.05,3),F.under,0,.575,-z/2+.24);else{d(U,P,z-.02,.55,.26,.1,N);for(let X=0;X<W;X++){let K=Be(P/W-.14,.12,.38,.055,4),G=K.attributes.position;for(let Z=0;Z<G.count;Z++){let q=Math.min(1,Math.abs(G.getX(Z))/(P/W/2));G.setY(Z,G.getY(Z)*(1-.35*q*q))}U.g(K,F.pil||N,W>1?(X-.5)*P/2:0,.585,-z/2+.27)}}p(U,P,F.h0||.86,F.h1||1.14,-z/2-.075,D,{plain:F.plain}),F.nofoot?U.b(P+.02,.34,.03,D,0,.04,z/2+.01,.01):p(U,P,.42,.54,z/2+.02,D,{plain:1,in:.12});for(let X of[-1,1])U.b(.07,.06,.07,D,X*(P/2-.03),0,z/2+.03,.01);return U.solid(P,z+.1,.6),U}function R(m,M,C,I,P,N={}){let D=n(m,M,C,I),F=.74,U=Math.max(1,Math.round(P/1.9));D.b(P,.1,F-.02,"velvet2",0,.01,0,.03);for(let z=0;z<U;z++){let W=P/U,X=-P/2+W*(z+.5);{let K=new we(W-.006,F-.16,30,12),G=K.attributes.position,Z=K.attributes.uv;for(let q=0;q<G.count;q++){let st=G.getX(q),et=-G.getY(q),dt=Math.min(1,Math.min(W/2-Math.abs(st),(F-.16)/2-Math.abs(et))/.07),Bt=.27+.055*Math.sqrt(Math.max(0,1-(1-dt)*(1-dt)));G.setXYZ(q,st+X,Bt+.004*Math.sin(st*7+et*9),et+.08),Z.setXY(q,st+X,et)}K.computeVertexNormals(),D.g(K,"velvet2"),D.b(W-.006,.19,F-.16,"velvet2",X,.09,.08,.04)}{let G=Math.round(W/.035),Z=new we(W-.006,.44,G,14),q=Z.attributes.position,st=Z.attributes.uv,et=Math.round(W/.24);for(let dt=0;dt<q.count;dt++){let Bt=q.getX(dt),vt=q.getY(dt),Ut=(Bt/W+.5)*et,Gt=(vt/.44+.5)*2,nt=9;for(let gt=0;gt<2;gt++)for(let bt=-1;bt<=et;bt++){let ht=(Ut-(bt+.5+gt%2*.5))*.24,ft=(Gt-(gt+.5))*.22;nt=Math.min(nt,Math.hypot(ht,ft))}let ut=Math.min(1,Math.min(W/2-Math.abs(Bt),.44/2-Math.abs(vt))/.06),ct=.06*Math.sqrt(Math.max(0,1-(1-ut)*(1-ut)))-.034*Math.exp(-nt*nt/.0016);q.setXYZ(dt,Bt+X,vt+.3+.44/2,-F/2+.12+ct+(.5-Gt/2)*.05),st.setXY(dt,Bt+X,vt)}Z.computeVertexNormals(),D.g(Z,"velvet2"),D.b(W-.006,.44-.02,.13,"velvet2",X,.3,-F/2+.065,.03);for(let dt=0;dt<2;dt++)for(let Bt=0;Bt<et-dt%2;Bt++)D.g(new ke(.011,8,6),"velvet2",X+((Bt+.5+dt%2*.5)/et-.5)*W,.3+(dt+.5)*.44/2,-F/2+.157+(.5-(dt+.5)/2)*.05)}}return(N.cush||[]).forEach(([z,W,X])=>{let K=Be(.4,.4,.15,.07,5),G=K.attributes.position;for(let Z=0;Z<G.count;Z++){let q=Math.max(Math.abs(G.getX(Z)),Math.abs(G.getY(Z)))/.2;G.setZ(Z,G.getZ(Z)*(1.15-.75*q*q*q))}K.computeVertexNormals(),D.g(K,W,z,.53,-F/2+.33,-.32,X||0,.12)}),N.pass||D.solid(P,F,.7),D}function g(m,M,C,I,P,N,D,F,U,z={}){let W=n(m,M,C,I);W.b(P,N-.08,D-.03,F,0,.08,-.015,.006),W.b(P-.04,.08,D-.08,F,0,0,-.02);for(let X=0;X<U;X++){let K=P/U,G=-P/2+K*(X+.5),Z=z.drawers&&X>=U/2-1&&X<U/2+1,q=Z?.62:.1;if(W.b(K-.006,N-q-.02,.02,F,G,q,D/2-.01,.004),z.panel&&W.b(K-.12,N-q-.18,.012,F,G,q+.08,D/2+.004,.008),u(W,G+(X%2?-1:1)*(K/2-.05),N*.5,D/2,1),Z)for(let st=0;st<2;st++)W.b(K-.006,.24,.02,F,G,.1+st*.255,D/2-.01,.004),u(W,G,.24+st*.255,D/2,0)}return z.crown&&W.b(P+.06,.07,D+.05,F,0,N-.01,0,.02),W.solid(P,D,N),W}let l=(m,M,C,I,P,N,D,F,U="steel")=>{let z=n(m,M,C,I);z.b(P,.03,N,F,0,D-.03,0,.006);for(let W of[-1,1])for(let X of[-1,1])z.b(.04,D-.03,.04,U,W*(P/2-.05),0,X*(N/2-.05),.004);return z.solid(P,N,D),z},x=(m,M,C,I,P,N,D="leafy",F="pot")=>{let U=n(m,M,C,0,I);U.g(e(.14,.1,.24,22),F,0,.12,0),U.g(e(.125,.125,.02,20),"soil",0,.235,0);let z=[];for(let W=0;W<N;W++){let X=W*2.4,K=.35+.5*(W*37%17/17),G=P*(.45+.5*(W*53%19/19)),Z=new we(.11,G,2,6),q=Z.attributes.position;for(let st=0;st<q.count;st++){let et=q.getY(st)/G+.5,dt=Math.sin(Math.min(1,et*1.02)*Math.PI)*.95+.06,Bt=q.getX(st);q.setXYZ(st,Bt*dt,G*(et-.32*K*et*et)*.95,Math.sin(et*1.5)*K*G*.75-Math.abs(Bt)*.25)}Z.computeVertexNormals(),Z.rotateY(X),z.push(Z)}return U.g(fn(z),D,0,.23,0),U},S=(m,M,C,I,P,N,D,F,U="goldframe")=>{let z=n(m,M,C,I,P);z.b(N+.04,D+.04,.02,U,0,-D/2-.02,.011,.004),z.g(new we(N,D,4,4),F,0,0,.0225)};function y(m,M,C,I,P){let N=new we(1,1,64,18),D=N.attributes.position,F=N.attributes.uv;for(let z=0;z<D.count;z++){let W=(D.getX(z)+.5)*6.2832,X=D.getY(z)+.5,K=X*(M+I),G=Math.max(0,K-M),Z=Math.min(K,M)+G*.12+G*.16*Math.sin(W*9+.7)*(G>.02?1:0);D.setXYZ(z,Math.cos(W)*Z,C-G*.985,Math.sin(W)*Z),F.setXY(z,Math.cos(W)*K,Math.sin(W)*K)}let U=N.index.array;if(N.computeVertexNormals(),N.attributes.normal.getY(198)<0){for(let z=0;z<U.length;z+=3){let W=U[z];U[z]=U[z+1],U[z+1]=W}N.computeVertexNormals()}m.g(N,P)}function w(m,M,C,I,P,N){let D=new we(1,1,40,40),F=D.attributes.position,U=D.attributes.uv;for(let z=0;z<F.count;z++){let W=F.getX(z)*(M+2*P),X=-F.getY(z)*(C+2*P),K=Math.max(0,Math.abs(W)-M/2),G=Math.max(0,Math.abs(X)-C/2),Z=Math.max(K,G)+.25*Math.min(K,G);F.setXYZ(z,Math.sign(W)*(Math.min(Math.abs(W),M/2)+K*.1+(K>.02?.008*Math.sin(X*38):0)+(K>.01?.006:0)),I-Z,Math.sign(X)*(Math.min(Math.abs(X),C/2)+G*.1+(G>.02?.008*Math.sin(W*38):0)+(G>.01?.006:0))),U.setXY(z,W,X)}D.computeVertexNormals(),m.g(D,N)}function A(m,M,C,I){let P=n(m,M,C,I);{let N=new we(.43,.42,10,10),D=N.attributes.position;for(let F=0;F<D.count;F++){let U=D.getX(F),z=-D.getY(F);D.setXYZ(F,U,.43-.018*(1-Math.pow(U/.215,2))+(z>.15?-(z-.15)*.25:0),z)}N.computeVertexNormals(),P.g(N,"plastic")}P.b(.43,.02,.42,"plastic",0,.395,0,.01);for(let N=0;N<7;N++)P.g(Be(.03,.4,.014,.006,2),"plastic",-.15+N*.05,.66,-.235+6e-4*Math.pow(N-3,2)*6,-.16);P.g(Be(.44,.07,.03,.014,3),"plastic",0,.875,-.27,-.16);for(let N of[-1,1]){P.g(Be(.03,.46,.03,.01,2),"plastic",N*.2,.66,-.235,-.16),P.g(Be(.05,.025,.4,.012,3),"plastic",N*.235,.64,-.03),P.g(Be(.035,.22,.04,.012,2),"plastic",N*.232,.53,.14);for(let D of[-1,1])P.g(Be(.045,.43,.04,.012,2),"plastic",N*.19,.205,D*.18,D*-.06,0,N*.05)}P.solid(.46,.46,.9)}let f=(m,M,C,I)=>{let P=n(m,M,C,I);P.b(.38,.36,.18,"ceramic",0,.4,-.2,.03),P.b(.4,.035,.2,"ceramic",0,.755,-.2,.012);let N=new ke(.2,26,14,0,6.3,Math.PI/2,Math.PI/2);N.scale(.95,1.75,1.25),P.g(N,"ceramic",0,.4,.1),P.g(e(.11,.14,.2,20),"ceramic",0,.1,.02);let D=new gi(.155,.035,10,28);D.scale(1,1.3,.6),P.g(D,"ceramic",0,.415,.1,Math.PI/2),P.g(e(.02,.02,.012,12),"chrome",0,.795,-.2),P.solid(.4,.65,.8)},E=(m,M,C,I,P=1)=>{let N=n(m,M,C,I),D=new ke(.25,28,12,0,6.3,Math.PI/2,Math.PI/2);D.scale(1.12,.62,.85),N.g(D,"ceramic",0,.84,.24);let F=new gi(.235,.028,10,32);F.scale(1.12,.85,.7),N.g(F,"ceramic",0,.845,.24,Math.PI/2),N.g(e(.07,.1,.7,18),"ceramic",0,.35,.14),N.b(.5,.05,.12,"ceramic",0,.81,.05,.02),N.g(e(.012,.012,.16,10),"chrome",0,.92,.07),N.g(e(.01,.01,.12,10),"chrome",0,.99,.125,Math.PI/2),P&&(N.b(.5,.66,.02,"goldframe",0,1.25,.012,.005),N.g(new we(.44,.6),"mirror",0,1.58,.0235)),N.solid(.5,.45,.85,0,.2)},O=(m,M,C,I,P,N,D)=>{m.b(I,P,.02,"oak",M,C,N,.005);let F=I-.1,U=(G,Z)=>{for(let q of[0,1])m.b(F,.011,.012,"oak",M,G+q*(Z-.011),N+.014,.004);for(let q of[-1,1])m.b(.011,Z,.012,"oak",M+q*(F/2-.005),G,N+.014,.004)},z=.05,W=.022,X=C+.05,K=C+P-.05;if(D){for(let G=0;G<3;G++)U(K-z-G*(z+W),z);U(X,K-X-3*(z+W))}else{for(let G=0;G<2;G++)U(K-z*1.3-G*(z*1.3+W),z*1.3),U(X+G*(z+W),z);U(X+2*(z+W),K-X-2*(z*1.3+W)-2*(z+W))}},T=(m,M,C,I,P)=>{m.g(e(.005,.005,.13,8),"black",M,C,I+.032,0,0,P?0:Math.PI/2);for(let D of[-1,1])m.g(e(.004,.004,.03,6),"black",M+(P?0:D*.13*.4),C+(P?D*.13*.4:0),I+.017,Math.PI/2)};{let m=n("W",6.22,2.45,180),M=4.3,C=-M/2,I=8,P=M/I;m.b(M,.1,.5,"black",0,0,.27),m.b(M,.74,.56,"oak",0,.1,.28,.004),m.b(M+.03,.035,.62,"granite",0,.84,.31,.008),m.b(M,.05,.02,"granite",0,.875,.011,.004);for(let U=0;U<I;U++){let z=C+P*(U+.5);if(U===2||U===6)for(let X=0;X<4;X++)m.b(P-.008,.172,.02,"oak",z,.115+X*.18,.57,.005),m.b(P-.1,.011,.012,"oak",z,.15+X*.18,.584,.004),m.b(P-.1,.011,.012,"oak",z,.245+X*.18,.584,.004),T(m,z,.2+X*.18,.58);else O(m,z,.115,P-.008,.71,.57,1),T(m,z+(U%2?-1:1)*(P/2-.03),.7,.58,1)}let N=7,D=3.75/N;m.b(3.75,.72,.32,"oak",-.27,1.5,.16,.004);for(let U=0;U<N;U++){let z=-2.145+D*(U+.5);O(m,z,1.51,D-.008,.7,.33),T(m,z+(U%2?-1:1)*(D/2-.03),1.64,.34,1)}m.b(4.33,.03,.35,"oak",0,2.21,.175,.006),m.b(4.37,.03,.38,"oak",0,2.24,.19,.012),m.b(4.42,.035,.41,"oak",0,2.27,.205,.014),m.b(4.3,.05,.03,"oak",0,1.455,.325,.008);for(let U of[1.5,1.73,1.96])m.b(.5,.02,.3,"oak",1.88,U,.15,.006);m.b(.02,.72,.3,"oak",2.13,1.5,.15,.004);let F=-.55;m.b(.78,.012,.46,"steel",F,.872,.31,.02),m.b(.34,.004,.36,"stove",F-.18,.884,.31,.03),m.b(.34,.004,.36,"stove",F+.19,.884,.31,.03),m.g(e(.014,.014,.26,10),"chrome",F,1,.07),m.g(e(.011,.011,.2,10),"chrome",F,1.13,.16,Math.PI/2),m.b(.58,.02,.5,"stove",1.25,.876,.31,.01);for(let U of[-.14,.14])for(let z of[-.11,.11])m.g(e(.05,.05,.014,16),"steel",1.25+U,.902,.31+z);m.solid(M,.62,.9,0,.31)}{let m=n("W",2.72,5.5,0);m.b(.66,1.72,.64,"white",0,.03,0,.03),m.b(.655,.006,.645,"steel",0,1.2,.001,.002),m.b(.025,.35,.03,"steel",-.28,.75,.335,.008),m.b(.025,.25,.03,"steel",-.28,1.27,.335,.008),m.solid(.66,.66,1.7)}r("W",4.25,2.3,-90,2.3,3.5,"rugKitchen");{let m=n("W",4.1,3.2,-90);m.b(.95,.06,.7,"oak",0,0,0),m.b(.8,.34,.46,"stove",0,.2,0,.02),m.b(.84,.03,.5,"black",0,.54,0,.008),m.b(.5,.2,.01,"glass",0,.27,.235,.003);for(let M of[-1,1])for(let C of[-1,1])m.b(.04,.15,.04,"stove",M*.34,.05,C*.18);m.g(e(.065,.065,2.44,20),"black",.24,1.78,0),m.g(e(.11,.11,.02,20),"black",.24,2.97,0),m.g(e(.09,.075,.11,20),"steel",-.16,.63,0),m.solid(.95,.7,.6)}_("W",4.15,4.28,-90,1.9,"stripe",{d:.8,arm:0,base:"foam"});{let m=n("W",4.15,4.28,-90);for(let C of[-1,1]){let I=new Ki([new t(C*.99,.56,-.34),new t(C*1,.62,-.1),new t(C*1,.6,.2),new t(C*.99,.54,.38),new t(C*.985,.45,.4)]);m.g(new Ds(I,24,.028,10),"wood"),m.g(e(.018,.02,.56,10),"black",C*.985,.28,.34),m.g(e(.018,.02,.56,10),"black",C*.985,.28,-.32)}let M=[];for(let C=0;C<150;C++){let I=C/149,P=new we(.016,.07,1,2);P.rotateY(C*37%10/10-.5),P.translate(-.95+1.9*I,.9+.012*Math.sin(C*1.7)-.035,-.405),M.push(P)}m.g(fn(M),"fringe")}{let m=n("W",3.8,5.49,-90);for(let M of[-1,1])for(let C of[-1,1])m.g(e(.014,.014,.72,10),"steel",M*.3,.36,C*.15,C*.08,0,M*-.06);w(m,.76,.42,.745,.16,"cloth"),m.solid(.76,.42,.75)}A("W",4.42,5.46,180);{let m=n("W",2.72,5.5,0);m.b(.9,.62,.46,"oak",0,2.18,-.1,.006);for(let M of[-1,1])m.b(.4,.5,.02,"oak",M*.205,2.24,.135,.005),T(m,M*.05,2.42,.14,1);for(let M of[-1,1])m.b(.05,.66,.03,"wood",M*.45,2.16,.14,.008);m.b(.95,.05,.03,"wood",0,2.79,.14,.008),m.b(.95,.05,.03,"wood",0,2.14,.14,.008)}x("W",3.2,5.5,3.3,.62,18);{let m=n("W",2.72,1.75,0);m.b(1.9,.16,.7,"brocade",0,.02,0,.05),m.b(1.9,.4,.16,"brocade",0,.18,-.26,.06);for(let M of[-.6,0,.6])m.g(Be(.42,.36,.12,.05,3),"cush2",M,.4,-.13,-.25);m.solid(1.9,.7,.5)}{let m=n("W",3.6,1.55,0);m.g(e(.34,.34,.02,36),"white",0,.34,0),m.g(e(.02,.02,.33,10),"steel",0,.17,0),m.g(e(.17,.2,.02,24),"steel",0,.01,0)}n("W",4.365,.2,90).b(2,.16,.14,"oak",0,2.3,.07,.01),a("W",4.3,3.9);{let m=n("W",.4,5.35,0);for(let M=0;M<5;M++)m.b(1.5,.025,.36,"lightwood",0,.1+M*.45,0);for(let M of[-1,1])m.b(.03,2,.36,"lightwood",M*.76,0,0);for(let M=0;M<4;M++)for(let C=0;C<6;C++)(M*5+C*3)%4&&m.g(e(.05,.05,.17,14),["white","pot","wheat","steel"][(M+C)%4],-.6+C*.24,.21+M*.45,.02);m.solid(1.5,.4,2)}{let m=n("W",1.75,6.2,-90);m.b(.6,.84,.58,"steel",0,.02,0,.015),m.b(.5,.4,.01,"black",0,.28,.292,.004),m.b(.5,.02,.03,"chrome",0,.72,.3,.008),m.b(.58,.02,.55,"stove",0,.86,0,.006);for(let M of[-.14,.14])for(let C of[-.12,.12])m.g(e(.06,.06,.016,18),"black",M,.888,C);m.solid(.6,.6,.9)}a("W",1.2,5.3),R("W",11.8,3.7,180,2.66,{pass:1,cush:[[-.75,"cush",.1],[-.3,"cush2",-.1],[.85,"cush",.1]]}),R("W",9.28,2,90,5.76,{cush:[[-1.9,"cush",.1],[-1.45,"cush2",0],[1.1,"cush",-.1],[1.55,"cush2",.12]]}),R("W",6.76,3.12,0,1.5,{cush:[[.35,"cush",.1],[-.1,"cush2",-.1]]});{let m=n("W",6.72,4.2,0);m.b(.5,.44,.42,"wood",0,0,0,.01),w(m,.5,.42,.455,.16,"cloth"),m.g(e(.09,.06,.1,24),"teal",0,.51,0),m.g(e(.075,.09,.05,24),"teal",0,.585,0),m.g(new ke(.016,12,8),"goldframe",0,.62,0),m.solid(.5,.42,.5)}r("W",9,3.55,-90,3.9,2.1,"rugSalon"),r("W",9,5.06,-90,2.6,.9,"rugSalon");{let m=n("W",10.35,3.55,0);m.b(.5,.02,.86,"white",0,.33,0,.01);for(let M of[-1,1])m.b(.022,.035,.86,"white",M*.24,.345,0,.008),m.b(.5,.035,.022,"white",0,.345,M*.42,.008);m.g(new we(.42,.72).rotateX(-Math.PI/2),"tray",0,.3515,0),m.b(.42,.06,.76,"white",0,.275,0,.01);for(let M of[-1,1])for(let C of[-1,1]){let I=new Ki([new t(M*.2,.3,C*.37),new t(M*.245,.22,C*.415),new t(M*.2,.1,C*.375),new t(M*.235,.012,C*.41)]);m.g(new Ds(I,14,.021,10),"white"),m.g(new ke(.027,12,8),"white",M*.235,.02,C*.41)}m.solid(.5,.86,.38)}for(let m of[0,1]){let M=n("W",8.3+m*.6,5.42,-90);for(let C=0;C<(m?1:3);C++){let I=C*.07;M.b(.44,.025,.42,"plastic",0,.42+I,0,.012);for(let P=0;P<6;P++)M.b(.045,.4,.02,"plastic",-.18+P*.072,.45+I,-.2,.008);M.b(.5,.05,.03,"plastic",0,.84+I,-.2,.014);for(let P of[-1,1])if(M.b(.04,.03,.4,"plastic",P*.24,.62+I,0,.012),M.b(.04,.2,.04,"plastic",P*.24,.43+I,.17,.01),!C)for(let N of[-1,1])M.b(.04,.43,.04,"plastic",P*.2,0,N*.18,.01)}M.solid(.5,.45,.9)}h("W",12.2,3.93,180,1.7,2.66,.72,"drape",{val:"skirtR",side:1}),h("W",9.55,1.63,90,1.8,2.66,.72,"drape",{val:"skirtR",side:-1}),h("W",10.3,5.78,-90,1.7,2.66,.75,"drape",{val:"skirtR",lace:0,bot2:.05,side:-1});{let m=n("W",9.2,3.6,0,6.3);m.g(e(.06,.05,.03),"goldframe",0,-.015,0),m.g(e(.006,.006,.35,6),"black",0,-.19,0),m.g(new ke(.055,16,10),"black",0,-.4,0);for(let M=0;M<6;M++){let C=M/6*6.283,I=Math.cos(C)*.26,P=Math.sin(C)*.26,N=new gi(.13,.009,6,14,Math.PI);m.g(N,"black",I/2,-.42,P/2,Math.PI,-C);let D=new ke(.085,16,8,0,6.3,0,Math.PI/2);m.g(D,"bulb",I,-.33,P,Math.PI)}}_("W",11.75,8,180,3.1,"brocade",{pass:1,d:.86,bh:.84,cush:[[-.9,"cush",.1],[.9,"cush2",-.1]]}),_("W",9.6,6.36,90,2.6,"brocade",{d:.86,bh:.84,cush:[[.8,"cush",.1],[0,"cush2",-.1]]}),l("W",11.72,6.38,90,.62,.62,.5,"lightwood","oak"),l("W",11.78,9.5,-90,.5,.5,.6,"oak","oak"),_("W",9.9,9.36,-90,2.3,"brocade",{d:.86,bh:.84}),l("W",8.35,9.5,-90,.6,.45,.7,"oak","oak");for(let[m,M,C]of[[11.72,6.38,.5],[8.35,9.5,.7]]){let I=n("W",m,M,0,3.3+C);I.g(e(.05,.07,.2,16),"pot",0,.1,0);let P=[];for(let N=0;N<34;N++){let D=N*2.4,F=.05+.13*(N*7%11/11),U=.34+.12*(N*5%7/7),z=e(.002,.002,U,3);z.translate(0,U/2,0);let W=e(.009,.004,.07,5);W.translate(0,U+.03,0);let X=fn([z,W]);X.rotateZ(F*2.2),X.rotateY(D),P.push(X)}I.g(fn(P),"wheat",0,.18,0)}r("W",9.6,7.9,0,2.6,3,"rugWinter");{let m=n("W",9.6,8.3,180);m.b(.62,.05,.62,"oak",0,.01,0),m.b(.9,.004,.9,"steel",0,.018,0,.001),m.g(e(.17,.19,.42,28),"stove",0,.36,0),m.g(e(.21,.21,.03,28),"black",0,.58,0),m.g(e(.12,.15,.08,24),"black",0,.63,0);for(let M=0;M<3;M++){let C=M*2.09;m.g(e(.012,.016,.14,8),"black",Math.cos(C)*.14,.1,Math.sin(C)*.14)}m.g(e(.055,.055,.24,18),"black",-.22,.45,0,0,0,Math.PI/2),m.g(e(.06,.06,2.5,20),"black",-.33,1.72,0),m.g(e(.1,.1,.02,20),"black",-.33,2.96,0),m.solid(.62,.62,.7)}h("W",12.2,7.89,180,1.6,2.55,.05,"drapeB",{rod:"black"}),a("W",9.9,7.2),r("W",6.4,7.75,90,1.55,3.55,"rugHall"),x("B",7.95,3.02,3.3,.75,16),S("W",7.77,7.86,180,3.3+2.42,.44,.36,"picSq");for(let[m,M,C]of[[0,8.66,1.72],[1,8.97,1.56],[2,9.29,1.4]])S("W",7.77,M,180,3.3+C,.25,.36,"pic"+m,"white");{let m=n("W",7.77,7.02,180,3.3+1.55);for(let M=0;M<4;M++){let C=new Ke(.1,.1,.012,4);m.g(C,"mirror",-.2+M*.13,M%2?.03:-.03,.008,Math.PI/2)}}S("B",6.2,2.25,0,3.3+1.6,.34,.85,"picTall","goldframe"),n("B",6.75,.95,0).b(.55,.012,.95,"foam",0,.022,0,.004),a("W",6.5,7.7),r("B",7.05,5.65,90,1.1,4.2,"rugCorr");{let m=n("B",8.1,4.25,180);m.b(1.25,.82,.6,"white",0,.03,0,.03),m.b(1.26,.07,.62,"white",0,.85,0,.02),m.b(.14,.02,.02,"steel",0,.84,.32,.006),m.solid(1.25,.62,.9)}g("B",8.13,5.55,180,1.1,2.05,.56,"lightwood",2);{let m=n("B",7.85,7.71,-90);m.b(1,.8,.44,"black",0,0,0,.01);for(let M of[-1,1])m.b(.47,.6,.02,"black",M*.245,.08,.22,.006),u(m,M*.06,.45,.23,1);m.b(.8,.9,.03,"oak",0,.95,-.2,.008),m.g(new we(.68,.78),"mirror",0,1.4,-.183),m.solid(1,.44,.85)}{let m=n("B",6.75,7.95,-90);for(let M of[-1,1])m.b(.42,.5,.03,"wood",M*.215,2.3,.01,.008),m.b(.28,.36,.014,"wood",M*.215,2.37,.03,.01),u(m,M*.04,2.55,.03,1)}a("B",7.1,5);for(let m of[2.75,4.3])v("B",m,3.86,90,1.05,"blanketP","darkwood",{under:"plush",plain:1,h0:.9,h1:.98,nofoot:1});{let m=n("B",3.53,3.03,90);m.b(.42,.5,.42,"black",0,0,0,.01);for(let M=0;M<2;M++)m.b(.38,.2,.02,"black",0,.04+M*.23,.21,.005),u(m,0,.14+M*.23,.215);m.solid(.42,.42,.5)}g("B",3.3,6.1,-90,2.9,2.4,.6,"black",6,{panel:1});{let m=n("B",5.88,4.35,180);m.b(.9,1.9,.3,"wood",0,0,0,.006);for(let M=0;M<5;M++){m.b(.82,.3,.012,"black",0,.1+M*.36,.146,.002);for(let C=0;C<13;C++){let I=.18+.07*((C*7+M*3)%5)/5;m.b(.045,I,.18,["cush","pv","wheat","leafy","white","pot"][(C*5+M)%6],-.37+C*.06,.1+M*.36,.1,.003)}}m.solid(.9,.35,1.9)}r("B",3.9,5.15,90,3.6,1.1,"rugPink"),h("B",1.83,4.55,0,1.4,2.55,.05,"drapeY",{rod:"goldframe"}),a("B",3.9,4.7),l("B",3.5,6.95,90,2.7,.72,.76,"lightwood","black"),l("B",2.25,9.2,0,2.2,.7,.75,"black","black");{let m=n("B",3.15,9.2,180);m.b(.48,.07,.46,"black",0,.44,0,.03),m.b(.44,.55,.06,"black",0,.58,-.22,.03),m.g(e(.025,.025,.3,12),"steel",0,.28,0);for(let M=0;M<5;M++){let C=M*1.257;m.b(.04,.03,.28,"black",0,0,0),m.g(new ke(.03,10,8),"black",Math.cos(C)*.25,.03,Math.sin(C)*.25)}m.solid(.5,.5,.9)}for(let m of[8.6,9.75]){let M=n("B",5.6,m,180);for(let C=0;C<5;C++)M.b(1,.03,.38,"white",0,.15+C*.46,0,.003);for(let C of[-1,1])for(let I of[-1,1])M.b(.035,2.1,.035,"white",C*.49,0,I*.18,.002);M.solid(1,.4,2)}{let m=n("B",3.9,8.9,0,6.3);m.b(.34,.05,.34,"white",0,-.05,0,.01),m.b(.3,.01,.3,"bulb",0,-.06,0,.003)}{let m=n("B",6.95,10.85,-90),M=1.7,C=.74,I=.56;m.b(M,I-.04,.05,"bath",0,0,C/2-.02,.004),m.b(M,.05,.09,"ceramic",0,I-.05,C/2-.045,.02),m.b(M,.05,.09,"ceramic",0,I-.05,-C/2+.045,.02);for(let F of[-1,1])m.b(.1,.05,C,"ceramic",F*(M/2-.05),I-.05,0,.02);let P=new ke(1,36,14,0,6.3,Math.PI/2,Math.PI/2);P.scale(M/2-.07,I-.1,C/2-.06);let N=P.index.array;for(let F=0;F<N.length;F+=3){let U=N[F];N[F]=N[F+1],N[F+1]=U}let D=P.attributes.normal;for(let F=0;F<D.count;F++)D.setXYZ(F,-D.getX(F),-D.getY(F),-D.getZ(F));m.g(P,"ceramic",0,I-.02,0),m.solid(M,C,I)}f("B",8.12,10,180),E("B",8.43,9.1,180);{let m=n("B",8.42,10.9,180);m.g(e(.011,.011,1.1,10),"chrome",0,1.5,.05),m.g(e(.07,.05,.03,18),"chrome",0,2.02,.16),m.g(e(.01,.01,.12,8),"chrome",0,2.04,.1,Math.PI/2),m.b(.2,.05,.06,"chrome",0,.95,.04,.015)}for(let m of[8.55,9.25]){let M=n("B",6.24,m,0);M.b(.6,.84,.58,"white",0,.01,0,.02),M.g(e(.17,.17,.012,30),"steel",0,.45,.292,Math.PI/2),M.g(e(.14,.14,.014,30),"stove",0,.45,.294,Math.PI/2),M.b(.62,.012,.6,"cloth",0,.852,0,.004),M.solid(.6,.6,.85)}{let m=n("B",7.1,9.6,0,5.55);m.b(.3,.04,.3,"white",0,-.045,0,.01),m.b(.26,.01,.26,"bulb",0,-.055,0,.003)}{let m=n("B",10.5,6.66,90)}g("B",10.62,6.72,90,1.75,2.15,.6,"black",4,{panel:1,crown:1,drawers:1}),g("B",8.82,8.03,0,.95,1.95,.55,"lightwood",2,{drawers:1}),v("B",9.66,9.45,0,1.6,"blanketF","black",{pil:"cush2"});{let m=n("B",8.78,10.62,0);m.b(.5,.55,.42,"black",0,0,0,.01);for(let M=0;M<2;M++)m.b(.46,.22,.02,"black",0,.04+M*.25,.21,.005),u(m,0,.15+M*.25,.215);m.solid(.5,.42,.55)}r("B",10.75,8.75,0,1.9,2.9,"rugParents");{let m=n("B",12.3,10.72,180);m.b(.95,.78,.44,"black",0,.03,0,.012),m.b(1,.03,.48,"black",0,.81,0,.01);for(let P=0;P<4;P++)for(let N of[-1,1])m.b(.44,.165,.02,"black",N*.23,.06+P*.185,.225,.006),m.g(new gi(.03,.005,6,14,Math.PI),"chrome",N*.23,.155+P*.185,.24,Math.PI);let M=new un,C=(P,N,D,F)=>{F.moveTo(-P,N),F.lineTo(-P,D),F.quadraticCurveTo(-P*.75,D+.02,-P*.6,D+.1),F.quadraticCurveTo(0,D+.3,P*.6,D+.1),F.quadraticCurveTo(P*.75,D+.02,P,D),F.lineTo(P,N),F.closePath()};C(.38,0,.5,M),m.g(new Dn(M,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),"black",0,.84,-.19);let I=new un;C(.31,.06,.46,I),m.g(new Rr(I,16),"mirror",0,.84,-.15),m.solid(1,.46,.9)}{let m=n("B",12.12,9.15,180);m.g(e(.03,.03,.66,12),"lightwood",0,.35,0);for(let M=0;M<3;M++){let C=M*2.09;m.g(e(.018,.02,.5,10),"lightwood",Math.cos(C)*.16,.2,Math.sin(C)*.16,Math.sin(C)*.5,0,-Math.cos(C)*.5)}y(m,.4,.72,.3,"cloth"),m.solid(.7,.7,.72)}{let m=n("B",11.45,9.5,90);m.g(Be(.44,.05,.3,.02,2),"lightwood",0,.4,0);for(let M of[-1,1])for(let C of[-1,1])m.g(e(.016,.018,.4,10),"lightwood",M*.17,.2,C*.1);for(let M of[-1,1])m.g(e(.01,.01,.34,8),"lightwood",0,.16,M*.1,0,0,Math.PI/2);m.solid(.44,.3,.4)}h("B",12.59,9.1,180,1.4,2.55,.05,"drapeP",{rod:"goldframe"}),a("B",10.5,8.6);{let m=n("B",9.12,6.4,90);for(let M of[-1,1])m.b(.42,.5,.03,"wood",M*.215,2.28,.01,.008),m.b(.28,.36,.014,"wood",M*.215,2.35,.03,.01)}f("W",11.85,10.7,180),E("W",10.9,9.93,90),f("W",2.62,7.3,0),E("W",3.7,6.06,90),a("B",9.9,5.3),a("W",3.4,6.8);for(let m=0;m<4;m++)for(let M=0;M<2;M++){let C=n("B",4.95+m%2*0+Math.floor(m/2)*.56,1.72+m%2*.58,0,6.65+M*.33);C.b(.5,.28,.44,M?"hive2":"hive",0,.02,0,.006),C.b(.53,.03,.47,"steel",0,.3,0,.005),C.b(.3,.02,.01,"black",0,.05,.222,.001)}i.solids.push({a:mn("B").p(5,1.98),b:mn("B").p(5.6,1.98),r:.5,z0:6.65,z1:6.65+1,furn:1}),a("B",5.4,1.2,8.48),i.colors={velvet2:[176,150,108],plush:[122,24,44],darkwood:[44,28,26],teal:[40,128,132],fringe:[140,152,112],tray:[226,216,208],drapeB2:[96,76,54],wallpaper:[222,196,172],oak:[192,142,92],black:[28,24,23],brocade:[110,84,56],velvet:[196,170,132],stripe:[140,112,86],cush:[128,30,34],skirt:[226,219,204],ceramic:[244,243,238],white:[236,234,228],drape:[200,178,142],drapeB:[146,104,78],drapeP:[232,188,160],drapeY:[226,202,140],skirtR:[120,26,30],rugHall:[70,70,40],rugCorr:[62,68,44],rugSalon:[185,150,115],rugWinter:[135,124,112],rugKitchen:[66,74,58],rugParents:[74,76,60],rugPink:[217,169,138],blanketP:[170,80,110],blanketF:[226,190,182],lightwood:[208,174,128],plastic:[214,194,158],leafy:[52,92,44],wheat:[190,156,96],granite:[34,34,36],hive:[206,202,186],cush2:[214,198,170],foam:[120,104,86]}}var Se=i=>document.querySelector(i),Vs=matchMedia("(pointer:coarse)").matches,ad=new URLSearchParams(location.search),od=(i,t)=>{let e=Math.min(512,i.width),n=Math.round(e*i.height/i.width),s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.drawImage(i,0,0,e,n);let a=r.getImageData(0,0,e,n),o=new Float32Array(e*n);for(let h=0;h<o.length;h++)o[h]=(a.data[h*4]+a.data[h*4+1]+a.data[h*4+2])/765;for(let h=0;h<n;h++)for(let u=0;u<e;u++){let _=h*e+u,d=(o[h*e+(u+1)%e]-o[h*e+(u+e-1)%e])*3,p=(o[(h+n-1)%n*e+u]-o[(h+1)%n*e+u])*3,v=1/Math.hypot(d,p,1);a.data.set([(-d*v*.5+.5)*255,(-p*v*.5+.5)*255,(v*.5+.5)*255,255],_*4)}r.putImageData(a,0,0);let c=new Ln(s);return c.wrapS=c.wrapT=yn,c.repeat.copy(t),c.anisotropy=4,c},Ws=i=>new Promise((t,e)=>new Pr().load(i,t,void 0,e)),Xc=(i,t)=>(Se("#lt").textContent=i,Se("#lb").style.width=t+"%",new Promise(e=>setTimeout(e,20))),He;async function p_(){await Xc("\u0639\u0645 \u062C\u0647\u0651\u0632 \u0627\u0644\u062E\u0627\u0645\u0627\u062A",8),He=new el({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!ad.get("shot")}),He.setPixelRatio(Math.min(devicePixelRatio,2)),He.toneMapping=Br,He.shadowMap.enabled=!0,He.shadowMap.type=ji,He.shadowMap.autoUpdate=!1,Se("#view").appendChild(He.domElement);let i=He.domElement,t=new or,e=new hn(62,1,.05,3e3),[n,s,r,a,o]=await Promise.all([Ws("pano.jpg"),Ws("ground.jpg"),Ws("lm_day.webp").catch(()=>null),Ws("lm_lamp.webp").catch(()=>null),fetch("vbake.bin").then(H=>H.ok?H.arrayBuffer():null).catch(()=>null)]),c=id(Vs);await Promise.all(["pic0","pic1","pic2","picTall","picSq","rugHall","rugSalon","brocade","blanketP","blanketF","wallpaper"].map(async H=>{try{let it=await Ws(H+".webp");it.colorSpace=Te,it.anisotropy=8;let b=c[H];H==="brocade"&&(it.wrapS=it.wrapT=yn,it.repeat.set(1/.62,1/.62)),H==="wallpaper"&&(it.wrapS=it.wrapT=yn,it.repeat.set(1/.7,1/1.5),b.normalMap=od(it.image,it.repeat),b.normalScale.set(.7,.7),b.roughnessMap=null,b.roughness=.55),H.startsWith("blanket")&&(b.normalMap=od(it.image,it.repeat),b.normalScale.set(.45,.45),b.roughnessMap=null,b.roughness=.9),b.map=it,b.needsUpdate=!0}catch(it){console.warn(H,it.message)}})),await Xc("\u0639\u0645 \u0646\u0628\u0646\u064A \u0627\u0644\u0628\u064A\u062A",45);let h=td();Wc&&Wc(h),h.ch.pack(26,2048),n.colorSpace=Te,n.mapping=Ui;let u=new ks(He);{let H=document.createElement("canvas");H.width=1024,H.height=512,H.getContext("2d").drawImage(n.image,0,0,1024,512);let it=new Ln(H);it.colorSpace=Te,it.mapping=Ui,t.environment=u.fromEquirectangular(it).texture}let _=new sl(n,5,260,96);_.position.set(4,4.75,-3),_.rotation.y=Math.PI/2,t.environmentRotation.y=Math.PI/2,_.material.toneMapped=!1,_.material.fog=!1,t.add(_),s.colorSpace=Te,s.anisotropy=8,s.repeat.set(1/44,1/44),s.offset.set(20/44,24/44),s.wrapS=s.wrapT=Pn,c.ground=new De({map:s,roughness:.95,transparent:!0,color:14078660,normalMap:c.yard.normalMap}),c.ground.normalScale.set(1.1,1.1);let d={value:c.yard.map};d.value.colorSpace=Un,d.value.needsUpdate=!0;let p={uDay:{value:1},uLamp:{value:0},uAmb:{value:new se(0,0,0)},uTint:{value:new se(1,1,1)},lm2:{value:a},uSpec:{value:1},uRoom:{value:0},uBpos:{value:new $},uBmin:{value:new $},uBmax:{value:new $},uBrot:{value:new Qt},roomMap:{value:null}},v=14;if(r)for(let H of[r,a])H.channel=1,H.flipY=!1,H.generateMipmaps=!1,H.minFilter=Ze,H.colorSpace=Un;let R=(H,it)=>(H.onBeforeCompile=b=>{Object.assign(b.uniforms,p),H.userData.bulb&&(b.fragmentShader=b.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.58)*uLamp*9.;")),it==="v"&&(b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 litD;attribute vec3 litN;varying vec3 vLD;varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLD=litD*litD*`+v+".;vLN=litN*litN*"+v+".;")),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform float uDay,uLamp,uSpec,uRoom;uniform vec3 uBpos,uBmin,uBmax;uniform mat3 uBrot;uniform samplerCube roomMap;uniform vec3 uAmb,uTint;`+(it==="v"?"varying vec3 vLD;varying vec3 vLN;":"uniform sampler2D lm2;")).replace("#include <lights_fragment_maps>",`
#if defined( RE_IndirectDiffuse )
 vec3 eD,eN;
 ${it==="v"?"eD=vLD;eN=vLN;":"eD=texture2D(lightMap,vLightMapUv).rgb;eN=texture2D(lm2,vLightMapUv).rgb;eD*=eD*"+v+".;eN*=eN*"+v+".;"}
 vec3 bakedE=eD*uDay*uTint+eN*uLamp+uAmb; irradiance+=bakedE;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
 vec3 rv=reflect(-geometryViewDir,geometryNormal);rv=normalize(mix(rv,geometryNormal,material.roughness*material.roughness));rv=transformDirectionByInverseViewMatrix(rv,viewMatrix);vec3 envR;
 if(uRoom>.5){ // reflections of the room itself, corrected for where the surface is
  vec3 wp=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz-uBpos;vec3 lp=uBrot*wp,lr=uBrot*rv;lr+=vec3(1e-5);vec3 f=(mix(uBmin,uBmax,step(0.,lr))-lp)/lr;float d=max(.05,min(min(f.x,f.y),f.z));
  envR=textureLod(roomMap,wp+rv*d,roughnessToMip(material.roughness)).rgb;
 }else{envR=textureLod(envMap,envMapRotation*rv,roughnessToMip(material.roughness)).rgb*envMapIntensity*min(1.,dot(bakedE,vec3(.3))*.55)*uSpec;${H.userData.inn?"envR=vec3(1.,.95,.87)*dot(envR,vec3(.2,.5,.3))*.55;":""}}
 radiance+=envR;
#endif`),(H===c.ground||H.userData.ground)&&(b.uniforms.yard=d,b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D yard;`).replace("#include <map_fragment>",`#include <map_fragment>
{float dd=length(vViewPosition),n1=texture2D(yard,vNormalMapUv).r,n2=texture2D(yard,vNormalMapUv*3.7+.31).r,n3=texture2D(yard,vNormalMapUv*.23).r;diffuseColor.rgb*=mix(1.,.28+1.5*n1,.85)*mix(.3+1.4*n2,1.,smoothstep(3.,14.,dd))*(.55+.9*n3);}`).replace("#include <opaque_fragment>",`vec2 gp=abs(vMapUv-.5)*2.;diffuseColor.a=smoothstep(.98,.86,max(gp.x,gp.y));
#include <opaque_fragment>`))},H.customProgramCacheKey=()=>it+(H===c.ground?"g":"")+(H.userData.bulb?"b":"")+(H.userData.inn?"i":""),H);for(let H in c)c[H].shadowSide=Nn;let g={};c.bulb.userData.bulb=1;let l=(H,it)=>{let b=H+(it?"#":"");if(!g[b]){let B=c[H].clone();B.userData={...c[H].userData,inn:it},g[b]=R(B,"v")}return g[b]};if(r)for(let H in c)(!c[H].transparent||H==="ground")&&(c[H].lightMap=r,R(c[H],"l"));let x={ground:new en,first:new en,roof:new en,col:new en,furn:new en};for(let H in x)t.add(x[H]);let S=h.ch.geometries();for(let H in S){let[it,b]=H.split("|");if(!c[it]){console.error("mat",it);continue}let B=new ze(S[H],c[it]);B.castShadow=it!=="ground",B.receiveShadow=!0,B.name=H,x[b].add(B),it==="ground"&&(B.renderOrder=-1)}let y=o?new Uint8Array(o):null,w=0,A=(H,it)=>{let b=H.attributes.position.count,B,j;y&&w+b*6<=y.length?(B=y.slice(w,w+b*3),j=y.slice(w+b*3,w+b*6)):(B=new Uint8Array(b*3).fill(110),j=new Uint8Array(b*3).fill(110)),w+=b*6,it&&(B=new Uint8Array(b*3).fill(72),j=new Uint8Array(b*3).fill(72)),H.setAttribute("litD",new Le(B,3,!0)),H.setAttribute("litN",new Le(j,3,!0))},f={};for(let H of h.parts){let it=H.geo.index?H.geo:fn([H.geo]);A(it,c[H.mat].transparent);let b=H.mat+"|"+H.g;(f[b]=f[b]||[]).push(it)}let E=H=>{let it=fn(H);for(let b of["litD","litN"]){let B=new Uint8Array(it.attributes.position.count*3),j=0;for(let Q of H)B.set(Q.attributes[b].array,j),j+=Q.attributes[b].array.length;it.setAttribute(b,new Le(B,3,!0))}return it};for(let H in f){let[it,b]=H.split("|"),B=c[it].transparent,j=new ze(E(f[H]),l(it,b==="furn"));j.castShadow=!B,j.receiveShadow=!B,B&&(j.renderOrder=2),x[b].add(j)}let O=[],T=[];for(let H of h.doors){let it=new en;it.position.copy(H.hinge),it.rotation.y=H.ang;let b=ed(H.kind,H.w,H.h);for(let B in b){let j=fn(b[B]);A(j,c[B].transparent);let Q=new ze(j,l(B));Q.castShadow=!c[B].transparent,Q.receiveShadow=Q.castShadow,Q.userData.door=H,it.add(Q),T.push(Q)}x[H.g].add(it),H.obj=it,H.t=0,H.open=0,O.push(H),H.center=H.hinge.clone().add(new $(Math.cos(H.ang)*H.w*.5,1,-Math.sin(H.ang)*H.w*.5))}let m=H=>{if(H){for(let it of O)it.pair===H&&it.dir&&(it.open=it.open?0:1);for(let it of h.solids)it.door===H&&(it.off=!it.off)}},M=ol(t,t.environment);ol.grass(s.image);let C=new Nr(16777215,5),I=Vs?2048:4096;C.castShadow=!0,C.shadow.mapSize.set(I,I),Object.assign(C.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:1,far:70}),C.shadow.bias=-4e-4,C.shadow.normalBias=.018,C.shadow.radius=2,t.add(C,C.target),C.target.position.set(8,2,-8);let P=new Ur(16777215,r?0:1.6);t.add(P);let N="day",D=1,F=!0,U=(H,it)=>new $(Math.cos(it)*H[0],Math.sin(it),-Math.cos(it)*H[1]).normalize();function z(H){N=H;let it=Math.PI/180;document.querySelectorAll("[data-tod]").forEach(B=>B.setAttribute("aria-pressed",B.dataset.tod===H));let b={day:{d:U([-.973,.23],31*it),i:5.2,c:[1,.88,.7],day:1,lamp:.3,sky:[1,1,1],tint:[1,1,1],sp:1,env:1},sunset:{d:U([-.55,-.83],9*it),i:3.4,c:[1,.5,.2],day:.38,lamp:.6,sky:[.78,.5,.4],tint:[1.15,.85,.8],sp:.5,env:1},night:{d:U([.4,-.9],50*it),i:.05,c:[.5,.65,1],day:.008,lamp:1,sky:[.022,.032,.06],tint:[.6,.8,1.4],sp:.25,env:1}}[H];C.position.copy(C.target.position).addScaledVector(b.d,38),C.intensity=b.i,C.color.setRGB(...b.c),p.uDay.value=b.day,p.uLamp.value=b.lamp,p.uTint.value.setRGB(...b.tint),p.uSpec.value=b.sp,M.setLight({day:.8,sunset:.35,night:.02}[H]),_.material.color.setRGB(...b.sky),He.shadowMap.needsUpdate=!0;for(let B of["glass"])g[B]&&(g[B].envMapIntensity=b.sp*1.5);W()}let W=()=>{let H=F?0:(N==="night"?.25:1.1)*(N==="sunset"?.5:1);p.uAmb.value.setRGB(H,H*1.02,H*1.08)},X=1;try{X=+localStorage.getItem("inv")||1}catch{}let K="orbit",G=!1,Z={t:new $(6.5,3.4,-6),az:-.62,pol:1.34,r:27},q={p:new $(6.4,3.3,-7.8),yaw:0,pit:0,vz:0};Se("#b-inv").onclick=()=>{X=-X;try{localStorage.setItem("inv",X)}catch{}};let st=(H,it)=>Se(H).setAttribute("aria-pressed",it);function et(H){F=H,x.roof.visible=H,st("#b-roof",!H),He.shadowMap.needsUpdate=!0,W()}let dt=!1;function Bt(H){dt=H,x.first.visible=!H,x.furn.visible=!H,x.roof.visible=!H&&F;for(let it of x.ground.children)it.visible=!H||it.name.startsWith("ground");st("#b-col",H),He.shadowMap.needsUpdate=!0,H&&K!=="orbit"&&ut("orbit"),Ot()}let vt=!1,Ut=0,Gt={up:0,dn:0};function nt(H){vt=H,Ut=0,Gt.up=Gt.dn=0,st("#b-fly",H),Se("#b-fly").textContent=H?"\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650":"\u0637\u064A\u0631 \u0644\u0641\u0648\u0642",document.body.classList.toggle("fly",H)}function ut(H,it){nt(!!it),K=H,st("#b-out",H==="orbit"),st("#b-in",H==="walk"&&!vt),document.body.classList.toggle("walk",H==="walk"),H==="walk"&&(dt&&Bt(!1),F||et(!0)),Se("#tip").textContent=vt?Vs?"\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u062D\u0631\u0651\u0643\u0643\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u25B2 \u0648\u25BC \u0644\u0644\u0639\u0644\u0648. \u0627\u0643\u0628\u0633 \xAB\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650\xBB \u0644\u062A\u0646\u0632\u0644.":"\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD \u0644\u0644\u062D\u0631\u0643\u0629\u060C Q \u0648 Z \u0623\u0648 \u25B2\u25BC \u0644\u0644\u0639\u0644\u0648. \u0627\u0643\u0628\u0633 \xAB\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650\xBB \u0644\u062A\u0646\u0632\u0644.":H==="walk"?Vs?"\u062D\u0631\u0651\u0643 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0644\u062A\u0645\u0634\u064A\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D.":"\u0627\u0645\u0634\u0650 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0648\u0633 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D \u0623\u0648 \u064A\u0633\u0643\u0651\u0631.":"\u0627\u0633\u062D\u0628 \u0644\u062A\u0644\u0641\u0651 \u062D\u0648\u0644 \u0627\u0644\u0628\u064A\u062A\u060C \u0648\u0642\u0631\u0651\u0628 \u0628\u0627\u0644\u0639\u062C\u0644\u0629 \u0623\u0648 \u0628\u0623\u0635\u0628\u0639\u064A\u0646.",Ot()}let ct=(H,it,b,B)=>{let j=fe(H,it,b);q.p.copy(j);let Q=fe(B[0],B[1],b);q.yaw=Math.atan2(-(Q.x-j.x),-(Q.z-j.z)),q.pit=-.04,ut("walk")},gt=(H,it,b)=>ai([H,it,b]),bt=[["\u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642",()=>ct(-3,-9,0,[5,2])],["\u062A\u062D\u062A\u060C \u0639\u0646\u062F \u0627\u0644\u062F\u0631\u062C",()=>ct(...gt(5.6,2.05,"B"),0,gt(2,2.05,"B"))],["\u0627\u0644\u0645\u062F\u062E\u0644",()=>ct(...gt(5.5,.9,"B"),3.3,gt(9,1.2,"B"))],["\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",()=>ct(6.9,9.1,3.3,[6.2,5.9])],["\u0627\u0644\u0645\u0637\u0628\u062E",()=>ct(5.7,5.3,3.3,[3.6,.5])],["\u0627\u0644\u0645\u0648\u0646\u0629",()=>ct(1.8,4.6,3.3,[.6,6.4])],["\u0627\u0644\u0635\u0627\u0644\u0648\u0646",()=>ct(7.1,5.2,3.3,[11.5,2.2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",()=>ct(8.5,8,3.3,[12,7.6])],["\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",()=>ct(13.6,10.4,3.3,[14,2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",()=>ct(...gt(5.6,5.6,"B"),3.3,gt(2,4.2,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",()=>ct(...gt(5.4,7,"B"),3.3,gt(2.4,10.4,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",()=>ct(...gt(6.5,8.5,"B"),3.3,gt(7.3,11,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",()=>ct(...gt(9,7.1,"B"),3.3,gt(12,9.6,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",()=>ct(...gt(9.3,5.8,"B"),3.3,gt(10.6,5,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",()=>ct(4.3,6.6,3.3,[2.3,7.1])],["\u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0648\u0642",()=>ct(...gt(5,.8,"B"),6.65,gt(5.4,2.6,"B"))],["\u0627\u0644\u0633\u0637\u062D",()=>ct(5,7.4,6.65,[4,0])]];Se("#rooms").replaceChildren(...bt.map(([H,it])=>{let b=document.createElement("button");return b.textContent=H,b.onclick=()=>{it();let B=H==="\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"},b}));let ht=32;Se("#b-fly").onclick=()=>{if(vt){ut("walk"),q.pit=Math.max(q.pit,-.15);return}if(K==="orbit"){let B=e.position;q.p.set(B.x,Math.max(0,B.y-1.62),B.z),q.yaw=Math.atan2(-(Z.t.x-B.x),-(Z.t.z-B.z)),q.pit=-Math.min(.9,Math.atan2(B.y-Z.t.y,Math.hypot(Z.t.x-B.x,Z.t.z-B.z))),ut("walk",1);return}let H=q.p.x,it=-q.p.z,b=h.floors.some(B=>B.z>q.p.y+1.5&&Tt(H,it,B.p));ut("walk",1),b?(q.p.y=6.65+4,q.pit=-.55):Ut=5};for(let[H,it]of[["#b-up","up"],["#b-dn","dn"]]){let b=Se(H);b.addEventListener("pointerdown",B=>{B.preventDefault(),b.setPointerCapture(B.pointerId),Gt[it]=1,Ut=0});for(let B of["pointerup","pointercancel","lostpointercapture"])b.addEventListener(B,()=>Gt[it]=0);b.addEventListener("contextmenu",B=>B.preventDefault())}let ft=Se("#labels"),Pt=[];function Ot(){ft.replaceChildren(),Pt=[];let H=(it,b,B)=>{let j=document.createElement("div");j.className="lab "+(B||""),j.innerHTML=b,ft.append(j),Pt.push({p:it,d:j})};if(dt)for(let it of h.cols)H(fe(it.c[0],it.c[1],3.15),`<b>${it.n}</b>`,"s");else if(G)for(let it of Bi.rooms){let b=ai(it.at);H(fe(b[0],b[1],3.3+(K==="walk"?1.5:1)),`<b>${it.name}</b><span dir="ltr">${it.size}</span>`)}}let qt=new $;function V(H,it){for(let{p:b,d:B}of Pt){qt.copy(b).project(e);let j=K==="walk"&&(b.distanceTo(e.position)>6||Math.abs(b.y-e.position.y)>1.6);if(qt.z>1||j){B.style.display="none";continue}B.style.display="",B.style.transform=`translate(-50%,-50%) translate(${(qt.x+1)/2*H}px,${(1-qt.y)/2*it}px)`}}let Wt={};addEventListener("keydown",H=>{H.target.tagName!=="INPUT"&&(Wt[H.code]=1,H.code==="KeyE"&&L(),H.code.startsWith("Arrow")&&H.preventDefault())}),addEventListener("keyup",H=>Wt[H.code]=0),addEventListener("blur",()=>{for(let H in Wt)Wt[H]=0});let jt=new Map,ye=0,Et=0;i.addEventListener("pointerdown",H=>{i.setPointerCapture(H.pointerId),jt.set(H.pointerId,[H.clientX,H.clientY]),ye=0,Et=0}),i.addEventListener("pointermove",H=>{let it=jt.get(H.pointerId);if(!it)return;let b=H.clientX-it[0],B=H.clientY-it[1];if(ye+=Math.abs(b)+Math.abs(B),jt.set(H.pointerId,[H.clientX,H.clientY]),jt.size===2&&K==="orbit"){let[j,Q]=[...jt.values()],J=Math.hypot(j[0]-Q[0],j[1]-Q[1]);Et&&(Z.r=Math.max(7,Math.min(70,Z.r*Et/J))),Et=J;return}if(K==="orbit")Z.az+=b*.006*X,Z.pol=Math.max(.12,Math.min(1.5,Z.pol-B*.005));else{let j=Vs?.0052:.0036;q.yaw-=b*j*X,q.pit=Math.max(-1.3,Math.min(1.3,q.pit-B*j))}});let Ce=H=>{jt.delete(H.pointerId),Et=0,ye<7&&H.type==="pointerup"&&$t(H.clientX,H.clientY)};i.addEventListener("pointerup",Ce),i.addEventListener("pointercancel",Ce),i.addEventListener("wheel",H=>{H.preventDefault(),K==="orbit"&&(Z.r=Math.max(7,Math.min(70,Z.r*Math.exp(H.deltaY*.001))))},{passive:!1});let Yt=new Fr;function $t(H,it){let b=i.getBoundingClientRect();Yt.setFromCamera(new St((H-b.left)/b.width*2-1,1-(it-b.top)/b.height*2),e);let B=Yt.intersectObjects(T,!1)[0];B&&(K==="orbit"||B.distance<5)&&m(B.object.userData.door.pair)}let k=null,L=()=>k&&m(k.pair);Se("#b-door").onclick=L;let tt={x:0,y:0,id:null},pt=Se("#stick"),lt=Se("#stick i");pt.addEventListener("pointerdown",H=>{pt.setPointerCapture(H.pointerId),tt.id=H.pointerId,wt(H)});let wt=H=>{if(tt.id!==H.pointerId)return;let it=pt.getBoundingClientRect(),b=it.width/2,B=(H.clientX-it.left-b)/b,j=(H.clientY-it.top-b)/b,Q=Math.hypot(B,j);Q>1&&(B/=Q,j/=Q),tt.x=B,tt.y=j,lt.style.transform=`translate(${B*b*.55}px,${j*b*.55}px)`};pt.addEventListener("pointermove",wt);for(let H of["pointerup","pointercancel"])pt.addEventListener(H,()=>{tt.id=null,tt.x=tt.y=0,lt.style.transform=""});let Tt=(H,it,b)=>{let B=!1;for(let j=0,Q=b.length-1;j<b.length;Q=j++){let J=b[j],mt=b[Q];J[1]>it!=mt[1]>it&&H<(mt[0]-J[0])*(it-J[1])/(mt[1]-J[1])+J[0]&&(B=!B)}return B},at=Bi.frames.B,ot=Math.cos(at.deg*Math.PI/180),At=Math.sin(at.deg*Math.PI/180),kt=(H,it)=>{let b=H-at.o[0],B=it-at.o[1];return[ot*b+At*B,-At*b+ot*B]};function Y(H,it,b){let B=b>=-.5?0:-9,[j,Q]=kt(H,it);for(let J of h.ramps)if(Q>J.y[0]-.08&&Q<J.y[1]+.08&&j>J.x0-.02&&j<J.x1+.02){let mt=J.z0+(J.z1-J.z0)*(j-J.x0)/(J.x1-J.x0);mt<=b+.45&&mt>B&&(B=mt)}for(let J of h.floors)J.z<=b+.45&&J.z>B&&Tt(H,it,J.p)&&(B=J.z);return B}let rt=(H,it,b)=>h.floors.some(B=>B.z>b+.45&&B.z-.35<b+1.8&&Tt(H,it,B.p)),xt=.2;function yt(H){for(let it=0;it<3;it++)for(let b of h.solids){if(b.off||b.z1<H.y+.42||b.z0>H.y+1.65)continue;let B=b.a[0],j=b.a[1],Q=b.b[0]-B,J=b.b[1]-j,mt=H.x,Dt=-H.z,Mt=Math.max(0,Math.min(1,((mt-B)*Q+(Dt-j)*J)/(Q*Q+J*J||1))),Ct=mt-B-Q*Mt,Ht=Dt-j-J*Mt,Xt=Math.hypot(Ct,Ht),ie=b.r+xt;if(Xt<ie){let zt=ie-Xt;Xt<1e-5&&(Ct=-J,Ht=Q,Xt=Math.hypot(Ct,Ht)||1),H.x+=Ct/Xt*zt,H.z-=Ht/Xt*zt}}}let It=(H,it,b)=>{if(b>3.3-.4&&b<6.3){for(let B of Bi.rooms)if(B._p=B._p||B.poly.map(ai),Tt(H,it,B._p))return B}return null},Lt=(H,it)=>Se(H).onclick=it;Lt("#b-out",()=>ut("orbit")),Lt("#b-in",()=>ct(...gt(5.5,.9,"B"),3.3,gt(9,1.2,"B"))),Lt("#b-roof",()=>{K==="walk"&&ut("orbit"),et(!F),F||(Z.pol=Math.min(Z.pol,.62))}),Lt("#b-col",()=>Bt(!dt)),Lt("#b-meas",()=>{G=!G,st("#b-meas",G),G&&K==="orbit"&&F&&(et(!1),Z.pol=Math.min(Z.pol,.5)),Ot()}),document.querySelectorAll("[data-tod]").forEach(H=>H.onclick=()=>z(H.dataset.tod)),Se("#b-alld").onclick=()=>{let H=O.some(b=>b.open);new Set(O.filter(b=>b.pair&&b.dir&&(H?b.open:!b.open)).map(b=>b.pair)).forEach(m)};let Zt=()=>{let H=Se("#view").clientWidth,it=Se("#view").clientHeight;He.setSize(H,it),e.aspect=H/it,e.updateProjectionMatrix()};new ResizeObserver(Zt).observe(Se("#view")),Zt(),z("day"),ut("orbit");let _t=new rs(256,{type:An}),ee=new Li(.05,400,_t);t.add(ee);let Vt="",Nt=null;function ae(H,it){if(Vt=it,p.uRoom.value=0,!H||H.out)return;let b=H._b||(H._b=(()=>{let mt=H.poly[0].length>2||H.f==="B",Dt=mt?at.deg*Math.PI/180:0,Mt=H._p.map(([ue,Me])=>[Math.cos(Dt)*ue+Math.sin(Dt)*Me,-Math.sin(Dt)*ue+Math.cos(Dt)*Me]),Ct=Mt.map(ue=>ue[0]),Ht=Mt.map(ue=>ue[1]),Xt=Math.min(...Ct),ie=Math.max(...Ct),zt=Math.min(...Ht),ne=Math.max(...Ht),_e=(Xt+ie)/2,ve=(zt+ne)/2;return{a:Dt,hx:(ie-Xt)/2,hy:(ne-zt)/2,u:Math.cos(Dt)*_e-Math.sin(Dt)*ve,v:Math.sin(Dt)*_e+Math.cos(Dt)*ve,h:H.ceil||6.3}})()),B=3.3+1.35;ee.position.set(b.u,B,-b.v),p.uBpos.value.copy(ee.position),p.uBmin.value.set(-b.hx,3.3-B,-b.hy),p.uBmax.value.set(b.hx,b.h-B,b.hy);let j=Math.cos(b.a),Q=Math.sin(b.a);p.uBrot.value.set(j,0,-Q,0,1,0,Q,0,j),ee.update(He,t);let J=Nt;Nt=u.fromCubemap(_t.texture),p.roomMap.value=Nt.texture,J&&J.dispose(),p.uRoom.value=1}let Ee=null,$e=null,ki=!1,Gi=new Map,Rn=new ze(new ke(20,96,64).scale(-1,1,1),new Ai({toneMapped:!1,depthTest:!1,fog:!1}));Rn.rotation.y=-Math.PI/2,Rn.visible=!1,Rn.frustumCulled=!1,Rn.renderOrder=99,t.add(Rn),fetch("p360.json").then(H=>H.ok?H.json():[]).then(H=>H.forEach(it=>Gi.set(it[0],it[1]))).catch(()=>{});let xi=Se("#b-360"),Xs=H=>{for(let it in x)x[it].visible=H&&(it!=="roof"||F);_.visible=H,M.grp.visible=H,Rn.visible=!H,document.body.classList.toggle("pano",!H),xi.textContent=H?"\u0635\u0648\u0631\u0629 360":"\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0634\u064A"};xi.onclick=async()=>{if(Ee){Ee=null,Xs(!0),ut("walk");return}if(!(ki||!$e)){ki=!0,xi.textContent="\u0644\u062D\u0638\u0629...";try{let H=await Ws(Gi.get($e));H.colorSpace=Te,H.anisotropy=8,H.generateMipmaps=!1,H.minFilter=Ze,Rn.material.map?.dispose(),Rn.material.map=H,Rn.material.needsUpdate=!0,Ee=$e,Xs(!1),Se("#tip").textContent="\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u0628\u0631\u0645 \u062D\u0648\u0627\u0644\u064A\u0643. \u0627\u0643\u0628\u0633 \xAB\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0634\u064A\xBB \u0644\u062A\u0633\u0643\u0651\u0631 \u0627\u0644\u0635\u0648\u0631\u0629."}catch{xi.textContent="\u0645\u0627 \u0641\u062A\u062D\u062A\u060C \u062C\u0631\u0651\u0628 \u0643\u0645\u0627\u0646 \u0645\u0631\u0629"}ki=!1}};let Bn=null,Hi=()=>fetch("version.json?"+Date.now(),{cache:"no-store"}).then(H=>H.json()).then(H=>{Bn===null?Bn=H.v:H.v!==Bn&&(Se("#b-new").hidden=!1)}).catch(()=>{});Hi(),setInterval(Hi,45e3),document.addEventListener("visibilitychange",()=>document.hidden||Hi());let Jr=async()=>{Se("#b-ref").disabled=!0;try{sessionStorage.setItem("at",JSON.stringify({m:K,f:vt,p:q.p.toArray(),y:q.yaw,i:q.pit,o:[Z.az,Z.pol,Z.r],t:N}))}catch{}await Promise.race([Promise.all(["./","app.js","p360.json","vbake.bin","lm_day.webp","lm_lamp.webp"].map(H=>fetch(H,{cache:"reload"}).catch(()=>{}))),new Promise(H=>setTimeout(H,6e3))]),location.reload()};Se("#b-new").onclick=Se("#b-ref").onclick=Jr;try{let H=JSON.parse(sessionStorage.getItem("at"));sessionStorage.removeItem("at"),H&&([Z.az,Z.pol,Z.r]=H.o,H.t!==N&&z(H.t),H.m==="walk"&&(q.p.fromArray(H.p),q.yaw=H.y,q.pit=H.i,ut("walk",H.f)))}catch{}let qs=0,Vi=performance.now(),$r=1.62,as=1.35,vi=new $,li=Math.min(devicePixelRatio,2),os=0,Ys=0,ll=Math.min(devicePixelRatio,Vs?2.6:2);function Wi(H,it){let b=H-Vi,B=Math.max(0,Math.min(.05,b/1e3));if(Vi=H,!it&&b<250&&(os+=b,++Ys===50)){let J=os/50;os=Ys=0;let mt=J>24?Math.max(1.1,li*.85):J<18?Math.min(ll,li*1.1):li;Math.abs(mt-li)>.04&&(J>24&&(Wi.cap=li*.9),li=Math.min(mt,Wi.cap||9),He.setPixelRatio(li))}let j=!1;for(let J of O)if(Math.abs(J.t-J.open)>.001){J.t+=Math.sign(J.open-J.t)*Math.min(Math.abs(J.open-J.t),B*1.9);let mt=J.t*J.t*(3-2*J.t);J.kind==="fold"?J.obj.scale.x=1-.82*mt:J.obj.rotation.y=J.ang+J.dir*mt*1.62,j=!0}j&&(He.shadowMap.needsUpdate=!0);let Q;if(K==="orbit")vi.set(Math.sin(Z.az)*Math.sin(Z.pol),Math.cos(Z.pol),Math.cos(Z.az)*Math.sin(Z.pol)),e.position.copy(Z.t).addScaledVector(vi,Z.r*Math.max(1,1.15/e.aspect)),e.position.y<.6&&(e.position.y=.6),e.lookAt(Z.t),e.fov!==42&&(e.fov=42,e.updateProjectionMatrix()),Q=1.35,k=null;else{let J=innerHeight>innerWidth?78:66;e.fov!==J&&(e.fov=J,e.updateProjectionMatrix());let mt=(Wt.KeyD||Wt.ArrowRight?1:0)-(Wt.KeyA||Wt.ArrowLeft?1:0)+tt.x,Dt=(Wt.KeyW||Wt.ArrowUp?1:0)-(Wt.KeyS||Wt.ArrowDown?1:0)-tt.y,Mt=Math.hypot(mt,Dt);Mt>1&&(mt/=Mt,Dt/=Mt);let Ct=(vt?Wt.ShiftLeft?16:8:Wt.ShiftLeft?5.2:3.5)*B,Ht=Math.sin(q.yaw),Xt=Math.cos(q.yaw);Ee&&(mt=Dt=0);let ie=(mt*Xt-Dt*Ht)*Ct,zt=(-mt*Ht-Dt*Xt)*Ct,ne=vt?6:3;for(let Me=0;Me<ne;Me++){let Rt=q.p.x,Oe=q.p.z,pe=rt(Rt,-Oe,q.p.y);q.p.x+=ie/ne,q.p.z+=zt/ne,yt(q.p),!pe&&rt(q.p.x,-q.p.z,q.p.y)&&(q.p.x=Rt,q.p.z=Oe)}if(vt){let Me=(Gt.up||Wt.KeyQ?1:0)-(Gt.dn||Wt.KeyZ?1:0),Rt=q.p.y;if(Ut>0){let Ve=Math.min(Ut,B*5);Ut-=Ve,Rt+=Ve}q.vz+=(Me*6-q.vz)*Math.min(1,B*6),Rt=Math.min(ht,Rt+q.vz*B),Rt>q.p.y?rt(q.p.x,-q.p.z,Rt)&&(Rt=q.p.y,Ut=0,q.vz=0):Rt=Math.max(Rt,Y(q.p.x,-q.p.z,q.p.y)),q.p.y=Rt;let Oe=q.p.x-5,pe=q.p.z+8,On=Math.hypot(Oe,pe);On>75&&(q.p.x-=Oe*(1-75/On),q.p.z-=pe*(1-75/On))}else{let Me=Y(q.p.x,-q.p.z,q.p.y),Rt=Me-q.p.y;q.p.y+=Math.abs(Rt)<.5?Rt*Math.min(1,B*12):Math.sign(Rt)*Math.min(Math.abs(Rt),B*(Rt<-3?14:6))}vt||(qs+=Math.min(1,Mt)*B*11),e.position.set(q.p.x,q.p.y+$r+Math.sin(qs)*.012,q.p.z),e.rotation.set(q.pit,q.yaw,0,"YXZ"),Ee&&Rn.position.copy(e.position);let _e=It(q.p.x,-q.p.z,q.p.y),ve=(_e?_e.id:"")+N;ve!==Vt&&ae(_e,ve),Se("#where").textContent=vt?"\u0627\u0644\u0639\u0644\u0648 "+Math.round(q.p.y+1.6)+" \u0645":_e?_e.name:q.p.y>6.65-.5?"\u0627\u0644\u0633\u0637\u062D":"",Q=_e&&!_e.out?N==="day"?3.5:N==="sunset"?2.4:1.5:1.35,k=null;let ue=1.7;for(let Me of O)if(Me.pair){let Rt=Me.center.distanceTo(new $(q.p.x,q.p.y+1,q.p.z));Rt<ue&&(ue=Rt,k=Me)}Se("#b-door").hidden=!k,k&&(Se("#b-door").textContent=k.open?"\u0633\u0643\u0651\u0631 \u0627\u0644\u0628\u0627\u0628":"\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u0627\u0628")}if(K==="orbit"&&(Se("#b-door").hidden=!0,Vt&&(Vt="",p.uRoom.value=0)),!Ee&&!ki){let J=K==="walk"?It(q.p.x,-q.p.z,q.p.y):null;$e=J&&Gi.has(J.id)?J.id:null,xi.hidden=!$e}as+=(Q-as)*(it?1:Math.min(1,B*2.5)),He.toneMappingExposure=as,He.render(t,e),V(i.clientWidth,i.clientHeight)}await Xc("\u062E\u0644\u0635\u0646\u0627",100),window.__h={roomAt:It,slabAt:rt,go:ct,c:gt,setMode:ut,setRoof:et,setCols:Bt,setTime:z,toggle:m,doors:O,orb:Z,pl:q,tick:Wi,spots:bt,keys:Wt,house:h,renderer:He,scene:t,cam:e,ground:Y,collide:yt,ready:!0},ad.get("shot")?Wi(performance.now(),!0):He.setAnimationLoop(H=>Wi(H)),document.body.classList.add("ready")}p_().catch(i=>{console.error(i),Se("#lt").textContent="\u0645\u0627 \u0642\u062F\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D \u064A\u0641\u062A\u062D \u0627\u0644\u0640 3D. \u062C\u0631\u0651\u0628 Chrome \u0623\u0648 Safari \u0645\u062D\u062F\u0651\u062B. ("+(i&&i.message||i)+")"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
