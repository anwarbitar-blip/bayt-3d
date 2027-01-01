var Lh=0,Zl=1,Dh=2;var Ki=1,Nh=2,Us=3,Ni=0,un=1,Bn=2,Qi=0,Fs=1,Jl=2,$l=3,Kl=4,Uh=5;var ji=100,Fh=101,Bh=102,Oh=103,zh=104,kh=200,Gh=201,Hh=202,Vh=203,Ql=204,jl=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,Jh=211,$h=212,Kh=213,Qh=214,Ca=0,Ia=1,Pa=2,Es=3,La=4,Da=5,Na=6,Ua=7,tc=0,jh=1,tu=2,si=0,ec=1,nc=2,ic=3,sc=4,rc=5,Br=6,ac=7;var oc=300,xi=301,Ui=302,Fi=303,Or=304,En=1e3,Dn=1001,Fa=1002,Be=1003,ho=1004;var lc=1005;var Je=1006,eu=1007;var ts=1008;var mn=1009,cc=1010,hc=1011,Bs=1012,uo=1013,qn=1014,In=1015,Pn=1016,fo=1017,po=1018,es=1020,uc=35902,dc=35899,fc=1021,pc=1022,Yn=1023,jn=1026,ri=1027,mo=1028,go=1029,Bi=1030,_o=1031;var xo=1033,zr=33776,kr=33777,Gr=33778,Hr=33779,vo=35840,yo=35841,Mo=35842,bo=35843,So=36196,Eo=37492,wo=37496,To=37488,Ao=37489,Vr=37490,Ro=37491,Co=37808,Io=37809,Po=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Bo=37816,Oo=37817,zo=37818,ko=37819,Go=37820,Ho=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,Wr=36285,Zo=36286;var ir=2300,Ba=2301,Ta=2302,Bl=2303,Ol=2400,zl=2401,kl=2402;var nu=3200;var Jo=0,iu=1,On="",Te="srgb",sr="srgb-linear",rr="linear",ye="srgb";var Aa=7680;var su=519,ru=512,au=513,ou=514,mc=515,lu=516,cu=517,gc=518,_c=519,hu=35044;var xc="300 es",Nn=2e3,ws=2001;function ud(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(dd.Float16Array=Float16Array);function fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){let i=Ts("canvas");return i.style.display="block",i}var Jc={},As=null;function vc(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=du(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=du(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,Qt(...i))}function fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pu={[Ca]:Ca,[Pa]:Na,[La]:La,[Es]:Da,[Ia]:Ia,[Na]:Pa,[Ua]:Ua,[Da]:Es},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,Oa=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function pd(i,t){return(i%t+t)%t}function ul(i,t,e){return(1-e)*i+e*t}function $o(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],_=n[s+3],d=r[a+0],m=r[a+1],v=r[a+2],A=r[a+3];if(_!==A||c!==d||h!==m||u!==v){let g=c*d+h*m+u*v+_*A;g<0&&(d=-d,m=-m,v=-v,A=-A,g=-g);let l=1-o;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);l=Math.sin(l*x)/b,o=Math.sin(o*x)/b,c=c*l+d*o,h=h*l+m*o,u=u*l+v*o,_=_*l+A*o}else{c=c*l+d*o,h=h*l+m*o,u=u*l+v*o,_=_*l+A*o;let x=1/Math.sqrt(c*c+h*h+u*u+_*_);c*=x,h*=x,u*=x,_*=x}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],_=r[a],d=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+u*_+c*m-h*d,t[e+1]=c*v+u*d+h*_-o*m,t[e+2]=h*v+u*m+o*d-c*_,t[e+3]=u*v-o*_-c*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),_=o(r/2),d=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=d*u*_+h*m*v,this._y=h*m*_-d*u*v,this._z=h*u*v+d*m*_,this._w=h*u*_-d*m*v;break;case"YXZ":this._x=d*u*_+h*m*v,this._y=h*m*_-d*u*v,this._z=h*u*v-d*m*_,this._w=h*u*_+d*m*v;break;case"ZXY":this._x=d*u*_-h*m*v,this._y=h*m*_+d*u*v,this._z=h*u*v+d*m*_,this._w=h*u*_-d*m*v;break;case"ZYX":this._x=d*u*_-h*m*v,this._y=h*m*_+d*u*v,this._z=h*u*v-d*m*_,this._w=h*u*_+d*m*v;break;case"YZX":this._x=d*u*_+h*m*v,this._y=h*m*_+d*u*v,this._z=h*u*v-d*m*_,this._w=h*u*_-d*m*v;break;case"XZY":this._x=d*u*_-h*m*v,this._y=h*m*_-d*u*v,this._z=h*u*v+d*m*_,this._w=h*u*_+d*m*v;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],_=e[10],d=n+o+_;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>_){let m=2*Math.sqrt(1+n-o-_);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>_){let m=2*Math.sqrt(1+o-n-_);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+_-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($c.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),_=2*(r*n-a*e);return this.x=e+c*h+a*_-o*u,this.y=n+c*u+o*h-r*_,this.z=s+c*_+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new J,$c=new en,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],_=n[7],d=n[2],m=n[5],v=n[8],A=s[0],g=s[3],l=s[6],x=s[1],b=s[4],M=s[7],E=s[2],T=s[5],f=s[8];return r[0]=a*A+o*x+c*E,r[3]=a*g+o*b+c*T,r[6]=a*l+o*M+c*f,r[1]=h*A+u*x+_*E,r[4]=h*g+u*b+_*T,r[7]=h*l+u*M+_*f,r[2]=d*A+m*x+v*E,r[5]=d*g+m*b+v*T,r[8]=d*l+m*M+v*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],_=u*a-o*h,d=o*c-u*r,m=h*r-a*c,v=e*_+n*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/v;return t[0]=_*A,t[1]=(s*h-u*n)*A,t[2]=(o*n-s*a)*A,t[3]=d*A,t[4]=(u*e-s*c)*A,t[5]=(s*r-o*e)*A,t[6]=m*A,t[7]=(n*c-h*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fl=new jt,Kc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var me=_d();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=Ts("canvas")),ls.width=t.width,ls.height=t.height;let s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xd=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var vd=0,ml=new J,nn=class i extends ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Je,a=ts,o=Yn,c=mn,h=i.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Os(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=oc;nn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],_=c[8],d=c[1],m=c[5],v=c[9],A=c[2],g=c[6],l=c[10];if(Math.abs(u-d)<.01&&Math.abs(_-A)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(_+A)<.1&&Math.abs(v+g)<.1&&Math.abs(h+m+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,M=(m+1)/2,E=(l+1)/2,T=(u+d)/4,f=(_+A)/4,S=(v+g)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=f/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-v)*(g-v)+(_-A)*(_-A)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(_-A)/x,this.z=(d-u)/x,this.w=Math.acos((h+m+l-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,u,_,d,m,v,A,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,_,d,m,v,A,g)}set(t,e,n,s,r,a,o,c,h,u,_,d,m,v,A,g){let l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=s,l[1]=r,l[5]=a,l[9]=o,l[13]=c,l[2]=h,l[6]=u,l[10]=_,l[14]=d,l[3]=m,l[7]=v,l[11]=A,l[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*_,v=o*u,A=o*_;e[0]=c*u,e[4]=-c*_,e[8]=h,e[1]=m+v*h,e[5]=d-A*h,e[9]=-o*c,e[2]=A-d*h,e[6]=v+m*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,m=c*_,v=h*u,A=h*_;e[0]=d+A*o,e[4]=v*o-m,e[8]=a*h,e[1]=a*_,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=A+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,m=c*_,v=h*u,A=h*_;e[0]=d-A*o,e[4]=-a*_,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=A-d*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,m=a*_,v=o*u,A=o*_;e[0]=c*u,e[4]=v*h-m,e[8]=d*h+A,e[1]=c*_,e[5]=A*h+d,e[9]=m*h-v,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*h,v=o*c,A=o*h;e[0]=c*u,e[4]=A-d*_,e[8]=v*_+m,e[1]=_,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*_+v,e[10]=d-A*_}else if(t.order==="XZY"){let d=a*c,m=a*h,v=o*c,A=o*h;e[0]=c*u,e[4]=-_,e[8]=h*u,e[1]=d*_+A,e[5]=a*u,e[9]=m*_-v,e[2]=v*_-m,e[6]=o*u,e[10]=A*_+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yd,t,Md)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),bi.crossVectors(n,Mn),bi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),bi.crossVectors(n,Mn)),bi.normalize(),Qr.crossVectors(Mn,bi),s[0]=bi.x,s[4]=Qr.x,s[8]=Mn.x,s[1]=bi.y,s[5]=Qr.y,s[9]=Mn.y,s[2]=bi.z,s[6]=Qr.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],_=n[5],d=n[9],m=n[13],v=n[2],A=n[6],g=n[10],l=n[14],x=n[3],b=n[7],M=n[11],E=n[15],T=s[0],f=s[4],S=s[8],z=s[12],w=s[1],p=s[5],y=s[9],R=s[13],P=s[2],C=s[6],L=s[10],D=s[14],B=s[3],U=s[7],O=s[11],H=s[15];return r[0]=a*T+o*w+c*P+h*B,r[4]=a*f+o*p+c*C+h*U,r[8]=a*S+o*y+c*L+h*O,r[12]=a*z+o*R+c*D+h*H,r[1]=u*T+_*w+d*P+m*B,r[5]=u*f+_*p+d*C+m*U,r[9]=u*S+_*y+d*L+m*O,r[13]=u*z+_*R+d*D+m*H,r[2]=v*T+A*w+g*P+l*B,r[6]=v*f+A*p+g*C+l*U,r[10]=v*S+A*y+g*L+l*O,r[14]=v*z+A*R+g*D+l*H,r[3]=x*T+b*w+M*P+E*B,r[7]=x*f+b*p+M*C+E*U,r[11]=x*S+b*y+M*L+E*O,r[15]=x*z+b*R+M*D+E*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],_=t[6],d=t[10],m=t[14],v=t[3],A=t[7],g=t[11],l=t[15],x=c*m-h*d,b=o*m-h*_,M=o*d-c*_,E=a*m-h*u,T=a*d-c*u,f=a*_-o*u;return e*(A*x-g*b+l*M)-n*(v*x-g*E+l*T)+s*(v*b-A*E+l*f)-r*(v*M-A*T+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],_=t[9],d=t[10],m=t[11],v=t[12],A=t[13],g=t[14],l=t[15],x=e*o-n*a,b=e*c-s*a,M=e*h-r*a,E=n*c-s*o,T=n*h-r*o,f=s*h-r*c,S=u*A-_*v,z=u*g-d*v,w=u*l-m*v,p=_*g-d*A,y=_*l-m*A,R=d*l-m*g,P=x*R-b*y+M*p+E*w-T*z+f*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return t[0]=(o*R-c*y+h*p)*C,t[1]=(s*y-n*R-r*p)*C,t[2]=(A*f-g*T+l*E)*C,t[3]=(d*T-_*f-m*E)*C,t[4]=(c*w-a*R-h*z)*C,t[5]=(e*R-s*w+r*z)*C,t[6]=(g*M-v*f-l*b)*C,t[7]=(u*f-d*M+m*b)*C,t[8]=(a*y-o*w+h*S)*C,t[9]=(n*w-e*y-r*S)*C,t[10]=(v*T-A*M+l*x)*C,t[11]=(_*M-u*T-m*x)*C,t[12]=(o*z-a*p-c*S)*C,t[13]=(e*p-n*z+s*S)*C,t[14]=(A*b-v*E-g*x)*C,t[15]=(u*E-_*b+d*x)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,_=o+o,d=r*h,m=r*u,v=r*_,A=a*u,g=a*_,l=o*_,x=c*h,b=c*u,M=c*_,E=n.x,T=n.y,f=n.z;return s[0]=(1-(A+l))*E,s[1]=(m+M)*E,s[2]=(v-b)*E,s[3]=0,s[4]=(m-M)*T,s[5]=(1-(d+l))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(v+b)*f,s[9]=(g-x)*f,s[10]=(1-(d+A))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let h=1/a,u=1/o,_=1/c;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=_,Gn.elements[9]*=_,Gn.elements[10]*=_,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Nn,c=!1){let h=this.elements,u=2*r/(e-t),_=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),v,A;if(c)v=r/(a-r),A=a*r/(a-r);else if(o===Nn)v=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===ws)v=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=_,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=A,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,c=!1){let h=this.elements,u=2/(e-t),_=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),v,A;if(c)v=1/(a-r),A=a/(a-r);else if(o===Nn)v=-2/(a-r),A=-(a+r)/(a-r);else if(o===ws)v=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=_,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=v,h[14]=A,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cs=new J,Gn=new ge,yd=new J(0,0,0),Md=new J(1,1,1),bi=new J,Qr=new J,Mn=new J,jc=new ge,th=new en,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],_=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-_,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,eh=new J,hs=new en,ui=new ge,jr=new J,Zs=new J,Sd=new J,Ed=new en,nh=new J(1,0,0),ih=new J(0,1,0),sh=new J(0,0,1),rh={type:"added"},wd={type:"removed"},us={type:"childadded",child:null},gl={type:"childremoved",child:null},_l=!0,xl=!0,An=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Tn,n=new en,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Zs,jr,this.up):ui.lookAt(jr,Zs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ui),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),us.child=t,this.dispatchEvent(us),us.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wd),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let _=c[h];r(t.shapes,_)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),_=a(t.shapes),d=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),_.length>0&&(n.shapes=_),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=t}};An.DEFAULT_UP=new J(0,1,0);var tn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),l=this._getHandJoint(h,A);g!==null&&(l.matrix.fromArray(g.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=g.radius),l.visible=g!==null}let u=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],d=u.position.distanceTo(_.position),m=.02,v=.005;h.inputState.pinching&&d>m+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=pd(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vl(a,r,t+1/3),this.g=vl(a,r,t),this.b=vl(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return me.workingToColorSpace(je.copy(this),t),Math.round(ue(je.r*255,0,255))*65536+Math.round(ue(je.g*255,0,255))*256+Math.round(ue(je.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let _=a-o;switch(h=u<=.5?_/(a+o):_/(2-a-o),a){case n:c=(s-r)/_+(s<r?6:0);break;case s:c=(r-n)/_+2;break;case r:c=(n-s)/_+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Te){me.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Wi),Hn.s===0&&(Hn.h=Wi.h),Wi.s===0&&(Wi.h=Hn.h);let n=ul(Hn.h,Wi.h,e),s=ul(Hn.s,Wi.s,e),r=ul(Hn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new ie;ie.NAMES=mu;var or=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new J,di=new J,yl=new J,fi=new J,ds=new J,fs=new J,ah=new J,Ml=new J,bl=new J,Sl=new J,El=new Ae,wl=new Ae,Tl=new Ae,lr=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),di.subVectors(n,e),yl.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(di),c=Vn.dot(yl),h=di.dot(di),u=di.dot(yl),_=a*h-o*o;if(_===0)return r.set(0,0,0),null;let d=1/_,m=(h*c-o*u)*d,v=(a*u-o*c)*d;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return El.setScalar(0),wl.setScalar(0),Tl.setScalar(0),El.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),di.subVectors(t,e),Vn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),Ml.subVectors(t,n);let c=ds.dot(Ml),h=fs.dot(Ml);if(c<=0&&h<=0)return e.copy(n);bl.subVectors(t,s);let u=ds.dot(bl),_=fs.dot(bl);if(u>=0&&_<=u)return e.copy(s);let d=c*_-u*h;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(ds,a);Sl.subVectors(t,r);let m=ds.dot(Sl),v=fs.dot(Sl);if(v>=0&&m<=v)return e.copy(r);let A=m*h-c*v;if(A<=0&&h>=0&&v<=0)return o=h/(h-v),e.copy(n).addScaledVector(fs,o);let g=u*v-m*_;if(g<=0&&_-u>=0&&m-v>=0)return ah.subVectors(r,s),o=(_-u)/(_-u+(m-v)),e.copy(s).addScaledVector(ah,o);let l=1/(g+A+d);return a=A*l,o=d*l,e.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ei=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),ea.subVectors(this.max,Js),ps.subVectors(t.a,Js),ms.subVectors(t.b,Js),gs.subVectors(t.c,Js),!Al(Ad,ps,ms,gs,ea)))return!1;Si.subVectors(ms,ps),Ei.subVectors(gs,ms),Xi.subVectors(ps,gs);let e=[0,-Si.z,Si.y,0,-Ei.z,Ei.y,0,-Xi.z,Xi.y,Si.z,0,-Si.x,Ei.z,0,-Ei.x,Xi.z,0,-Xi.x,-Si.y,Si.x,0,-Ei.y,Ei.x,0,-Xi.y,Xi.x,0];return Al(e,ps,ms,gs,ea)?(na.crossVectors(Si,Ei),e=[na.x,na.y,na.z],Al(e,ps,ms,gs,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new J,new J,new J,new J,new J,new J,new J,new J],Wn=new J,ta=new ei,ps=new J,ms=new J,gs=new J,Si=new J,Ei=new J,Xi=new J,Js=new J,ea=new J,na=new J,qi=new J,Ad=[1,0,0,0,1,0,0,0,1];function Al(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),h=e.dot(qi),u=n.dot(qi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var He=new J,ia=new wt,Rd=0,Pe=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gd(t,this.array)}};var cr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=new ei,$s=new J,Rl=new J,Ti=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Rl)),this.expandByPoint($s.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Id=0,Ln=new ge,Cl=new An,_s=new J,bn=new ei,Ks=new ei,$n=new J,sa=new J,ra=new J,Ve=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Cl.lookAt(t),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,bn.min),ra.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(sa.addVectors(bn.min,Ks.min),ra.addVectors(bn.max,Ks.max),bn.expandByPoint(sa),bn.expandByPoint(ra)):(bn.expandByPoint(Ks.min),bn.expandByPoint(Ks.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)$n.fromBufferAttribute(o,h),c&&(_s.fromBufferAttribute(t,h),$n.add(_s)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new J,c[z]=new J;let u=new J,_=new J,d=new J,m=new wt,v=new wt,A=new wt,g=new J,l=new J;function x(z,w,p){h[z]=h[w]=h[p]=1,u.fromBufferAttribute(n,z),_.fromBufferAttribute(n,w),d.fromBufferAttribute(n,p),m.fromBufferAttribute(r,z),v.fromBufferAttribute(r,w),A.fromBufferAttribute(r,p),_.sub(u),d.sub(u),v.sub(m),A.sub(m);let y=1/(v.x*A.y-A.x*v.y);isFinite(y)&&(g.copy(_).multiplyScalar(A.y).addScaledVector(d,-v.y).multiplyScalar(y),l.copy(d).multiplyScalar(v.x).addScaledVector(_,-A.x).multiplyScalar(y),o[z].add(g),o[w].add(g),o[p].add(g),c[z].add(l),c[w].add(l),c[p].add(l))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let z=0,w=b.length;z<w;++z){let p=b[z],y=p.start,R=p.count;for(let P=y,C=Math.min(t.count,y+R);P<C;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new J,E=new J,T=new J,f=new J;function S(z){T.fromBufferAttribute(s,z),f.copy(T);let w=o[z];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),E.crossVectors(f,w);let y=E.dot(c[z])<0?-1:1;a.setXYZW(z,M.x,M.y,M.z,y)}for(let z=0,w=n.count;z<w;++z)h[z]&&S(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new J,r=new J,a=new J,o=new J,c=new J,h=new J,u=new J,_=new J;if(t)for(let d=0,m=t.count;d<m;d+=3){let v=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),u.subVectors(a,r),_.subVectors(s,r),u.cross(_),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,g),o.add(u),c.add(u),h.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),_.subVectors(s,r),u.cross(_),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,_=o.normalized,d=new h.constructor(c.length*u),m=0,v=0;for(let A=0,g=c.length;A<g;A++){o.isInterleavedBufferAttribute?m=c[A]*o.data.stride+o.offset:m=c[A]*u;for(let l=0;l<u;l++)d[v++]=h[m++]}return new Pe(d,u,_)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,_=h.length;u<_;u++){let d=h[u],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let _=0,d=h.length;_<d;_++){let m=h[_];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],_=r[h];for(let d=0,m=_.length;d<m;d++)u.push(_[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let _=a[h];this.addGroup(_.start,_.count,_.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Il=new J,Pd=new J,Ld=new jt,Xn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Il.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(Il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dd=0,Ai=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Fs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=jl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mi=new J,Pl=new J,aa=new J,oa=new J,ur=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(Pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),c=-oa.dot(aa),h=oa.lengthSq(),u=Math.abs(1-a*a),_,d,m,v;if(u>0)if(_=a*c-o,d=a*o-c,v=r*u,_>=0)if(d>=-v)if(d<=v){let A=1/u;_*=A,d*=A,m=_*(_+a*d+2*o)+d*(a*_+d+2*c)+h}else d=r,_=Math.max(0,-(a*d+o)),m=-_*_+d*(d+2*c)+h;else d=-r,_=Math.max(0,-(a*d+o)),m=-_*_+d*(d+2*c)+h;else d<=-v?(_=Math.max(0,-(-a*r+o)),d=_>0?-r:Math.min(Math.max(-r,-c),r),m=-_*_+d*(d+2*c)+h):d<=v?(_=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+h):(_=Math.max(0,-(a*r+o)),d=_>0?r:Math.min(Math.max(-r,-c),r),m=-_*_+d*(d+2*c)+h);else d=a>0?-r:r,_=Math.max(0,-(a*d+o)),m=-_*_+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Pl).addScaledVector(aa,d),m}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,_=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(t.min.z-d.z)*_,c=(t.max.z-d.z)*_):(o=(t.max.z-d.z)*_,c=(t.min.z-d.z)*_),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,u=o.z,_=t.x-a.x,d=t.y-a.y,m=t.z-a.z,v=e.x-a.x,A=e.y-a.y,g=e.z-a.z,l=n.x-a.x,x=n.y-a.y,b=n.z-a.z,M=Math.abs(c),E=Math.abs(h),T=Math.abs(u),f,S,z,w,p,y,R,P,C,L,D,B;if(M>=E&&M>=T?(z=c,y=_,C=v,B=l,c>=0?(f=h,S=u,w=d,p=m,R=A,P=g,L=x,D=b):(f=u,S=h,w=m,p=d,R=g,P=A,L=b,D=x)):E>=T?(z=h,y=d,C=A,B=x,h>=0?(f=u,S=c,w=m,p=_,R=g,P=v,L=b,D=l):(f=c,S=u,w=_,p=m,R=v,P=g,L=l,D=b)):(z=u,y=m,C=g,B=b,u>=0?(f=c,S=h,w=_,p=d,R=v,P=A,L=l,D=x):(f=h,S=c,w=d,p=_,R=A,P=v,L=x,D=l)),z===0)return null;let U=f/z,O=S/z,H=1/z,V=w-U*y,Q=p-O*y,G=R-U*C,K=P-O*C,j=L-U*B,at=D-O*B,et=j*K-at*G,tt=V*at-Q*j,Ut=G*Q-K*V;if(s){if(et<0||tt<0||Ut<0)return null}else if((et<0||tt<0||Ut<0)&&(et>0||tt>0||Ut>0))return null;let Ct=et+tt+Ut;if(Ct===0)return null;let Bt=H*(et*y+tt*C+Ut*B);return(Ct>0?Bt<0:Bt>0)?null:this.at(Bt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oh=new ge,Yi=new ur,la=new Ti,lh=new J,ca=new J,ha=new J,ua=new J,ch=new J,hh=new J,uh=new J,da=new wt,fa=new wt,pa=new wt,Ll=new Ae,ma=new Ae,dh=new J,ga=new J,Ge=class extends An{constructor(t=new Ve,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){ma.setScalar(0);for(let h=0,u=a.length;h<u;h++){let _=c[h];_!==0&&(Ll.fromBufferAttribute(a[h],e),o?ma.addScaledVector(Ll,_):ma.addScaledVector(Ll.sub(n),_))}n.add(ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(la.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(la,lh)===null||Yi.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,_=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,A=d.length;v<A;v++){let g=d[v],l=a[g.materialIndex],x=Math.max(g.start,m.start),b=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let M=x,E=b;M<E;M+=3){let T=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);s=_a(this,l,t,n,h,u,_,T,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),A=Math.min(o.count,m.start+m.count);for(let g=v,l=A;g<l;g+=3){let x=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=_a(this,a,t,n,h,u,_,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,A=d.length;v<A;v++){let g=d[v],l=a[g.materialIndex],x=Math.max(g.start,m.start),b=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=x,E=b;M<E;M+=3){let T=M,f=M+1,S=M+2;s=_a(this,l,t,n,h,u,_,T,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),A=Math.min(c.count,m.start+m.count);for(let g=v,l=A;g<l;g+=3){let x=g,b=g+1,M=g+2;s=_a(this,a,t,n,h,u,_,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Nd(i,t,e,n,s,r,a,o){let c;if(t.side===un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ni,o),c===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ga);return h<e.near||h>e.far?null:{distance:h,point:ga.clone(),object:i}}function _a(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,ca),i.getVertexAttribute("position",c,ha),i.getVertexAttribute("position",h,ua);let u=Nd(i,t,e,n,ca,ha,ua,dh);if(u){let _=new J;lr.getBarycoord(dh,ca,ha,ua,_),s&&(i.getVertexAttribute("uv",o,da),i.getVertexAttribute("uv",c,fa),i.getVertexAttribute("uv",h,pa),u.uv=new wt().addScaledVector(da,_.x).addScaledVector(fa,_.y).addScaledVector(pa,_.z)),r&&(i.getVertexAttribute("uv1",o,da),i.getVertexAttribute("uv1",c,fa),i.getVertexAttribute("uv1",h,pa),u.uv1=new wt().addScaledVector(da,_.x).addScaledVector(fa,_.y).addScaledVector(pa,_.z)),a&&(i.getVertexAttribute("normal",o,ch),i.getVertexAttribute("normal",c,hh),i.getVertexAttribute("normal",h,uh),u.normal=new J().addScaledVector(ch,_.x).addScaledVector(hh,_.y).addScaledVector(uh,_.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new J,materialIndex:0};lr.getNormal(ca,ha,ua,d.normal),u.face=d,u.barycoord=_}return u}var dr=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Be,u=Be,_,d){super(null,a,o,c,h,u,s,r,_,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new ge,fh=new ge,xa=[],ph=new ei,Ud=new ge,Qs=new Ge,js=new Ti,pr=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ud)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ph.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),js.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),fh.multiplyMatrices(n,xs),Qs.matrixWorld=fh,Qs.raycast(t,xa);for(let a=0,o=xa.length;a<o;a++){let c=xa[a];c.instanceId=r,c.object=this,e.push(c)}xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,mo,In));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new Ti,Fd=new wt(.5,.5),va=new J,Ci=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],u=r[4],_=r[5],d=r[6],m=r[7],v=r[8],A=r[9],g=r[10],l=r[11],x=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(h-a,m-u,l-v,E-x).normalize(),s[1].setComponents(h+a,m+u,l+v,E+x).normalize(),s[2].setComponents(h+o,m+_,l+A,E+b).normalize(),s[3].setComponents(h-o,m-_,l-A,E-b).normalize(),n)s[4].setComponents(c,d,g,M).normalize(),s[5].setComponents(h-c,m-d,l-g,E-M).normalize();else if(s[4].setComponents(h-c,m-d,l-g,E-M).normalize(),e===Nn)s[5].setComponents(h+c,m+d,l+g,E+M).normalize();else if(e===ws)s[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Fd.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mh=new ge,Ha=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mr=class extends nn{constructor(t=[],e=xi,n,s,r,a,o,c,h,u){super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends nn{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends nn{constructor(t,e,n=qn,s,r,a,o=Be,c=Be,h,u=jn,_=1){if(u!==jn&&u!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:_};super(d,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends _i{constructor(t,e=qn,n=xi,s,r,a=Be,o=Be,c,h=jn){let u={width:t,height:t,depth:1},_=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sn=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],_=[],d=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(_,2));function v(A,g,l,x,b,M,E,T,f,S,z){let w=M/f,p=E/S,y=M/2,R=E/2,P=T/2,C=f+1,L=S+1,D=0,B=0,U=new J;for(let O=0;O<L;O++){let H=O*p-R;for(let V=0;V<C;V++){let Q=V*w-y;U[A]=Q*x,U[g]=H*b,U[l]=P,h.push(U.x,U.y,U.z),U[A]=0,U[g]=0,U[l]=T>0?1:-1,u.push(U.x,U.y,U.z),_.push(V/f),_.push(1-O/S),D+=1}}for(let O=0;O<S;O++)for(let H=0;H<f;H++){let V=d+H+C*O,Q=d+H+C*(O+1),G=d+(H+1)+C*(O+1),K=d+(H+1)+C*O;c.push(V,Q,K),c.push(Q,G,K),B+=6}o.addGroup(m,B,z),m+=B,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $e=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],_=[],d=[],m=[],v=0,A=[],g=n/2,l=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(m,2));function x(){let M=new J,E=new J,T=0,f=(e-t)/n;for(let S=0;S<=r;S++){let z=[],w=S/r,p=w*(e-t)+t;for(let y=0;y<=s;y++){let R=y/s,P=R*c+o,C=Math.sin(P),L=Math.cos(P);E.x=p*C,E.y=-w*n+g,E.z=p*L,_.push(E.x,E.y,E.z),M.set(C,f,L).normalize(),d.push(M.x,M.y,M.z),m.push(R,1-w),z.push(v++)}A.push(z)}for(let S=0;S<s;S++)for(let z=0;z<r;z++){let w=A[z][S],p=A[z+1][S],y=A[z+1][S+1],R=A[z][S+1];(t>0||z!==0)&&(u.push(w,p,R),T+=3),(e>0||z!==r-1)&&(u.push(p,y,R),T+=3)}h.addGroup(l,T,0),l+=T}function b(M){let E=v,T=new wt,f=new J,S=0,z=M===!0?t:e,w=M===!0?1:-1;for(let y=1;y<=s;y++)_.push(0,g*w,0),d.push(0,w,0),m.push(.5,.5),v++;let p=v;for(let y=0;y<=s;y++){let P=y/s*c+o,C=Math.cos(P),L=Math.sin(P);f.x=z*L,f.y=g*w,f.z=z*C,_.push(f.x,f.y,f.z),d.push(0,w,0),T.x=C*.5+.5,T.y=L*.5*w+.5,m.push(T.x,T.y),v++}for(let y=0;y<s;y++){let R=E+y,P=p+y;M===!0?u.push(P,P+1,R):u.push(P+1,P,R),S+=3}h.addGroup(l,S,M===!0?1:2),l+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Va=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new J,M=new J,E=new J;for(let T=0;T<e.length;T+=3)m(e[T+0],b),m(e[T+1],M),m(e[T+2],E),c(b,M,E,x)}function c(x,b,M,E){let T=E+1,f=[];for(let S=0;S<=T;S++){f[S]=[];let z=x.clone().lerp(M,S/T),w=b.clone().lerp(M,S/T),p=T-S;for(let y=0;y<=p;y++)y===0&&S===T?f[S][y]=z:f[S][y]=z.clone().lerp(w,y/p)}for(let S=0;S<T;S++)for(let z=0;z<2*(T-S)-1;z++){let w=Math.floor(z/2);z%2===0?(d(f[S][w+1]),d(f[S+1][w]),d(f[S][w])):(d(f[S][w+1]),d(f[S+1][w+1]),d(f[S+1][w]))}}function h(x){let b=new J;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let x=new J;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=g(x)/2/Math.PI+.5,E=l(x)/Math.PI+.5;a.push(M,1-E)}v(),_()}function _(){for(let x=0;x<a.length;x+=6){let b=a[x+0],M=a[x+2],E=a[x+4],T=Math.max(b,M,E),f=Math.min(b,M,E);T>.9&&f<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function m(x,b){let M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function v(){let x=new J,b=new J,M=new J,E=new J,T=new wt,f=new wt,S=new wt;for(let z=0,w=0;z<r.length;z+=9,w+=6){x.set(r[z+0],r[z+1],r[z+2]),b.set(r[z+3],r[z+4],r[z+5]),M.set(r[z+6],r[z+7],r[z+8]),T.set(a[w+0],a[w+1]),f.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),E.copy(x).add(b).add(M).divideScalar(3);let p=g(E);A(T,w+0,x,p),A(f,w+2,b,p),A(S,w+4,M,p)}}function A(x,b,M,E){E<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function l(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new wt:new J);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],o=new J,c=new ge;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new J)}r[0]=new J,a[0]=new J;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),_=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),_<=h&&(h=_,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ue(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ue(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),_=Math.sin(this.aRotation),d=c-this.aX,m=h-this.aY;c=d*u-m*_+this.aX,h=d*_+m*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Ps{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,_){let d=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+_)+(c-o)/_;d*=u,m*=u,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var gh=new J,_h=new J,Dl=new Mc,Nl=new Mc,Ul=new Mc,Ji=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(_h.subVectors(s[0],s[1]).add(s[0]),h=_h);let _=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(_),m),A=Math.pow(_.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);A<1e-4&&(A=1),v<1e-4&&(v=A),g<1e-4&&(g=A),Dl.initNonuniformCatmullRom(h.x,_.x,d.x,u.x,v,A,g),Nl.initNonuniformCatmullRom(h.y,_.y,d.y,u.y,v,A,g),Ul.initNonuniformCatmullRom(h.z,_.z,d.z,u.z,v,A,g)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(h.x,_.x,d.x,u.x,this.tension),Nl.initCatmullRom(h.y,_.y,d.y,u.y,this.tension),Ul.initCatmullRom(h.z,_.z,d.z,u.z,this.tension));return n.set(Dl.calc(c),Nl.calc(c),Ul.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Bd(i,t){let e=1-i;return e*e*t}function Od(i,t){return 2*(1-i)*i*t}function zd(i,t){return i*i*t}function er(i,t,e,n){return Bd(i,t)+Od(i,e)+zd(i,n)}function kd(i,t){let e=1-i;return e*e*e*t}function Gd(i,t){let e=1-i;return 3*e*e*i*t}function Hd(i,t){return 3*(1-i)*i*i*t}function Vd(i,t){return i*i*i*t}function nr(i,t,e,n,s){return kd(i,t)+Gd(i,e)+Hd(i,n)+Vd(i,s)}var xr=class extends Rn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Rn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y),nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends Rn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Rn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends Rn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Rn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y),er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],_=s[a>s.length-3?s.length-1:a+2];return n.set(xh(o,c.x,h.x,u.x,_.x),xh(o,c.y,h.y,u.y,_.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Ya=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Ji,CubicBezierCurve:xr,CubicBezierCurve3:Xa,EllipseCurve:Ps,LineCurve:vr,LineCurve3:qa,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Mr,SplineCurve:br}),Za=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ya[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ya[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sr=class extends Za{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vr(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new xr(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Ps(t,e,n,s,r,a,o,c);if(this.curves.length>0){let _=h.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hn=class extends Sr{constructor(t){super(t),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sr().fromJSON(s))}return this}};function Wd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=Jd(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let u=o,_=c;for(let d=e;d<s;d+=e){let m=i[d],v=i[d+1];m<o&&(o=m),v<c&&(c=v),m>u&&(u=m),v>_&&(_=v)}h=Math.max(u-o,_-c),h=h!==0?32767/h:0}return Er(r,a,e,o,c,h,0),a}function gu(i,t,e,n,s){let r;if(s===of(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=vh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=vh(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(Tr(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?qd(i,n,s,r):Xd(i)){t.push(c.i,i.i,h.i),Tr(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Yd($i(i),t),Er(i,t,e,n,s,r,2)):a===2&&Zd(i,t,e,n,s,r):Er($i(i),t,e,n,s,r,1);break}}}function Xd(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,u=Math.min(s,r,a),_=Math.min(o,c,h),d=Math.max(s,r,a),m=Math.max(o,c,h),v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=d&&v.y>=_&&v.y<=m&&tr(s,o,r,c,a,h,v.x,v.y)&&Fe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function qd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Fe(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,_=r.y,d=a.y,m=Math.min(o,c,h),v=Math.min(u,_,d),A=Math.max(o,c,h),g=Math.max(u,_,d),l=Gl(m,v,t,e,n),x=Gl(A,g,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=l&&M&&M.z<=x;){if(b.x>=m&&b.x<=A&&b.y>=v&&b.y<=g&&b!==s&&b!==a&&tr(o,u,c,_,h,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=m&&M.x<=A&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&tr(o,u,c,_,h,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=l;){if(b.x>=m&&b.x<=A&&b.y>=v&&b.y<=g&&b!==s&&b!==a&&tr(o,u,c,_,h,d,b.x,b.y)&&Fe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=m&&M.x<=A&&M.y>=v&&M.y<=g&&M!==s&&M!==a&&tr(o,u,c,_,h,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ls(n,s)&&xu(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function Zd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let c=vu(a,o);a=$i(a,a.next),c=$i(c,c.next),Er(a,t,e,n,s,r,0),Er(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=gu(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(nf(h))}s.sort($d);for(let r=0;r<s.length;r++)e=Kd(s[r],e);return e}function $d(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Kd(i,t){let e=Qd(i,t);if(!e)return t;let n=vu(e,i);return $i(n,n.next),$i(e,e.next)}function Qd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let _=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=n&&_>r&&(r=_,a=e.x<e.next.x?e:e.next,_===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&_u(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let _=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(_<u||_===u&&(e.x>a.x||e.x===a.x&&jd(a,e)))&&(a=e,u=_)}e=e.next}while(e!==o);return a}function jd(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function tf(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _u(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&_u(i,t,e,n,s,r,a,o)}function sf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rf(i,t)&&(wr(i,t)&&wr(t,i)&&af(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Ls(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function xu(i,t,e,n){let s=Ma(Fe(i,t,e)),r=Ma(Fe(i,t,n)),a=Ma(Fe(e,n,i)),o=Ma(Fe(e,n,t));return!!(s!==r&&a!==o||s===0&&ya(i,e,t)||r===0&&ya(i,n,t)||a===0&&ya(e,i,n)||o===0&&ya(e,t,n))}function ya(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ma(i){return i>0?1:i<0?-1:0}function rf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function af(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vu(i,t){let e=Hl(i.i,i.x,i.y),n=Hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vh(i,t,e,n){let s=Hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function of(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vl=class{static triangulate(t,e,n=2){return Wd(t,e,n)}},Sn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yh(t),Mh(n,t);let a=t.length;e.forEach(yh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Mh(n,e[c]);let o=Vl.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function yh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fn=class i extends Ve{constructor(t=new hn([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,_=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,l=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:lf,b,M=!1,E,T,f,S;if(l){b=l.getSpacedPoints(u),M=!0,d=!1;let st=l.isCatmullRomCurve3?l.closed:!1;E=l.computeFrenetFrames(u,st),T=new J,f=new J,S=new J}d||(g=0,m=0,v=0,A=0);let z=o.extractPoints(h),w=z.shape,p=z.holes;!Sn.isClockWise(w)&&(w=w.reverse());for(let st=0,_t=p.length;st<_t;st++){let xt=p[st];Sn.isClockWise(xt)&&(p[st]=xt.reverse())}function R(st){let xt=10000000000000001e-36,At=st[0];for(let bt=1;bt<=st.length;bt++){let ct=bt%st.length,ut=st[ct],It=ut.x-At.x,zt=ut.y-At.y,Wt=It*It+zt*zt,W=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(At.x),Math.abs(At.y)),$t=xt*W*W;if(Wt<=$t){st.splice(ct,1),bt--;continue}At=ut}}R(w),p.forEach(R);let P=p.length,C=w;for(let st=0;st<P;st++){let _t=p[st];w=w.concat(_t)}function L(st,_t,xt){return _t||Zt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(_t,xt)}let D=w.length;function B(st,_t,xt){let At,bt,ct,ut=st.x-_t.x,It=st.y-_t.y,zt=xt.x-st.x,Wt=xt.y-st.y,W=ut*ut+It*It,$t=ut*Wt-It*zt;if(Math.abs($t)>Number.EPSILON){let ee=Math.sqrt(W),xe=Math.sqrt(zt*zt+Wt*Wt),Mt=_t.x-It/ee,Me=_t.y+ut/ee,Xt=xt.x-Wt/xe,Yt=xt.y+zt/xe,k=((Xt-Mt)*Wt-(Yt-Me)*zt)/(ut*Wt-It*zt);At=Mt+ut*k-st.x,bt=Me+It*k-st.y;let N=At*At+bt*bt;if(N<=2)return new wt(At,bt);ct=Math.sqrt(N/2)}else{let ee=!1;ut>Number.EPSILON?zt>Number.EPSILON&&(ee=!0):ut<-Number.EPSILON?zt<-Number.EPSILON&&(ee=!0):Math.sign(It)===Math.sign(Wt)&&(ee=!0),ee?(At=-It,bt=ut,ct=Math.sqrt(W)):(At=ut,bt=It,ct=Math.sqrt(W/2))}return new wt(At/ct,bt/ct)}let U=[];for(let st=0,_t=C.length,xt=_t-1,At=st+1;st<_t;st++,xt++,At++)xt===_t&&(xt=0),At===_t&&(At=0),U[st]=B(C[st],C[xt],C[At]);let O=[],H,V=U.concat();for(let st=0,_t=P;st<_t;st++){let xt=p[st];H=[];for(let At=0,bt=xt.length,ct=bt-1,ut=At+1;At<bt;At++,ct++,ut++)ct===bt&&(ct=0),ut===bt&&(ut=0),H[At]=B(xt[At],xt[ct],xt[ut]);O.push(H),V=V.concat(H)}let Q;if(g===0)Q=Sn.triangulateShape(C,p);else{let st=[],_t=[];for(let xt=0;xt<g;xt++){let At=xt/g,bt=m*Math.cos(At*Math.PI/2),ct=v*Math.sin(At*Math.PI/2)+A;for(let ut=0,It=C.length;ut<It;ut++){let zt=L(C[ut],U[ut],ct);tt(zt.x,zt.y,-bt),At===0&&st.push(zt)}for(let ut=0,It=P;ut<It;ut++){let zt=p[ut];H=O[ut];let Wt=[];for(let W=0,$t=zt.length;W<$t;W++){let ee=L(zt[W],H[W],ct);tt(ee.x,ee.y,-bt),At===0&&Wt.push(ee)}At===0&&_t.push(Wt)}}Q=Sn.triangulateShape(st,_t)}let G=Q.length,K=v+A;for(let st=0;st<D;st++){let _t=d?L(w[st],V[st],K):w[st];M?(f.copy(E.normals[0]).multiplyScalar(_t.x),T.copy(E.binormals[0]).multiplyScalar(_t.y),S.copy(b[0]).add(f).add(T),tt(S.x,S.y,S.z)):tt(_t.x,_t.y,0)}for(let st=1;st<=u;st++)for(let _t=0;_t<D;_t++){let xt=d?L(w[_t],V[_t],K):w[_t];M?(f.copy(E.normals[st]).multiplyScalar(xt.x),T.copy(E.binormals[st]).multiplyScalar(xt.y),S.copy(b[st]).add(f).add(T),tt(S.x,S.y,S.z)):tt(xt.x,xt.y,_/u*st)}for(let st=g-1;st>=0;st--){let _t=st/g,xt=m*Math.cos(_t*Math.PI/2),At=v*Math.sin(_t*Math.PI/2)+A;for(let bt=0,ct=C.length;bt<ct;bt++){let ut=L(C[bt],U[bt],At);tt(ut.x,ut.y,_+xt)}for(let bt=0,ct=p.length;bt<ct;bt++){let ut=p[bt];H=O[bt];for(let It=0,zt=ut.length;It<zt;It++){let Wt=L(ut[It],H[It],At);M?tt(Wt.x,Wt.y+b[u-1].y,b[u-1].x+xt):tt(Wt.x,Wt.y,_+xt)}}}j(),at();function j(){let st=s.length/3;if(d){let _t=0,xt=D*_t;for(let At=0;At<G;At++){let bt=Q[At];Ut(bt[2]+xt,bt[1]+xt,bt[0]+xt)}_t=u+g*2,xt=D*_t;for(let At=0;At<G;At++){let bt=Q[At];Ut(bt[0]+xt,bt[1]+xt,bt[2]+xt)}}else{for(let _t=0;_t<G;_t++){let xt=Q[_t];Ut(xt[2],xt[1],xt[0])}for(let _t=0;_t<G;_t++){let xt=Q[_t];Ut(xt[0]+D*u,xt[1]+D*u,xt[2]+D*u)}}n.addGroup(st,s.length/3-st,0)}function at(){let st=s.length/3,_t=0;et(C,_t),_t+=C.length;for(let xt=0,At=p.length;xt<At;xt++){let bt=p[xt];et(bt,_t),_t+=bt.length}n.addGroup(st,s.length/3-st,1)}function et(st,_t){let xt=st.length;for(;--xt>=0;){let At=xt,bt=xt-1;bt<0&&(bt=st.length-1);for(let ct=0,ut=u+g*2;ct<ut;ct++){let It=D*ct,zt=D*(ct+1),Wt=_t+At+It,W=_t+bt+It,$t=_t+bt+zt,ee=_t+At+zt;Ct(Wt,W,$t,ee)}}}function tt(st,_t,xt){c.push(st),c.push(_t),c.push(xt)}function Ut(st,_t,xt){Bt(st),Bt(_t),Bt(xt);let At=s.length/3,bt=x.generateTopUV(n,s,At-3,At-2,At-1);Vt(bt[0]),Vt(bt[1]),Vt(bt[2])}function Ct(st,_t,xt,At){Bt(st),Bt(_t),Bt(At),Bt(_t),Bt(xt),Bt(At);let bt=s.length/3,ct=x.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);Vt(ct[0]),Vt(ct[1]),Vt(ct[3]),Vt(ct[1]),Vt(ct[2]),Vt(ct[3])}function Bt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function Vt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ya[s.type]().fromJSON(s)),new i(n,t.options)}},lf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new wt(r,a),new wt(o,c),new wt(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],_=t[n*3+2],d=t[s*3],m=t[s*3+1],v=t[s*3+2],A=t[r*3],g=t[r*3+1],l=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new wt(a,1-c),new wt(h,1-_),new wt(d,1-v),new wt(A,1-l)]:[new wt(o,1-c),new wt(u,1-_),new wt(m,1-v),new wt(g,1-l)]}};function cf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ar=class i extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ee=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,_=t/o,d=e/c,m=[],v=[],A=[],g=[];for(let l=0;l<u;l++){let x=l*d-a;for(let b=0;b<h;b++){let M=b*_-r;v.push(M,-x,0),A.push(0,0,1),g.push(b/o),g.push(1-l/c)}}for(let l=0;l<c;l++)for(let x=0;x<o;x++){let b=x+h*l,M=x+h*(l+1),E=x+1+h*(l+1),T=x+1+h*l;m.push(b,M,T),m.push(M,E,T)}this.setIndex(m),this.setAttribute("position",new le(v,3)),this.setAttribute("normal",new le(A,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rr=class i extends Ve{constructor(t=new hn([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(a,2));function h(u){let _=s.length/3,d=u.extractPoints(e),m=d.shape,v=d.holes;Sn.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,l=v.length;g<l;g++){let x=v[g];Sn.isClockWise(x)===!0&&(v[g]=x.reverse())}let A=Sn.triangulateShape(m,v);for(let g=0,l=v.length;g<l;g++){let x=v[g];m=m.concat(x)}for(let g=0,l=m.length;g<l;g++){let x=m[g];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let g=0,l=A.length;g<l;g++){let x=A[g],b=x[0]+_,M=x[1]+_,E=x[2]+_;n.push(b,M,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function hf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var We=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],_=new J,d=new J,m=[],v=[],A=[],g=[];for(let l=0;l<=n;l++){let x=[],b=l/n,M=a+b*o,E=t*Math.cos(M),T=Math.sqrt(t*t-E*E),f=0;l===0&&a===0?f=.5/e:l===n&&c===Math.PI&&(f=-.5/e);for(let S=0;S<=e;S++){let z=S/e,w=s+z*r;_.x=-T*Math.cos(w),_.y=E,_.z=T*Math.sin(w),v.push(_.x,_.y,_.z),d.copy(_).normalize(),A.push(d.x,d.y,d.z),g.push(z+f,1-b),x.push(h++)}u.push(x)}for(let l=0;l<n;l++)for(let x=0;x<e;x++){let b=u[l][x+1],M=u[l][x],E=u[l+1][x],T=u[l+1][x+1];(l!==0||a>0)&&m.push(b,M,T),(l!==n-1||c<Math.PI)&&m.push(M,E,T)}this.setIndex(m),this.setAttribute("position",new le(v,3)),this.setAttribute("normal",new le(A,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ni=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],u=[],_=[],d=new J,m=new J,v=new J;for(let A=0;A<=n;A++){let g=a+A/n*o;for(let l=0;l<=s;l++){let x=l/s*r;m.x=(t+e*Math.cos(g))*Math.cos(x),m.y=(t+e*Math.cos(g))*Math.sin(x),m.z=e*Math.sin(g),h.push(m.x,m.y,m.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),v.subVectors(m,d).normalize(),u.push(v.x,v.y,v.z),_.push(l/s),_.push(A/n)}}for(let A=1;A<=n;A++)for(let g=1;g<=s;g++){let l=(s+1)*A+g-1,x=(s+1)*(A-1)+g-1,b=(s+1)*(A-1)+g,M=(s+1)*A+g;c.push(l,x,M),c.push(x,b,M)}this.setIndex(c),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ds=class i extends Ve{constructor(t=new Mr(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,c=new J,h=new wt,u=new J,_=[],d=[],m=[],v=[];A(),this.setIndex(v),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(m,2));function A(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),x(),l()}function g(b){u=t.getPointAt(b/e,u);let M=a.normals[b],E=a.binormals[b];for(let T=0;T<=s;T++){let f=T/s*Math.PI*2,S=Math.sin(f),z=-Math.cos(f);c.x=z*M.x+S*E.x,c.y=z*M.y+S*E.y,c.z=z*M.z+S*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,_.push(o.x,o.y,o.z)}}function l(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let E=(s+1)*(b-1)+(M-1),T=(s+1)*b+(M-1),f=(s+1)*b+M,S=(s+1)*(b-1)+M;v.push(E,T,S),v.push(T,f,S)}}function x(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)h.x=b/e,h.y=M/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ya[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(bh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function uf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var yu={clone:ns,merge:rn},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ja=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $a=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:r=t,o=2*e-n;break;case kl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zl:a=t,c=2*n-e;break;case kl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,_=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),A=v*v,g=A*v,l=-d*g+2*d*A-d*v,x=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*v+1,b=(-1-m)*g+(1.5+m)*A+.5*v,M=m*g-m*A;for(let E=0;E!==o;++E)r[E]=l*a[u+E]+x*a[h+E]+b*a[c+E]+M*a[_+E];return r}},ja=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),_=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*_+a[c+d]*u;return r}},to=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this.inTangents,_=this.outTangents;if(!u||!_){let v=(n-e)/(s-e),A=1-v;for(let g=0;g!==o;++g)r[g]=a[h+g]*A+a[c+g]*v;return r}let d=o*2,m=t-1;for(let v=0;v!==o;++v){let A=a[h+v],g=a[c+v],l=m*d+v*2,x=_[l],b=_[l+1],M=t*d+v*2,E=u[M],T=u[M+1],f=mf(n,e,x,E,s);r[v]=Mu(f,A,b,T,g)}return r}};function Mu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Mu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=pf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ba(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break;case Bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ba(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ba(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&fd(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Zt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let _=o*n,d=_-n,m=_+n;for(let v=0;v!==n;++v){let A=e[_+v];if(A!==e[d+v]||A!==e[m+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let _=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[_+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ba;var Pi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ir;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)en.slerpFlat(r,0,a,h-o,a,h,c);return r}},Cr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Cn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ir;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(wh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!wh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,_){return h.push(u,_),this},this.removeHandler=function(u){let _=h.indexOf(u);return _!==-1&&h.splice(_,2),this},this.getHandler=function(u){for(let _=0,d=h.length;_<d;_+=2){let m=h[_],v=h[_+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new ao,Ns=class{constructor(t){this.manager=t!==void 0?t:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,oo=class extends Ns{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ra.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let _=ys.get(a);_===void 0&&(_=[],ys.set(a,_)),_.push({onLoad:e,onError:s})}return a}let o=Ts("img");function c(){u(),e&&e(this);let _=ys.get(this)||[];for(let d=0;d<_.length;d++){let m=_[d];m.onLoad&&m.onLoad(this)}ys.delete(this),r.manager.itemEnd(t)}function h(_){u(),s&&s(_),Ra.remove(`image:${t}`);let d=ys.get(this)||[];for(let m=0;m<d.length;m++){let v=d[m];v.onError&&v.onError(_)}ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ir=class extends Ns{constructor(t){super(t)}load(t,e,n,s){let r=new nn,a=new oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Pr=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Fl=new ge,Th=new J,Ah=new J,lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new J,Ea=new en,Kn=new J,Lr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,Ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,Ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ea,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new J,Rh=new wt,Ch=new wt,cn=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ch),e.subVectors(Ch,Rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wl=class extends lo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ur=class extends Pr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ms=-90,bs=1,Di=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ms,bs,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ms,bs,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ms,bs,t,e);o.layers=this.layers,this.add(o);let c=new cn(Ms,bs,t,e);c.layers=this.layers,this.add(c);let h=new cn(Ms,bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,_=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(_,d,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},co=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sc="\\[\\]\\.:\\/",gf=new RegExp("["+Sc+"]","g"),Ec="[^"+Sc+"]",_f="[^"+Sc.replace("\\.","")+"]",xf=/((?:WC+[\/:])*)/.source.replace("WC",Ec),vf=/(WCOD+)?/.source.replace("WCOD",_f),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),bf=new RegExp("^"+xf+vf+yf+Mf+"$"),Sf=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],Xl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(t){let e=bf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(e.objectIndex)||wa.includes(s)||wa.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Xl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var Ih=new ge,Fr=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(Ph),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ql(t[s],this,n,e);return n.sort(Ph),n}};function Ph(i,t){return i.distance-t.distance}function ql(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ql(r[a],t,e,!0)}}var Yl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function wc(i,t,e,n){let s=Ef(n);switch(e){case fc:return i*t;case mo:return i*t/s.components*s.byteLength;case go:return i*t/s.components*s.byteLength;case Bi:return i*t*2/s.components*s.byteLength;case _o:return i*t*2/s.components*s.byteLength;case pc:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case xo:return i*t*4/s.components*s.byteLength;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case vo:case Mo:return Math.max(i,8)*Math.max(t,8)/2;case So:case Eo:case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Vr:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wr:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ef(i){switch(i){case mn:case cc:return{byteLength:1,components:1};case Bs:case hc:case Pn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case qn:case uo:case In:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tf(i){let t=new WeakMap;function e(c,h){let u=c.array,_=c.usage,d=u.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,u,_),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,u){let _=h.array,d=h.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,_);else{d.sort(s);let m=0;for(let v=1;v<d.length;v++){let A=d[m],g=d[v];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++m,d[m]=g)}d.length=m+1;for(let v=0,A=d.length;v<A;v++){let g=d[v];i.bufferSubData(u,g.start*_.BYTES_PER_ELEMENT,_,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let _=t.get(c);(!_||_.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,h),u.version=c.version}}return{get:r,remove:a,update:o}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xp=`#ifdef USE_ANISOTROPY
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fp=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,um=`float getShadowMask() {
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
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`uniform float backgroundBlurriness;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,jm=`#define TOON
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
}`,t0=`uniform float size;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,s0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:If,alphatest_fragment:Pf,alphatest_pars_fragment:Lf,aomap_fragment:Df,aomap_pars_fragment:Nf,batching_pars_vertex:Uf,batching_vertex:Ff,begin_vertex:Bf,beginnormal_vertex:Of,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:Yf,color_pars_vertex:Zf,color_vertex:Jf,common:$f,defaultnormal_vertex:Kf,displacementmap_pars_vertex:Qf,displacementmap_vertex:jf,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:xp,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:Mp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:Ep,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ap,lightprobes_pars_fragment:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:Np,map_particle_fragment:Up,map_particle_pars_fragment:Fp,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:Op,morphinstance_vertex:zp,morphcolor_vertex:kp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:Zp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:jp,opaque_fragment:tm,packing:em,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:am,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:cm,shadowmap_vertex:hm,shadowmask_pars_fragment:um,skinbase_vertex:dm,skinning_pars_vertex:fm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:_m,tonemapping_fragment:xm,tonemapping_pars_fragment:vm,transmission_fragment:ym,transmission_pars_fragment:Mm,uv_pars_fragment:bm,uv_pars_vertex:Sm,uv_vertex:Em,worldpos_vertex:wm,background_vert:Tm,background_frag:Am,backgroundCube_vert:Rm,backgroundCube_frag:Cm,cube_vert:Im,cube_frag:Pm,depth_vert:Lm,depth_frag:Dm,distance_vert:Nm,distance_frag:Um,equirect_vert:Fm,equirect_frag:Bm,linedashed_vert:Om,linedashed_frag:zm,meshbasic_vert:km,meshbasic_frag:Gm,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:$m,meshphysical_frag:Km,meshtoon_vert:Qm,meshtoon_frag:jm,points_vert:t0,points_frag:e0,shadow_vert:n0,shadow_frag:i0,sprite_vert:s0,sprite_frag:r0},is=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Qi});r.uniforms.tEquirect.value=e;let a=new Ge(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Je),new Di(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Di(1,10,null),this._boxMesh=new Ge(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(i,t,e){return new is(i,{minFilter:ts,generateMipmaps:t,type:Pn,colorSpace:sr,depthBuffer:e})}function Gs(i,t,e){return new ii({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:un,blending:Qi,depthTest:!1,depthWrite:!1})}function Su(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,wu=256,o0=512,Rc=class{constructor(t){this._cubeMapGenerator=new jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($o(6/r),16),a0),o=Math.min(2*a,wu),c=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tl(a,!1,!1),n.texture.minFilter=Je);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l0());let d=this._blurMaterial.uniforms;return d.envMap.value=_.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(_.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($o(s),wu),o0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l0(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},oi={basic:{uniforms:rn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:rn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:rn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:rn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:rn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:rn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:rn([Ft.points,Ft.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:rn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:rn([Ft.common,Ft.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:rn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:rn([Ft.sprite,Ft.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:rn([Ft.common,Ft.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:rn([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};oi.physical={uniforms:rn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ko={r:0,b:0,g:0},c0=new ge,Xu=new jt;Xu.set(-1,0,0,0,1,0,0,0,1);function h0(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,c,h,u=null,_=0,d=null,m=new WeakMap,v=null;function A(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let f=T.mapping;(f===xi||f===Ui||f===Fi||f===Or)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(E):T=t.get(T)}return T}function g(E){let T=E.background,f=m.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(E,f));let S=E.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==S){let z=T.image;if(!(z&&(T.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;v===null&&(v=new Rc(i)),f.renderTarget=v.fromTexture(T,S,f.renderTarget),f.texture!==T&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),T.addEventListener("dispose",f.onTextureDispose),f.texture=T),f.version=T.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function l(E){let T=!1,f=A(E);f===null?b(a,o):f&&f.isColor&&(b(f,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,T){let f=A(T);f&&f.isCubeTexture?(h===void 0&&(h=new Ge(new sn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:ns(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,z,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xu),h.material.toneMapped=me.getTransfer(f.colorSpace)!==ye,(u!==f||_!==f.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=f,_=f.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new Ge(new Ee(2,2),new ii({name:"BackgroundMaterial",uniforms:ns(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=me.getTransfer(f.colorSpace)!==ye,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||_!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,_=f.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function b(E,T){E.getRGB(Ko,bc(i)),e.buffers.color.setClear(Ko.r,Ko.g,Ko.b,T,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:l,addToRenderList:x,dispose:M}}function u0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(p,y,R,P,C){let L=!1,D=_(p,P,R,y);r!==D&&(r=D,h(r.object)),L=m(p,P,R,C),L&&v(p,P,R,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(p,y,R,P),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function c(){return i.createVertexArray()}function h(p){return i.bindVertexArray(p)}function u(p){return i.deleteVertexArray(p)}function _(p,y,R,P){let C=P.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let D=p.isInstancedMesh===!0?p.id:0,B=L[D];B===void 0&&(B={},L[D]=B);let U=B[R.id];U===void 0&&(U={},B[R.id]=U);let O=U[C];return O===void 0&&(O=d(c()),U[C]=O),O}function d(p){let y=[],R=[],P=[];for(let C=0;C<e;C++)y[C]=0,R[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:R,attributeDivisors:P,object:p,attributes:{},index:null}}function m(p,y,R,P){let C=r.attributes,L=y.attributes,D=0,B=R.getAttributes();for(let U in B)if(B[U].location>=0){let H=C[U],V=L[U];if(V===void 0&&(U==="instanceMatrix"&&p.instanceMatrix&&(V=p.instanceMatrix),U==="instanceColor"&&p.instanceColor&&(V=p.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function v(p,y,R,P){let C={},L=y.attributes,D=0,B=R.getAttributes();for(let U in B)if(B[U].location>=0){let H=L[U];H===void 0&&(U==="instanceMatrix"&&p.instanceMatrix&&(H=p.instanceMatrix),U==="instanceColor"&&p.instanceColor&&(H=p.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),C[U]=V,D++}r.attributes=C,r.attributesNum=D,r.index=P}function A(){let p=r.newAttributes;for(let y=0,R=p.length;y<R;y++)p[y]=0}function g(p){l(p,0)}function l(p,y){let R=r.newAttributes,P=r.enabledAttributes,C=r.attributeDivisors;R[p]=1,P[p]===0&&(i.enableVertexAttribArray(p),P[p]=1),C[p]!==y&&(i.vertexAttribDivisor(p,y),C[p]=y)}function x(){let p=r.newAttributes,y=r.enabledAttributes;for(let R=0,P=y.length;R<P;R++)y[R]!==p[R]&&(i.disableVertexAttribArray(R),y[R]=0)}function b(p,y,R,P,C,L,D){D===!0?i.vertexAttribIPointer(p,y,R,C,L):i.vertexAttribPointer(p,y,R,P,C,L)}function M(p,y,R,P){A();let C=P.attributes,L=R.getAttributes(),D=y.defaultAttributeValues;for(let B in L){let U=L[B];if(U.location>=0){let O=C[B];if(O===void 0&&(B==="instanceMatrix"&&p.instanceMatrix&&(O=p.instanceMatrix),B==="instanceColor"&&p.instanceColor&&(O=p.instanceColor)),O!==void 0){let H=O.normalized,V=O.itemSize,Q=t.get(O);if(Q===void 0)continue;let G=Q.buffer,K=Q.type,j=Q.bytesPerElement,at=K===i.INT||K===i.UNSIGNED_INT||O.gpuType===uo;if(O.isInterleavedBufferAttribute){let et=O.data,tt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,Ut=O.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let Ct=0;Ct<U.locationSize;Ct++)l(U.location+Ct,et.meshPerAttribute);p.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ct=0;Ct<U.locationSize;Ct++)g(U.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ct=0;Ct<U.locationSize;Ct++)b(U.location+Ct,V/U.locationSize,K,H,tt*j,(Ut+V/U.locationSize*Ct)*j,at)}else{if(O.isInstancedBufferAttribute){for(let et=0;et<U.locationSize;et++)l(U.location+et,O.meshPerAttribute);p.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let et=0;et<U.locationSize;et++)g(U.location+et);i.bindBuffer(i.ARRAY_BUFFER,G);for(let et=0;et<U.locationSize;et++)b(U.location+et,V/U.locationSize,K,H,V*j,V/U.locationSize*et*j,at)}}else if(D!==void 0){let H=D[B];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(U.location,H);break;case 3:i.vertexAttrib3fv(U.location,H);break;case 4:i.vertexAttrib4fv(U.location,H);break;default:i.vertexAttrib1fv(U.location,H)}}}}x()}function E(){z();for(let p in n){let y=n[p];for(let R in y){let P=y[R];for(let C in P){let L=P[C];for(let D in L)u(L[D].object),delete L[D];delete P[C]}}delete n[p]}}function T(p){if(n[p.id]===void 0)return;let y=n[p.id];for(let R in y){let P=y[R];for(let C in P){let L=P[C];for(let D in L)u(L[D].object),delete L[D];delete P[C]}}delete n[p.id]}function f(p){for(let y in n){let R=n[y];for(let P in R){let C=R[P];if(C[p.id]===void 0)continue;let L=C[p.id];for(let D in L)u(L[D].object),delete L[D];delete C[p.id]}}}function S(p){for(let y in n){let R=n[y],P=p.isInstancedMesh===!0?p.id:0,C=R[P];if(C!==void 0){for(let L in C){let D=C[L];for(let B in D)u(D[B].object),delete D[B];delete C[L]}delete R[P],Object.keys(R).length===0&&delete n[y]}}}function z(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:A,enableAttribute:g,disableUnusedAttributes:x}}function d0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Yn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let S=f===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==mn&&f!==In&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(Qt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:_,maxTextures:m,maxVertexTextures:v,maxTextureSize:A,maxCubemapSize:g,maxAttributes:l,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:T}}function p0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(_,d){let m=_.length!==0||d||n!==0||s;return s=d,n=_.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,d){e=u(_,d,0)},this.setState=function(_,d,m){let v=_.clippingPlanes,A=_.clipIntersection,g=_.clipShadows,l=i.get(_);if(!s||v===null||v.length===0||r&&!g)r?u(null):h();else{let x=r?0:n,b=x*4,M=l.clippingState||null;c.value=M,M=u(v,d,b,m);for(let E=0;E!==b;++E)M[E]=e[E];l.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(_,d,m,v){let A=_!==null?_.length:0,g=null;if(A!==0){if(g=c.value,v!==!0||g===null){let l=m+A*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<l)&&(g=new Float32Array(l));for(let b=0,M=m;b!==A;++b,M+=4)a.copy(_[b]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}var Tu=256,m0=3,g0=20,qu=256,Yu=16,_0=3,x0=new J,v0=new ie,ks=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=x0}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let _=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(v0));let g=new Di(n,s,u);return g.position.copy(o),g.update(c,t),c.autoClear=_,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=v,t.background=A,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tu,$o(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Ui?this._setSize(t.image.length===0?Tu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),n=Math.log2(t)-m0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y0(),this._integrationMaterial=M0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(qu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function y0(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function M0(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function b0(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g0}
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
	`)}function S0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Fi||m===Or)if(t.has(d)){let v=t.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let A=new is(v.height);return A.fromEquirectangularTexture(i,d),t.set(d,A),d.addEventListener("dispose",h),o(A.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,v=m===Fi||m===Or,A=m===xi||m===Ui;if(v||A){let g=e.get(d),l=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==l)return n===null&&(n=new ks(i)),g=v?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return v&&x&&x.height>0||A&&x&&c(x)?(n===null&&(n=new ks(i)),g=v?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,m){return m===Fi?d.mapping=xi:m===Or&&(d.mapping=Ui),d}function c(d){let m=0,v=6;for(let A=0;A<v;A++)d[A]!==void 0&&m++;return m===v}function h(d){let m=d.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function E0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let A=r.get(v);A&&(t.remove(A),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function h(v,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function u(v){let A=v.attributes;for(let g in A)t.update(A[g],i.ARRAY_BUFFER)}function _(v){let A=v.index,g=v.attributes.position,l=0;if(g===void 0)return;let x=A!==null?A.count:g.count-1,b=g.count>=65535?hr:cr,M=new b(Math.ceil(x/3)*6,1),E=M.array;if(A!==null){let f=A.array;l=A.version;for(let S=0,z=0;S<x;S+=3){let w=f[S+0],p=f[S+1],y=f[S+2];E[z++]=w,E[z++]=p,E[z++]=p,E[z++]=y,E[z++]=y,E[z++]=w}}else{l=g.version;for(let f=0,S=0;f<x;f+=3){let z=f+0,w=f+1,p=f+2;E[S++]=z,E[S++]=w,E[S++]=w,E[S++]=p,E[S++]=p,E[S++]=z}}M.version=l;let T=r.get(v);T&&t.remove(T),r.set(v,M)}function d(v){let A=r.get(v);if(A){let g=v.index;g!==null&&A.version<g.version&&_(v)}else _(v);return r.get(v)}function m(){for(let v in s){let A=s[v].deref();A!==void 0&&c(A)}}return{get:h,update:u,getWireframeAttribute:d,dispose:m}}function T0(i,t,e){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function c(_,d){i.drawElements(n,d,r,_*a),e.update(d,n,1)}function h(_,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,_*a,m),e.update(d,n,m))}function u(_,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,_,0,m);let A=0;for(let g=0;g<m;g++)A+=d[g];e.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function A0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R0(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==_){let z=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;m===!0&&(b=1),v===!0&&(b=2),A===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*E*4*_),f=new ar(T,M,E,_);f.type=In,f.needsUpdate=!0;let S=b*4;for(let w=0;w<_;w++){let p=g[w],y=l[w],R=x[w],P=M*E*4*w;for(let C=0;C<p.count;C++){let L=C*S;m===!0&&(s.fromBufferAttribute(p,C),T[P+L+0]=s.x,T[P+L+1]=s.y,T[P+L+2]=s.z,T[P+L+3]=0),v===!0&&(s.fromBufferAttribute(y,C),T[P+L+4]=s.x,T[P+L+5]=s.y,T[P+L+6]=s.z,T[P+L+7]=0),A===!0&&(s.fromBufferAttribute(R,C),T[P+L+8]=s.x,T[P+L+9]=s.y,T[P+L+10]=s.z,T[P+L+11]=R.itemSize===4?s.w:1)}}d={count:_,texture:f,size:new wt(M,E)},n.set(o,d),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let A=0;A<h.length;A++)m+=h[A];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function C0(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,_=h.geometry,d=t.get(h,_);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var I0={[ec]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[Br]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function P0(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,u=new Ve;u.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new le([0,2,0,0,2,0],2));let _=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(u,_),m=new Dr(-1,1,1,-1,0,1),v=null,A=null,g=!1,l,x=null,b=[],M=!1,E=performance.now();this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),c!==null&&c.setSize(T,f);for(let S=0;S<b.length;S++){let z=b[S];z.setSize&&z.setSize(T,f)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let f=a.width,S=a.height;b.length>0&&o===null&&(o=new wn(f,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(f,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&b.some(w=>w.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&h===null&&(h=new _i(f,S),r===!0&&(h.format=ri,h.type=es)),a.dispose(),a.depthTexture=z?h:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let w=0;w<b.length;w++){let p=b[w];p.setSize&&p.setSize(f,S),z&&p.needsDepthTexture===!0&&p.setDepthTexture&&p.setDepthTexture(h)}},this.begin=function(T,f){if(g||T.toneMapping===si&&b.length===0)return!1;if(x=f,f!==null){let S=f.width,z=f.height;(a.width!==S||a.height!==z)&&this.setSize(S,z)}return M===!1&&T.setRenderTarget(a),l=T.toneMapping,T.toneMapping=si,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=l,g=!0;let f=performance.now(),S=(f-E)/1e3;E=f;let z=a,w=o;for(let p=0;p<b.length;p++){let y=b[p];y.enabled!==!1&&(y.render(T,w,z,S),y.needsSwap!==!1&&(z=w,w=w===o?c:o))}if(v!==T.outputColorSpace||A!==T.toneMapping){v=T.outputColorSpace,A=T.toneMapping,_.defines={},me.getTransfer(v)===ye&&(_.defines.SRGB_TRANSFER="");let p=I0[A];p&&(_.defines[p]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=z.texture,T.setRenderTarget(x),T.render(d,m),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),u.dispose(),_.dispose()}}var Zu=new nn,Ju=new _i(1,1),$u=new gr(1),Ku=new ar,Qu=new Ga,ju=new mr,Au=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),Ye(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),Ye(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),Ye(e,n)}}function z0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function il(i){return i.version===0&&(i.compareFunction=_c,i.needsUpdate=!0),i}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=il(Ju):r=Zu,e.setTexture2D(t||r,s)}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qu,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=il($u):r=ju,e.setTextureCube(t||r,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ku,s)}function K0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return B0;case 35676:return O0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return G0;case 35669:case 35673:return H0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return $0}}function Q0(i,t){i.uniform1fv(this.addr,t)}function j0(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function tg(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function eg(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function ng(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ig(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sg(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rg(i,t){i.uniform1iv(this.addr,t)}function ag(i,t){i.uniform2iv(this.addr,t)}function og(i,t){i.uniform3iv(this.addr,t)}function lg(i,t){i.uniform4iv(this.addr,t)}function cg(i,t){i.uniform1uiv(this.addr,t)}function hg(i,t){i.uniform2uiv(this.addr,t)}function ug(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function fg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=il(Ju):a=Zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qu,r[a])}function mg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=il($u):a=ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ku,r[a])}function _g(i){switch(i){case 5126:return Q0;case 35664:return j0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var Cc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K0(e.type)}},Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}},Pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Lu(i,t){i.seq.push(t),i.map[t.id]=t}function xg(i,t,e){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),a=Tc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Lu(e,h===void 0?new Cc(o,i,t):new Ic(o,i,t));break}else{let _=e.map[o];_===void 0&&(_=new Pc(o),Lu(e,_)),e=_}}}var zs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);xg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Du(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vg=37297,yg=0;function Mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nu=new jt;function bg(i){me._getMatrix(Nu,me.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mg(i.getShaderSource(t),o)}else return r}function Sg(i,t){let e=bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[ec]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[sc]:"ACESFilmic",[Br]:"AgX",[ac]:"Neutral",[rc]:"Custom"};function wg(i,t){let e=Eg[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new J;function Tg(){me.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function Rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qr(i){return i!==""}function Fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(Ig,Pg)}function Pg(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(Lg,Dg)}function Dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ng={[Ki]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Ng[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fg={[Ui]:"ENVMAP_MODE_REFRACTION"};function Bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Og={[tc]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Og[i.combine]||"ENVMAP_BLENDING_NONE"}function kg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ug(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Bg(e),_=zg(e),d=Ag(e),m=Rg(r),v=s.createProgram(),A,g,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),A.length>0&&(A+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qr).join(`
`),g.length>0&&(g+=`
`)):(A=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),g=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?ae.tonemapping_pars_fragment:"",e.toneMapping!==si?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Sg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=Lc(a),a=Fu(a,e),a=Bu(a,e),o=Lc(o),o=Fu(o,e),o=Bu(o,e),a=Ou(a),o=Ou(o),e.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,g=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=l+A+a,b=l+g+o,M=Du(s,s.VERTEX_SHADER,x),E=Du(s,s.FRAGMENT_SHADER,b);s.attachShader(v,M),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(w){if(i.debug.checkShaderErrors){let p=s.getProgramInfoLog(v)||"",y=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(E)||"",P=p.trim(),C=y.trim(),L=R.trim(),D=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,E);else{let U=Uu(s,M,"vertex"),O=Uu(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+U+`
`+O)}else P!==""?Qt("WebGLProgram: Program Info Log:",P):(C===""||L==="")&&(B=!1);B&&(w.diagnostics={runnable:D,programLog:P,vertexShader:{log:C,prefix:A},fragmentShader:{log:L,prefix:g}})}s.deleteShader(M),s.deleteShader(E),f=new zs(s,v),S=Cg(s,v)}let f;this.getUniforms=function(){return f===void 0&&T(this),f};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(v,vg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}var Gg=0,Dc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nc(t),e.set(t,n)),n}},Nc=class{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}};function Hg(i){return i===Bi||i===Vr||i===Wr}function Vg(i,t,e,n,s,r){let a=new Cs,o=new Dc,c=new Set,h=[],u=new Map,_=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return c.add(f),f===0?"uv":`uv${f}`}function v(f,S,z,w,p,y){let R=w.fog,P=p.geometry,C=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?w.environment:null,L=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,D=t.get(f.envMap||C,L),B=d[f.type],U=n.precision;f.precision!==null&&(U=n.getMaxPrecision(f.precision),U!==f.precision&&Qt("WebGLProgram.getParameters:",f.precision,"not supported, using",U,"instead."));let O=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,H=O!==void 0?O.length:0,V=0;P.morphAttributes.position!==void 0&&(V=1),P.morphAttributes.normal!==void 0&&(V=2),P.morphAttributes.color!==void 0&&(V=3);let Q,G,K,j;if(B){let Dt=oi[B];Q=Dt.vertexShader,G=Dt.fragmentShader}else{Q=f.vertexShader,G=f.fragmentShader;let Dt=o.getVertexShaderStage(f),Jt=o.getFragmentShaderStage(f);o.update(f,Dt,Jt),K=Dt.id,j=Jt.id}let at=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),tt=p.isInstancedMesh===!0,Ut=p.isBatchedMesh===!0,Ct=!!f.map,Bt=!!f.matcap,Vt=!!D,st=Vt&&D.isPMREMTexture===!0,_t=!!f.aoMap,xt=!!f.lightMap,At=!!f.bumpMap&&f.wireframe===!1,bt=!!f.normalMap,ct=!!f.displacementMap,ut=!!f.emissiveMap,It=!!f.metalnessMap,zt=!!f.roughnessMap,Wt=f.anisotropy>0,W=f.clearcoat>0,$t=f.diffuseRoughness>0,ee=f.dispersion>0,xe=f.retroreflectivity>0,Mt=f.iridescence>0,Me=f.sheen>0,Xt=f.transmission>0,Yt=Wt&&!!f.anisotropyMap,k=W&&!!f.clearcoatMap,N=W&&!!f.clearcoatNormalMap,it=W&&!!f.clearcoatRoughnessMap,mt=$t&&!!f.diffuseRoughnessMap,ft=Mt&&!!f.iridescenceMap,St=Mt&&!!f.iridescenceThicknessMap,Rt=Me&&!!f.sheenColorMap,ht=Me&&!!f.sheenRoughnessMap,dt=!!f.specularMap,Tt=!!f.specularColorMap,Gt=!!f.specularIntensityMap,Y=Xt&&!!f.transmissionMap,lt=Xt&&!!f.thicknessMap,vt=!!f.gradientMap,Et=!!f.alphaMap,Lt=f.alphaTest>0,Nt=!!f.alphaHash,qt=!!f.extensions,yt=si;f.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ne=st?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,kt={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:Q,fragmentShader:G,defines:f.defines,customVertexShaderID:K,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:U,batching:Ut,batchingColor:Ut&&p._colorsTexture!==null,instancing:tt,instancingColor:tt&&p.instanceColor!==null,instancingMorph:tt&&p.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ct,matcap:Bt,envMap:Vt,envMapMode:Vt&&D.mapping,envMapPMREM:st,envMapMaxLod:st?ne.length-1:null,envMapSize:st?ne[0].width:null,aoMap:_t,lightMap:xt,bumpMap:At,normalMap:bt,displacementMap:ct,emissiveMap:ut,normalMapObjectSpace:bt&&f.normalMapType===iu,normalMapTangentSpace:bt&&f.normalMapType===Jo,packedNormalMap:bt&&f.normalMapType===Jo&&Hg(f.normalMap.format),metalnessMap:It,roughnessMap:zt,anisotropy:Wt,anisotropyMap:Yt,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:N,clearcoatRoughnessMap:it,diffuseRoughness:$t,diffuseRoughnessMap:mt,dispersion:ee,retroreflection:xe,iridescence:Mt,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:Me,sheenColorMap:Rt,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:Tt,specularIntensityMap:Gt,transmission:Xt,transmissionMap:Y,thicknessMap:lt,gradientMap:vt,opaque:f.transparent===!1&&f.blending===Fs&&f.alphaToCoverage===!1,alphaMap:Et,alphaTest:Lt,alphaHash:Nt,combine:f.combine,mapUv:Ct&&m(f.map.channel),aoMapUv:_t&&m(f.aoMap.channel),lightMapUv:xt&&m(f.lightMap.channel),bumpMapUv:At&&m(f.bumpMap.channel),normalMapUv:bt&&m(f.normalMap.channel),displacementMapUv:ct&&m(f.displacementMap.channel),emissiveMapUv:ut&&m(f.emissiveMap.channel),metalnessMapUv:It&&m(f.metalnessMap.channel),roughnessMapUv:zt&&m(f.roughnessMap.channel),anisotropyMapUv:Yt&&m(f.anisotropyMap.channel),clearcoatMapUv:k&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:N&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:St&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:ht&&m(f.sheenRoughnessMap.channel),specularMapUv:dt&&m(f.specularMap.channel),specularColorMapUv:Tt&&m(f.specularColorMap.channel),specularIntensityMapUv:Gt&&m(f.specularIntensityMap.channel),transmissionMapUv:Y&&m(f.transmissionMap.channel),thicknessMapUv:lt&&m(f.thicknessMap.channel),alphaMapUv:Et&&m(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(bt||Wt),vertexNormals:!!P.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:p.isPoints===!0&&!!P.attributes.uv&&(Ct||Et),fog:!!R,useFog:f.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||P.attributes.normal===void 0&&bt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:et,skinning:p.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ct&&f.map.isVideoTexture===!0&&me.getTransfer(f.map.colorSpace)===ye,decodeVideoTextureEmissive:ut&&f.emissiveMap.isVideoTexture===!0&&me.getTransfer(f.emissiveMap.colorSpace)===ye,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Bn,flipSided:f.side===un,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:qt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&f.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function A(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let z in f.defines)S.push(z),S.push(f.defines[z]);return f.isRawShaderMaterial===!1&&(g(S,f),l(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function l(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function x(f){let S=d[f.type],z;if(S){let w=oi[S];z=yu.clone(w.uniforms)}else z=f.uniforms;return z}function b(f,S){let z=u.get(S);return z!==void 0?++z.usedTimes:(z=new kg(i,S,f,s),h.push(z),u.set(S,z)),z}function M(f){if(--f.usedTimes===0){let S=h.indexOf(f);h[S]=h[h.length-1],h.pop(),u.delete(f.cacheKey),f.destroy()}}function E(f){o.remove(f)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:T}}function Wg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,v,A,g,l){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:v,materialVariant:a(d),groupOrder:A,renderOrder:d.renderOrder,z:g,group:l},i[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=v,x.materialVariant=a(d),x.groupOrder=A,x.renderOrder=d.renderOrder,x.z=g,x.group=l),t++,x}function c(d,m,v,A,g,l,x){x.reversedDepth===!0&&(g=-g);let b=o(d,m,v,A,g,l);v.transmission>0?n.push(b):v.transparent===!0?s.push(b):e.push(b)}function h(d,m,v,A,g,l){let x=o(d,m,v,A,g,l);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,m){e.length>1&&e.sort(d||Xg),n.length>1&&n.sort(m||ku),s.length>1&&s.sort(m||ku)}function _(){for(let d=t,m=i.length;d<m;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:_,sort:u}}function qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gu,i.set(n,[a])):s>=r.length?(a=new Gu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new ie};break;case"SpotLight":e={position:new J,direction:new J,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jg=0;function $g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kg(i){let t=new Yg,e=Zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new ge,a=new ge;function o(h){let u=0,_=0,d=0,m=0,v=0,A=0,g=0,l=0,x=0,b=0,M=0,E=0,T=0,f=0,S=0,z=0;h.sort($g);for(let p=0,y=h.length;p<y;p++){let R=h[p],P=R.color,C=R.intensity,L=R.distance,D=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Bi?D=R.shadow.map.texture:D=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*C,_+=P.g*C,d+=P.b*C;else if(R.isSunLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,O=e.get(R);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[v]=O,n.sunShadowMap[v]=D;let H=U.getViewportCount();for(let V=0;V<H;V++)n.sunShadowMatrix[A+V]=U.getMatrix(V),n.sunShadowCascade[A+V]=U._cascadeData[V];A+=H,v++}n.sun[m]=B,m++}else if(R.isDirectionalLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,O=e.get(R);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=D,n.directionalShadowMatrix[g]=R.shadow.matrix,E++}n.directional[g]=B,g++}else if(R.isSpotLight){let B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(P).multiplyScalar(C),B.distance=L,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[x]=B;let U=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,U.updateMatrices(R),R.castShadow&&z++),n.spotLightMatrix[x]=U.matrix,R.castShadow){let O=e.get(R);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=D,f++}x++}else if(R.isRectAreaLight){let B=t.get(R);B.color.copy(P).multiplyScalar(C),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=B,b++}else if(R.isPointLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let U=R.shadow,O=e.get(R);O.shadowIntensity=U.intensity,O.shadowBias=U.bias,O.shadowNormalBias=U.normalBias,O.shadowRadius=U.radius,O.shadowMapSize=U.mapSize,O.shadowCameraNear=U.camera.near,O.shadowCameraFar=U.camera.far,n.pointShadow[l]=O,n.pointShadowMap[l]=D,n.pointShadowMatrix[l]=R.shadow.matrix,T++}n.point[l]=B,l++}else if(R.isHemisphereLight){let B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(C),B.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[M]=B,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=_,n.ambient[2]=d;let w=n.hash;(w.sunLength!==m||w.directionalLength!==g||w.pointLength!==l||w.spotLength!==x||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==v||w.numDirectionalShadows!==E||w.numPointShadows!==T||w.numSpotShadows!==f||w.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=g,n.spot.length=x,n.rectArea.length=b,n.point.length=l,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-z,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=z,w.sunLength=m,w.directionalLength=g,w.pointLength=l,w.spotLength=x,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=v,w.numDirectionalShadows=E,w.numPointShadows=T,w.numSpotShadows=f,w.numSpotMaps=S,n.version=Jg++)}function c(h,u){let _=0,d=0,m=0,v=0,A=0,g=0,l=u.matrixWorldInverse;for(let x=0,b=h.length;x<b;x++){let M=h[x];if(M.isSunLight){let E=n.sun[_];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(l),_++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(l),d++}else if(M.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(l),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(l),v++}else if(M.isRectAreaLight){let E=n.rectArea[A];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(l),a.identity(),r.copy(M.matrixWorld),r.premultiply(l),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),A++}else if(M.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(l),m++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(l),g++}}}return{setup:o,setupView:c,state:n}}function Hu(i){let t=new Kg(i),e=[],n=[],s=[];function r(_){u.camera=_,e.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):e.push(_)}function o(_){n.push(_)}function c(){t.setup(e),s.sort((_,d)=>_.priority-d.priority||_.id-d.id)}function h(_){t.setupView(e,_)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Qg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hu(i),t.set(s,[o])):r>=a.length?(o=new Hu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`,e_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],n_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Vu=new ge,Xr=new J,Ac=new J;function i_(i,t,e){let n=new Ci,s=new wt,r=new wt,a=new Ae,o=new $a,c=new Ka,h={},u=e.maxTextureSize,_={[Ni]:un,[un]:Ni,[Bn]:Bn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:jg,fragmentShader:t_}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new Ve;v.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ge(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let l=this.type;this.render=function(T,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Nh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let z=i.getRenderTarget(),w=i.getActiveCubeFace(),p=i.getActiveMipmapLevel(),y=i.state;y.setBlending(Qi),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let R=l!==this.type;R&&f.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(C=>C.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,C=T.length;P<C;P++){let L=T[P],D=L.shadow;if(D===void 0){Qt("WebGLShadowMap:",L,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||R===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Us){if(L.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new wn(s.x,s.y,{format:Bi,type:Pn,minFilter:Je,magFilter:Je,generateMipmaps:!1}),D.map.texture.name=L.name+".shadowMap",D.map.depthTexture=new _i(s.x,s.y,In),D.map.depthTexture.name=L.name+".shadowMapDepth",D.map.depthTexture.format=jn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Be,D.map.depthTexture.magFilter=Be}else L.isPointLight?(D.map=new is(s.x),D.map.depthTexture=new gr(s.x,qn)):(D.map=new wn(s.x,s.y),D.map.depthTexture=new _i(s.x,s.y,qn)),D.map.depthTexture.name=L.name+".shadowMap",D.map.depthTexture.format=jn,this.type===Ki?(D.map.depthTexture.compareFunction=U?gc:mc,D.map.depthTexture.minFilter=Je,D.map.depthTexture.magFilter=Je):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Be,D.map.depthTexture.magFilter=Be);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();L.isPointLight!==!0&&D.updateMatrices(L,S);let H=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let V=0;V<O;V++){let Q=D.getCamera(V);if(L.isPointLight){let G=D.camera,K=D.matrix,j=L.distance||G.far;j!==G.far&&(G.far=j,G.updateProjectionMatrix()),Xr.setFromMatrixPosition(L.matrixWorld),G.position.copy(Xr),Ac.copy(G.position),Ac.add(e_[V]),G.up.copy(n_[V]),G.lookAt(Ac),G.updateMatrixWorld(),K.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Vu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Vu,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,V),i.clear();else{V===0&&(i.setRenderTarget(D.map),i.clear());let G=D.getViewport(V);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),y.viewport(a)}n=D.getFrustum(V),M(f,S,Q,L,H,this.type)}D.isPointLightShadow!==!0&&this.type===Us&&x(D,S),D.needsUpdate=!1}l=this.type,g.needsUpdate=!1,i.setRenderTarget(z,w,p)};function x(T,f){let S=t.update(A);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new wn(s.x,s.y,{format:Bi,type:Pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(f,null,S,d,A,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(f,null,S,m,A,null)}function b(T,f,S,z){let w=null,p=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(p!==void 0)w=p;else if(w=S.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let y=w.uuid,R=f.uuid,P=h[y];P===void 0&&(P={},h[y]=P);let C=P[R];C===void 0&&(C=w.clone(),P[R]=C,f.addEventListener("dispose",E)),w=C}if(w.visible=f.visible,w.wireframe=f.wireframe,z===Us?w.side=f.shadowSide!==null?f.shadowSide:f.side:w.side=f.shadowSide!==null?f.shadowSide:_[f.side],w.alphaMap=f.alphaMap,w.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,w.map=f.map,w.clipShadows=f.clipShadows,w.clippingPlanes=f.clippingPlanes,w.clipIntersection=f.clipIntersection,w.displacementMap=f.displacementMap,w.displacementScale=f.displacementScale,w.displacementBias=f.displacementBias,w.wireframeLinewidth=f.wireframeLinewidth,w.linewidth=f.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let y=i.properties.get(w);y.light=S}return w}function M(T,f,S,z,w,p){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&p===Us)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let P=t.update(T),C=T.material;if(Array.isArray(C)){let L=P.groups;for(let D=0,B=L.length;D<B;D++){let U=L[D],O=C[U.materialIndex];if(O&&O.visible){let H=b(T,O,z,p);T.onBeforeShadow(i,T,f,S,P,H,U),i.renderBufferDirect(S,null,P,H,T,U),T.onAfterShadow(i,T,f,S,P,H,U)}}}else if(C.visible){let L=b(T,C,z,p);T.onBeforeShadow(i,T,f,S,P,L,null),i.renderBufferDirect(S,null,P,L,T,null),T.onAfterShadow(i,T,f,S,P,L,null)}}let R=T.children;for(let P=0,C=R.length;P<C;P++)M(R[P],f,S,z,w,p)}function E(T){T.target.removeEventListener("dispose",E);for(let S in h){let z=h[S],w=T.target.uuid;w in z&&(z[w].dispose(),delete z[w])}}}function s_(i,t){function e(){let Y=!1,lt=new Ae,vt=null,Et=new Ae(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!Y&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){Y=Lt},setClear:function(Lt,Nt,qt,yt,ne){ne===!0&&(Lt*=yt,Nt*=yt,qt*=yt),lt.set(Lt,Nt,qt,yt),Et.equals(lt)===!1&&(i.clearColor(Lt,Nt,qt,yt),Et.copy(lt))},reset:function(){Y=!1,vt=null,Et.set(-1,0,0,0)}}}function n(){let Y=!1,lt=!1,vt=null,Et=null,Lt=null;return{setReversed:function(Nt){if(lt!==Nt){let qt=t.get("EXT_clip_control");Nt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),lt=Nt;let yt=Lt;Lt=null,this.setClear(yt)}},getReversed:function(){return lt},setTest:function(Nt){Nt?et(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!Y&&(i.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(lt&&(Nt=pu[Nt]),Et!==Nt){switch(Nt){case Ca:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Nt}},setLocked:function(Nt){Y=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,lt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){Y=!1,vt=null,Et=null,Lt=null,lt=!1}}}function s(){let Y=!1,lt=null,vt=null,Et=null,Lt=null,Nt=null,qt=null,yt=null,ne=null;return{setTest:function(kt){Y||(kt?et(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(kt){lt!==kt&&!Y&&(i.stencilMask(kt),lt=kt)},setFunc:function(kt,Dt,Jt){(vt!==kt||Et!==Dt||Lt!==Jt)&&(i.stencilFunc(kt,Dt,Jt),vt=kt,Et=Dt,Lt=Jt)},setOp:function(kt,Dt,Jt){(Nt!==kt||qt!==Dt||yt!==Jt)&&(i.stencilOp(kt,Dt,Jt),Nt=kt,qt=Dt,yt=Jt)},setLocked:function(kt){Y=kt},setClear:function(kt){ne!==kt&&(i.clearStencil(kt),ne=kt)},reset:function(){Y=!1,lt=null,vt=null,Et=null,Lt=null,Nt=null,qt=null,yt=null,ne=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,u={},_={},d={},m=new WeakMap,v=[],A=null,g=!1,l=null,x=null,b=null,M=null,E=null,T=null,f=null,S=new ie(0,0,0),z=0,w=!1,p=null,y=null,R=null,P=null,C=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=B>=2);let O=null,H={},V=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),G=new Ae().fromArray(V),K=new Ae().fromArray(Q);function j(Y,lt,vt,Et){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(Y,Nt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<vt;qt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(lt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let at={};at[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Es),bt(!1),ct(Zl),et(i.CULL_FACE),xt(Qi);function et(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function tt(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function Ut(Y,lt){return Y===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===lt&&d[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),d[i.DRAW_FRAMEBUFFER]=lt,d[i.READ_FRAMEBUFFER]=lt,!0):d[Y]===lt?!1:(i.bindFramebuffer(Y,lt),d[Y]=lt,!0)}function Ct(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),d[Y]||null}function Bt(Y,lt){let vt=v,Et=!1;if(Y){vt=m.get(lt),vt===void 0&&(vt=[],m.set(lt,vt));let Lt=Y.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,qt=Lt.length;Nt<qt;Nt++)vt[Nt]=i.COLOR_ATTACHMENT0+Nt;vt.length=Lt.length,Et=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(vt)}function Vt(Y){return A!==Y?(i.useProgram(Y),A=Y,!0):!1}let st={[ji]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};st[Oh]=i.MIN,st[zh]=i.MAX;let _t={[kh]:i.ZERO,[Gh]:i.ONE,[Hh]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[Jh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(Y,lt,vt,Et,Lt,Nt,qt,yt,ne,kt){if(Y===Qi){g===!0&&(tt(i.BLEND),g=!1);return}if(g===!1&&(et(i.BLEND),g=!0),Y!==Uh){if(Y!==l||kt!==w){if((x!==ji||E!==ji)&&(i.blendEquation(i.FUNC_ADD),x=ji,E=ji),kt)switch(Y){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",Y);break}b=null,M=null,T=null,f=null,S.set(0,0,0),z=0,l=Y,w=kt}return}Lt=Lt||lt,Nt=Nt||vt,qt=qt||Et,(lt!==x||Lt!==E)&&(i.blendEquationSeparate(st[lt],st[Lt]),x=lt,E=Lt),(vt!==b||Et!==M||Nt!==T||qt!==f)&&(i.blendFuncSeparate(_t[vt],_t[Et],_t[Nt],_t[qt]),b=vt,M=Et,T=Nt,f=qt),(yt.equals(S)===!1||ne!==z)&&(i.blendColor(yt.r,yt.g,yt.b,ne),S.copy(yt),z=ne),l=Y,w=!1}function At(Y,lt){Y.side===Bn?tt(i.CULL_FACE):et(i.CULL_FACE);let vt=Y.side===un;lt&&(vt=!vt),bt(vt),Y.blending===Fs&&Y.transparent===!1?xt(Qi):xt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Et=Y.stencilWrite;o.setTest(Et),Et&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),It(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(Y){p!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),p=Y)}function ct(Y){Y!==Lh?(et(i.CULL_FACE),Y!==y&&(Y===Zl?i.cullFace(i.BACK):Y===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),y=Y}function ut(Y){Y!==R&&(D&&i.lineWidth(Y),R=Y)}function It(Y,lt,vt){Y?(et(i.POLYGON_OFFSET_FILL),(P!==lt||C!==vt)&&(P=lt,C=vt,a.getReversed()&&(lt=-lt,vt=-vt),i.polygonOffset(lt,vt))):tt(i.POLYGON_OFFSET_FILL)}function zt(Y){Y?et(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Wt(Y){Y===void 0&&(Y=i.TEXTURE0+L-1),O!==Y&&(i.activeTexture(Y),O=Y)}function W(Y,lt,vt){vt===void 0&&(O===null?vt=i.TEXTURE0+L-1:vt=O);let Et=H[vt];Et===void 0&&(Et={type:void 0,texture:void 0},H[vt]=Et),(Et.type!==Y||Et.texture!==lt)&&(O!==vt&&(i.activeTexture(vt),O=vt),i.bindTexture(Y,lt||at[Y]),Et.type=Y,Et.texture=lt)}function $t(){let Y=H[O];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Me(){try{i.texSubImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function k(){try{i.texStorage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function N(){try{i.texStorage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function it(){try{i.texImage2D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function mt(){try{i.texImage3D(...arguments)}catch(Y){Zt("WebGLState:",Y)}}function ft(Y){return _[Y]!==void 0?_[Y]:i.getParameter(Y)}function St(Y,lt){_[Y]!==lt&&(i.pixelStorei(Y,lt),_[Y]=lt)}function Rt(Y){G.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),G.copy(Y))}function ht(Y){K.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),K.copy(Y))}function dt(Y,lt){let vt=h.get(lt);vt===void 0&&(vt=new WeakMap,h.set(lt,vt));let Et=vt.get(Y);Et===void 0&&(Et=i.getUniformBlockIndex(lt,Y.name),i.uniformBlockBinding(lt,Et,Et),vt.set(Y,Et))}function Tt(Y,lt,vt){let Lt=h.get(lt).get(Y);c[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),c[Lt]=vt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},_={},O=null,H={},d={},c={},m=new WeakMap,v=[],A=null,g=!1,l=null,x=null,b=null,M=null,E=null,T=null,f=null,S=new ie(0,0,0),z=0,w=!1,p=null,y=null,R=null,P=null,C=null,G.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:tt,bindFramebuffer:Ut,getBoundFramebuffer:Ct,drawBuffers:Bt,useProgram:Vt,setBlending:xt,setMaterial:At,setFlipSided:bt,setCullFace:ct,setLineWidth:ut,setPolygonOffset:It,setScissorTest:zt,activeTexture:Wt,bindTexture:W,unbindTexture:$t,compressedTexImage2D:ee,compressedTexImage3D:xe,texImage2D:it,texImage3D:mt,pixelStorei:St,getParameter:ft,updateUBOMapping:dt,uniformBlockBinding:Tt,texStorage2D:k,texStorage3D:N,texSubImage2D:Mt,texSubImage3D:Me,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Yt,scissor:Rt,viewport:ht,reset:Gt}}function r_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new wt,u=new WeakMap,_=new Set,d,m=new WeakMap,v=new Set,A=new FinalizationRegistry(k=>v.delete(k)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(k,N){return g?new OffscreenCanvas(k,N):Ts("canvas")}function x(k,N,it){let mt=1,ft=Yt(k);if((ft.width>it||ft.height>it)&&(mt=it/Math.max(ft.width,ft.height)),mt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let St=Math.floor(mt*ft.width),Rt=Math.floor(mt*ft.height);d===void 0&&(d=l(St,Rt));let ht=N?l(St,Rt):d;return ht.width=St,ht.height=Rt,ht.getContext("2d").drawImage(k,0,0,St,Rt),Qt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+St+"x"+Rt+")."),ht}else return"data"in k&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),k;return k}function b(k){return k.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function M(k){i.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(k,N,it,mt,ft,St=!1){if(k!==null){if(i[k]!==void 0)return i[k];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Rt;mt&&(Rt=t.get("EXT_texture_norm16"),Rt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=N;if(N===i.RED&&(it===i.FLOAT&&(ht=i.R32F),it===i.HALF_FLOAT&&(ht=i.R16F),it===i.UNSIGNED_BYTE&&(ht=i.R8),it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.R16_EXT),it===i.SHORT&&Rt&&(ht=Rt.R16_SNORM_EXT)),N===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.R8UI),it===i.UNSIGNED_SHORT&&(ht=i.R16UI),it===i.UNSIGNED_INT&&(ht=i.R32UI),it===i.BYTE&&(ht=i.R8I),it===i.SHORT&&(ht=i.R16I),it===i.INT&&(ht=i.R32I)),N===i.RG&&(it===i.FLOAT&&(ht=i.RG32F),it===i.HALF_FLOAT&&(ht=i.RG16F),it===i.UNSIGNED_BYTE&&(ht=i.RG8),it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RG16_EXT),it===i.SHORT&&Rt&&(ht=Rt.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RG8UI),it===i.UNSIGNED_SHORT&&(ht=i.RG16UI),it===i.UNSIGNED_INT&&(ht=i.RG32UI),it===i.BYTE&&(ht=i.RG8I),it===i.SHORT&&(ht=i.RG16I),it===i.INT&&(ht=i.RG32I)),N===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),it===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),it===i.UNSIGNED_INT&&(ht=i.RGB32UI),it===i.BYTE&&(ht=i.RGB8I),it===i.SHORT&&(ht=i.RGB16I),it===i.INT&&(ht=i.RGB32I)),N===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),it===i.UNSIGNED_INT&&(ht=i.RGBA32UI),it===i.BYTE&&(ht=i.RGBA8I),it===i.SHORT&&(ht=i.RGBA16I),it===i.INT&&(ht=i.RGBA32I)),N===i.RGB&&(it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGB16_EXT),it===i.SHORT&&Rt&&(ht=Rt.RGB16_SNORM_EXT),it===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),it===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),N===i.RGBA){let dt=St?rr:me.getTransfer(ft);it===i.FLOAT&&(ht=i.RGBA32F),it===i.HALF_FLOAT&&(ht=i.RGBA16F),it===i.UNSIGNED_BYTE&&(ht=dt===ye?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGBA16_EXT),it===i.SHORT&&Rt&&(ht=Rt.RGBA16_SNORM_EXT),it===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function f(k,N){let it;return k?N===null||N===qn||N===es?it=i.DEPTH24_STENCIL8:N===In?it=i.DEPTH32F_STENCIL8:N===Bs&&(it=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===qn||N===es?it=i.DEPTH_COMPONENT24:N===In?it=i.DEPTH_COMPONENT32F:N===Bs&&(it=i.DEPTH_COMPONENT16),it}function S(k,N){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==Be&&k.minFilter!==Je?Math.log2(Math.max(N.width,N.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?N.mipmaps.length:1}function z(k){let N=new WeakRef(k);n.get(k).__ref=N,v.add(N),A.register(k,N,N)}function w(k){let N=n.get(k).__ref;N!==void 0&&(v.delete(N),A.unregister(N))}function p(k){R(k.target)}function y(k){P(k.target)}function R(k){k.removeEventListener("dispose",p),w(k),L(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&_.delete(k)}function P(k){k.removeEventListener("dispose",y),w(k),B(k)}function C(){for(let k of v){let N=k.deref();N!==void 0&&(N.isRenderTarget===!0?P(N):R(N))}v.clear(),_.clear()}function L(k){let N=n.get(k);if(N.__webglInit===void 0)return;let it=k.source,mt=m.get(it);if(mt){let ft=mt[N.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&D(k),Object.keys(mt).length===0&&m.delete(it)}n.remove(k)}function D(k){let N=n.get(k);i.deleteTexture(N.__webglTexture);let it=k.source,mt=m.get(it);delete mt[N.__cacheKey],a.memory.textures--}function B(k){let N=n.get(k);N.__depthDisposeCallback&&N.__depthDisposeCallback();let it=k.depthTexture;if(it&&it.renderTarget===k&&R(it),k.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(N.__webglFramebuffer[ft]))for(let St=0;St<N.__webglFramebuffer[ft].length;St++)i.deleteFramebuffer(N.__webglFramebuffer[ft][St]);else i.deleteFramebuffer(N.__webglFramebuffer[ft]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[ft])}else{if(Array.isArray(N.__webglFramebuffer))for(let ft=0;ft<N.__webglFramebuffer.length;ft++)i.deleteFramebuffer(N.__webglFramebuffer[ft]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ft=0;ft<N.__webglColorRenderbuffer.length;ft++)N.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[ft]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let mt=k.textures;for(let ft=0,St=mt.length;ft<St;ft++){let Rt=n.get(mt[ft]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(mt[ft])}n.remove(k)}let U=0;function O(){U=0}function H(){return U}function V(k){U=k}function Q(){let k=U;return k>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,k}function G(k){let N=[];return N.push(k.wrapS),N.push(k.wrapT),N.push(k.wrapR||0),N.push(k.magFilter),N.push(k.minFilter),N.push(k.anisotropy),N.push(k.internalFormat),N.push(k.format),N.push(k.type),N.push(k.generateMipmaps),N.push(k.mipmapsAutoUpdate),N.push(k.premultiplyAlpha),N.push(k.flipY),N.push(k.unpackAlignment),N.push(k.colorSpace),N.join()}function K(k,N){let it=n.get(k);if(k.isVideoTexture&&Me(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&it.__version!==k.version){let mt=k.image;if(mt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(it,k,N);return}}else k.isExternalTexture&&(it.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+N)}function j(k,N){let it=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&it.__version!==k.version){xt(it,k,N);return}else k.isExternalTexture&&(it.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+N)}function at(k,N){let it=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&it.__version!==k.version){xt(it,k,N);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+N)}function et(k,N){let it=n.get(k);if(k.version>0&&it.__version!==k.version){At(it,k,N);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+N)}let tt={[En]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},Ut={[Be]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[eu]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Ct={[ru]:i.NEVER,[_c]:i.ALWAYS,[au]:i.LESS,[mc]:i.LEQUAL,[ou]:i.EQUAL,[gc]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function Bt(k,N){let it=N.magFilter,mt=N.minFilter;if(N.type===In&&N.format!==jn&&N.format!==ri&&t.has("OES_texture_float_linear")===!1&&((it!==Be||mt!==Be&&mt!==ho)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=Be,mt=mt!==Be&&mt!==Je&&N.mipmaps.length>0?ho:Be),i.texParameteri(k,i.TEXTURE_WRAP_S,tt[N.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,tt[N.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,tt[N.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ut[it]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ut[mt]),N.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Ct[N.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Be||N.minFilter!==lc&&N.minFilter!==ts||N.type===In&&t.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function Vt(k,N){let it=!1;k.__webglInit===void 0&&(k.__webglInit=!0,N.addEventListener("dispose",p),z(N));let mt=N.source,ft=m.get(mt);ft===void 0&&(ft={},m.set(mt,ft));let St=G(N);if(St!==k.__cacheKey){ft[St]===void 0&&(ft[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),ft[St].usedTimes++;let Rt=ft[k.__cacheKey];Rt!==void 0&&(ft[k.__cacheKey].usedTimes--,Rt.usedTimes===0&&D(N)),k.__cacheKey=St,k.__webglTexture=ft[St].texture}return it}function st(k,N,it){return Math.floor(Math.floor(k/it)/N)}function _t(k,N,it,mt){let St=k.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,it,mt,N.data);else{St.sort((Gt,Y)=>Gt.start-Y.start);let Rt=0;for(let Gt=1;Gt<St.length;Gt++){let Y=St[Rt],lt=St[Gt],vt=Y.start+Y.count,Et=st(lt.start,N.width,4),Lt=st(Y.start,N.width,4);lt.start<=vt+1&&Et===Lt&&st(lt.start+lt.count-1,N.width,4)===Et?Y.count=Math.max(Y.count,lt.start+lt.count-Y.start):(++Rt,St[Rt]=lt)}St.length=Rt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let Gt=0,Y=St.length;Gt<Y;Gt++){let lt=St[Gt],vt=Math.floor(lt.start/4),Et=Math.ceil(lt.count/4),Lt=vt%N.width,Nt=Math.floor(vt/N.width),qt=Et,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,qt,yt,it,mt,N.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function xt(k,N,it){let mt=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(mt=i.TEXTURE_3D);let ft=Vt(k,N),St=N.source;e.bindTexture(mt,k.__webglTexture,i.TEXTURE0+it);let Rt=n.get(St);if(St.version!==Rt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+it),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let yt=me.getPrimaries(me.workingColorSpace),ne=N.colorSpace===On?null:me.getPrimaries(N.colorSpace),kt=N.colorSpace===On||yt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let dt=x(N.image,!1,s.maxTextureSize);dt=Xt(N,dt);let Tt=r.convert(N.format,N.colorSpace),Gt=r.convert(N.type),Y=T(N.internalFormat,Tt,Gt,N.normalized,N.colorSpace,N.isVideoTexture);Bt(mt,N);let lt,vt=N.mipmaps,Et=N.isVideoTexture!==!0,Lt=Rt.__version===void 0||ft===!0,Nt=St.dataReady,qt=S(N,dt);if(N.isDepthTexture)Y=f(N.format===ri,N.type),Lt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,Y,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Y,dt.width,dt.height,0,Tt,Gt,null));else if(N.isDataTexture)if(vt.length>0){Et&&Lt&&e.texStorage2D(i.TEXTURE_2D,qt,Y,vt[0].width,vt[0].height);for(let yt=0,ne=vt.length;yt<ne;yt++)lt=vt[yt],Et?Nt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Tt,Gt,lt.data):e.texImage2D(i.TEXTURE_2D,yt,Y,lt.width,lt.height,0,Tt,Gt,lt.data);N.generateMipmaps=!1}else Et?(Lt&&e.texStorage2D(i.TEXTURE_2D,qt,Y,dt.width,dt.height),Nt&&_t(N,dt,Tt,Gt)):e.texImage2D(i.TEXTURE_2D,0,Y,dt.width,dt.height,0,Tt,Gt,dt.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Et&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Y,vt[0].width,vt[0].height,dt.depth);for(let yt=0,ne=vt.length;yt<ne;yt++)if(lt=vt[yt],N.format!==Yn)if(Tt!==null)if(Et){if(Nt)if(N.layerUpdates.size>0){let kt=wc(lt.width,lt.height,N.format,N.type);for(let Dt of N.layerUpdates){let Jt=lt.data.subarray(Dt*kt/lt.data.BYTES_PER_ELEMENT,(Dt+1)*kt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Dt,lt.width,lt.height,1,Tt,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,lt.width,lt.height,dt.depth,Tt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Y,lt.width,lt.height,dt.depth,0,lt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,lt.width,lt.height,dt.depth,Tt,Gt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Y,lt.width,lt.height,dt.depth,0,Tt,Gt,lt.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Et&&Lt&&e.texStorage2D(i.TEXTURE_2D,qt,Y,vt[0].width,vt[0].height);for(let yt=0,ne=vt.length;yt<ne;yt++)lt=vt[yt],N.format!==Yn?Tt!==null?Et?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Tt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Y,lt.width,lt.height,0,lt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Nt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,lt.width,lt.height,Tt,Gt,lt.data):e.texImage2D(i.TEXTURE_2D,yt,Y,lt.width,lt.height,0,Tt,Gt,lt.data)}else if(N.isDataArrayTexture)if(Et){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Y,dt.width,dt.height,dt.depth),Nt)if(N.layerUpdates.size>0){let yt=wc(dt.width,dt.height,N.format,N.type);for(let ne of N.layerUpdates){let kt=dt.data.subarray(ne*yt/dt.data.BYTES_PER_ELEMENT,(ne+1)*yt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,dt.width,dt.height,1,Tt,Gt,kt)}N.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Tt,Gt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,dt.width,dt.height,dt.depth,0,Tt,Gt,dt.data);else if(N.isData3DTexture)Et?(Lt&&e.texStorage3D(i.TEXTURE_3D,qt,Y,dt.width,dt.height,dt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Tt,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Y,dt.width,dt.height,dt.depth,0,Tt,Gt,dt.data);else if(N.isFramebufferTexture){if(Lt)if(Et)e.texStorage2D(i.TEXTURE_2D,qt,Y,dt.width,dt.height);else{let yt=dt.width,ne=dt.height;for(let kt=0;kt<qt;kt++)e.texImage2D(i.TEXTURE_2D,kt,Y,yt,ne,0,Tt,Gt,null),yt>>=1,ne>>=1}}else if(N.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==yt){yt.appendChild(dt),_.add(N),yt.onpaint=Jt=>{let be=Jt.changedElements;for(let xn of _)be.includes(xn.image)&&(xn.needsUpdate=!0)},yt.requestPaint();return}let ne;try{ne=yt.getElementImageDefaultSize(dt)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;yt.requestPaint();return}let kt=Math.ceil(ne.width),Dt=Math.ceil(ne.height);if(kt===0||Dt===0)return;(Lt||k.__width!==kt||k.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=kt,k.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:kt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Lt){let yt=Yt(vt[0]);e.texStorage2D(i.TEXTURE_2D,qt,Y,yt.width,yt.height)}for(let yt=0,ne=vt.length;yt<ne;yt++)lt=vt[yt],Et?Nt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt,Gt,lt):e.texImage2D(i.TEXTURE_2D,yt,Y,Tt,Gt,lt);N.generateMipmaps=!1}else if(Et){if(Lt){let yt=Yt(dt);e.texStorage2D(i.TEXTURE_2D,qt,Y,yt.width,yt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Gt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Y,Tt,Gt,dt);b(N)&&N.mipmapsAutoUpdate===!0&&M(mt),Rt.__version=St.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function At(k,N,it){if(N.image.length!==6)return;let mt=Vt(k,N),ft=N.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+it);let St=n.get(ft);if(ft.version!==St.__version||mt===!0){e.activeTexture(i.TEXTURE0+it);let Rt=me.getPrimaries(me.workingColorSpace),ht=N.colorSpace===On?null:me.getPrimaries(N.colorSpace),dt=N.colorSpace===On||Rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Tt=N.isCompressedTexture||N.image[0].isCompressedTexture,Gt=N.image[0]&&N.image[0].isDataTexture,Y=[];for(let Dt=0;Dt<6;Dt++)!Tt&&!Gt?Y[Dt]=x(N.image[Dt],!0,s.maxCubemapSize):Y[Dt]=Gt?N.image[Dt].image:N.image[Dt],Y[Dt]=Xt(N,Y[Dt]);let lt=Y[0],vt=r.convert(N.format,N.colorSpace),Et=r.convert(N.type),Lt=T(N.internalFormat,vt,Et,N.normalized,N.colorSpace),Nt=N.isVideoTexture!==!0,qt=St.__version===void 0||mt===!0,yt=ft.dataReady,ne=S(N,lt);Bt(i.TEXTURE_CUBE_MAP,N);let kt;if(N.isDepthTexture){if(Lt=f(N.format===ri,N.type),qt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,lt.width,lt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,lt.width,lt.height,0,vt,Et,null)}else if(Tt){Nt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Lt,lt.width,lt.height);for(let Dt=0;Dt<6;Dt++){kt=Y[Dt].mipmaps;for(let Jt=0;Jt<kt.length;Jt++){let be=kt[Jt];N.format!==Yn?vt!==null?Nt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,0,0,be.width,be.height,vt,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,Lt,be.width,be.height,0,be.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,0,0,be.width,be.height,vt,Et,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt,Lt,be.width,be.height,0,vt,Et,be.data)}}}else{if(kt=N.mipmaps,Nt&&qt){kt.length>0&&ne++;let Dt=Yt(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Lt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Gt){Nt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,Y[Dt].width,Y[Dt].height,vt,Et,Y[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,Y[Dt].width,Y[Dt].height,0,vt,Et,Y[Dt].data);for(let Jt=0;Jt<kt.length;Jt++){let xn=kt[Jt].image[Dt].image;Nt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,0,0,xn.width,xn.height,vt,Et,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,Lt,xn.width,xn.height,0,vt,Et,xn.data)}}else{Nt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,vt,Et,Y[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,vt,Et,Y[Dt]);for(let Jt=0;Jt<kt.length;Jt++){let be=kt[Jt];Nt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,0,0,vt,Et,be.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Jt+1,Lt,vt,Et,be.image[Dt])}}}b(N)&&N.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),St.__version=ft.version,N.onUpdate&&N.onUpdate(N)}k.__version=N.version}function bt(k,N,it,mt,ft,St){let Rt=r.convert(it.format,it.colorSpace),ht=r.convert(it.type),dt=T(it.internalFormat,Rt,ht,it.normalized,it.colorSpace),Tt=n.get(N),Gt=n.get(it);if(Gt.__renderTarget=N,!Tt.__hasExternalTextures){let Y=Math.max(1,N.width>>St),lt=Math.max(1,N.height>>St);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,St,dt,Y,lt,N.depth,0,Rt,ht,null):e.texImage2D(ft,St,dt,Y,lt,0,Rt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Mt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,Gt.__webglTexture,0,xe(N)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,Gt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(k,N,it){if(i.bindRenderbuffer(i.RENDERBUFFER,k),N.depthBuffer){let mt=N.depthTexture,ft=mt&&mt.isDepthTexture?mt.type:null,St=f(N.stencilBuffer,ft),Rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(N),St,N.width,N.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(N),St,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,St,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,k)}else{let mt=N.textures;for(let ft=0;ft<mt.length;ft++){let St=mt[ft],Rt=r.convert(St.format,St.colorSpace),ht=r.convert(St.type),dt=T(St.internalFormat,Rt,ht,St.normalized,St.colorSpace);Mt(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(N),dt,N.width,N.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(N),dt,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,dt,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(k,N,it){let mt=N.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(N.depthTexture);ft.__renderTarget=N;let St=mt?N.depthTexture.image[0]:N.depthTexture.image;(!ft.__webglTexture||St.width!==N.width||St.height!==N.height)&&(St.width=N.width,St.height=N.height,N.depthTexture.needsUpdate=!0),mt?et(N.depthTexture,0):K(N.depthTexture,0);let Rt=ft.__webglTexture,ht=xe(N),dt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+it:i.TEXTURE_2D,Tt=N.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===jn)Mt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,dt,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,dt,Rt,0);else if(N.depthTexture.format===ri)Mt(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,dt,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,dt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(k){let N=n.get(k),it=k.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==k.depthTexture){let mt=k.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),mt){let ft=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,mt.removeEventListener("dispose",ft)};mt.addEventListener("dispose",ft),N.__depthDisposeCallback=ft}N.__boundDepthTexture=mt}if(k.depthTexture&&!N.__autoAllocateDepthBuffer)if(it)for(let mt=0;mt<6;mt++)ut(N.__webglFramebuffer[mt],k,mt);else k.texture.mipmaps.length>0?ut(N.__webglFramebuffer[0],k,0):ut(N.__webglFramebuffer,k,0);else if(it){N.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[mt]),N.__webglDepthbuffer[mt]===void 0)N.__webglDepthbuffer[mt]=i.createRenderbuffer(),ct(N.__webglDepthbuffer[mt],k,!1);else{let ft=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=N.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),ct(N.__webglDepthbuffer,k,!1);else{let ft=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(k,N,it){let mt=n.get(k);N!==void 0&&bt(mt.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&It(k)}function Wt(k){let N=k.texture,it=n.get(k),mt=n.get(N);k.addEventListener("dispose",y),z(k);let ft=k.textures,St=k.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=N.version,a.memory.textures++),St){it.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(N.mipmaps.length>0){it.__webglFramebuffer[ht]=[];for(let dt=0;dt<N.mipmaps.length;dt++)it.__webglFramebuffer[ht][dt]=i.createFramebuffer()}else it.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(N.mipmaps.length>0){it.__webglFramebuffer=[];for(let ht=0;ht<N.mipmaps.length;ht++)it.__webglFramebuffer[ht]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ht=0,dt=ft.length;ht<dt;ht++){let Tt=n.get(ft[ht]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Mt(k)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let ht=0;ht<ft.length;ht++){let dt=ft[ht];it.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[ht]);let Tt=r.convert(dt.format,dt.colorSpace),Gt=r.convert(dt.type),Y=T(dt.internalFormat,Tt,Gt,dt.normalized,dt.colorSpace,k.isXRRenderTarget===!0),lt=xe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Y,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,it.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(it.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,N);for(let ht=0;ht<6;ht++)if(N.mipmaps.length>0)for(let dt=0;dt<N.mipmaps.length;dt++)bt(it.__webglFramebuffer[ht][dt],k,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else bt(it.__webglFramebuffer[ht],k,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);b(N)?M(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ht=0,dt=ft.length;ht<dt;ht++){let Tt=ft[ht],Gt=n.get(Tt),Y=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Y=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,Gt.__webglTexture),Bt(Y,Tt),bt(it.__webglFramebuffer,k,Tt,i.COLOR_ATTACHMENT0+ht,Y,0),b(Tt)&&M(Y)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ht=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,mt.__webglTexture),Bt(ht,N),N.mipmaps.length>0)for(let dt=0;dt<N.mipmaps.length;dt++)bt(it.__webglFramebuffer[dt],k,N,i.COLOR_ATTACHMENT0,ht,dt);else bt(it.__webglFramebuffer,k,N,i.COLOR_ATTACHMENT0,ht,0);b(N)?M(ht):N.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&It(k)}function W(k){let N=k.textures;for(let it=0,mt=N.length;it<mt;it++){let ft=N[it];if(b(ft)&&ft.mipmapsAutoUpdate===!0){let St=E(k),Rt=n.get(ft).__webglTexture;e.bindTexture(St,Rt),M(St),e.unbindTexture()}}}let $t=[];function ee(k){if(k.samples>0){if(Mt(k)===!1){let N=k.textures,it=k.width,mt=k.height,ft=i.COLOR_BUFFER_BIT,St=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(k),ht=N.length>1;if(ht)for(let Tt=0;Tt<N.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<N.length;Tt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Gt=n.get(N[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,it,mt,0,0,it,mt,ft,i.NEAREST),c===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+Tt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&$t.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Tt=0;Tt<N.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Gt=n.get(N[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let N=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function xe(k){return Math.min(s.maxSamples,k.samples)}function Mt(k){let N=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Me(k){let N=a.render.frame;u.get(k)!==N&&(u.set(k,N),k.update())}function Xt(k,N){let it=k.colorSpace,mt=k.format,ft=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||it!==sr&&it!==On&&(me.getTransfer(it)===ye?(mt!==Yn||ft!==mn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",it)),N}function Yt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=O,this.getTextureUnits=H,this.setTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=j,this.setTexture3D=at,this.setTextureCube=et,this.rebindTextures=zt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Mt,this.dispose=C}function a_(i,t){function e(n,s=On){let r,a=me.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===Yn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===zr||n===kr||n===Gr||n===Hr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===yo||n===Mo||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===Eo||n===wo||n===To||n===Ao||n===Vr||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===Eo)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===zo||n===ko||n===Go||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Yo||n===Wr||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,_=null,d=null,m=null,v=null,A=typeof XRWebGLBinding<"u",g=new Uc,l={},x=e.getContextAttributes(),b=null,M=null,E=[],T=[],f=new wt,S=null,z=null,w=new cn;w.viewport=new Ae;let p=new cn;p.viewport=new Ae;let y=[w,p],R=new co,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let K=E[G];return K===void 0&&(K=new Is,E[G]=K),K.getTargetRaySpace()},this.getControllerGrip=function(G){let K=E[G];return K===void 0&&(K=new Is,E[G]=K),K.getGripSpace()},this.getHand=function(G){let K=E[G];return K===void 0&&(K=new Is,E[G]=K),K.getHandSpace()};function L(G){let K=T.indexOf(G.inputSource);if(K===-1)return;let j=E[K];j!==void 0&&(j.update(G.inputSource,G.frame,h||a),j.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let G=0;G<E.length;G++){let K=T[G];K!==null&&(T[G]=null,E[G].disconnect(K))}P=null,C=null,g.reset();for(let G in l)delete l[G];if(t.setRenderTarget(b),m=null,d=null,_=null,s=null,M=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),z!==null){let G=z.camera;G.fov=z.fov,G.zoom=z.zoom,G.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return _===null&&A&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,at=null,et=null;x.depth&&(et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?ri:jn,at=x.stencil?es:qn);let tt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};_=this.getBinding(),d=_.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new wn(d.textureWidth,d.textureHeight,{format:Yn,type:mn,depthTexture:new _i(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new wn(m.framebufferWidth,m.framebufferHeight,{format:Yn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(G){for(let K=0;K<G.removed.length;K++){let j=G.removed[K],at=T.indexOf(j);at>=0&&(T[at]=null,E[at].disconnect(j))}for(let K=0;K<G.added.length;K++){let j=G.added[K],at=T.indexOf(j);if(at===-1){for(let tt=0;tt<E.length;tt++)if(tt>=T.length){T.push(j),at=tt;break}else if(T[tt]===null){T[tt]=j,at=tt;break}if(at===-1)break}let et=E[at];et&&et.connect(j)}}function U(G,K){K===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(K.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let K=G.near,j=G.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(j=g.depthFar)),R.near=p.near=w.near=K,R.far=p.far=w.far=j,(P!==R.near||C!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,C=R.far),R.layers.mask=G.layers.mask|6,w.layers.mask=R.layers.mask&-5,p.layers.mask=R.layers.mask&-3;let at=G.parent,et=R.cameras;U(R,at);for(let tt=0;tt<et.length;tt++)U(et[tt],at);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),z===null&&G.isPerspectiveCamera&&(z={camera:G,fov:G.fov,zoom:G.zoom}),O(G,R,at)};function O(G,K,j){j===null?G.matrix.copy(K.matrixWorld):(G.matrix.copy(j.matrixWorld),G.matrix.invert(),G.matrix.multiply(K.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(K.projectionMatrix),G.projectionMatrixInverse.copy(K.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Oa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(G){return l[G]};let H=null;function V(G,K){if(u=K.getViewerPose(h||a),v=K,u!==null){let j=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let at=!1;j.length!==R.cameras.length&&(R.cameras.length=0,at=!0);for(let Ct=0;Ct<j.length;Ct++){let Bt=j[Ct],Vt=null;if(m!==null)Vt=m.getViewport(Bt);else{let _t=_.getViewSubImage(d,Bt);Vt=_t.viewport,Ct===0&&(t.setRenderTargetTextures(M,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(M))}let st=y[Ct];st===void 0&&(st=new cn,st.layers.enable(Ct),st.viewport=new Ae,y[Ct]=st),st.matrix.fromArray(Bt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Bt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ct===0&&(R.matrix.copy(st.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),at===!0&&R.cameras.push(st)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){_=n.getBinding();let Ct=_.getDepthInformation(j[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,s.renderState)}if(et&&et.includes("camera-access")&&A){t.state.unbindTexture(),_=n.getBinding();for(let Ct=0;Ct<j.length;Ct++){let Bt=j[Ct].camera;if(Bt){let Vt=l[Bt];Vt||(Vt=new _r,l[Bt]=Vt);let st=_.getCameraImage(Bt);Vt.sourceTexture=st}}}}for(let j=0;j<E.length;j++){let at=T[j],et=E[j];at!==null&&et!==void 0&&et.update(at,K,h||a)}H&&H(G,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let Q=new Wu;Q.setAnimationLoop(V),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}},c_=new ge,td=new jt;td.set(-1,0,0,0,1,0,0,0,1);function h_(i,t){function e(g,l){g.matrixAutoUpdate===!0&&g.updateMatrix(),l.value.copy(g.matrix)}function n(g,l){l.color.getRGB(g.fogColor.value,bc(i)),l.isFog?(g.fogNear.value=l.near,g.fogFar.value=l.far):l.isFogExp2&&(g.fogDensity.value=l.density)}function s(g,l,x,b,M){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?r(g,l):l.isMeshLambertMaterial?(r(g,l),l.envMap&&(g.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(g,l),_(g,l)):l.isMeshPhongMaterial?(r(g,l),u(g,l),l.envMap&&(g.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(g,l),d(g,l),l.isMeshPhysicalMaterial&&m(g,l,M)):l.isMeshMatcapMaterial?(r(g,l),v(g,l)):l.isMeshDepthMaterial?r(g,l):l.isMeshDistanceMaterial?(r(g,l),A(g,l)):l.isMeshNormalMaterial?r(g,l):l.isLineBasicMaterial?(a(g,l),l.isLineDashedMaterial&&o(g,l)):l.isPointsMaterial?c(g,l,x,b):l.isSpriteMaterial?h(g,l):l.isShadowMaterial?(g.color.value.copy(l.color),g.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(g,l){g.opacity.value=l.opacity,l.color&&g.diffuse.value.copy(l.color),l.emissive&&g.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(g.map.value=l.map,e(l.map,g.mapTransform)),l.alphaMap&&(g.alphaMap.value=l.alphaMap,e(l.alphaMap,g.alphaMapTransform)),l.bumpMap&&(g.bumpMap.value=l.bumpMap,e(l.bumpMap,g.bumpMapTransform),g.bumpScale.value=l.bumpScale,l.side===un&&(g.bumpScale.value*=-1)),l.normalMap&&(g.normalMap.value=l.normalMap,e(l.normalMap,g.normalMapTransform),g.normalScale.value.copy(l.normalScale),l.side===un&&g.normalScale.value.negate()),l.displacementMap&&(g.displacementMap.value=l.displacementMap,e(l.displacementMap,g.displacementMapTransform),g.displacementScale.value=l.displacementScale,g.displacementBias.value=l.displacementBias),l.emissiveMap&&(g.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,g.emissiveMapTransform)),l.specularMap&&(g.specularMap.value=l.specularMap,e(l.specularMap,g.specularMapTransform)),l.alphaTest>0&&(g.alphaTest.value=l.alphaTest);let x=t.get(l),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(td),g.reflectivity.value=l.reflectivity,g.ior.value=l.ior,g.refractionRatio.value=l.refractionRatio),l.lightMap&&(g.lightMap.value=l.lightMap,g.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,g.lightMapTransform)),l.aoMap&&(g.aoMap.value=l.aoMap,g.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,g.aoMapTransform))}function a(g,l){g.diffuse.value.copy(l.color),g.opacity.value=l.opacity,l.map&&(g.map.value=l.map,e(l.map,g.mapTransform))}function o(g,l){g.dashSize.value=l.dashSize,g.totalSize.value=l.dashSize+l.gapSize,g.scale.value=l.scale}function c(g,l,x,b){g.diffuse.value.copy(l.color),g.opacity.value=l.opacity,g.size.value=l.size*x,g.scale.value=b*.5,l.map&&(g.map.value=l.map,e(l.map,g.uvTransform)),l.alphaMap&&(g.alphaMap.value=l.alphaMap,e(l.alphaMap,g.alphaMapTransform)),l.alphaTest>0&&(g.alphaTest.value=l.alphaTest)}function h(g,l){g.diffuse.value.copy(l.color),g.opacity.value=l.opacity,g.rotation.value=l.rotation,l.map&&(g.map.value=l.map,e(l.map,g.mapTransform)),l.alphaMap&&(g.alphaMap.value=l.alphaMap,e(l.alphaMap,g.alphaMapTransform)),l.alphaTest>0&&(g.alphaTest.value=l.alphaTest)}function u(g,l){g.specular.value.copy(l.specular),g.shininess.value=Math.max(l.shininess,1e-4)}function _(g,l){l.gradientMap&&(g.gradientMap.value=l.gradientMap)}function d(g,l){g.metalness.value=l.metalness,l.metalnessMap&&(g.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,g.metalnessMapTransform)),g.roughness.value=l.roughness,l.roughnessMap&&(g.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,g.roughnessMapTransform)),l.envMap&&(g.envMapIntensity.value=l.envMapIntensity)}function m(g,l,x){g.ior.value=l.ior,l.diffuseRoughness>0&&(g.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=l.diffuseRoughnessMap,e(l.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),l.sheen>0&&(g.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),g.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(g.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,g.sheenColorMapTransform)),l.sheenRoughnessMap&&(g.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,g.sheenRoughnessMapTransform))),l.clearcoat>0&&(g.clearcoat.value=l.clearcoat,g.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(g.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,g.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(g.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===un&&g.clearcoatNormalScale.value.negate())),l.dispersion>0&&(g.dispersion.value=l.dispersion),l.retroreflectivity>0&&(g.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(g.iridescence.value=l.iridescence,g.iridescenceIOR.value=l.iridescenceIOR,g.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(g.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,g.iridescenceMapTransform)),l.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),l.transmission>0&&(g.transmission.value=l.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),l.transmissionMap&&(g.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,g.transmissionMapTransform)),g.thickness.value=l.thickness,l.thicknessMap&&(g.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=l.attenuationDistance,g.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(g.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(g.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=l.specularIntensity,g.specularColor.value.copy(l.specularColor),l.specularColorMap&&(g.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,g.specularColorMapTransform)),l.specularIntensityMap&&(g.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,l){l.matcap&&(g.matcap.value=l.matcap)}function A(g,l){let x=t.get(l).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,t,e,n){let s={},r={};function a(x,b){let M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,b){let M=s[x.id];M===void 0&&(v(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(x,E);let T=t.render.frame;r[x.id]!==T&&(h(x),r[x.id]=T)}function c(x){let b=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function h(x){let b=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,f=M.length;T<f;T++){let S=M[T];if(Array.isArray(S))for(let z=0,w=S.length;z<w;z++)u(S[z],T,z,E);else u(S,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,M,E){if(d(x,b,M,E)===!0){let T=x.__offset,f=x.value;if(Array.isArray(f)){let S=0;for(let z=0;z<f.length;z++){let w=f[z],p=A(w,!0);_(w,x.__data,S),S+=p.storage/Float32Array.BYTES_PER_ELEMENT}}else _(f,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function _(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function d(x,b,M,E){let T=x.value,f=b+"_"+M;if(Array.isArray(T)){E[f]===void 0&&(E[f]=[]);let S=E[f],z=!1;for(let w=0;w<T.length;w++)m(T[w],S,w)===!0&&(z=!0);return z}return m(T,E,f)}function m(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let E=b[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function v(x){let b=x.uniforms,M=0,E=16;for(let f=0,S=b.length;f<S;f++){let z=Array.isArray(b[f])?b[f]:[b[f]];for(let w=0,p=z.length;w<p;w++){let y=z[w],R=Array.isArray(y.value)?y.value:[y.value],P=Array.isArray(b[f])||Array.isArray(y.value),C=M;for(let D=0,B=R.length;D<B;D++){let U=R[D],O=A(U,P),H=M%E,V=H%O.boundary,Q=H+V;M+=V,Q!==0&&E-Q<O.storage&&(M+=E-Q),D===0&&(C=M),M+=O.storage}let L=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new L((M-C)/Float32Array.BYTES_PER_ELEMENT),y.__offset=C}}let T=M%E;return T>0&&(M+=E-T),x.__size=M,x.__cache={},this}function A(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let b=x.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function l(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:l}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function f_(){return ai===null&&(ai=new dr(d_,16,16,Bi,Pn),ai.name="DFG_LUT",ai.minFilter=Je,ai.magFilter=Je,ai.wrapS=Dn,ai.wrapT=Dn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var el=class{constructor(t={}){let{canvas:e=uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:d=!1,outputBufferType:m=mn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let A=m,g=new Set([xo,_o,go]),l=new Set([mn,qn,Bs,es,fo,po]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,f=[],S=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,p=!1,y=null,R=null,P=null,C=null;this._outputColorSpace=Te;let L=0,D=0,B=null,U=-1,O=null,H=new Ae,V=new Ae,Q=null,G=new ie(0),K=0,j=e.width,at=e.height,et=1,tt=null,Ut=null,Ct=new Ae(0,0,j,at),Bt=new Ae(0,0,j,at),Vt=!1,st=new Ci,_t=new Ha,xt=!1,At=!1,bt=new ge,ct=new J,ut=new Ae,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Wt(){return B===null?et:1}let W=n;function $t(F,$){return e.getContext(F,$)}let ee,xe,Mt,Me,Xt,Yt,k,N,it,mt,ft,St,Rt,ht,dt,Tt,Gt,Y,lt,vt,Et,Lt,Nt;try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),W===null){let $="webgl2";if(W=$t($,F),W===null)throw $t($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(F){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Zt("WebGLRenderer: "+F.message),F}function qt(){ee=new E0(W),ee.init(),Et=new a_(W,ee),xe=new f0(W,ee,t,Et),Mt=new s_(W,ee),xe.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),R=W.createFramebuffer(),P=W.createFramebuffer(),C=W.createFramebuffer(),Me=new A0(W),Xt=new Wg,Yt=new r_(W,ee,Mt,Xt,xe,Et,Me),k=new S0(w),N=new Tf(W),Lt=new u0(W,N),it=new w0(W,N,Me,Lt),mt=new C0(W,it,N,Lt,Me),Y=new R0(W,xe,Yt),dt=new p0(Xt),ft=new Vg(w,k,ee,xe,Lt,dt),St=new h_(w,Xt),Rt=new qg,ht=new Qg(ee),Gt=new h0(w,k,Mt,mt,v,c),Tt=new i_(w,mt,xe),Nt=new u_(W,Me,xe,Mt),lt=new d0(W,ee,Me),vt=new T0(W,ee,Me),Me.programs=ft.programs,w.capabilities=xe,w.extensions=ee,w.properties=Xt,w.renderLists=Rt,w.shadowMap=Tt,w.state=Mt,w.info=Me}A!==mn&&(z=new P0(A,e.width,e.height,o,s,r));let yt=new Fc(w,W);this.xr=yt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let F=ee.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ee.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(F){F===void 0||F===et||(et=F,this.setSize(j,at,!1))},this.getSize=function(F){return F.set(j,at)},this.setSize=function(F,$,rt=!0){if(yt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=F,at=$,e.width=Math.floor(F*et),e.height=Math.floor($*et),rt===!0&&(e.style.width=F+"px",e.style.height=$+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,F,$)},this.getDrawingBufferSize=function(F){return F.set(j*et,at*et).floor()},this.setDrawingBufferSize=function(F,$,rt){j=F,at=$,et=rt,e.width=Math.floor(F*rt),e.height=Math.floor($*rt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,F,$)},this.setEffects=function(F){if(A===mn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let $=0;$<F.length;$++)if(F[$].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(H)},this.getViewport=function(F){return F.copy(Ct)},this.setViewport=function(F,$,rt,nt){F.isVector4?Ct.set(F.x,F.y,F.z,F.w):Ct.set(F,$,rt,nt),Mt.viewport(H.copy(Ct).multiplyScalar(Wt()).round())},this.getScissor=function(F){return F.copy(Bt)},this.setScissor=function(F,$,rt,nt){F.isVector4?Bt.set(F.x,F.y,F.z,F.w):Bt.set(F,$,rt,nt),Mt.scissor(V.copy(Bt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(F){Mt.setScissorTest(Vt=F)},this.setOpaqueSort=function(F){tt=F},this.setTransparentSort=function(F){Ut=F},this.getClearColor=function(F){return F.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(F=!0,$=!0,rt=!0){let nt=0;if(F){let I=!1;if(B!==null){let q=B.texture.format;I=g.has(q)}if(I){let q=B.texture.type,X=l.has(q),Z=Gt.getClearColor(),ot=Gt.getClearAlpha(),gt=Z.r,pt=Z.g,Ht=Z.b;X?(x[0]=gt,x[1]=pt,x[2]=Ht,x[3]=ot,W.clearBufferuiv(W.COLOR,0,x)):(b[0]=gt,b[1]=pt,b[2]=Ht,b[3]=ot,W.clearBufferiv(W.COLOR,0,b))}else nt|=W.COLOR_BUFFER_BIT}$&&(nt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(nt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&W.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),y=F},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),z!==null&&z.dispose(),Gt.dispose(),Rt.dispose(),ht.dispose(),Yt.dispose(),Xt.dispose(),k.dispose(),mt.dispose(),it.dispose(),Lt.dispose(),Nt.dispose(),ft.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",yi),yt.removeEventListener("sessionend",Gi),kn.stop()};function ne(F){F.preventDefault(),vc("WebGLRenderer: Context Lost."),p=!0}function kt(){vc("WebGLRenderer: Context Restored."),p=!1;let F=Me.autoReset,$=Tt.enabled,rt=Tt.autoUpdate,nt=Tt.needsUpdate,I=Tt.type;qt(),Me.autoReset=F,Tt.enabled=$,Tt.autoUpdate=rt,Tt.needsUpdate=nt,Tt.type=I}function Dt(F){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Jt(F){let $=F.target;$.removeEventListener("dispose",Jt),be($)}function be(F){xn(F),Xt.remove(F)}function xn(F){let $=Xt.get(F).programs;$!==void 0&&($.forEach(function(rt){ft.releaseProgram(rt)}),(F.isShaderMaterial||F.isNodeMaterial)&&ft.releaseShaderCache(F))}this.renderBufferDirect=function(F,$,rt,nt,I,q){$===null&&($=It);let X=I.isMesh&&I.matrixWorld.determinantAffine()<0,Z=cl(F,$,rt,nt,I);Mt.setMaterial(nt,X);let ot=rt.index,gt=1;if(nt.wireframe===!0){if(ot=it.getWireframeAttribute(rt),ot===void 0)return;gt=2}let pt=rt.drawRange,Ht=rt.attributes.position,Pt=pt.start*gt,Kt=(pt.start+pt.count)*gt;q!==null&&(Pt=Math.max(Pt,q.start*gt),Kt=Math.min(Kt,(q.start+q.count)*gt)),ot!==null?(Pt=Math.max(Pt,0),Kt=Math.min(Kt,ot.count)):Ht!=null&&(Pt=Math.max(Pt,0),Kt=Math.min(Kt,Ht.count));let _e=Kt-Pt;if(_e<0||_e===1/0)return;Lt.setup(I,nt,Z,rt,ot);let fe,oe=lt;if(ot!==null&&(fe=N.get(ot),oe=vt,oe.setIndex(fe)),I.isMesh)nt.wireframe===!0?(Mt.setLineWidth(nt.wireframeLinewidth*Wt()),oe.setMode(W.LINES)):oe.setMode(W.TRIANGLES);else if(I.isLine){let De=nt.linewidth;De===void 0&&(De=1),Mt.setLineWidth(De*Wt()),I.isLineSegments?oe.setMode(W.LINES):I.isLineLoop?oe.setMode(W.LINE_LOOP):oe.setMode(W.LINE_STRIP)}else I.isPoints?oe.setMode(W.POINTS):I.isSprite&&oe.setMode(W.TRIANGLES);if(I.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))oe.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let De=I._multiDrawStarts,Ot=I._multiDrawCounts,ze=I._multiDrawCount,re=ot?N.get(ot).bytesPerElement:1,vn=Xt.get(nt).currentProgram.getUniforms();for(let we=0;we<ze;we++)vn.setValue(W,"_gl_DrawID",we),oe.render(De[we]/re,Ot[we])}else if(I.isInstancedMesh)oe.renderInstances(Pt,_e,I.count);else if(rt.isInstancedBufferGeometry){let De=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ot=Math.min(rt.instanceCount,De);oe.renderInstances(Pt,_e,Ot)}else oe.render(Pt,_e)};function Jr(F,$,rt,nt){y!==null&&F.isNodeMaterial&&y.setObject(nt,F),xt===!0&&dt.setState(F,rt,!1),F.transparent===!0&&F.side===Bn&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,hi(F,$,nt),F.side=Ni,F.needsUpdate=!0,hi(F,$,nt),F.side=Bn):hi(F,$,nt)}this.compile=function(F,$,rt=null){rt===null&&(rt=F),y!==null&&y.renderStart(F,$,rt),T=ht.get(rt),T.init($),S.push(T),rt.traverseVisible(function(I){I.isLight&&I.layers.test($.layers)&&(T.pushLight(I),I.castShadow&&T.pushShadow(I))}),F!==rt&&F.traverseVisible(function(I){I.isLight&&I.layers.test($.layers)&&(T.pushLight(I),I.castShadow&&T.pushShadow(I))}),T.setupLights(),y!==null&&y.updateLights(T.state.lightsArray),At=this.localClippingEnabled,xt=dt.init(this.clippingPlanes,At),xt===!0&&dt.setGlobalState(this.clippingPlanes,$),y!==null&&Tt.render(T.state.shadowsArray,rt,$);let nt=new Set;return F.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let q=I.material;if(q)if(Array.isArray(q))for(let X=0;X<q.length;X++){let Z=q[X];Jr(Z,rt,$,I),nt.add(Z)}else Jr(q,rt,$,I),nt.add(q)}),T=S.pop(),y!==null&&y.renderEnd(),nt},this.compileAsync=function(F,$,rt=null){let nt=this.compile(F,$,rt);return new Promise(I=>{function q(){if(nt.forEach(function(X){let ot=Xt.get(X).currentProgram;(ot===void 0||ot.isReady())&&nt.delete(X)}),nt.size===0){I(F);return}setTimeout(q,10)}ee.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let rs=null;function vi(F){rs&&rs(F)}function yi(){kn.stop()}function Gi(){kn.start()}let kn=new Wu;kn.setAnimationLoop(vi),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(F){rs=F,yt.setAnimationLoop(F),F===null?kn.stop():kn.start()},yt.addEventListener("sessionstart",yi),yt.addEventListener("sessionend",Gi),this.render=function(F,$){if($!==void 0&&$.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;y!==null&&y.renderStart(F,$);let rt=yt.enabled===!0&&yt.isPresenting===!0,nt=z!==null&&(B===null||rt)&&z.begin(w,B);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera($),$=yt.getCamera()),F.isScene===!0&&F.onBeforeRender(w,F,$,B),T=ht.get(F,S.length),T.init($),T.state.textureUnits=Yt.getTextureUnits(),S.push(T),bt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?_t.setFromArrayCamera($):st.setFromProjectionMatrix(bt,Nn,$.reversedDepth),At=this.localClippingEnabled,xt=dt.init(this.clippingPlanes,At),E=Rt.get(F,f.length),E.init(),f.push(E),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let X=w.xr.getDepthSensingMesh();X!==null&&fn(X,$,-1/0,w.sortObjects)}fn(F,$,0,w.sortObjects),E.finish(),y!==null&&y.updateLights(T.state.lightsArray),w.sortObjects===!0&&E.sort(tt,Ut),zt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,zt&&Gt.addToRenderList(E,F),this.info.autoReset===!0&&this.info.reset(),xt===!0&&dt.beginShadows();let I=T.state.shadowsArray;if(Tt.render(I,F,$),xt===!0&&dt.endShadows(),(nt&&z.hasRenderPass())===!1){let X=E.opaque,Z=E.transmissive;if(T.setupLights(),$.isArrayCamera){let ot=$.cameras;if(Z.length>0)for(let gt=0,pt=ot.length;gt<pt;gt++){let Ht=ot[gt];Ws(X,Z,F,Ht)}zt&&Gt.render(F);for(let gt=0,pt=ot.length;gt<pt;gt++){let Ht=ot[gt];Hi(E,F,Ht,Ht.viewport)}}else Z.length>0&&Ws(X,Z,F,$),zt&&Gt.render(F),Hi(E,F,$)}B!==null&&D===0&&(Yt.updateMultisampleRenderTarget(B),Yt.updateRenderTargetMipmap(B)),nt&&z.end(w),F.isScene===!0&&F.onAfterRender(w,F,$),Lt.resetDefaultState(),U=-1,O=null,S.pop(),S.length>0?(T=S[S.length-1],Yt.setTextureUnits(T.state.textureUnits),xt===!0&&dt.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,y!==null&&y.renderEnd()};function fn(F,$,rt,nt){if(F.visible===!1)return;if(F.layers.test($.layers)){if(F.isGroup)rt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update($);else if(F.isLight)T.pushLight(F),F.castShadow&&T.pushShadow(F);else if(F.isSprite){let X=$.isArrayCamera?_t:st;if(!F.frustumCulled||F.intersectsFrustum(X)){nt&&ut.setFromMatrixPosition(F.matrixWorld).applyMatrix4(bt);let Z=mt.update(F),ot=F.material;ot.visible&&E.push(F,Z,ot,rt,ut.z,null,$)}}else if(F.isMesh||F.isLine||F.isPoints){let X=$.isArrayCamera?_t:st;if(!F.frustumCulled||F.intersectsFrustum(X)){let Z=mt.update(F),ot=F.material;if(nt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ut.copy(F.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),ut.copy(Z.boundingSphere.center)),ut.applyMatrix4(F.matrixWorld).applyMatrix4(bt)),Array.isArray(ot)){let gt=Z.groups;for(let pt=0,Ht=gt.length;pt<Ht;pt++){let Pt=gt[pt],Kt=ot[Pt.materialIndex];Kt&&Kt.visible&&E.push(F,Z,Kt,rt,ut.z,Pt,$)}}else ot.visible&&E.push(F,Z,ot,rt,ut.z,null,$)}}}let q=F.children;for(let X=0,Z=q.length;X<Z;X++)fn(q[X],$,rt,nt)}function Hi(F,$,rt,nt){let{opaque:I,transmissive:q,transparent:X}=F;T.setupLightsView(rt),xt===!0&&dt.setGlobalState(w.clippingPlanes,rt),nt&&Mt.viewport(H.copy(nt)),I.length>0&&Mi(I,$,rt),q.length>0&&Mi(q,$,rt),X.length>0&&Mi(X,$,rt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ws(F,$,rt,nt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[nt.id]===void 0){let Pt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[nt.id]=new wn(1,1,{generateMipmaps:!0,type:Pt?Pn:mn,minFilter:ts,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let q=T.state.transmissionRenderTarget[nt.id],X=nt.viewport||H;q.setSize(X.z*w.transmissionResolutionScale,X.w*w.transmissionResolutionScale);let Z=w.getRenderTarget(),ot=w.getActiveCubeFace(),gt=w.getActiveMipmapLevel();w.setRenderTarget(q),w.getClearColor(G),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),zt&&Gt.render(rt);let pt=w.toneMapping;w.toneMapping=si;let Ht=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),T.setupLightsView(nt),xt===!0&&dt.setGlobalState(w.clippingPlanes,nt),Mi(F,rt,nt),Yt.updateMultisampleRenderTarget(q),Yt.updateRenderTargetMipmap(q),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Kt=0,_e=$.length;Kt<_e;Kt++){let fe=$[Kt],{object:oe,geometry:De,material:Ot,group:ze}=fe;if(Ot.side===Bn&&oe.layers.test(nt.layers)){let re=Ot.side;Ot.side=un,Ot.needsUpdate=!0,as(oe,rt,nt,De,Ot,ze),Ot.side=re,Ot.needsUpdate=!0,Pt=!0}}Pt===!0&&(Yt.updateMultisampleRenderTarget(q),Yt.updateRenderTargetMipmap(q))}w.setRenderTarget(Z,ot,gt),w.setClearColor(G,K),Ht!==void 0&&(nt.viewport=Ht),w.toneMapping=pt}function Mi(F,$,rt){let nt=$.isScene===!0?$.overrideMaterial:null;for(let I=0,q=F.length;I<q;I++){let X=F[I],{object:Z,geometry:ot,group:gt}=X,pt=X.material;pt.allowOverride===!0&&nt!==null&&(pt=nt),Z.layers.test(rt.layers)&&as(Z,$,rt,ot,pt,gt)}}function as(F,$,rt,nt,I,q){y!==null&&I.isNodeMaterial&&y.setObject(F,I),F.onBeforeRender(w,$,rt,nt,I,q),F.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),I.onBeforeRender(w,$,rt,nt,F,q),I.transparent===!0&&I.side===Bn&&I.forceSinglePass===!1?(I.side=un,I.needsUpdate=!0,w.renderBufferDirect(rt,$,nt,I,F,q),I.side=Ni,I.needsUpdate=!0,w.renderBufferDirect(rt,$,nt,I,F,q),I.side=Bn):w.renderBufferDirect(rt,$,nt,I,F,q),F.onAfterRender(w,$,rt,nt,I,q)}function $r(F){let $=0;for(let rt of F)rt.texture!==null&&$++;return $}function hi(F,$,rt){$.isScene!==!0&&($=It);let nt=Xt.get(F),I=T.state.lights,q=T.state.shadowsArray,X=I.state.version,Z=ft.getParameters(F,I.state,q,$,rt,T.state.lightProbeGridArray),ot=ft.getProgramCacheKey(Z),gt=nt.programs;nt.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?$.environment:null,nt.fog=$.fog;let pt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;nt.envMap=k.get(F.envMap||nt.environment,pt),nt.envMapRotation=nt.environment!==null&&F.envMap===null?$.environmentRotation:F.envMapRotation,gt===void 0&&(F.addEventListener("dispose",Jt),gt=new Map,nt.programs=gt,nt.programVariants=new Map);let Ht=gt.get(ot);if(Ht!==void 0){if(nt.currentProgram===Ht&&nt.lightsStateVersion===X)return os(F,Z),Ht}else Z.uniforms=ft.getUniforms(F),y!==null&&F.isNodeMaterial&&y.build(F,rt,Z),F.onBeforeCompile(Z,w),Ht=ft.acquireProgram(Z,ot),gt.set(ot,Ht),nt.uniforms=Z.uniforms;let Pt=nt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Pt.clippingPlanes=dt.uniform),os(F,Z),nt.needsLights=Kr(F),nt.lightsStateVersion=X,nt.needsLights&&(Pt.ambientLightColor.value=I.state.ambient,Pt.sunLights.value=I.state.sun,Pt.sunLightShadows.value=I.state.sunShadow,Pt.directionalLights.value=I.state.directional,Pt.directionalLightShadows.value=I.state.directionalShadow,Pt.spotLights.value=I.state.spot,Pt.spotLightShadows.value=I.state.spotShadow,Pt.rectAreaLights.value=I.state.rectArea,Pt.ltc_1.value=I.state.rectAreaLTC1,Pt.ltc_2.value=I.state.rectAreaLTC2,Pt.pointLights.value=I.state.point,Pt.pointLightShadows.value=I.state.pointShadow,Pt.hemisphereLights.value=I.state.hemi,Pt.sunShadowMatrix.value=I.state.sunShadowMatrix,Pt.sunShadowCascade.value=I.state.sunShadowCascade,Pt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Pt.spotLightMatrix.value=I.state.spotLightMatrix,Pt.spotLightMap.value=I.state.spotLightMap,Pt.pointShadowMatrix.value=I.state.pointShadowMatrix),nt.numLightProbeGrids=$r(T.state.lightProbeGridArray),nt.currentProgram=Ht,nt.uniformsList=null,Ht}function Xs(F,$,rt,nt,I){let q=Xt.get(F),X=q.currentProgram.id+","+nt+","+I,Z=q.programVariants.get(X);return Z===void 0?(Z=hi(F,$,rt),q.programVariants.set(X,Z)):(q.currentProgram=Z,q.uniformsList=null,q.outputColorSpace=nt,q.toneMapping=I),Z}function qs(F){if(F.uniformsList===null){let $=F.currentProgram.getUniforms();F.uniformsList=zs.seqWithValue($.seq,F.uniforms)}return F.uniformsList}function os(F,$){let rt=Xt.get(F);rt.outputColorSpace=$.outputColorSpace,rt.batching=$.batching,rt.batchingColor=$.batchingColor,rt.instancing=$.instancing,rt.instancingColor=$.instancingColor,rt.instancingMorph=$.instancingMorph,rt.skinning=$.skinning,rt.morphTargets=$.morphTargets,rt.morphNormals=$.morphNormals,rt.morphColors=$.morphColors,rt.morphTargetsCount=$.morphTargetsCount,rt.numClippingPlanes=$.numClippingPlanes,rt.numIntersection=$.numClipIntersection,rt.vertexAlphas=$.vertexAlphas,rt.vertexTangents=$.vertexTangents,rt.toneMapping=$.toneMapping}function cl(F,$,rt,nt,I){$.isScene!==!0&&($=It),Yt.resetTextureUnits();let q=$.fog,X=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?$.environment:null,Z=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:me.workingColorSpace,ot=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,gt=k.get(nt.envMap||X,ot),pt=nt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Ht=!!rt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Pt=!!rt.morphAttributes.position,Kt=!!rt.morphAttributes.normal,_e=!!rt.morphAttributes.color,fe=si;nt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(fe=w.toneMapping);let oe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,De=oe!==void 0?oe.length:0,Ot=Xt.get(nt),ze=T.state.lights;if(xt===!0&&(At===!0||F!==O)){let Ce=F===O&&nt.id===U;dt.setState(nt,F,Ce)}let re=!1,vn=!1;nt.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==ze.state.version||I.isBatchedMesh&&Ot.batching===!1||!I.isBatchedMesh&&Ot.batching===!0||I.isBatchedMesh&&Ot.batchingColor===!0&&I._colorsTexture===null||I.isBatchedMesh&&Ot.batchingColor===!1&&I._colorsTexture!==null||I.isInstancedMesh&&Ot.instancing===!1||!I.isInstancedMesh&&Ot.instancing===!0||I.isSkinnedMesh&&Ot.skinning===!1||!I.isSkinnedMesh&&Ot.skinning===!0||I.isInstancedMesh&&Ot.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ot.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Ot.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Ot.instancingMorph===!1&&I.morphTexture!==null||Ot.envMap!==gt||nt.fog===!0&&Ot.fog!==q||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==dt.numPlanes||Ot.numIntersection!==dt.numIntersection)||Ot.vertexAlphas!==pt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Pt||Ot.morphNormals!==Kt||Ot.morphColors!==_e||Ot.morphTargetsCount!==De||Ot.numLightProbeGrids!==$r(T.state.lightProbeGridArray)?re=!0:(Ot.outputColorSpace!==Z||Ot.toneMapping!==fe)&&(vn=!0):(re=!0,Ot.__version=nt.version);let we=Ot.currentProgram;(re===!0||vn===!0)&&(we=vn===!0?Xs(nt,$,I,Z,fe):hi(nt,$,I),y&&nt.isNodeMaterial&&y.onUpdateProgram(nt,we,Ot));let Ze=!1,ve=!1,yn=!1,he=we.getUniforms(),ke=Ot.uniforms;if(Mt.useProgram(we.program)&&(Ze=!0,ve=!0,yn=!0),nt.id!==U&&(U=nt.id,ve=!0),Ze||O!==F){Mt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),he.setValue(W,"projectionMatrix",F.projectionMatrix),he.setValue(W,"viewMatrix",F.matrixWorldInverse);let Xe=he.map.cameraPosition;Xe!==void 0&&Xe.setValue(W,ct.setFromMatrixPosition(F.matrixWorld)),xe.logarithmicDepthBuffer&&he.setValue(W,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&he.setValue(W,"isOrthographic",F.isOrthographicCamera===!0),O!==F&&(O=F,ve=!0,yn=!0)}if(Ot.needsLights&&(ze.state.sunShadowMap.length>0&&he.setValue(W,"sunShadowMap",ze.state.sunShadowMap,Yt),ze.state.directionalShadowMap.length>0&&he.setValue(W,"directionalShadowMap",ze.state.directionalShadowMap,Yt),ze.state.spotShadowMap.length>0&&he.setValue(W,"spotShadowMap",ze.state.spotShadowMap,Yt),ze.state.pointShadowMap.length>0&&he.setValue(W,"pointShadowMap",ze.state.pointShadowMap,Yt)),I.isSkinnedMesh){he.setOptional(W,I,"bindMatrix"),he.setOptional(W,I,"bindMatrixInverse");let Ce=I.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),he.setValue(W,"boneTexture",Ce.boneTexture,Yt))}I.isBatchedMesh&&(he.setOptional(W,I,"batchingTexture"),he.setValue(W,"batchingTexture",I._matricesTexture,Yt),he.setOptional(W,I,"batchingIdTexture"),he.setValue(W,"batchingIdTexture",I._indirectTexture,Yt),he.setOptional(W,I,"batchingColorTexture"),I._colorsTexture!==null&&he.setValue(W,"batchingColorTexture",I._colorsTexture,Yt));let pn=rt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Y.update(I,rt,we),(ve||Ot.receiveShadow!==I.receiveShadow)&&(Ot.receiveShadow=I.receiveShadow,he.setValue(W,"receiveShadow",I.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&$.environment!==null&&(ke.envMapIntensity.value=$.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=f_()),ve){if(he.setValue(W,"toneMappingExposure",w.toneMappingExposure),Ot.needsLights&&Ys(ke,yn),q&&nt.fog===!0&&St.refreshFogUniforms(ke,q),St.refreshMaterialUniforms(ke,nt,et,at,T.state.transmissionRenderTarget[F.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Ce=M,Xe=0;for(let Jn of T.state.lightProbeGridArray)Jn.texture!==null&&(Ce.textures[Xe]=Jn.texture,Ce.min[Xe]=Jn.boundingBox.min,Ce.max[Xe]=Jn.boundingBox.max,Ce.resolution[Xe]=Jn.resolution,Ce.intensity[Xe]=Jn.intensity,Xe++);for(let Jn in Ce)Ce[Jn].length=Xe;ke.probesSH.value=Ce.textures,ke.probesMin.value=Ce.min,ke.probesMax.value=Ce.max,ke.probesResolution.value=Ce.resolution,ke.probesIntensity.value=Ce.intensity}zs.upload(W,qs(Ot),ke,Yt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(zs.upload(W,qs(Ot),ke,Yt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&he.setValue(W,"center",I.center),he.setValue(W,"modelViewMatrix",I.modelViewMatrix),he.setValue(W,"normalMatrix",I.normalMatrix),he.setValue(W,"modelMatrix",I.matrixWorld),nt.uniformsGroups!==void 0){let Ce=nt.uniformsGroups;for(let Xe=0,Jn=Ce.length;Xe<Jn;Xe++){let Zc=Ce[Xe];Nt.update(Zc,we),Nt.bind(Zc,we)}}return we}function Ys(F,$){F.ambientLightColor.needsUpdate=$,F.sunLights.needsUpdate=$,F.sunLightShadows.needsUpdate=$,F.directionalLights.needsUpdate=$,F.directionalLightShadows.needsUpdate=$,F.pointLights.needsUpdate=$,F.pointLightShadows.needsUpdate=$,F.spotLights.needsUpdate=$,F.spotLightShadows.needsUpdate=$,F.rectAreaLights.needsUpdate=$,F.hemisphereLights.needsUpdate=$}function Kr(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(F,$,rt){let nt=Xt.get(F);nt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Xt.get(F.texture).__webglTexture=$,Xt.get(F.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:rt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,$){let rt=Xt.get(F);rt.__webglFramebuffer=$,rt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(F,$=0,rt=0){B=F,L=$,D=rt;let nt=null,I=!1,q=!1;if(F){let Z=Xt.get(F);if(Z.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(W.FRAMEBUFFER,Z.__webglFramebuffer),H.copy(F.viewport),V.copy(F.scissor),Q=F.scissorTest,Mt.viewport(H),Mt.scissor(V),Mt.setScissorTest(Q),U=-1;return}else if(Z.__webglFramebuffer===void 0)Yt.setupRenderTarget(F);else if(Z.__hasExternalTextures)Yt.rebindTextures(F,Xt.get(F.texture).__webglTexture,Xt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let pt=F.depthTexture;if(Z.__boundDepthTexture!==pt){if(pt!==null&&Xt.has(pt)&&(F.width!==pt.image.width||F.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(F)}}let ot=F.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(q=!0);let gt=Xt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(gt[$])?nt=gt[$][rt]:nt=gt[$],I=!0):F.samples>0&&Yt.useMultisampledRTT(F)===!1?nt=Xt.get(F).__webglMultisampledFramebuffer:Array.isArray(gt)?nt=gt[rt]:nt=gt,H.copy(F.viewport),V.copy(F.scissor),Q=F.scissorTest}else H.copy(Ct).multiplyScalar(et).round(),V.copy(Bt).multiplyScalar(et).round(),Q=Vt;if(rt!==0&&(nt=R),Mt.bindFramebuffer(W.FRAMEBUFFER,nt)&&Mt.drawBuffers(F,nt),Mt.viewport(H),Mt.scissor(V),Mt.setScissorTest(Q),I){let Z=Xt.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z.__webglTexture,rt)}else if(q){let Z=$;for(let ot=0;ot<F.textures.length;ot++){let gt=Xt.get(F.textures[ot]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ot,gt.__webglTexture,rt,Z)}}else if(F!==null&&rt!==0){let Z=Xt.get(F.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Z.__webglTexture,rt)}U=-1};function Vi(F){let $=Xt.get(F);return($.__readFormat!==F.format||$.__readType!==F.type)&&($.__readFormat=F.format,$.__readType=F.type,$.__formatReadable=xe.textureFormatReadable(F.format),$.__typeReadable=xe.textureTypeReadable(F.type)),$}this.readRenderTargetPixels=function(F,$,rt,nt,I,q,X,Z=0){if(!(F&&F.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&X!==void 0&&(ot=ot[X]),Array.isArray(ot)&&(ot=ot[0]),ot){let gt=Mt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,ot);try{let pt=F.textures[Z],Ht=pt.format,Pt=pt.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Z);let Kt=Vi(pt);if(Kt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=F.width-nt&&rt>=0&&rt<=F.height-I&&W.readPixels($,rt,nt,I,Et.convert(Ht),Et.convert(Pt),q)}finally{Mt.bindFramebuffer(W.READ_FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(F,$,rt,nt,I,q,X,Z=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=Xt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&X!==void 0&&(ot=ot[X]),Array.isArray(ot)&&(ot=ot[0]),ot)if($>=0&&$<=F.width-nt&&rt>=0&&rt<=F.height-I){let gt=Mt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,ot);let pt=F.textures[Z],Ht=pt.format,Pt=pt.type;F.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Z);let Kt=Vi(pt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.bufferData(W.PIXEL_PACK_BUFFER,q.byteLength,W.STREAM_READ),W.readPixels($,rt,nt,I,Et.convert(Ht),Et.convert(Pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(W.READ_FRAMEBUFFER,gt);let fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await fu(W,fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,q),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(_e),W.deleteSync(fe),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,$=null,rt=0){let nt=Math.pow(2,-rt),I=Math.floor(F.image.width*nt),q=Math.floor(F.image.height*nt),X=$!==null?$.x:0,Z=$!==null?$.y:0;Yt.setTexture2D(F,0),Mt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,X,Z,I,q),Mt.unbindTexture()},this.copyTextureToTexture=function(F,$,rt=null,nt=null,I=0,q=0){let X,Z,ot,gt,pt,Ht,Pt,Kt,_e,fe=F.isCompressedTexture?F.mipmaps[q]:F.image;if(rt!==null)X=rt.max.x-rt.min.x,Z=rt.max.y-rt.min.y,ot=rt.isBox3?rt.max.z-rt.min.z:1,gt=rt.min.x,pt=rt.min.y,Ht=rt.isBox3?rt.min.z:0;else{let he=Math.pow(2,-I);X=Math.floor(F.width*he),Z=Math.floor(F.height*he),F.isDataArrayTexture?ot=fe.depth:F.isData3DTexture?ot=Math.floor(fe.depth*he):ot=1,gt=0,pt=0,Ht=0}nt!==null?(Pt=nt.x,Kt=nt.y,_e=nt.z):(Pt=0,Kt=0,_e=0);let oe=Et.convert($.format),De=Et.convert($.type),Ot;$.isData3DTexture?(Yt.setTexture3D($,0),Ot=W.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Yt.setTexture2DArray($,0),Ot=W.TEXTURE_2D_ARRAY):(Yt.setTexture2D($,0),Ot=W.TEXTURE_2D),Mt.activeTexture(W.TEXTURE0),Mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,$.flipY),Mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Mt.pixelStorei(W.UNPACK_ALIGNMENT,$.unpackAlignment);let ze=Mt.getParameter(W.UNPACK_ROW_LENGTH),re=Mt.getParameter(W.UNPACK_IMAGE_HEIGHT),vn=Mt.getParameter(W.UNPACK_SKIP_PIXELS),we=Mt.getParameter(W.UNPACK_SKIP_ROWS),Ze=Mt.getParameter(W.UNPACK_SKIP_IMAGES);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,fe.width),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,fe.height),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,gt),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,pt),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ht);let ve=F.isDataArrayTexture||F.isData3DTexture,yn=$.isDataArrayTexture||$.isData3DTexture;if(F.isDepthTexture){let he=Xt.get(F),ke=Xt.get($),pn=Xt.get(he.__renderTarget),Ce=Xt.get(ke.__renderTarget);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,pn.__webglFramebuffer),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Xe=0;Xe<ot;Xe++)ve&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.get(F).__webglTexture,I,Ht+Xe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xt.get($).__webglTexture,q,_e+Xe)),W.blitFramebuffer(gt,pt,gt+X,pt+Z,Pt,Kt,Pt+X,Kt+Z,W.DEPTH_BUFFER_BIT,W.NEAREST);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(I!==0||F.isRenderTargetTexture||Xt.has(F)){let he=Xt.get(F),ke=Xt.get($);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,P),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,C);for(let pn=0;pn<ot;pn++)ve?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,he.__webglTexture,I,Ht+pn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,he.__webglTexture,I),yn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ke.__webglTexture,q,_e+pn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ke.__webglTexture,q),I!==0?W.blitFramebuffer(gt,pt,gt+X,pt+Z,Pt,Kt,Pt+X,Kt+Z,W.COLOR_BUFFER_BIT,W.NEAREST):yn?W.copyTexSubImage3D(Ot,q,Pt,Kt,_e+pn,gt,pt,X,Z):W.copyTexSubImage2D(Ot,q,Pt,Kt,gt,pt,X,Z);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else yn?F.isDataTexture||F.isData3DTexture?W.texSubImage3D(Ot,q,Pt,Kt,_e,X,Z,ot,oe,De,fe.data):$.isCompressedArrayTexture?W.compressedTexSubImage3D(Ot,q,Pt,Kt,_e,fe.width,fe.height,ot,oe,fe.data):W.texSubImage3D(Ot,q,Pt,Kt,_e,X,Z,ot,oe,De,fe):F.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,Pt,Kt,X,Z,oe,De,fe.data):F.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,Pt,Kt,fe.width,fe.height,oe,fe.data):W.texSubImage2D(W.TEXTURE_2D,q,Pt,Kt,X,Z,oe,De,fe);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,ze),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,re),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,vn),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,we),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ze),q===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&W.generateMipmap(Ot),Mt.unbindTexture()},this.initRenderTarget=function(F){Xt.get(F).__webglFramebuffer===void 0&&Yt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Yt.setTextureCube(F,0):F.isData3DTexture?Yt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Yt.setTexture2DArray(F,0):Yt.setTexture2D(F,0),Mt.unbindTexture()},this.resetState=function(){L=0,D=0,B=null,Mt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var sl=class extends Ge{constructor(t,e,n,s=128){if(e<=0||n<=0||s<=0)throw new Error("THREE.GroundedSkybox: height, radius, and resolution must be positive.");let r=new We(n,2*s,s);r.scale(1,1,-1);let a=r.getAttribute("position"),o=new J;for(let c=0;c<a.count;++c)if(o.fromBufferAttribute(a,c),o.y<0){let h=-e*3/2,u=o.y<h?-e/o.y:1-o.y*o.y/(3*h*h);o.multiplyScalar(u),o.toArray(a.array,3*c)}a.needsUpdate=!0,super(r,new Ri({map:t,depthWrite:!1}))}};var Oi={version:1,units:"m",frames:{W:{o:[0,0],deg:0},B:{o:[-1.15,9.45],deg:-20.5}},levels:{ground:0,slab:3,floor1:3.3,ceil1:6.3,roof:6.65,parapet:7.26,tower:9},notes:"Room sizes from the written plan. Door, window, parapet and roof-room sizes are estimates from photos.",walls:[{id:"e-kb-front",a:[0,0],b:[2.17,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kitchen",a:[2.17,0],b:[6.425,0],t:.2,z0:3,z1:6.3,m:["render","kitchen"],ops:[{k:"win",s0:1.36,s1:3.03,z0:4.39,z1:5.51}]},{id:"e-step",a:[6.425,0],b:[6.425,1.43],t:.2,z0:3,z1:6.3,m:["render","kitchen"]},{id:"e-salon",a:[6.425,1.43],b:[12.44,1.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:2.275,s1:3.975,z0:4.43,z1:5.53}]},{id:"e-sb-front",a:[12.44,1.43],b:[15.226,1.43],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-side",a:[15.226,1.43],b:[15.226,11.45],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-p1",a:[15.226,2.15],b:[15.226,2.75],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p2",a:[15.226,6.33],b:[15.226,6.93],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p3",a:[15.226,9.65],b:[15.226,10.25],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-w1a",a:[15.226,11.45],b:[13.25,11.45],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-w1b",a:[13.25,11.45],b:[12.2,11.45],t:.2,z0:3,z1:6.3,m:["paint","render"]},{id:"e-parents",f:"B",a:[12.79,6.92],b:[12.79,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.48,s1:2.88,z0:4.35,z1:5.45}]},{id:"e-parents-back",f:"B",a:[12.79,11.43],b:[8.43,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.39,s1:2.99,z0:3.3,z1:5.6}]},{id:"e-fbath",f:"B",a:[8.43,11.43],b:[5.93,11.43],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:1.08,s1:1.68,z0:4.75,z1:5.3,leafs:1},{k:"win",s0:1.13,s1:1.63,z0:5.72,z1:6.08,leafs:1}]},{id:"e-son-back",f:"B",a:[5.93,11.43],b:[1.63,11.43],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"bdoor",s0:1.53,s1:3.13,z0:3.3,z1:5.6}]},{id:"e-son",f:"B",a:[1.63,11.43],b:[1.63,6.47],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:2.03,s1:3.43,z0:4.35,z1:5.45}]},{id:"e-daughter",f:"B",a:[1.63,6.47],b:[1.63,2.78],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.22,s1:2.62,z0:4.35,z1:5.45}]},{id:"t-far",f:"B",a:[6.07,2.78],b:[1.63,2.78],t:.1,z0:0,z1:6.3,m:["wallpaper","stairwall"]},{id:"t-far2",f:"B",a:[6.07,2.68],b:[1.05,2.68],t:.1,z0:0,z1:6.3,m:["stairwall","stairwall"]},{id:"t-far3",f:"B",a:[1.63,2.78],b:[1.05,2.78],t:.1,z0:0,z1:6.3,m:["render","render"]},{id:"t-far4",f:"B",a:[1.05,2.78],b:[0,2.78],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"],ops:[{k:"win",s0:.55,s1:1.05,z0:3.1,z1:4.6,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:3.1,z1:4.6,leafs:1,plain:1}]},{id:"t-near1",f:"B",a:[0,0],b:[1.05,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-near2",f:"B",a:[1.05,0],b:[3.363,0],t:.2,z0:0,z1:6.3,m:["render","stairwall"]},{id:"t-near3g",f:"B",a:[3.363,0],b:[4.53,0],t:.2,z0:0,z1:3,m:["render","stairwall"]},{id:"t-near3",f:"B",a:[3.363,0],b:[6.07,0],t:.2,z0:3,z1:6.3,m:["bath","stairwall"]},{id:"e-recess",a:[2,8.27],b:[2,6.75],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.5,s1:.9,z0:4.9,z1:5.45,leafs:1}]},{id:"e-pantry-end",a:[2,6.75],b:[0,6.75],t:.2,z0:3,z1:6.3,m:["render","marble"]},{id:"e-pantry",a:[0,6.75],b:[0,4.01],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:.84,s1:1.87,z0:4.59,z1:5.58}]},{id:"e-kb-low2",a:[0,4.01],b:[0,2.06],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kb-pillar",a:[0,2.06],b:[0,1.22],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-kb-low1",a:[0,1.22],b:[0,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"i-balc-pantry",a:[.2,4.01],b:[2.17,4.01],t:.15,z0:3.3,z1:6.3,m:["render","marble"]},{id:"i-k-balc",a:[2.32,.2],b:[2.32,4.08],t:.15,z0:3.3,z1:6.3,m:["kitchen","render"],ops:[{k:"gdoor",s0:2.7,s1:3.55,z0:3.3,z1:5.45,hinge:1}]},{id:"i-k-pantry",a:[2.32,4.08],b:[2.32,5.93],t:.15,z0:3.3,z1:6.3,m:["kitchen","marble"],ops:[{k:"fold",s0:.7,s1:1.47,z0:3.3,z1:5.4}]},{id:"i-pantry-gb",a:[2.32,5.93],b:[2.32,6.75],t:.12,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-k-gb",a:[2.32,5.93],b:[5,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","bath"]},{id:"i-k-hall",a:[5,5.93],b:[6.36,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","paint"],ops:[{k:"glazed",s0:.3,s1:1.15,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-k-salon",a:[6.22,5.93],b:[6.22,1.43],t:.2,z0:3.3,z1:6.3,m:["kitchen","paint"]},{id:"i-salon-hall",a:[6.36,5.78],b:[7.9,5.78],t:.28,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.36,s1:1.21,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-salon-winter",a:[7.9,5.78],b:[12.2,5.78],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"iwin",s0:1.6,s1:3.2,z0:4.2,z1:5.449999999999999}]},{id:"i-winter-hall",a:[7.9,5.91],b:[7.9,9.83],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.5,s1:2.4,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-winter-back0",a:[7.77,9.83],b:[8.05,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-winter-back",a:[8.05,9.83],b:[12.2,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-salon-balc",a:[12.4,1.63],b:[12.4,5.84],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.5,s1:3.1,z0:3.3,z1:5.6}]},{id:"i-winter-balc",a:[12.4,5.84],b:[12.4,9.88],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.25,s1:2.85,z0:3.3,z1:5.6}]},{id:"i-pbath-balc",a:[12.4,9.88],b:[12.4,11.25],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.45,s1:.95,z0:4.9,z1:5.5,leafs:1}]},{id:"i-gb-hall",a:[5.05,6.03],b:[4.64,7.29],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.32,s1:1.04,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-entry",f:"B",a:[6.2,0],b:[6.2,2.74],t:.13,z0:3.3,z1:6.3,m:["paint","stairwall"],ops:[{k:"iron",s0:.32,s1:1.57,z0:3.3,z1:5.52,hinge:1,swing:-1}]},{id:"i-entry2",f:"B",a:[6.2,2.74],b:[6.2,3.36],t:.13,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-corr-door",f:"B",a:[6.2,3.3],b:[8.3,3.3],t:.12,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.5,s1:1.4,z0:3.3,z1:5.4,hinge:0,swing:1}]},{id:"i-daughter-corr",f:"B",a:[6.2,3.36],b:[6.2,6.42],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.9,s1:2.75,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-daughter-son",f:"B",a:[1.83,6.42],b:[6.2,6.42],t:.1,z0:3.3,z1:6.3,m:["paint","marble"]},{id:"i-son-corr",f:"B",a:[5.93,6.52],b:[5.93,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","marble"],ops:[{k:"panel",s0:.25,s1:1.1,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-son-bath",f:"B",a:[5.93,7.95],b:[5.93,11.23],t:.1,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-corr-bath",f:"B",a:[5.93,7.95],b:[8.53,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.45,s1:1.2,z0:3.3,z1:5.35,hinge:0,swing:1}]},{id:"i-pbath-corr",f:"B",a:[8.53,3.6],b:[8.53,6.34],t:.1,z0:3.3,z1:6.3,m:["bath","paint"]},{id:"i-parents-corr",f:"B",a:[8.53,6.34],b:[8.53,8],t:.1,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.28,s1:1.13,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-parents-bath",f:"B",a:[8.53,8],b:[8.53,11.23],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-pbath-parents",f:"B",a:[8.53,6.28],b:[12.05,6.28],t:.12,z0:3.3,z1:6.3,m:["bath","paint"],ops:[{k:"panel",s0:.22,s1:.92,z0:3.3,z1:5.3,hinge:0,swing:-1}]},{id:"sb1",f:"B",a:[5.93,11.43],b:[5.93,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb2",f:"B",a:[5.93,13.13],b:[1.63,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb3",f:"B",a:[1.63,13.13],b:[1.63,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb4",f:"B",a:[1.95,13.13],b:[1.63,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"pb1",f:"B",a:[12.79,11.43],b:[12.79,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb2",f:"B",a:[12.79,13.13],b:[8.35,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb3",f:"B",a:[8.35,13.13],b:[8.35,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb4",f:"B",a:[12.79,13.13],b:[12.47,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"g-work-side",f:"B",a:[1.63,11.43],b:[1.63,2.78],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-back",f:"B",a:[6.2,11.43],b:[1.63,11.43],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-front",f:"B",a:[6.2,2.88],b:[6.2,11.43],t:.15,z0:0,z1:3,m:["block","plaster"],ops:[{k:"black",s0:1.9,s1:2.8,z0:0,z1:2.1,hinge:0,swing:1}]},{id:"g-low",f:"B",a:[12.79,11.43],b:[6.2,11.43],t:.15,z0:0,z1:1.3,m:["block","block"]},{id:"g-ent",f:"B",a:[1.1,.2],b:[1.1,2.58],t:.22,z0:0,z1:.55,m:["stone","stone"]},{id:"r-far",f:"B",a:[6.2,2.78],b:[0,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof"},{id:"r-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:.55,s1:1.05,z0:6.45,z1:7.9,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:6.45,z1:7.9,leafs:1,plain:1}]},{id:"r-near",f:"B",a:[0,0],b:[6.2,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"black",s0:4.85,s1:5.7,z0:6.65,z1:8.6,hinge:0,swing:-1}]},{id:"r-back",f:"B",a:[6.2,0],b:[6.2,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:1.7,s1:2.2,z0:7.5,z1:8.05,leafs:1,plain:1}]}],rooms:[{id:"kitchen",name:"\u0627\u0644\u0645\u0637\u0628\u062E",size:"5.73 \xD7 3.90",at:[4.3,3],floor:"woodtile",poly:[[2.25,.1],[6.32,.1],[6.32,5.99],[2.25,5.99]]},{id:"pantry",name:"\u0627\u0644\u0645\u0648\u0646\u0629",size:"2.34 \xD7 1.97",at:[1.2,5.4],floor:"woodtile",poly:[[.1,4.08],[2.25,4.08],[2.25,6.65],[.1,6.65]]},{id:"kbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0645\u0637\u0628\u062E",size:"3.81 \xD7 1.97",at:[1.1,2.2],floor:"balcony",out:1,poly:[[.1,.1],[2.25,.1],[2.25,4.08],[.1,4.08]]},{id:"salon",name:"\u0627\u0644\u0635\u0627\u0644\u0648\u0646",size:"5.78 \xD7 4.15",at:[9,3.6],floor:"tile",poly:[[6.32,1.5],[12.3,1.5],[12.3,5.85],[6.32,5.85]]},{id:"winter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",size:"4.30 \xD7 3.92",at:[9.2,8.6],floor:"tile",poly:[[7.84,5.85],[12.3,5.85],[12.3,9.88],[7.84,9.88]]},{id:"sbalc",name:"\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",size:"9.87 \xD7 2.80",at:[13.7,6.5],floor:"balcony",out:1,poly:[[12.3,1.5],[15.1,1.5],[15.1,11.35],[12.3,11.35]]},{id:"gbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[3.3,6.9],floor:"bathfloor",poly:[[2.1,5.99],[5,5.99],[5,6.05],[6.13,.1,"B"],[3.4,.1,"B"],[2.1,8.3]]},{id:"hall",name:"\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",size:"2.76 \xD7 3.42",at:[6.4,7.8],floor:"tile",poly:[[5,6.05],[5,5.99],[6.32,5.99],[6.32,5.85],[7.84,5.85],[7.84,9.72],[6.13,3.36,"B"],[6.13,.1,"B"]]},{id:"corr",name:"\u0643\u0648\u0631\u064A\u062F\u0648\u0631 \u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645",size:"2.24 \u0639\u0631\u0636",at:[7.2,5.2,"B"],floor:"tile",poly:[[6.13,3.36,"B"],[7.84,9.68],[7.84,9.88],[8.06,9.88],[8.48,8,"B"],[5.88,8,"B"],[5.88,6.47,"B"],[6.13,6.47,"B"]]},{id:"daughter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",size:"4.24 \xD7 3.64",at:[4.6,4.9,"B"],floor:"tile",poly:[[1.73,2.73,"B"],[6.13,2.73,"B"],[6.13,6.47,"B"],[1.73,6.47,"B"]]},{id:"son",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.70 \xD7 4.00",at:[3.9,8.8,"B"],floor:"tile",poly:[[1.73,6.47,"B"],[5.88,6.47,"B"],[5.88,11.33,"B"],[1.73,11.33,"B"]]},{id:"fbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",size:"3.23 \xD7 2.50",at:[6.8,9,"B"],floor:"bathfloor",ceil:5.55,poly:[[5.88,8,"B"],[8.48,8,"B"],[8.48,11.33,"B"],[5.88,11.33,"B"]]},{id:"parents",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.82 \xD7 4.06",at:[9.9,7.3,"B"],floor:"tile",poly:[[8.48,6.34,"B"],[11.7,6.34,"B"],[13.2,11.38],[12.69,6.92,"B"],[12.69,11.33,"B"],[8.48,11.33,"B"]]},{id:"pbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[9.9,5.2,"B"],floor:"bathfloor",poly:[[8,9.88],[12.3,9.88],[12.3,11.35],[11.75,6.34,"B"],[8.48,6.34,"B"],[8.48,3.63,"B"]]},{id:"sonbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.10 \xD7 1.55",at:[3.5,12.2,"B"],floor:"balcony",out:1,poly:[[1.7,11.33,"B"],[5.85,11.33,"B"],[5.85,13.05,"B"],[1.7,13.05,"B"]]},{id:"parbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.15 \xD7 1.55",at:[10.6,12.2,"B"],floor:"balcony",out:1,poly:[[8.43,11.33,"B"],[12.7,11.33,"B"],[12.7,13.05,"B"],[8.43,13.05,"B"]]}],outline:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"],[6.1,2.78,"B"],[6.1,0,"B"],[3.363,0,"B"],[2,6.75],[0,6.75]],roofRail:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"]],roofRail2:[[3.363,0,"B"],[2,6.75],[0,6.75],[0,0]],stairs:{f:"B",x0:1.53,x1:4.53,far:.2,near:6.07,risers:11,low:[.2,1.33],high:[1.45,2.58]},columns:[["C1",.1,1.59,1],["C2",.1,5.99,1],["C3",2.225,1.59,1],["C4",2.225,5.99,1],["C5",6.325,1.59,1],["C6",6.325,5.99,1],["C7",7.926,1.59,0],["C8",7.926,5.9,1],["C9",7.926,9.1,1],["C10",12.23,2.45,1],["C11",12.23,6.2,1],["C12",12.23,9.5,1],["C13",15.126,2.45,1],["C14",15.126,6.235,1],["C15",15.126,9.548,1],["C16",1.73,3.2,1,"B"],["C17",6.1,3.3,1,"B"],["C18",1.73,6.5,1,"B"],["C19",6.1,6.9,1,"B"],["C20",1.73,11,1,"B"],["C21",6.1,11,1,"B"],["C22",4,6.5,1,"B"],["C23",8.5,7.6,1,"B"],["C24",8.5,11,1,"B"],["C25",12.69,7.5,1,"B"],["C26",12.69,11,1,"B"]],wallW1:{a:[15.226,11.45],b:[12,11.45],t:.2}};var Oc=Math.PI/180;function gn(i){let t=Oi.frames[i||"W"],e=t.deg*Oc,n=Math.cos(e),s=Math.sin(e);return{c:n,s,p:(r,a)=>[t.o[0]+n*r-s*a,t.o[1]+s*r+n*a],a:e}}var li=i=>gn(i[2]).p(i[0],i[1]),pe=(i,t,e)=>new J(i,e,-t),Bc=class{constructor(){this.list=[]}chart(t,e,n,s){let r={mat:t,g:e,w:Math.max(n,.02),h:Math.max(s,.02),q:[]};return this.list.push(r),r}quad(t,e,n,s,r,a,o,c){let h=n.distanceTo(s),u=n.distanceTo(a),_=this.chart(t,e,h,u);return this.add(_,[n,s,r,a],[[0,0],[h,0],[h,u],[0,u]],o),_}add(t,e,n,s){t.q.push({v:e,st:n,uv:s||n,i:[0,1,2,0,2,3]})}poly(t,e,n,s,r,a=0){let o=n.map(l=>new wt(l[0],l[1]));Sn.area(o)<0&&o.reverse();let c=o.map(l=>l.x),h=o.map(l=>l.y),u=Math.min(...c),_=Math.min(...h),d=this.chart(t,e,Math.max(...c)-u,Math.max(...h)-_),m=Sn.triangulateShape(o,[]),v=[];for(let l of m)r?v.push(l[0],l[1],l[2]):v.push(l[0],l[2],l[1]);let A=Math.cos(-a),g=Math.sin(-a);return d.q.push({v:o.map(l=>pe(l.x,l.y,s)),st:o.map(l=>[l.x-u,l.y-_]),uv:o.map(l=>[A*l.x-g*l.y,g*l.x+A*l.y]),i:v}),d}pack(t,e){let n=[...this.list].sort((o,c)=>c.h*(c.ps||1)-o.h*(o.ps||1)),s=2,r=2,a=0;for(let o of n){let c=t*(o.ps||1);o.pw=Math.ceil(o.w*c)+1,o.ph=Math.ceil(o.h*c)+1,s+o.pw+3>e&&(s=2,r+=a+3,a=0),o.x=s,o.y=r,s+=o.pw+3,a=Math.max(a,o.ph)}if(this.used=r+a,this.size=e,this.px=t,this.used>e)throw new Error("atlas overflow "+this.used)}geometries(){let t={};for(let n of this.list){let s=n.mat+"|"+n.g,r=t[s]||(t[s]={pos:[],nor:[],uv:[],uv1:[],idx:[]});for(let a of n.q){let o=r.pos.length/3,c=new J().subVectors(a.v[a.i[1]],a.v[a.i[0]]).cross(new J().subVectors(a.v[a.i[2]],a.v[a.i[0]])).normalize();a.v.forEach((h,u)=>{r.pos.push(h.x,h.y,h.z),r.nor.push(c.x,c.y,c.z),r.uv.push(a.uv[u][0],a.uv[u][1]),r.uv1.push((n.x+.5+a.st[u][0]/n.w*(n.pw-1))/this.size,(n.y+.5+a.st[u][1]/n.h*(n.ph-1))/this.size)});for(let h of a.i)r.idx.push(o+h)}}let e={};for(let n in t){let s=t[n],r=new Ve;r.setAttribute("position",new le(s.pos,3)),r.setAttribute("normal",new le(s.nor,3)),r.setAttribute("uv",new le(s.uv,2)),r.setAttribute("uv1",new le(s.uv1,2)),r.setIndex(s.idx),e[n]=r}return e}},ed={kitchen:3.3,bath:3.3,marble:3.3,wallpaper:3.3,paint:3.3,stairwall:0};function nd(i=Oi){let t=new Bc,e=[],n=[],s=[],r=[],a=[],o=(w,p,y,R={})=>(e.push({geo:w,mat:p,g:y,...R}),w),c=i.walls.map(w=>{let p=gn(w.f),y=p.p(...w.a),R=p.p(...w.b),P=Math.hypot(R[0]-y[0],R[1]-y[1]);return{o:w,a:y,L:P,dx:(R[0]-y[0])/P,dy:(R[1]-y[1])/P}});function h(w,p,y,R,P,C,L,D){for(let B of[-.02,.02]){let U=p[0]+y*(C+B)-R*P/2,O=p[1]+R*(C+B)+y*P/2;for(let H of c){if(H.o===w||H.o.z0>L+.31||H.o.z1<D-.01)continue;let V=U-H.a[0],Q=O-H.a[1],G=V*H.dx+Q*H.dy,K=-V*H.dy+Q*H.dx;if(G>=-.001&&G<=H.L+.001&&K>=-.001&&K<=H.o.t+.001)return!0}}return!1}function u(w){let p=gn(w.f),y=p.p(...w.a),R=p.p(...w.b),P=Math.hypot(R[0]-y[0],R[1]-y[1]),C=(R[0]-y[0])/P,L=(R[1]-y[1])/P,D=w.g||(w.z1<=3?"ground":"first"),B=w.t,U=(ct,ut,It)=>pe(y[0]+C*ct-L*ut,y[1]+L*ct+C*ut,It),O={A:y,dx:C,dy:L,t:B,L:P,z0:w.z0,g:D,X:U,ang:Math.atan2(L,C)},H=w.ops||[],V=w.z0,Q=w.z1,G=[...new Set([0,P,...H.flatMap(ct=>[ct.s0,ct.s1])])].sort((ct,ut)=>ct-ut),K=[...new Set([V,Q,...H.flatMap(ct=>[ct.z0,ct.z1])])].filter(ct=>ct>=V&&ct<=Q).sort((ct,ut)=>ct-ut),j=(ct,ut)=>H.some(It=>It.s0<ct&&ct<It.s1&&It.z0<ut&&ut<It.z1),at=y[0]*C+y[1]*L,et=w.m,tt=t.chart(et[0],D,P,Q-V),Ut=t.chart(et[1],D,P,Q-V),Ct=ed[et[0]]??0,Bt=ed[et[1]]??0;for(let ct=0;ct<G.length-1;ct++){let ut=G[ct],It=G[ct+1],zt=null,Wt=(W,$t)=>{t.add(tt,[U(ut,0,W),U(It,0,W),U(It,0,$t),U(ut,0,$t)],[[ut,W-V],[It,W-V],[It,$t-V],[ut,$t-V]],[[at+ut,W-Ct],[at+It,W-Ct],[at+It,$t-Ct],[at+ut,$t-Ct]]),t.add(Ut,[U(It,B,W),U(ut,B,W),U(ut,B,$t),U(It,B,$t)],[[P-It,W-V],[P-ut,W-V],[P-ut,$t-V],[P-It,$t-V]],[[-at-It,W-Bt],[-at-ut,W-Bt],[-at-ut,$t-Bt],[-at-It,$t-Bt]])};for(let W=0;W<K.length-1;W++)j((ut+It)/2,(K[W]+K[W+1])/2)?(zt&&Wt(...zt),zt=null):zt=zt?[zt[0],K[W+1]]:[K[W],K[W+1]];zt&&Wt(...zt)}let Vt=et[0]==="band"?"band":et[0]==="render"?"render":"paint",st=(ct,ut,It,zt,Wt=Vt)=>t.quad(Wt,D,ct,ut,It,zt),_t=.004;!w.noEnds&&!h(w,y,C,L,B,0,V,Q)&&st(U(_t,B,V),U(_t,0,V),U(_t,0,Q),U(_t,B,Q),et[1]==="block"?"block":Vt),!w.noEnds&&!h(w,y,C,L,B,P,V,Q)&&st(U(P-_t,0,V),U(P-_t,B,V),U(P-_t,B,Q),U(P-_t,0,Q),et[0]==="block"?"block":Vt),st(U(0,0,Q),U(P,0,Q),U(P,B,Q),U(0,B,Q),Q<4?et[0]:"cut"),V>0&&V!==3.3&&V!==6.3&&st(U(0,B,V),U(P,B,V),U(P,0,V),U(0,0,V));for(let ct of H){let{s0:ut,s1:It,z0:zt,z1:Wt}=ct;st(U(ut,0,zt),U(ut,B,zt),U(ut,B,Wt),U(ut,0,Wt)),st(U(It,B,zt),U(It,0,zt),U(It,0,Wt),U(It,B,Wt)),st(U(ut,B,Wt),U(It,B,Wt),U(It,0,Wt),U(ut,0,Wt)),zt>V+.01&&st(U(ut,0,zt),U(It,0,zt),U(It,B,zt),U(ut,B,zt))}if(Q===6.3)for(let[ct,ut]of et.entries())ut==="kitchen"&&(_(O,0,P,ct?B:-.03,ct?B+.03:0,6.3-.075,6.3-0,"wood"),_(O,0,P,ct?B:-.05,ct?B+.05:0,6.3-.028,6.3,"wood"));if(V>=2.9&&Q===6.3&&!w.noEnds){for(let[ct,ut]of et.entries())if(["paint","marble","wallpaper"].includes(ut)){let It=H.filter(W=>W.z0<=3.3+.01&&W.k!=="win"&&W.k!=="iwin").sort((W,$t)=>W.s0-$t.s0),zt=.01,Wt=(W,$t)=>{$t-W>.06&&_(O,W,$t,ct?B:-.012,ct?B+.012:0,3.3,3.3+.08,"skirt")};for(let W of It)Wt(zt,W.s0-.08),zt=W.s1+.08;Wt(zt,P-.01);for(let W of It)if(W.k!=="bdoor"&&ut==="paint"){let $t=W.hinge?W.s0-.2:W.s1+.2;$t>.1&&$t<P-.1&&_(O,$t-.06,$t+.06,ct?B:-.01,ct?B+.01:0,3.3+1.15,3.3+1.23,"white",.004)}}}let xt=(ct,ut,It,zt,Wt={})=>{let W=B/2;s.push({a:[y[0]+C*ct-L*W,y[1]+L*ct+C*W],b:[y[0]+C*ut-L*W,y[1]+L*ut+C*W],r:W,z0:It,z1:zt,...Wt})},At=0;for(let ct of[...H].sort((ut,It)=>ut.s0-It.s0))ct.s0>At&&xt(At,ct.s0,V,Q),At=Math.max(At,ct.s1),ct.k==="win"||ct.k==="iwin"?xt(ct.s0,ct.s1,V,Q):(ct.z0>V+.01&&xt(ct.s0,ct.s1,V,ct.z0),ct.z1<Q&&xt(ct.s0,ct.s1,ct.z1,Q));At<P&&xt(At,P,V,Q);let bt={A:y,dx:C,dy:L,t:B,L:P,z0:V,g:D,X:U,ang:Math.atan2(L,C)};for(let ct of H)d(w,ct,bt,xt)}function _(w,p,y,R,P,C,L,D,B=0){let U=B?Oe(y-p,L-C,P-R,B):new sn(y-p,L-C,P-R);U.rotateY(w.ang);let O=w.X((p+y)/2,(R+P)/2,(C+L)/2);return U.translate(O.x,O.y,O.z),o(U,D,w.g)}function d(w,p,y,R){let{s0:P,s1:C,z0:L,z1:D}=p,B=y.t;if(p.k==="win"||p.k==="bdoor"){let V=p.k==="bdoor";_(y,P-.09,C+.09,-.03,.04,D,D+.09,"trim"),_(y,P-.09,P,-.03,.04,L,D,"trim"),_(y,C,C+.09,-.03,.04,L,D,"trim"),V||_(y,P-.09-.03,C+.09+.03,-.07,.06,L-.06,L,"trim"),_(y,P,C,.1-.02,.1+.05,D-.05,D,"alu"),_(y,P,C,.1-.02,.1+.05,L,L+(V?.03:.05),"alu"),_(y,P,P+.05,.1-.02,.1+.05,L,D,"alu"),_(y,C-.05,C,.1-.02,.1+.05,L,D,"alu");let Q=p.leafs||2;if(V){let G=(C-P-.1)/2;for(let K of[0,1])n.push({kind:"bal",hinge:y.X(K?C-.05:P+.05,.1+.015,L+.03),ang:y.ang+(K?Math.PI:0),w:G,h:D-L-.09,dir:K?1:-1,g:y.g,pair:w.id+P,name:w.id});s.push({...m(y,P,C,L,D),door:w.id+P})}else{for(let G=1;G<Q;G++){let K=P+(C-P)*G/Q;_(y,K-.03,K+.03,.1-.01,.1+.045,L,D,"alu")}o(v(y,P,C,.1+.02,L,D),"glass",y.g)}!p.plain&&!V&&g(y,P,C,L+(V?.03:0),D-(V?.05:0),V),B>.15&&!V&&_(y,P-.02,C+.02,B-.01,B+.05,L-.03,L,"marbleS")}else if(p.k==="iwin"){_(y,P-.02,C+.02,-.03,B+.03,D-.06,D+.02,"blackwood"),_(y,P-.02,C+.02,-.03,B+.03,L-.02,L+.06,"blackwood");for(let O of[P-.02,(P+C)/2-.03,C-.04])_(y,O,O+.06,-.03,B+.03,L,D,"blackwood");o(v(y,P,C,B/2,L,D),"frost",y.g)}else{let U=p.k==="iron",O=p.k==="black",H=U?"iron":O?"blackmetal":p.k==="gdoor"?"alu":"wood",V=O||p.k==="gdoor"?.05:.075;for(let[at,et]of[[-.02,0],[B,B+.02]])_(y,P-V,P+.02,at,et,L,D+V,H),_(y,C-.02,C+V,at,et,L,D+V,H),_(y,P+.02,C-.02,at,et,D-.02,D+V,H);_(y,P,P+.03,0,B,L,D,H),_(y,C-.03,C,0,B,L,D,H),_(y,P+.03,C-.03,0,B,D-.03,D,H);let Q=p.swing||1,G=Q>0?B-.02:.02,K=p.hinge,j=K?C-.035:P+.035;if(U){let et=C-P-.07-.86;n.push({kind:"iron",hinge:y.X(j,G,L),ang:y.ang+(K?Math.PI:0),w:.86,h:D-L-.035,dir:(K?-1:1)*Q,g:y.g,pair:w.id+P,name:w.id}),n.push({kind:"iron2",hinge:y.X(K?P+.035:C-.035,G,L),ang:y.ang+(K?0:Math.PI),w:et,h:D-L-.035,dir:0,g:y.g,pair:null,name:w.id})}else n.push({kind:p.k,hinge:y.X(j,G,L),ang:y.ang+(K?Math.PI:0),w:C-P-.07,h:D-L-.035,dir:(K?-1:1)*Q,g:y.g,pair:w.id+P,name:w.id});s.push({...m(y,P,C,L,D),door:w.id+P})}}let m=(w,p,y,R,P)=>{let C=w.t/2;return{a:[w.A[0]+w.dx*p-w.dy*C,w.A[1]+w.dy*p+w.dx*C],b:[w.A[0]+w.dx*y-w.dy*C,w.A[1]+w.dy*y+w.dx*C],r:.05,z0:R,z1:P}};function v(w,p,y,R,P,C){let L=new Ee(y-p,C-P);L.rotateY(w.ang);let D=w.X((p+y)/2,R,(P+C)/2);return L.translate(D.x,D.y,D.z),L}function A(w,p,y,R=4){for(let P=0;P<p.length-1;P++){let C=new J().subVectors(p[P+1],p[P]),L=C.length(),D=new $e(y,y,L,R,1,!0);D.applyQuaternion(new en().setFromUnitVectors(new J(0,1,0),C.normalize())),D.translate((p[P].x+p[P+1].x)/2,(p[P].y+p[P+1].y)/2,(p[P].z+p[P+1].z)/2),w.push(D)}}function g(w,p,y,R,P){let C=[],L=Math.max(3,Math.round((y-p)/.13)),D=.035;for(let U=0;U<=L;U++){let O=p+.02+(y-p-.04)*U/L;A(C,[w.X(O,D,R),w.X(O,D,P)],.007)}for(let U of[R+.06,P-.06])A(C,[w.X(p,D,U),w.X(y,D,U)],.008);let B=(R+P)/2;for(let U=1;U<L;U+=2){let O=p+.02+(y-p-.04)*U/L,H=(y-p)/L*.8;for(let V of[-1,1]){let Q=[];for(let G=0;G<=10;G++){let K=G/10*Math.PI*2;Q.push(w.X(O+H*Math.cos(K)*.8,D,B+V*H*1.4+H*1.2*Math.sin(K)))}A(C,Q,.006,3)}}o(dn(C),"ironwork",w.g)}function l(w,p,y,R){let P=[],C=y-p,L=[[0,0],[.12,0],[.25,.07],[.42,.125],[.58,.09],[.72,.015],[.86,-.02],[1,0]];for(let D=0;D<w.length-1;D++){let B=li(w[D]),U=li(w[D+1]),O=Math.hypot(U[0]-B[0],U[1]-B[1]),H=(U[0]-B[0])/O,V=(U[1]-B[1])/O;A(P,[pe(B[0],B[1],y),pe(U[0],U[1],y)],.02,8),A(P,[pe(B[0],B[1],p+.07),pe(U[0],U[1],p+.07)],.012);let Q=Math.round(O/.115);for(let G=0;G<=Q;G++){let K=B[0]+H*O*G/Q,j=B[1]+V*O*G/Q;A(P,L.map(([at,et])=>pe(K+V*et,j-H*et,p+C*at)),.0085,4)}}o(dn(P),"ironwork",R)}i.walls.forEach(u);for(let w of i.rooms){let p=w.poly.map(li),y=w.poly[0][2]==="B"?i.frames.B.deg*Oc:0;t.poly(w.floor,"first",p,3.3,!0,y),t.poly(w.out?"render":"ceil","roof",p,(w.ceil||6.3)-.006,!1,y),r.push({p,z:3.3})}let x=i.outline.map(li),b=t.poly("soffit","ground",x,3,!1);t.poly("roof","roof",x.map(w=>w),6.65,!0),r.push({p:x,z:6.65});function M(w,p){let y=w.map(li),R=y.length;for(let P=0;P<R-1;P++){let C=y[P],L=y[P+1],D=Math.hypot(L[0]-C[0],L[1]-C[1]),B=(L[0]-C[0])/D,U=(L[1]-C[1])/D,O=.06,H=(j,at,et)=>(at[0]-j[0])*(et[1]-at[1])-(at[1]-j[1])*(et[0]-at[0]),V=P>0&&H(y[P-1],C,L)>0||P===0?O:-O-.2+.2,Q=P<R-2&&H(C,L,y[P+2])>0||P===R-2?O:-O,G=[C[0]+U*O-B*(V>0?O:-O),C[1]-B*O-U*(V>0?O:-O)],K=[L[0]+U*O+B*(Q>0?O:-O),L[1]-B*O+U*(Q>0?O:-O)];u({id:"par",a:G,b:K,t:.26,z0:6.3-.01,z1:7.26,m:["band","band"],g:"roof",noEnds:1})}}M(i.roofRail),M(i.roofRail2);let E=(w,p)=>gn("B").p(w,p);{let p=[E(-.14,-.14),E(6.34,-.14),E(6.34,2.92),E(-.14,2.92)];t.poly("band","roof",p,9,!0),t.poly("band","roof",p,8.48,!1);for(let y=0;y<4;y++){let R=p[y],P=p[(y+1)%4];t.quad("band","roof",pe(...R,8.48),pe(...P,8.48),pe(...P,9),pe(...R,9))}}for(let[w,p]of[[0,.2],[2.58,2.78]]){let y=new hn;y.moveTo(0,1.36);for(let L=0;L<=12;L++){let D=L/12*Math.PI/2;y.lineTo(1*Math.sin(D),1.36-.75*(1-Math.cos(D)))}y.lineTo(1.06,0),y.lineTo(1.35,0),y.lineTo(1.35,1.36);let R=new Fn(y,{depth:p-w,bevelEnabled:!1});R.applyMatrix4(new ge().makeRotationY(gn("B").a));let P=E(0,p),C=pe(P[0],P[1],0);R.translate(C.x,0,C.z),o(R,"render","ground")}{let w=i.stairs,p=w.risers,y=(w.x1-w.x0)/(p-1),R=(B,U,O,H,V,Q,G,K)=>{let j=[E(B,O),E(U,O),E(U,H),E(B,H)];t.poly(G,K,j,Q,!0,gn("B").a);for(let at=0;at<4;at++){let et=j[at],tt=j[(at+1)%4];t.quad(G,K,pe(...et,V),pe(...tt,V),pe(...tt,Q),pe(...et,Q),null)}return j},P=(B,U,O,H,V)=>{let Q=(O-U)/p;for(let Bt=1;Bt<p;Bt++){let Vt=H<0?[w.x1-y*Bt,w.x1-y*(Bt-1)]:[w.x0+y*(Bt-1),w.x0+y*Bt],st=U+Q*Bt;R(Vt[0],Vt[1],B[0],B[1],st-Q,st-.03,"stone2",V),R(Vt[0]-(H>0?.03:0),Vt[1]+(H<0?.03:0),B[0],B[1],st-.03,st,"terrazzo",V)}let G=H<0?[w.x1,w.x0]:[w.x0,w.x1],K=U-.1,j=O-Q-.1,at=E(G[0],B[0]),et=E(G[0],B[1]),tt=E(G[1],B[1]),Ut=E(G[1],B[0]),Ct=[pe(...at,K),pe(...et,K),pe(...tt,j),pe(...Ut,j)];H<0?t.quad("stairwall",V,Ct[1],Ct[0],Ct[3],Ct[2]):t.quad("stairwall",V,Ct[0],Ct[1],Ct[2],Ct[3]);for(let Bt of B){let Vt=E(G[0],Bt),st=E(G[1],Bt),_t=[pe(...Vt,K),pe(...st,j),pe(...st,O-Q),pe(...Vt,U)],xt=t.chart("stairwall",V,3.4,2),At=Bt===B[0]==H>0;xt.q.push({v:_t,st:[[0,0],[3,1.3],[3,1.8],[0,.4]],uv:[[0,0],[3,1.3],[3,1.8],[0,.4]],i:At?[0,1,2,0,2,3]:[0,2,1,0,3,2]})}a.push({f:"B",x0:w.x0,x1:w.x1,y:B,z0:H<0?O:U,z1:H<0?U:O,n:p})},C=(B,U,O,H)=>{let V=R(B,U,.18,2.6,O-.16,O,"terrazzo",H);t.poly("stairwall",H,V,O-.161,!1),r.push({p:V,z:O})};P(w.high,0,1.65,-1,"first"),C(w.far,w.x0,1.65,"first"),P(w.low,1.65,3.3,1,"first"),C(w.x1,w.near+.1,3.3,"first");let L=3.3+(6.65-3.3)/2;P(w.high,3.3,L,-1,"first"),C(w.far,w.x0,L,"first"),P(w.low,L,6.65,1,"roof"),C(w.x1,w.near,6.65,"roof"),r.push({p:[E(4.5,-.3),E(6.1,-.3),E(6.1,.3),E(4.5,.3)],z:6.65}),t.poly("terrazzo","ground",[E(4.3,1.3),E(6.2,1.3),E(6.2,2.68),E(4.3,2.68)],.02,!0,gn("B").a),s.push({a:E(w.x1,1.4),b:E(w.x0,1.4),r:.05,z0:0,z1:8.4}),s.push({a:E(w.x1+.02,1.45),b:E(w.x1+.02,2.6),r:.05,z0:6.65-.2,z1:6.65+2});let D=[];for(let B of[1.5,2,2.55])A(D,[pe(...E(w.x1+.03,B),6.65),pe(...E(w.x1+.03,B),6.65+.95)],.018,8);for(let B of[.5,.95])A(D,[pe(...E(w.x1+.03,1.5),6.65+B),pe(...E(w.x1+.03,2.55),6.65+B)],.018,8);o(dn(D),"ironwork","roof")}let T=(w,p,y,R,P,C,L,D,B,U)=>{let O=gn(P),H=R?[[p-.1,y-D/2],[p+.1,y-D/2],[p+.1,y+D/2],[p-.1,y+D/2]]:[[p-D/2,y-.1],[p+D/2,y-.1],[p+D/2,y+.1],[p-D/2,y+.1]],V=H.map(Q=>O.p(...Q));for(let Q=0;Q<4;Q++)t.quad(U,B,pe(...V[Q],C),pe(...V[(Q+1)%4],C),pe(...V[(Q+1)%4],L),pe(...V[Q],L),[[0,C],[(Q%2,.2),C],[.2,L],[0,L]]);return V},f=[];for(let[w,p,y,R,P]of i.columns){let C=T(w,p,y,R,P,0,3,.8,"col","concrete"),L=gn(P).p(p,y);f.push({n:w,c:L,al:R,f:P});let D=R?[0,.3]:[.3,0],B=gn(P),U=B.p(p-D[0],y-D[1]),O=B.p(p+D[0],y+D[1]);s.push({a:U,b:O,r:.1,z0:0,z1:3})}u({id:"W1",...i.wallW1,z0:0,z1:3,m:["concrete","concrete"],g:"col"});{let w=[];for(let p=0;p<25;p++){let y=.35+p*.6;if(y>15)break;let R=y<6.4?.2:1.63,P=y<2?6.6:y<7.5?6.2:11.2,C=new sn(.12,.04,P-R);C.translate(y,2.985,-(R+P)/2),w.push(C)}o(dn(w),"concreteV","ground")}let S=3.92,z=4.47;l([[.1,4.01],[.1,2.06]],S,z,"first"),l([[.1,1.22],[.1,.1],[2.17,.1]],S,z,"first"),l([[12.44,1.53],[15.126,1.53],[15.126,2.15]],S,z,"first"),l([[15.126,2.75],[15.126,6.33]],S,z,"first"),l([[15.126,6.93],[15.126,9.65]],S,z,"first"),l([[15.126,10.25],[15.126,11.25]],S,z,"first"),l([[5.85,11.43,"B"],[5.85,13.05,"B"],[1.95,13.05,"B"]],S,z,"first"),l([[1.7,12.85,"B"],[1.7,11.43,"B"]],S,z,"first"),l([[12.71,11.43,"B"],[12.71,12.85,"B"]],S,z,"first"),l([[12.47,13.05,"B"],[8.43,13.05,"B"],[8.43,11.43,"B"]],S,z,"first");{let w=t.poly("ground","ground",[[-20,-24],[24,-24],[24,20],[-20,20]],0,!0);w.ps=.35}return m_(o,li),{ch:t,parts:e,doors:n,solids:s,floors:r,ramps:a,cols:f,add:o}}function Oe(i,t,e,n=.02,s=2){n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let r=new sn(i,t,e,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,c=new J,h=new J,u=[i/2,t/2,e/2],_=s*2+1,d=(m,v)=>{let A=Math.round((m/v+1)/2*_);return A<=s?-v+n*(A/s):v-n*((_-A)/s)};for(let m=0;m<a.count;m++){c.set(d(a.getX(m),u[0]),d(a.getY(m),u[1]),d(a.getZ(m),u[2])),h.set(Math.max(-u[0]+n,Math.min(u[0]-n,c.x)),Math.max(-u[1]+n,Math.min(u[1]-n,c.y)),Math.max(-u[2]+n,Math.min(u[2]-n,c.z)));let v=c.clone().sub(h);v.lengthSq()>1e-12&&(v.normalize(),c.copy(h).addScaledVector(v,n),o.setXYZ(m,v.x,v.y,v.z)),a.setXYZ(m,c.x,c.y,c.z)}return r}function dn(i){let t=0,e=0;for(let d of i)t+=d.attributes.position.count,e+=d.index?d.index.count:d.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e),o=0,c=0,h=i.length&&i.every(d=>d.attributes.color),u=h?new Float32Array(t*3):null;for(let d of i){let m=d.attributes.position.count;if(n.set(d.attributes.position.array,o*3),s.set(d.attributes.normal.array,o*3),d.attributes.uv&&r.set(d.attributes.uv.array,o*2),h&&u.set(d.attributes.color.array,o*3),d.index)for(let v=0;v<d.index.count;v++)a[c++]=d.index.array[v]+o;else for(let v=0;v<m;v++)a[c++]=o+v;o+=m}let _=new Ve;return _.setAttribute("position",new Pe(n,3)),_.setAttribute("normal",new Pe(s,3)),_.setAttribute("uv",new Pe(r,2)),h&&_.setAttribute("color",new Pe(u,3)),_.setIndex(new Pe(a,1)),_}function m_(i,t){let e=(r,a,o,c,h,u,_)=>{let d=t([r,a,_]),m=new $e(o,o,h-c,20);m.translate(d[0],(c+h)/2,-d[1]),i(m,u,"roof")},n=Oi.frames.B.deg*Oc,s=(r,a,o,c,h,u,_,d=0)=>{let m=new sn(c,h,u);d&&m.rotateX(d),m.rotateY(n);let v=t([r,a,"B"]);m.translate(v[0],o,-v[1]),i(m,_,"roof")};e(4.1,3.2,.13,6.65,6.65+1.55,"silver");for(let r of[-.2,.2])e(4.1+r,3.2,.09,6.65+1.5,6.65+2.1,"ironwork");e(9.6,8.3,.13,6.65,6.65+1.3,"pvc"),e(9.6,8.3,.12,6.65+1.3,6.65+2.8,"ironwork"),e(7.1,1.9,.1,6.65,6.65+1.35,"pvc"),s(9.45,5.4,6.65+1,1.9,.06,1.95,"pv",-.72);{let r=new $e(.26,.26,2.1,24);r.rotateZ(Math.PI/2),r.rotateY(n);let a=t([9.45,4.45,"B"]);r.translate(a[0],6.65+1.85,-a[1]),i(r,"pvc","roof")}for(let r of[8.6,10.3])s(r,4.6,6.65+.8,.04,1.6,.04,"silver"),s(r,6.1,6.65+.2,.04,.4,.04,"silver");for(let r=0;r<3;r++){s(3+r*1.16,9.4,6.65+.85,1.12,.04,2.1,"pv",-.5);for(let a of[-.5,.5])s(3+r*1.16+a,8.6,6.65+.65,.04,1.3,.04,"silver"),s(3+r*1.16+a,10.2,6.65+.2,.04,.4,.04,"silver")}{let r=Oe(1,.85,1,.05);r.rotateY(n);let a=t([5.5,1.9,"B"]);r.translate(a[0],9+.5,-a[1]),i(r,"silver","roof")}}function id(i,t,e){let n={},s=(d,m,v,A,g)=>{m.translate(v,A,g),(n[d]=n[d]||[]).push(m)},r=(d,m,v)=>new sn(d,m,v),o=i.startsWith("iron"),c=o?"iron":i==="black"?"blackmetal":i==="bal"||i==="gdoor"?"alu":"wood",h=i==="bal"?.06:.1,u=(d,m)=>{s(c,r(h,m-d,.04),h/2,(d+m)/2,0),s(c,r(h,m-d,.04),t-h/2,(d+m)/2,0)},_=(d,m=.1)=>s(c,r(t-2*h,m,.04),t/2,d,0);if(i==="fold"){for(let m=0;m<7;m++)s("wood",r(t/7*.97,e,.02),t*(m+.5)/7,e/2,m%2*.006);return s("brass",r(.02,.12,.03),t-.06,1.05,.025),s("brass",r(.02,.12,.03),t-.06,1.05,-.02),n}if(i==="black"){s(c,r(t,e,.04),t/2,e/2,0);for(let d of[-1,1])for(let m of[e*.27,e*.73])s(c,Oe(t-.2,e*.4,.012,.005,1),t/2,m,d*(.04/2+.004))}else if(i==="bal"){u(0,e),_(.05),_(e-.05),_(e*.38,.05),s("glass",r(t-2*h,e-.2,.006),t/2,e/2,0);let d=5;for(let m=1;m<d;m++)s("ironwork",r(.012,e-.1,.012),h+(t-2*h)*m/d,e/2,-.024);for(let m of[.25,e*.5,e-.25])s("ironwork",r(t-2*h,.014,.01),t/2,m,-.026)}else if(i==="gdoor")u(0,e),_(.3,.6),_(e-.05),s("frost",r(t-2*h,e-.7,.006),t/2,e/2+.25,0);else{u(0,e),_(.1,.2),_(e-.06,.12),_(.93,.12);let d=t-2*h,m=(v,A,g=h,l=t-h)=>{s(c,r(l-g,A-v,.018),(g+l)/2,(v+A)/2,0);for(let x of[-1,1])s(c,Oe(l-g-.07,A-v-.07,.014,.006,1),(g+l)/2,(v+A)/2,x*.012)};if(i==="glazed"){m(.2,.5),s(c,r(d,.06,.04),t/2,.53,0),m(.56,.87);let v=.99,A=e-.12;s("frost",r(d,A-v,.006),t/2,(v+A)/2,0),s(c,r(.045,A-v,.04-.002),t/2,(v+A)/2,0);for(let g of[1/3,2/3])s(c,r(d,.045,.04),t/2,v+(A-v)*g,0);{let g=new hn,l=.15;g.moveTo(h,e-.02),g.lineTo(h,A-l),g.quadraticCurveTo(t/2,A+l*.95,t-h,A-l),g.lineTo(t-h,e-.02),g.closePath();let x=new Fn(g,{depth:.04-.004,bevelEnabled:!1,curveSegments:16});x.translate(0,0,-.04/2+.002),s(c,x,0,0,0)}}else if(t<.5)m(.2,.87),m(.99,e-.12);else if(o){let v=t/2;s(c,r(.08,e-.3,.04-.002),v,e/2,0);for(let[A,g]of[[.2,.87],[.99,1.45],[1.53,e-.12]])for(let[l,x]of[[h,v-.04],[v+.04,t-h]])m(A,g,l,x);s(c,r(d,.08,.04),t/2,1.49,0)}else{let v=t/2,A=1.46,g=e-.1,l=.16;s(c,r(.07,e-.78,.04-.002),v,.62+(e-.72)/2,0),s(c,r(d,.08,.04),v,1.42,0),s(c,r(d,.08,.04),v,.56,0),s("frost",r(d,g-A,.006),v,(A+g)/2,0);let x=new hn;x.moveTo(h,e-.02),x.lineTo(h,g-l),x.quadraticCurveTo(v,g+l*.95,t-h,g-l),x.lineTo(t-h,e-.02),x.closePath();let b=new Fn(x,{depth:.04-.004,bevelEnabled:!1,curveSegments:16});b.translate(0,0,-.04/2+.002),s(c,b,0,0,0);let M=(E,T,f,S)=>{s(c,r(S-f,T-E,.016),(f+S)/2,(E+T)/2,0);for(let z of[-1,1]){let w=S-f-.05,p=T-E-.05,y=new $e(.5,.5,1,4,1),R=new hn,P=w/2,C=p/2;R.moveTo(-P,-C),R.lineTo(P,-C),R.lineTo(P,C),R.lineTo(-P,C),R.closePath();let L=new Fn(R,{depth:.002,bevelEnabled:!0,bevelSize:-.028,bevelOffset:0,bevelThickness:.011,bevelSegments:2});z<0&&L.rotateY(Math.PI),s(c,L,(f+S)/2,(E+T)/2,z*.008);for(let D of[E+.007,T-.007])s(c,Oe(S-f,.014,.014,.005,1),(f+S)/2,D,z*.013);for(let D of[f+.007,S-.007])s(c,Oe(.014,T-E,.014,.005,1),D,(E+T)/2,z*.013)}};for(let[E,T]of[[h,v-.035],[v+.035,t-h]])M(.6,.97,E,T),M(1.05,1.38,E,T);s(c,r(d,.08,.04),v,1.01,0),M(.2,.52,h,t-h)}}if(t>.5||i==="bal")for(let d of[-1,1]){let m=t-h/2,v=1.03,A=i==="bal"?"alu":"brass";s(A,r(.035,.2,.008),m,v,d*(.04/2+.004));let g=new $e(.009,.009,.045,10);g.rotateX(Math.PI/2),s(A,g,m,v+.03,d*(.04/2+.025)),s(A,Oe(.12,.018,.016,.006,1),m-.05,v+.03,d*(.04/2+.045))}if(!o&&t>.5&&i!=="fold"&&i!=="bal"){for(let d of[.22,e/2,e-.22]){let m=new $e(.009,.009,.09,10);s("brass",m,.002,d,.04/2+.006)}for(let d of[-1,1])s("black",r(.006,.018,.002),t-h/2,1-.045,d*(.04/2+.0095));for(let d of[-1,1])for(let[m,v]of i==="glazed"?[[.2,.5],[.56,.87]]:[])s(c,Oe(t-2*h-.16,v-m-.16,.012,.005,1),t/2,(m+v)/2,d*.02);if(i==="glazed"){let m=e-.12;for(let v of[-1,1])for(let A=0;A<2;A++)for(let g=0;g<3;g++){let l=A?t/2+.022:h,x=A?t-h:t/2-.022,b=.99+(m-.99)*g/3+(g?.022:0),M=.99+(m-.99)*(g+1)/3-(g<2?.022:0),E=.011;for(let T of[l+E/2,x-E/2])s(c,r(E,M-b,.01),T,(b+M)/2,v*.009);for(let T of[b+E/2,M-E/2])s(c,r(x-l,E,.01),(l+x)/2,T,v*.009)}}}return n}function g_(i){let t=new Float32Array(65536),e=i*9301+49297;for(let n=0;n<65536;n++)e=e*16807%2147483647,t[n]=e/2147483647;return t}var kc=[1,2,3,4,5].map(g_);function sd(i,t,e,n){let s=kc[n%5],r=Math.floor(i),a=Math.floor(t),o=i-r,c=t-a,h=o*o*(3-2*o),u=c*c*(3-2*c),_=m=>(m%e+e)%e,d=(m,v)=>s[_(m)*157+_(v)*311+n*77&65535];return(d(r,a)*(1-h)+d(r+1,a)*h)*(1-u)+(d(r,a+1)*(1-h)+d(r+1,a+1)*h)*u}function ce(i,t,e,n,s=0){let r=.5,a=0,o=0;for(let c=0;c<n;c++)a+=r*sd(i*e,t*e,e,s+c),o+=r,r*=.55,e*=2;return a/o}var zc=(i,t,e)=>i+(t-i)*e,Gc=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ke=(i,t,e)=>(e=Gc((e-i)/(t-i)),e*e*(3-2*e)),Ue=(i,t,e)=>[zc(i[0],t[0],e),zc(i[1],t[1],e),zc(i[2],t[2],e)];function Re(i,t,e,n={}){let s=document.createElement("canvas"),r=document.createElement("canvas"),a=document.createElement("canvas");for(let v of[s,r,a])v.width=i,v.height=t;let o=new ImageData(i,t),c=new ImageData(i,t),h=new ImageData(i,t),u=new Float32Array(i*t);for(let v=0;v<t;v++)for(let A=0;A<i;A++){let g=v*i+A,l=e((A+.5)/i,1-(v+.5)/t);o.data.set([l[0],l[1],l[2],255],g*4),u[g]=l[3]||0;let x=(l[4]??.8)*255;h.data.set([255,x,0,255],g*4)}let _=n.bump??1;for(let v=0;v<t;v++)for(let A=0;A<i;A++){let g=v*i+A,l=(u[v*i+(A+1)%i]-u[v*i+(A-1+i)%i])*_,x=(u[(v-1+t)%t*i+A]-u[(v+1)%t*i+A])*_,b=1/Math.hypot(l,x,1);c.data.set([(-l*b*.5+.5)*255,(-x*b*.5+.5)*255,(b*.5+.5)*255,255],g*4)}s.getContext("2d").putImageData(o,0,0),r.getContext("2d").putImageData(c,0,0),a.getContext("2d").putImageData(h,0,0);let d=(v,A)=>{let g=new Un(v);return g.wrapS=g.wrapT=En,g.anisotropy=8,A&&(g.colorSpace=Te),g.repeat.set(1/n.w,1/n.h),g},m=new Ne({map:d(s,1),normalMap:d(r),roughnessMap:d(a),roughness:1,metalness:n.metal||0});return n.ns&&m.normalScale.setScalar(n.ns),m}var Zn=(i,t,e,n,s)=>{let r=i*e%1,a=t*n%1;return Math.min(Ke(0,s*e,Math.min(r,1-r)),Ke(0,s*n,Math.min(a,1-a)))},zi=(i,t,e,n,s)=>{let r=kc[s],a=Math.floor(i*e),o=Math.floor(t*n);return r[a*131+o*517+s*31&65535]};function on(i,t,e,n,s=0){let r=kc[s%5],a=i*e,o=t*n,c=Math.floor(a),h=Math.floor(o),u=a-c,_=o-h,d=u*u*(3-2*u),m=_*_*(3-2*_),v=(A,g)=>r[(A%e+e)%e*157+(g%n+n)%n*311+s*77&65535];return(v(c,h)*(1-d)+v(c+1,h)*d)*(1-m)+(v(c,h+1)*(1-d)+v(c+1,h+1)*d)*m}function Zr(i,t,e,n,s=6){let r=on(i,t,4,3,1)*.5+on(i,t,9,4,2)*.2,a=(i*9+r*2.2)%1,o=Math.pow(a<.82?a/.82:(1-a)/.18,2.2),c=on(i,t,90,5,3),h=on(i,t,210,9,4),u=on(i,t,256,26,0),_=on(i,t,3,2,2),d=.72-.42*o+(c-.5)*.34+(h-.5)*.3+(_-.5)*.3,m=Ue(e,n,Gc(d,-.25,1.2)),v=u>.8?1-(u-.8)*1.5:1;return[m[0]*v,m[1]*v*.995,m[2]*v*.985]}var ci=(i,t,e,n={})=>{let s=Re(512,512,(r,a)=>{let o=r*e,c=a*e,h=Math.floor(o),u=Math.floor(c),_=(h+u)%2,d=Math.sin(o%1*3.1416),m=Math.sin(c%1*3.1416),v=_?d*.7+.3*m:m*.7+.3*d,A=on(r,a,128,6,1)*.5+on(r,a,6,128,2)*.5,g=.8+.16*v+(A-.5)*.3+(ce(r,a,5,3)-.5)*.08;return[Math.min(255,i[0]*g*1.1),Math.min(255,i[1]*g*1.1),Math.min(255,i[2]*g*1.1),v,n.r||.9]},{w:t,h:t,bump:n.b||1.1});return n.side&&(s.side=2),s};function rd(i){let t=i?384:512,e=i?768:1024,n={},s=(l,x,b,M,E,T=2)=>Re(t,t,(f,S)=>{let z=ce(f,S,4,4),w=ce(f,S,M,3,2),p=1+(z-.5)*b;return[l[0]*p,l[1]*p,l[2]*p,w,x]},{w:T,h:T,bump:3,ns:E});n.render=Re(e,e,(l,x)=>{let b=ce(l,x,4,4),M=ce(l,x,96,3,2),E=Math.pow(ce(l,x,170,2,4),1.5),T=.985+(b-.5)*.05+(M-.5)*.09;return[233*T,218*T,184*T,M*.8+E*.7,.86+.1*(M-.5)]},{w:1.5,h:1.5,bump:2.6,ns:.9}),n.yard=Re(e,e,(l,x)=>{let b=ce(l,x,7,4,1),M=ce(l,x,60,3,2),E=Ke(.64,.74,ce(l,x,110,2,3)),T=Ke(.62,.68,ce(l,x,42,2,4)),f=Math.abs(ce(l,x,5,4,3)-.5),S=Ke(.006,0,f)*Ke(.45,.6,ce(l,x,4,2,1)),z=128*(.86+(b-.5)*.3+(M-.5)*.5-E*.3+T*.22-S*.4+.06);return[z,z,z,M*.9+T*.5-E*.7-S*1.1,.9]},{w:1.9,h:1.9,bump:3.2}),n.paint=Re(e,e,(l,x)=>{let b=ce(l,x,3,3),M=ce(l,x,128,2,1)*.7+ce(l,x,40,2,3)*.3,E=.99+(b-.5)*.018+(M-.5)*.02;return[236*E,230*E,212*E,M,.6+(b-.5)*.12]},{w:1,h:1,bump:2,ns:.8}),n.ceil=s([240,238,230],.92,.03,48,.1),n.stairwall=s([232,222,190],.8,.04,64,.2),n.band=s([212,200,172],.9,.1,48,.5),n.plaster=s([205,198,182],.92,.08,48,.4),n.cut=s([120,112,100],.95,.1,40,.4,1),n.concrete=Re(t,t,(l,x)=>{let b=ce(l,x,4,5),M=sd(l*10,x*3,10,1),E=Ke(0,.03,Math.min(l*5%1,1-l*5%1)),T=on(l,x,160,10,1),f=Ke(.74,.82,ce(l,x,70,2,3)),S=Ue([146,139,125],[190,183,167],b),z=(.9+.1*E)*(.94+.12*T)*(1-f*.28);return[S[0]*z,S[1]*z,S[2]*z,E*.6+M*.3+T*.35-f*.8+ce(l,x,60,2)*.4,.9]},{w:1,h:2,bump:2.4}),n.concreteV=s([150,142,126],.95,.15,40,.5,1),n.soffit=Re(t,t,(l,x)=>{let b=Zn(l,x,1,5,.006),M=ce(l,x,5,5),E=Ue([138,130,114],[176,168,148],M);return[E[0]*(.75+.25*b),E[1]*(.75+.25*b),E[2]*(.75+.25*b),b+M*.4,.95]},{w:.6,h:1,bump:2}),n.roof=s([184,175,156],.93,.3,40,.5,5),n.stone=s([166,152,130],.95,.5,16,1.2,1.2),n.stone2=s([196,190,176],.5,.2,48,.15,1),n.block=Re(e,e,(l,x)=>{let b=Math.floor(x*10),M=(l+b%2*.1)%1,E=Zn(M,x,5,10,.0025),T=.9+.14*zi(M,x,5,10,2),f=ce(l,x,32,3),S=Ue([150,142,128],[222,216,203],E);return[S[0]*T*(.94+.12*f),S[1]*T*(.94+.12*f),S[2]*T*(.94+.12*f),E+f*.25,.95]},{w:2,h:2,bump:3}),n.terrazzo=Re(e,e,(l,x)=>{let b=ce(l,x,110,2,1),M=ce(l,x,70,2,3),E=ce(l,x,150,1,2),T=[150,142,134];b>.56&&(T=[196,190,182]),M>.6&&(T=[104,92,86]),E>.72&&(T=[222,216,206]);let f=.97+.06*ce(l,x,4,3);return[T[0]*f,T[1]*f,T[2]*f,.5,.34]},{w:1,h:1,bump:0}),n.tile=Re(e,e,(l,x)=>{let b=Zn(l,x,2,2,.0016),M=.985+.03*zi(l,x,2,2,1),E=ce(l,x,5,5),T=Ue([178,168,150],Ue([220,211,194],[231,224,209],E),b);return[T[0]*M,T[1]*M,T[2]*M,b,b>.9?.11+.05*ce(l,x,9,3,2):.8]},{w:1.2,h:1.2,bump:1.5}),n.woodtile=Re(e,e,(l,x)=>{let b=Zn(l,x,3,3,.0011),M=72,E=Math.floor(l*M),T=zi(l,(x+E*.37)%1,M,5,3),f=Ke(0,.16,Math.min(l*M%1,1-l*M%1)),S=on(l,x,256,14,1),z=.84+.22*T+(S-.5)*.16,w=[156*z,104*z,66*z];return w=Ue([188,142,100],w,.35+.65*f),w=Ue([104,74,52],w,b),[w[0],w[1],w[2],b*.8+f*.1,b>.9?.2:.7]},{w:1,h:1,bump:1}),n.balcony=Re(e,e,(l,x)=>{let b=Zn(l,x,4,4,.002),M=.95+.08*zi(l,x,4,4,1),E=ce(l,x,30,3),T=Ue([140,128,112],Ue([196,182,160],[212,200,180],E),b);return[T[0]*M,T[1]*M,T[2]*M,b,.5]},{w:1.2,h:1.2,bump:1.5}),n.bathfloor=Re(e,e,(l,x)=>{let b=Zn(l,x,5,5,.002),M=.9+.18*zi(l,x,5,5,1),E=ce(l,x,20,4),T=Ue([104,72,60],Ue([126,76,60],[152,98,78],E),b);return[T[0]*M,T[1]*M,T[2]*M,b,.3]},{w:1,h:1,bump:1.5}),n.kitchen=Re(e,e*2,(l,x)=>{let b=x*3,M=ce(l,x,64,2),E=Zn(l,b%1.2/1.2,3,6,.002),T=Math.abs(b-1.02)<.045;if(b<.975){let f=Math.floor(b*72),S=Ke(0,.16,Math.min(b*72%1,1-b*72%1)),z=.86+.2*zi((l+f*.31)%1,b/3,5,216,3)+(on(b/3,l,512,14,1)-.5)*.14,w=[184*z,138*z,96*z];return w=Ue([206,166,122],w,.4+.6*S),w=Ue([150,116,84],w,E),[...w,E*.8+S*.1,.18]}if(T){let f=(b-.975)/.09;if(f<.16||f>.84)return[150,112,78,.9,.3];let S=l*10%1,z=Math.floor(l*10),w=S<.56,p=Math.min(S<.56?Math.min(S,.56-S):Math.min(S-.56,1-S),.1),y=zi(l,.5,10,1,2);return[...p<.025?[120,92,70]:w?Ue([112,74,48],[138,92,60],y):Ue([214,204,186],[186,160,126],y),p<.025?0:.7,.25]}if(b<2.1){let f=Zn(l,(b-1.06)/1.04%1,3,4,.002),S=.985+.03*Math.sin(b*160+ce(l,x,8,2)*8);return[...Ue([196,184,162],[232*S,222*S,200*S],f),f,.22]}return[238,231,212,M*.15,.8]},{w:1.2,h:3,bump:1.3}),n.bath=Re(e,e*2,(l,x)=>{let b=x*3,M=Zn(l,b/1.2%1,4,4,.002),E=Math.abs(b-1.24)<.04;if(b<1.2){let T=ce(l,x,16,4);return[...Ue([150,120,104],Ue([168,114,92],[192,140,116],T),M),M,.2]}if(E)return[120,70,54,.7,.2];if(b<2.2){let T=Zn(l,(b-1.28)/1.2%1,4,4,.002);return[...Ue([204,196,184],[236,230,218],T),T,.2]}return[238,234,222,.3,.8]},{w:1.2,h:3,bump:1.3}),n.velvet2=Re(t,t,(l,x)=>{let b=on(l,x,170,24,1)*.5+on(l,x,24,170,2)*.5,M=[184*(.9+.2*b),158*(.9+.2*b),116*(.9+.2*b)];for(let[E,T,f,S]of[[4,.1,.2,1],[3,.55,.6,3]]){let z=(l*E+T)%1,w=(x*E+f)%1,p=zi((l+T/E)%1,(x+f/E)%1,E,E,S),y=.2+.4*p,R=Math.abs(z-y-.06)<.05+.03*p&&Math.abs(w-.5)<.035+.05*p,P=Math.abs(z-y+.08)<.03&&Math.abs(w-.42)<.05;(R||P)&&p>.3&&(M=[112,82,52].map(C=>C*(.85+.3*b)))}return[...M,b,.85]},{w:.8,h:.8,bump:.9}),n.lace2=new Ne({roughness:.95,transparent:!0,depthWrite:!1,side:2});{let l=document.createElement("canvas");l.width=l.height=256;let x=l.getContext("2d"),b=x.createImageData(256,256);for(let E=0;E<65536;E++){let T=E%256,f=E>>8,S=T%3===0||f%3===0?1:.55,z=(T+(f>>6)%2*32)%64-32,w=f%64-32,p=Math.hypot(z,w)<7;b.data.set(p?[120,70,56,225]:[240,233,216,150*S+18],E*4)}x.putImageData(b,0,0);let M=new Un(l);M.colorSpace=Te,M.wrapS=M.wrapT=En,M.repeat.set(5,6),M.anisotropy=8,n.lace2.map=M}n.marble=Re(e,e,(l,x)=>{let b=(l*2+x)%1,M=ce(l,x,5,5,1),E=Ke(.52,.66,ce(l,x,9,3,3)),T=Math.abs((b+(M-.5)*.5+1)%1-.5),f=Math.abs((l*3+x*2+(M-.5)*.9+.3)%1-.5),S=Math.max(Ke(.016,0,T),Ke(.01,0,f)*.7)*E,z=Zn(l,x,2,2,9e-4),w=Ue([238,235,228],[120,116,112],S*.85);return[...Ue([206,202,194],w,z),z,.12]},{w:1.2,h:2.4,bump:.7}),n.wallpaper=Re(e,e,(l,x)=>{let b=Ue([222,188,160],[228,196,168],ce(l,x,30,2));for(let[M,E,T,f]of[[3,.2,.3,.11],[4,.6,.1,.07],[5,.35,.75,.05]]){let S=(l*M+E)%1-.5,z=(x*M+T)%1-.5,w=Math.hypot(S,z)/M;(Math.abs(w-f*.5)<.0025||w<.006)&&(b=[240,214,190])}return[...b,.4,.8]},{w:1.6,h:1.6,bump:.3}),n.wood=Re(e,e,(l,x)=>[...Zr(l,x,[92,48,25],[158,92,50]),on(l,x,210,9,4)*.5,.24],{w:.6,h:1.2,bump:.35}),n.darkwood=Re(t,t,(l,x)=>[...Zr(l,x,[30,18,17],[52,33,30]),.5,.3],{w:.6,h:1.2,bump:.2});let r=(l,x,b,M,E=0)=>new Ne({color:new ie().setRGB(l/255,x/255,b/255,Te),roughness:M,metalness:E});n.trim=r(228,220,200,.7),n.marbleS=r(232,226,214,.25),n.alu=r(38,36,36,.4,.4),n.ironwork=r(22,22,23,.55,.4),n.blackwood=r(26,23,22,.3),n.iron=Re(t,t,(l,x)=>[...Zr(l,x,[62,32,22],[84,46,32]),ce(l,x,60,2),.38],{w:.5,h:1,bump:.5}),n.blackmetal=r(30,30,32,.5,.3),n.brass=r(176,140,80,.3,1),n.chrome=r(200,200,200,.2,1),n.white=r(236,234,228,.35),n.glass=new Ne({color:9413544,roughness:.03,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,envMapIntensity:1.6,side:2}),n.frost=new Ne({color:14212312,roughness:.5,transparent:!0,opacity:.72,depthWrite:!1,side:2}),n.silver=r(190,190,190,.3,.9),n.pv=r(16,22,44,.15,.3),n.rust=r(112,66,42,.9),n.pvc=r(206,206,200,.5),n.skirt=r(226,219,204,.35),n.ceramic=r(244,243,238,.12),n.black=r(20,18,18,.14),n.stoveG=r(36,54,46,.22),n.teal=r(40,128,132,.3),n.plush=ci([126,24,46],.12,40,{b:.9,r:.85}),n.fringe=r(140,152,112,.95),n.fringe.side=2,n.drapeB2=ci([96,76,54],.2,64,{b:.8}),n.drapeB2.side=2,n.granite=s([34,34,36],.14,.5,90,.02,1),n.plastic=r(214,194,158,.45),n.steel=r(150,152,154,.28,.9),n.stove=r(30,34,32,.35,.5),n.soil=r(70,52,40,.95),n.pot=r(150,92,66,.8),n.wheat=r(190,156,96,.9),n.cush=ci([128,30,34],.16,64),n.cush2=ci([214,198,170],.16,64),n.foam=ci([120,104,86],.16,64),n.skirtR=ci([120,26,30],.2,64,{b:.8}),n.drape=ci([200,178,142],.2,64,{b:.8}),n.drapeB=ci([146,104,78],.2,64,{b:.8}),n.drapeP=ci([232,188,160],.2,64,{b:.8}),n.drapeY=ci([226,202,140],.2,64,{b:.8}),n.lace=new Ne({color:16052454,roughness:.95,transparent:!0,opacity:.62,depthWrite:!1,side:2});for(let l of["drape","drapeB","drapeP","drapeY","skirtR"])n[l].side=2;n.ceramic.side=2,n.oak=Re(t,t,(l,x)=>[...Zr(l,x,[176,124,76],[206,158,106]),ce(l,x,40,2),.38],{w:.6,h:1.2,bump:.5}),n.lightwood=Re(t,t,(l,x)=>[...Zr(l,x,[196,158,112],[220,188,144]),.5,.5],{w:.8,h:1.6,bump:.2});let a=(l,x,b,M)=>Re(t,t,(E,T)=>{let f=E*2%1-.5,S=T*2%1-.5,z=(Math.floor(E*2)+Math.floor(T*2))%2,w=Math.hypot(f,S*.8),p=Math.atan2(S,f),y=.3+.1*Math.cos(p*6)+.04*Math.cos(p*12),R=ce(E,T,20,3),P=Ke(.02,-.02,w-y)-Ke(.02,-.02,w-y*.62)*.8+Ke(.02,-.02,w-.07);z&&(P=Ke(.06,.02,Math.abs(Math.sin(f*9+Math.sin(S*12)*1.2)*.3-S*.5)));let C=Ue(l,x,Gc(P*.9+(R-.5)*.35)),L=.92+.08*Math.sin(E*900);return[C[0]*L,C[1]*L,C[2]*L,R*.5+P*.2,.9]},{w:b,h:b,bump:M});n.brocade=a([62,40,26],[168,138,92],.7,1),n.velvet=Re(t,t,(l,x)=>{let b=l*4%1-.5,M=x*4%1-.5,E=Math.min(1,Math.hypot(b,M)*2),T=ce(l,x,40,2),f=.86+.14*Math.sqrt(E);return[206*f,180*f,140*f,E*1.2+T*.2,.9]},{w:.5,h:.5,bump:5}),n.stripe=Re(e,t,(l,x)=>{let b=l*4%1,M=on(l,x,200,90,2),E=on(l,x,256,12,1),T=b<.42?[58,42,37]:b<.46?[214,200,176]:b<.54?[96,80,68]:b<.58?[214,200,176]:b<.8?[74,56,48]:b<.83?[196,178,150]:b<.96?[104,88,76]:[204,188,162],f=.84+.2*M+.1*E;return[T[0]*f,T[1]*f,T[2]*f,M*.6+E*.4,.95]},{w:.6,h:.3,bump:1.4}),n.blanketP=a([150,26,70],[236,206,214],1.1,.6),n.blanketF=a([238,214,206],[196,90,104],1.2,.6),n.cloth=a([178,164,126],[206,192,156],.4,.3);let o=(l,x,b,M)=>{let E=document.createElement("canvas");E.width=l,E.height=x;let T=E.getContext("2d");T.fillStyle=b,T.fillRect(0,0,l,x),M(T,l,x);let f=T.getImageData(0,0,l,x);for(let z=0;z<f.data.length;z+=4){let w=.86+.24*Math.random();f.data[z]*=w,f.data[z+1]*=w,f.data[z+2]*=w}T.putImageData(f,0,0);let S=new Un(E);return S.colorSpace=Te,S.anisotropy=8,new Ne({map:S,roughness:.98})},c=7,h=()=>(c=c*16807%2147483647)/2147483647,u=(l,x,b,M,E,T,f=6)=>{for(let S=0;S<f;S++){let z=S/f*6.283;l.save(),l.translate(x,b),l.rotate(z),l.beginPath(),l.moveTo(0,0),l.quadraticCurveTo(M*.45,-M*.34,M,0),l.quadraticCurveTo(M*.45,M*.34,0,0),l.fillStyle=E,l.fill(),l.strokeStyle=T,l.lineWidth=M*.04,l.stroke(),l.restore()}l.beginPath(),l.arc(x,b,M*.17,0,7),l.fillStyle=T,l.fill()},_=(l,x,b,M)=>{l.strokeStyle=b,l.lineWidth=M,l.lineCap="round",l.beginPath(),l.moveTo(...x[0]);for(let E=1;E<x.length;E+=2)l.quadraticCurveTo(...x[E],...x[E+1]);l.stroke()},d=(l,x,b,M,E,T)=>{l.save(),l.translate(x,b),l.rotate(E),l.beginPath(),l.ellipse(M*.5,0,M*.5,M*.18,0,0,7),l.fillStyle=T,l.fill(),l.restore()},m=(l,x,b,M,E,T)=>{l.strokeStyle=T,l.lineWidth=E,l.strokeRect(M,M,x-2*M,b-2*M)};n.rugHall=o(512,768,"#3d4526",(l,x,b)=>{m(l,x,b,16,18,"#2b331b"),m(l,x,b,34,7,"#8d6c42");for(let[M,E,T]of[[150,180,62],[360,330,70],[170,500,66],[350,660,56]])u(l,M,E,T,"#b39258","#6e4f2c");_(l,[[90,740],[40,560],[170,500],[330,430],[360,330],[300,220],[150,180],[120,90],[230,60]],"#8a6239",7),_(l,[[440,720],[470,600],[350,660],[260,600],[300,520]],"#8a6239",6);for(let M=0;M<22;M++)d(l,70+h()*370,70+h()*620,46,h()*6,M%2?"#9b8450":"#6c5c33")}),n.rugCorr=o(256,1024,"#39432a",(l,x,b)=>{m(l,x,b,10,12,"#262f1a"),m(l,x,b,24,5,"#8d6c42");for(let M=0;M<6;M++)u(l,M%2?170:86,100+M*164,34,"#9f8a5a","#5d4a2b");for(let M=0;M<26;M++)d(l,50+h()*150,60+h()*900,30,h()*6,"#5f6a40")}),n.rugSalon=o(768,512,"#c9b48f",(l,x,b)=>{m(l,x,b,12,24,"#7b2323");for(let[M,E,T]of[[170,150,60],[390,300,72],[620,170,58],[200,390,52],[600,400,54]])u(l,M,E,T,"#8c2f2a","#5e1d1a",9);_(l,[[60,460],[90,300],[170,150],[300,90],[390,300],[500,440],[620,170],[700,90],[720,60]],"#7c5238",6),_(l,[[80,90],[250,300],[200,390],[420,500],[600,400]],"#7c5238",5);for(let M=0;M<34;M++)d(l,60+h()*640,50+h()*400,38,h()*6,M%3?"#93683f":"#9c3b33")});let v=(l,x,b,M,E,T)=>o(l,x,b,f=>{m(f,l,x,14,26,M),m(f,l,x,40,5,E),m(f,l,x,60,18,T),m(f,l,x,80,4,E);for(let S=0;S<90;S++){let z=S%4,w=S/90*4%1,p=z%2?z===1?l-60:60:60+w*(l-120),y=z%2?60+w*(x-120):z?x-60:60;u(f,p,y,10,E,M,5)}f.save(),f.translate(l/2,x/2);for(let[S,z]of[[.36,M],[.33,E],[.3,T],[.2,E],[.17,M],[.08,E]]){f.beginPath();for(let w=0;w<=64;w++){let p=w/64*6.283,y=1+.1*Math.cos(p*12);f.lineTo(Math.cos(p)*l*S*y,Math.sin(p)*x*S*y)}f.fillStyle=z,f.fill()}f.restore();for(let S=0;S<60;S++)d(f,95+h()*(l-190),95+h()*(x-190),20,h()*6,S%2?E:T)});n.rugWinter=v(768,640,"#8c8176","#5c5148","#c9bfae","#7a6d61"),n.rugParents=o(768,1172,"#46523f",(l,x,b)=>{for(let S=0;S<5200;S++)l.fillStyle=["#3a4636","#55604a","#2f3a2e","#4e5a46"][S%4],l.fillRect(h()*x,h()*b,3+h()*9,2+h()*5);let M=(S,z,w,p,y)=>{let R=["1111111","1000001","1011101","1010101","1010111","1010000","1011111"],P=Math.round(w/(8*y));for(let C=0;C<P;C++)for(let L=0;L<7;L++)for(let D=0;D<8;D++)if(D<7?R[L][D]==="1":L===6){let B=(C*8+D)*w/(P*8),U=L*y;l.fillRect(p?S+U:S+B,p?z+B:z+U,p?y+.4:w/(P*8)+.6,p?w/(P*8)+.6:y+.4)}},E=(S,z,w)=>{l.strokeStyle=w,l.lineWidth=z,l.strokeRect(S+z/2,S+z/2,x-2*S-z,b-2*S-z)},T=(S,z)=>{let w=z*7;E(S-3,w+6,"#a5834f"),l.fillStyle="#3a2b1c",M(S,S,x-2*S,0,z),M(S,b-S-w,x-2*S,0,z),M(S,S+w,b-2*S-2*w,1,z),M(x-S-w,S+w,b-2*S-2*w,1,z)};E(0,12,"#39452f"),E(12,20,"#1c2338"),l.fillStyle="#b9a077";for(let S=0;S<b;S+=17)d(l,14,S+6,15,.7,"#b9a077"),d(l,x-30,S+6,15,.7,"#b9a077");for(let S=0;S<x;S+=17)d(l,S,16,15,.7,"#b9a077"),d(l,S,b-28,15,.7,"#b9a077");E(32,40,"#a5834f");let f=(S,z)=>{l.fillStyle="#4a2f22",l.beginPath(),l.ellipse(S,z,11,15,0,0,7),l.fill(),l.fillStyle="#c9a868",l.beginPath(),l.ellipse(S,z,6,9,0,0,7),l.fill(),l.fillStyle="#1c2338",l.beginPath(),l.arc(S,z,3,0,7),l.fill()};for(let S=52;S<b-30;S+=36)f(52,S),f(x-52,S);for(let S=88;S<x-60;S+=36)f(S,52),f(S,b-52);E(72,18,"#1c2338");for(let S=80;S<b-70;S+=20)d(l,76,S,12,1,"#8a4a34"),d(l,x-86,S,12,1,"#8a4a34");for(let S=80;S<x-70;S+=20)d(l,S,78,12,1,"#8a4a34"),d(l,S,b-84,12,1,"#8a4a34");T(94,5);for(let S of[b*.3,b*.7]){l.save(),l.translate(x/2-170,S-150);let z=x,w=340,p=300;l.fillStyle="#a5834f",l.fillRect(0,0,w,46),l.fillRect(0,p-46,w,46),l.fillRect(0,0,46,p),l.fillRect(w-46,0,46,p),l.fillStyle="#3a2b1c",M(6,6,w-12,0,5),M(6,p-41,w-12,0,5),M(6,46,p-92,1,5),M(w-41,46,p-92,1,5),l.fillStyle="#a5834f",l.fillRect(w/2-62,p/2-62,124,124),u(l,w/2,p/2,54,"#6b4630","#2c1f17",8),u(l,w/2,p/2,30,"#c9a868","#3a2b1c",8),l.restore()}}),n.rugKitchen=o(512,768,"#3e4a38",(l,x,b)=>{let M=["#56624a","#2a3226","#8a8462","#3e4a38"];for(let E=0;E<7;E++)l.fillStyle=M[E%4],l.fillRect(40+E*18,40+E*26,x-80-E*36,b-80-E*52);for(let E=0;E<9;E++)l.fillStyle=M[(E+2)%4],l.fillRect(190,230+E*34,132,15)}),n.rugPink=o(512,512,"#d9a98a",l=>{for(let x=0;x<60;x++)u(l,h()*512,h()*512,20,"#cf9a7a","#e4bfa4")}),n.tray=o(256,440,"#ece6da",(l,x,b)=>{m(l,x,b,8,3,"#cdbfa8");for(let M=0;M<16;M++)d(l,128,220,92,M*.393,M%2?"#2f4048":"#4b5f58");u(l,98,176,52,"#a4324a","#e6b9bd",8),u(l,160,206,46,"#c2607a","#f0d5d2",8),u(l,112,262,48,"#8f2a44","#dca4ae",8),u(l,160,282,30,"#5a5d8c","#b9bcd6",7)}),n.tray.roughness=.2;let A=(l,x,b)=>{let M=o(l,x,"#efe9dc",b);return M.roughness=.5,M},g=(l,x,b,M)=>{l.fillStyle="#1d3a3c",l.beginPath(),l.arc(x/2,b*.4,x*.3,0,7),l.fill(),l.fillStyle=M===1?"#e0b95e":"#dfe6e2",l.beginPath(),l.arc(x*.56,b*.36,x*.13,0,7),l.fill();for(let E=0;E<16;E++)d(l,x*.5+(h()-.5)*x*.4,b*(.55+h()*.3),x*.22,-1.6+(h()-.5)*1.6,["#35584a","#6c8a6a","#24423c"][E%3])};for(let l of[0,1,2])n["pic"+l]=A(192,256,(x,b,M)=>g(x,b,M,l));return n.picTall=A(160,400,(l,x,b)=>{for(let M=0;M<7;M++)u(l,40+h()*80,50+M*36,26,["#d98a5a","#e6c08a","#c9665a"][M%3],"#7a4a30");for(let M=0;M<14;M++)d(l,80+(h()-.5)*60,180+h()*150,46,-1.6+(h()-.5),"#8a9a6a");l.fillStyle="#a8b2b4",l.fillRect(52,330,56,50)}),n.picSq=A(256,200,(l,x,b)=>{l.fillStyle="#2c3a44",l.fillRect(0,0,x,b),l.strokeStyle="#c9a865",l.lineWidth=5,l.strokeRect(14,14,x-28,b-28);for(let M=0;M<6;M++)l.beginPath(),l.arc(60+M*28,100+Math.sin(M*2)*18,20,.3*M,2.6+.5*M),l.stroke()}),n.goldframe=r(140,112,64,.4,.5),n.mirror=new Ne({color:13620950,roughness:.04,metalness:1}),n.leafy=r(52,92,44,.5),n.leafy.side=2,n.bulb=new Ne({color:16774108,roughness:.4}),n.hive=r(206,202,186,.7),n.hive2=r(120,160,176,.7),n}var zn=i=>{let t=dn(i);if(i[0].attributes.color){let e=new Float32Array(t.attributes.position.count*3),n=0;for(let s of i)e.set(s.attributes.color.array,n),n+=s.attributes.color.array.length;t.setAttribute("color",new Pe(e,3))}return t},ad=11,se=()=>(ad=ad*16807%2147483647)/2147483647,_n=()=>(se()+se()+se()-1.5)*.9,ln=J;function al(i,t=.9){let e=new Ne({map:i,alphaTest:.3,side:2,roughness:1,vertexColors:!0});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 radiance*=.06;irradiance*=vec3(1.05,1.,.8);
#endif`)},e}function Wc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Un(n);return s.colorSpace=Te,s.anisotropy=4,s}var Hc=(i,t,e,n,s)=>Wc(256,256,r=>{r.lineCap="round";for(let a=0;a<(s?16:9);a++){let o=-1.57+(se()-.5)*(s?2.6:2.2),c=90+se()*110,h=128+(se()-.5)*30,u=236,_=h+Math.cos(o)*c,d=u+Math.sin(o)*c;r.strokeStyle="#4b3b28",r.lineWidth=s?2.5:2,r.beginPath(),r.moveTo(h,u),r.quadraticCurveTo(h,u-c*.4,_,d),r.stroke();for(let m=0;m<i;m++){let v=.2+.8*se(),A=h+(_-h)*v,g=u+(d-u)*v,l=o+(se()-.5)*(s?1.5:2.4),x=t*(.6+.7*se());r.save(),r.translate(A,g),r.rotate(l),r.fillStyle=n[se()*n.length|0],r.beginPath(),r.ellipse(x/2,0,x/2,e*(.7+.5*se()),0,0,7),r.fill(),r.restore()}}});function Vc(i,t,e,n,s,r,a=.55,o=-1){for(let c=0;c<e;c++){let h;do h=new ln(se()*2-1,se()*2-1,se()*2-1);while(h.length()>1||h.length()<a||h.y<o);let u=new ln(h.x*n,h.y*s,h.z*n).add(t),_=r*(.7+.6*se()),d=new Ee(_,_);d.translate(0,_*.3,0);let m=new en().setFromEuler(new Tn((se()-.5)*1.8,se()*6.28,(se()-.5)*1.8));d.applyQuaternion(m),d.translate(u.x,u.y,u.z);let v=new ln(h.x,h.y*1.1+.25,h.z).normalize(),A=d.attributes.normal;for(let x=0;x<4;x++)A.setXYZ(x,v.x,v.y,v.z);let g=Math.min(1,Math.max(.28,(.5+h.y*.5)*.75+.35*h.length()-.05)),l=new Float32Array(12);for(let x=0;x<4;x++)l[x*3]=g*(.95+.15*se()),l[x*3+1]=g,l[x*3+2]=g*.82;d.setAttribute("color",new Pe(l,3)),i.push(d)}}function ki(i,t,e,n,s,r=6,a=.06){let o=e.clone().sub(t),c=o.length(),h=new $e(s,n,c,r,n>.05?4:1,!0),u=h.attributes.position,_=_n()*a*c,d=_n()*a*c;h.translate(0,c/2,0);for(let m=0;m<u.count;m++){let v=u.getY(m)/c,A=Math.sin(v*3.14);u.setX(m,u.getX(m)+_*A),u.setZ(m,u.getZ(m)+d*A)}h.applyQuaternion(new en().setFromUnitVectors(new ln(0,1,0),o.clone().normalize())),h.translate(t.x,t.y,t.z),h.computeVertexNormals(),i.push(h)}function od(i,t,e,n,s,r,a){let o=t.clone().addScaledVector(e,n);if(ki(i,t,o,s,s*.68,s>.04?8:s>.012?5:3,.1),!r)return;let c=r>2?3:2+(se()>.4?1:0);for(let h=0;h<c;h++){let u=e.clone().add(new ln(_n()*1.35,_n()*.8+a,_n()*1.35)).normalize();od(i,h?t.clone().lerp(o,.55+.45*se()):o,u,n*(.62+.24*se()),s*(h?.5:.66),r-1,a)}}function ol(i,t){let e=new tn;i.add(e);let n=[],s=(A,g,l={})=>{let x=new Ge(A,g);return x.castShadow=l.cast!==!1,x.receiveShadow=l.recv!==!1,e.add(x),x},r=A=>(A.envMap=t,A.envMapRotation.y=Math.PI/2,n.push(A),A),a=r(new Ne({color:7035464,roughness:.95,map:Wc(128,256,(A,g,l)=>{let x=A.createImageData(g,l);for(let b=0;b<g*l;b++){let M=b%g/g,E=(b/g|0)/l,T=ce(M,E*.3,16,3),f=110+150*T;x.data.set([f,f*.95,f*.9,255],b*4)}A.putImageData(x,0,0)})}));a.map.wrapS=a.map.wrapT=En,a.map.repeat.set(2,3);let o=r(new Ne({color:7694170,roughness:.95})),c=r(al(Hc(46,34,1.5,["#3f5a2c","#4d6a33","#33491f","#5b7638"],1))),h=r(al(Hc(34,22,4,["#5d6b45","#73805a","#4a5737","#8a9472"]))),u=r(al(Hc(40,17,4.2,["#4a5a30","#3b4926","#62703f","#556636"]))),_=(A,g,l=0)=>new ln(A,l,-g);{let A=[],g=[];for(let[l,x,b,M]of[[-7.3,3,4.6,1.5],[-9.5,7.8,5.6,2],[-13.5,2.2,6.2,2.3],[1.5,-19,6.6,2.3],[-6,-23,6.8,2.4]]){let E=_(l,x,-.1),T=_(l+_n()*.3,x+_n()*.3,b*.62);ki(g,E,T,.05+b*.018,.04+b*.011,9,.05);for(let f=0;f<7;f++){let S=f*.9+se();ki(g,T.clone().add(new ln(0,-se()*b*.1,0)),T.clone().add(new ln(Math.cos(S)*M*.6,b*.14+se()*.3,Math.sin(S)*M*.6)),.05,.02,5,.1)}Vc(A,T.clone().add(new ln(0,b*.16,0)),Math.round(520*M),M,b*.22,.5,.25,-.5)}s(zn(g),a),s(zn(A),c)}{let A=[],g=[];for(let[l,x,b]of[[17.5,-2.6,4.2],[19.5,2.5,3.9],[20.5,7.5,4.1],[18.6,12,3.8]]){let M=_(l,x,-.1),E=_(l+_n()*.2,x+_n()*.2,b*.33);ki(g,M,E,.17,.13,9,.1);for(let T=0;T<5;T++){let f=T*1.26+se()*.5,S=E.clone().add(new ln(Math.cos(f)*b*.24,b*(.2+.15*se()),Math.sin(f)*b*.24));ki(g,E,S,.08,.035,6,.15),Vc(A,S,190,b*.25,b*.21,.42,.2)}}s(zn(g),a),s(zn(A),h)}{let A=[];for(let[g,l,x,b]of[[-4.6,10.3,4,4],[-6.3,9.4,3.8,4],[-7.6,12.6,4.5,4],[-3,14,4.2,4],[17.3,4.9,3.6,4],[-12.2,-9.3,5.5,5],[-13,-5.6,5.2,5]])for(let M=0;M<2;M++){let E=new ln(_n()*.35,1,_n()*.35).normalize();od(A,_(g+M*.15,l,-.1),E,x*.3,x*.016,b,.16)}s(zn(A),o)}{let A=[];for(let[g,l,x,b]of[[13.9,-.7,.8,1.1],[15.3,-.4,.9,1.5],[16.6,-1.2,.9,1.3],[-2.7,3.6,1,.95],[-3.4,2.2,.7,.8],[-5.2,-4.2,.8,.9],[-11.4,-11.6,1,1.2],[8.5,-10.2,.9,1.1],[11,-8.6,.8,.9]])Vc(A,_(g,l,b*.42),360,x,b*.6,.3,.25,-.6);s(zn(A),u)}{let A=[];for(let g=0;g<60;g++){let l=.1+.24*se()*se(),x=new Ar(l,2),b=x.attributes.position,M=se()*9;for(let S=0;S<b.count;S++){let z=b.getX(S)/l,w=b.getY(S)/l,p=b.getZ(S)/l,y=1+.28*Math.sin(z*2.3+M)*Math.sin(w*2.9+M*2)+.16*Math.sin(p*4.1+M*3)*Math.cos(z*3.7);b.setXYZ(S,z*y*l*1.2,w*y*l*.72,p*y*l)}let E=zn([x]);E.deleteAttribute("normal"),E.computeVertexNormals(),E.rotateY(se()*6);let T=g/60,f=g<36?[7.9+T*13.5,-3.2-T*4.5+_n()*.5]:[-3.6+_n()*2,5.4+_n()*1.8];E.translate(f[0],l*.3,-f[1]),A.push(E)}s(zn(A),r(new Ne({color:11772548,roughness:1})))}let d=Wc(128,128,A=>{for(let g=0;g<46;g++){let l=64+(se()-.5)*70,x=l+(se()-.5)*44,b=50+se()*70;A.strokeStyle=["#5f7a33","#748c40","#4c662a","#8c9450"][se()*4|0],A.lineWidth=2.4,A.beginPath(),A.moveTo(l,128),A.quadraticCurveTo(l,128-b*.6,x,128-b),A.stroke()}}),m=r(al(d)),v=[];ol.grass=A=>{let g=document.createElement("canvas");g.width=g.height=220;let l=g.getContext("2d",{willReadFrequently:!0});l.drawImage(A,0,0,220,220);let x=l.getImageData(0,0,220,220).data;for(let p=0;p<26e3&&v.length<5200;p++){let y=-20+44*se(),R=-24+44*se(),P=((219-((R+24)/44*219|0))*220+((y+20)/44*219|0))*4;x[P+1]>x[P]+4&&Math.hypot(y-2,R+2)<21.5&&!(y>-2&&y<14.5&&R>-.5&&R<10)&&v.push([y,R])}let b=new Ee(.34,.2);b.translate(0,.095,0);let M=b.clone();M.rotateY(1.57);let E=zn([b,M]),T=E.attributes.normal;for(let p=0;p<T.count;p++)T.setXYZ(p,0,1,0);E.setAttribute("color",new Pe(new Float32Array(T.count*3).fill(1),3));let f=new pr(E,m,v.length),S=new ge,z=new en,w=new ie;v.forEach(([p,y],R)=>{let P=.6+se()*.9;S.compose(_(p,y,-.01),z.setFromAxisAngle(new ln(0,1,0),se()*6),new ln(P,P*(.7+.6*se()),P)),f.setMatrixAt(R,S),f.setColorAt(R,w.setRGB(.75+.4*se(),.8+.3*se(),.6+.3*se()))}),f.receiveShadow=!0,e.add(f)};{let A=[],g=_(5.2,-17.5),l=8,x=T=>.24-.13*T/l,b=[[1,1],[1,-1],[-1,-1],[-1,1]],M=(T,f)=>new ln(g.x+b[T%4][0]*x(f),f,g.z+b[T%4][1]*x(f));for(let T=0;T<4;T++){ki(A,M(T,0),M(T,l),.022,.018,4,0);for(let f=0;f<20;f++)ki(A,M(T+f%2,f*.4),M(T+1-f%2,f*.4+.4),.01,.01,3,0)}ki(A,new ln(g.x,7,g.z),new ln(g.x-1.1,7.5,g.z+.5),.03,.03,6,0),s(zn(A),r(new Ne({color:12166468,roughness:.6,metalness:.2})));let E=new We(.16,16,10);E.scale(1.7,.55,.9),E.translate(g.x-1.25,7.5,g.z+.55),s(E,r(new Ne({color:11975356,roughness:.35,metalness:.5})))}{let A=[],g=[];for(let[l,x]of[[6.6,-15.4],[7.35,-15.1]]){let b=_(l,x),M=new sn(.56,.92,.66,1,1,1),E=M.attributes.position;for(let f=0;f<E.count;f++)E.getY(f)<0&&(E.setX(f,E.getX(f)*.8),E.setZ(f,E.getZ(f)*.78));M.computeVertexNormals(),M.translate(b.x,.56,b.z),A.push(M);let T=new $e(.36,.36,.6,20,1,!1,-.95,1.9);T.scale(1,1,.55),T.rotateZ(Math.PI/2),T.rotateX(-Math.PI/2),T.translate(b.x,.98,b.z),A.push(T);for(let f of[-1,1]){let S=new $e(.1,.1,.05,18);S.rotateZ(Math.PI/2),S.translate(b.x+f*.25,.1,b.z+.27),g.push(S)}}s(zn(A),r(new Ne({color:3107672,roughness:.55}))),s(zn(g),r(new Ne({color:1842204,roughness:.8})))}return{grp:e,setLight:A=>{for(let g of n)g.envMapIntensity=A}}}function Xc(i){let t=J,e=(p,y,R,P=20)=>new $e(p,y,R,P);function n(p,y,R,P,C=3.3){let L=gn(p),D=L.p(y,R),B=L.a+P*Math.PI/180,U=new ge().makeRotationY(B+Math.PI/2);U.setPosition(D[0],C,-D[1]);let O={m:U,g(H,V,Q=0,G=0,K=0,j=0,at=0,et=0){return(j||at||et)&&H.applyMatrix4(new ge().makeRotationFromEuler(new Tn(j,at,et))),H.translate(Q,G,K),H.applyMatrix4(U),i.add(H,V,"furn"),O},b(H,V,Q,G,K=0,j=0,at=0,et=.008){let tt=Oe(H,V,Q,et,et>.03?3:2);return s(tt,H,V,Q),O.g(tt,G,K,j+V/2,at)},solid(H,V,Q,G=0,K=0){let j=Math.min(H,V)/2,at=Math.max(H,V)/2-j,et=H>V?new t(G-at,0,K):new t(G,0,K-at),tt=H>V?new t(G+at,0,K):new t(G,0,K+at);return et.applyMatrix4(U),tt.applyMatrix4(U),i.solids.push({a:[et.x,-et.z],b:[tt.x,-tt.z],r:j*.96,z0:C,z1:C+Q,furn:1}),O}};return O}function s(p){let y=p.attributes.position,R=p.attributes.normal,P=p.attributes.uv;for(let C=0;C<y.count;C++){let L=Math.abs(R.getX(C)),D=Math.abs(R.getY(C)),B=Math.abs(R.getZ(C));D>=L&&D>=B?P.setXY(C,y.getX(C),y.getZ(C)):L>B?P.setXY(C,y.getZ(C),y.getY(C)):P.setXY(C,y.getX(C),y.getY(C))}}let r=(p,y,R,P,C,L,D)=>{let B=new Ee(C,L,10,10);B.rotateX(-Math.PI/2),n(p,y,R,P).g(B,D,0,.014,0);let U=new sn(C+.004,.01,L+.004);n(p,y,R,P).g(U,"foam",0,.007,0)},a=(p,y,R,P=6.3)=>{n(p,y,R,0,P).g(e(.05,.05,.025),"white",0,-.014,0).g(e(.004,.004,.42,6),"white",0,-.23,0).g(e(.02,.02,.05,12),"white",0,-.45,0).g(new We(.035,14,10),"bulb",0,-.5,0)};function o(p,y,R,P,C,L,D=0,B=.1,U=9){let O=U*6,H=14,V=new Ee(1,1,O,H),Q=V.attributes.position,G=R-y;for(let K=0;K<Q.count;K++){let j=Q.getX(K)+.5,at=Q.getY(K)+.5,et=j,tt=1;if(D){let Ct=at>.4?(at-.4)/.6:(.4-at)/.4*.35;tt=.3+.7*Math.pow(Ct,1.3),et=D>0?1-(1-j)*tt:j*tt}Q.setXYZ(K,y+et*G,P+at*(C-P),B+Math.sin(j*U*6.283)*.028*(.5+.5*tt)+.01*Math.sin(j*23+at*5))}V.computeVertexNormals(),p.g(V,L)}function c(p,y,R,P,C,L,D){let O=new Ee(1,1,80,30),H=O.attributes.position,V=1.02;for(let Q=0;Q<H.count;Q++){let G=H.getX(Q)+.5,K=P+(H.getY(Q)+.5)*(C-P),j=K>V?(K-V)/(C-V):Math.max(0,(V-K)/(V-P+.01)),at=K>V?.16+.84*Math.pow(j,.8):.16+.2*Math.pow(j,.6),et=y+(R-y)*G*at,tt=K>V?Math.sin(j*1.57)*0:0;H.setXYZ(Q,et,K-(K>V?(1-j)*j*G*.34:0),D+.03*Math.sin(G*50)*(.35+.65*at)+.008*Math.sin(G*17+K*4)+tt)}if(R<y){let Q=O.index.array;for(let G=0;G<Q.length;G+=3){let K=Q[G];Q[G]=Q[G+1],Q[G+1]=K}}O.computeVertexNormals(),p.g(O,L)}function h(p,y,R,P,C,L,D,B,U={}){let O=n(p,y,R,P),H=C/2+.3;if(U.val){let V=U.side||1,Q=new Ee(1,1,70,26),G=Q.attributes.position;for(let j=0;j<G.count;j++){let at=G.getX(j)+.5,et=1-(G.getY(j)+.5),tt=V>0?at:1-at,Ut=.24+.16*Math.sin(Math.min(1,tt*1.05)*Math.PI*.92)+.3*Math.pow(tt,3.2)+(tt<.07?.13:0),Ct=Math.sin((et*1-.34*Math.sin(tt*Math.PI*.95))*24)*.016*Math.min(1,et*5)*(tt<.9&&tt>.07?1:0),Bt=tt>=.9||tt<=.07?.022*Math.sin(tt*95):0;G.setXYZ(j,(at-.5)*2*H,L-et*Ut,.205+Ct+Bt+.02*Math.sin(et*3.1)*(tt<.9?1:0))}Q.computeVertexNormals(),O.g(Q,U.val),O.b(2*H,.02,.2,U.val,0,L-.01,.1,.004);for(let j of[-1,1])O.b(.012,.36,.2,U.val,j*H,L-.36,.1,.004);let K=U.bot2??D;c(O,-V*H,V*H*.12,K,L-.05,B,.125),O.g(new ni(.07,.012,8,22),"drape",-V*(H-.07),1.02,.13,Math.PI/2),O.g(e(.012,.012,.1,10),"goldframe",-V*(H+.02),1.04,.06,Math.PI/2),o(O,V*H*.62,V*H,K,L-.05,"drapeB2",0,.1,5),U.lace!==0&&o(O,-C/2-.1,C/2+.1,D+.05,L-.05,"lace2",0,.045,16);return}else{O.g(e(.014,.014,2*H+.1,10),U.rod||"black",0,L+.02,.11,0,0,Math.PI/2);for(let V of[-1,1])O.g(new We(.03,12,8),U.rod||"black",V*(H+.06),L+.02,.11)}o(O,-H,-.02,D,L,B,-1,.11),o(O,.02,H,D,L,B,1,.11),U.lace!==0&&o(O,-C/2-.05,C/2+.05,D+.05,L-.05,"lace",0,.045,14)}let u=(p,y,R,P,C)=>p.b(C?.012:.1,C?.1:.012,.02,"brass",y,R-(C?.05:.006),P+.01,.004);function _(p,y,R,P,C,L,D={}){let B=n(p,y,R,P),U=D.d||.85,O=D.sh||.42,H=D.bh||.85,V=Math.max(1,Math.round(C/.72)),Q=D.arm??.16;B.b(C,O-.16,U-.04,D.base||L,0,.05,0,.03);let G=C-2*Q;for(let K=0;K<V;K++){let j=-G/2+G*(K+.5)/V;B.b(G/V-.008,.17,U-.2,L,j,O-.13,.08,.05),B.b(G/V-.008,H-O+.08,.2,L,j,O-.04,-U/2+.13,.07)}if(Q)for(let K of[-1,1])B.b(Q,D.ah||.62,U-.02,L,K*(C/2-Q/2),.03,0,.06);return(D.cush||[]).forEach(([K,j,at])=>B.g(Oe(.4,.4,.13,.06,3),j,K,O+.22,-U/2+.34,-.3,at||0,.1)),D.pass||B.solid(C,U,H),B}function d(p,y,R,P,C,L,D,B={}){let U=y+2*C,O=R+L,H=44,V=48,Q=new Ee(1,1,H,V),G=Q.attributes.position,K=Q.attributes.uv,j=.05,at=(Ut,Ct)=>{if(Ut<=0)return[Ut,0];let Bt=j*1.57;return Ut<Bt?[j*Math.sin(Ut/j),j*(1-Math.cos(Ut/j))]:[j+Ct*(Ut-Bt),j+(Ut-Bt)]};for(let Ut=0;Ut<G.count;Ut++){let Ct=G.getX(Ut),Bt=.5-G.getY(Ut),Vt=Ct*U,st=Bt*O,_t=Math.abs(Vt),[xt,At]=at(_t-y/2+j,.06),[bt,ct]=at(st-R+j,.05),ut=Math.sign(Vt)*(y/2-j+xt),It=-R/2+R-j+bt,zt=Math.min(C,Math.hypot(At,ct)>C?C:Math.max(At,ct)+Math.min(At,ct)*.15),Wt=Math.min(1,zt/.12),W=It+(B.z||0),$t=.006*Math.sin(ut*9+W*5)+.005*Math.sin(ut*17-W*11+1)+.004*Math.sin(W*23+ut*7),ee=Wt*.014*Math.sin(st*19+1.3)*Math.sign(Vt)*(At>.03?1:0),xe=Wt*.014*Math.sin(Vt*19)*(ct>.03?1:0);G.setXYZ(Ut,ut+ee,P-zt+$t*(1-Wt)+(B.up||0),It+(B.z||0)+xe),B.um?K.setXY(Ut,Vt,st):K.setXY(Ut,Ct+.5,1-Bt)}let et=Q.index.array;if(Q.computeVertexNormals(),Q.attributes.normal.getY(Math.floor(G.count/2))<0){for(let Ut=0;Ut<et.length;Ut+=3){let Ct=et[Ut];et[Ut]=et[Ut+1],et[Ut+1]=Ct}Q.computeVertexNormals()}return p.g(Q,D),p}let m=(p,y,R,P,C,L,D={})=>{let B=new hn,U=y/2+.03,O=(G,K)=>{let j=R+K,at=P+K;B.lineTo(-U*G,j),D.plain?B.quadraticCurveTo(0,at+(at-j),U*G,j):(B.quadraticCurveTo(-U*.86*G,j+.015,-U*.8*G,j+.06),B.quadraticCurveTo(-U*.62*G,j+.07,-U*.5*G,at-.07),B.quadraticCurveTo(0,at+.07,U*.5*G,at-.07),B.quadraticCurveTo(U*.62*G,j+.07,U*.8*G,j+.06),B.quadraticCurveTo(U*.86*G,j+.015,U*G,j))};B.moveTo(-U,0),O(1,0),B.lineTo(U,0),p.g(new Fn(B,{depth:.05,bevelEnabled:!0,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:14}),L,0,D.y||0,C);let H=new hn,Q=U*.8;H.moveTo(-Q,D.in||.5),H.lineTo(-Q,R-.1),H.quadraticCurveTo(0,(P-.1)*2-(R-.1),Q,R-.1),H.lineTo(Q,D.in||.5),H.closePath(),p.g(new Fn(H,{depth:.012,bevelEnabled:!0,bevelSize:.016,bevelThickness:.01,bevelSegments:2,curveSegments:14}),L,0,D.y||0,C+.052)};function v(p,y,R,P,C,L,D,B={}){let U=n(p,y,R,P),O=2;U.b(C-.05,.3,O-.05,D,0,.05,0,.02),U.b(C-.1,.2,O-.12,"cush2",0,.325,0,.07);let H=C>1.3?2:1;if(B.under)d(U,C,O-.02,.545,.24,.2,B.under,{um:1}),d(U,C-.16,1.62,.552,0,0,L,{z:.14}),U.g(Oe(C-.2,.1,.36,.05,3),B.under,0,.575,-O/2+.24);else{d(U,C,O-.02,.55,.26,.1,L);for(let V=0;V<H;V++){let Q=Oe(C/H-.14,.12,.38,.055,4),G=Q.attributes.position;for(let K=0;K<G.count;K++){let j=Math.min(1,Math.abs(G.getX(K))/(C/H/2));G.setY(K,G.getY(K)*(1-.35*j*j))}U.g(Q,B.pil||L,H>1?(V-.5)*C/2:0,.585,-O/2+.27)}}m(U,C,B.h0||.86,B.h1||1.14,-O/2-.075,D,{plain:B.plain}),B.nofoot?U.b(C+.02,.34,.03,D,0,.04,O/2+.01,.01):m(U,C,.42,.54,O/2+.02,D,{plain:1,in:.12});for(let V of[-1,1])U.b(.07,.06,.07,D,V*(C/2-.03),0,O/2+.03,.01);return U.solid(C,O+.1,.6),U}function A(p,y,R,P,C,L={}){let D=n(p,y,R,P),B=.74,U=Math.max(1,Math.round(C/1.9));D.b(C,.1,B-.02,"velvet2",0,.01,0,.03);for(let O=0;O<U;O++){let H=C/U,V=-C/2+H*(O+.5);{let Q=new Ee(H-.006,B-.16,30,12),G=Q.attributes.position,K=Q.attributes.uv;for(let j=0;j<G.count;j++){let at=G.getX(j),et=-G.getY(j),tt=Math.min(1,Math.min(H/2-Math.abs(at),(B-.16)/2-Math.abs(et))/.07),Ut=.27+.055*Math.sqrt(Math.max(0,1-(1-tt)*(1-tt)));G.setXYZ(j,at+V,Ut+.004*Math.sin(at*7+et*9),et+.08),K.setXY(j,at+V,et)}Q.computeVertexNormals(),D.g(Q,"velvet2"),D.b(H-.006,.19,B-.16,"velvet2",V,.09,.08,.04)}{let G=Math.round(H/.035),K=new Ee(H-.006,.44,G,14),j=K.attributes.position,at=K.attributes.uv,et=Math.round(H/.24);for(let tt=0;tt<j.count;tt++){let Ut=j.getX(tt),Ct=j.getY(tt),Bt=(Ut/H+.5)*et,Vt=(Ct/.44+.5)*2,st=9;for(let At=0;At<2;At++)for(let bt=-1;bt<=et;bt++){let ct=(Bt-(bt+.5+At%2*.5))*.24,ut=(Vt-(At+.5))*.22;st=Math.min(st,Math.hypot(ct,ut))}let _t=Math.min(1,Math.min(H/2-Math.abs(Ut),.44/2-Math.abs(Ct))/.06),xt=.06*Math.sqrt(Math.max(0,1-(1-_t)*(1-_t)))-.034*Math.exp(-st*st/.0016);j.setXYZ(tt,Ut+V,Ct+.3+.44/2,-B/2+.12+xt+(.5-Vt/2)*.05),at.setXY(tt,Ut+V,Ct)}K.computeVertexNormals(),D.g(K,"velvet2"),D.b(H-.006,.44-.02,.13,"velvet2",V,.3,-B/2+.065,.03);for(let tt=0;tt<2;tt++)for(let Ut=0;Ut<et-tt%2;Ut++)D.g(new We(.011,8,6),"velvet2",V+((Ut+.5+tt%2*.5)/et-.5)*H,.3+(tt+.5)*.44/2,-B/2+.157+(.5-(tt+.5)/2)*.05)}}return(L.cush||[]).forEach(([O,H,V])=>{let Q=Oe(.4,.4,.15,.07,5),G=Q.attributes.position;for(let K=0;K<G.count;K++){let j=Math.max(Math.abs(G.getX(K)),Math.abs(G.getY(K)))/.2;G.setZ(K,G.getZ(K)*(1.15-.75*j*j*j))}Q.computeVertexNormals(),D.g(Q,H,O,.53,-B/2+.33,-.32,V||0,.12)}),L.pass||D.solid(C,B,.7),D}function g(p,y,R,P,C,L,D,B,U,O={}){let H=n(p,y,R,P);H.b(C,L-.08,D-.03,B,0,.08,-.015,.006),H.b(C-.04,.08,D-.08,B,0,0,-.02);for(let V=0;V<U;V++){let Q=C/U,G=-C/2+Q*(V+.5),K=O.drawers&&V>=U/2-1&&V<U/2+1,j=K?.62:.1;if(H.b(Q-.006,L-j-.02,.02,B,G,j,D/2-.01,.004),O.panel&&H.b(Q-.12,L-j-.18,.012,B,G,j+.08,D/2+.004,.008),u(H,G+(V%2?-1:1)*(Q/2-.05),L*.5,D/2,1),K)for(let at=0;at<2;at++)H.b(Q-.006,.24,.02,B,G,.1+at*.255,D/2-.01,.004),u(H,G,.24+at*.255,D/2,0)}return O.crown&&H.b(C+.06,.07,D+.05,B,0,L-.01,0,.02),H.solid(C,D,L),H}let l=(p,y,R,P,C,L,D,B,U="steel")=>{let O=n(p,y,R,P);O.b(C,.03,L,B,0,D-.03,0,.006);for(let H of[-1,1])for(let V of[-1,1])O.b(.04,D-.03,.04,U,H*(C/2-.05),0,V*(L/2-.05),.004);return O.solid(C,L,D),O},x=(p,y,R,P,C,L,D="leafy",B="pot")=>{let U=n(p,y,R,0,P);U.g(e(.14,.1,.24,22),B,0,.12,0),U.g(e(.125,.125,.02,20),"soil",0,.235,0);let O=[];for(let H=0;H<L;H++){let V=H*2.4,Q=.35+.5*(H*37%17/17),G=C*(.45+.5*(H*53%19/19)),K=new Ee(.11,G,2,6),j=K.attributes.position;for(let at=0;at<j.count;at++){let et=j.getY(at)/G+.5,tt=Math.sin(Math.min(1,et*1.02)*Math.PI)*.95+.06,Ut=j.getX(at);j.setXYZ(at,Ut*tt,G*(et-.32*Q*et*et)*.95,Math.sin(et*1.5)*Q*G*.75-Math.abs(Ut)*.25)}K.computeVertexNormals(),K.rotateY(V),O.push(K)}return U.g(dn(O),D,0,.23,0),U},b=(p,y,R,P,C,L,D,B,U="goldframe")=>{let O=n(p,y,R,P,C);O.b(L+.04,D+.04,.02,U,0,-D/2-.02,.011,.004),O.g(new Ee(L,D,4,4),B,0,0,.0225)};function M(p,y,R,P,C){let L=new Ee(1,1,64,18),D=L.attributes.position,B=L.attributes.uv;for(let O=0;O<D.count;O++){let H=(D.getX(O)+.5)*6.2832,V=D.getY(O)+.5,Q=V*(y+P),G=Math.max(0,Q-y),K=Math.min(Q,y)+G*.12+G*.16*Math.sin(H*9+.7)*(G>.02?1:0);D.setXYZ(O,Math.cos(H)*K,R-G*.985,Math.sin(H)*K),B.setXY(O,Math.cos(H)*Q,Math.sin(H)*Q)}let U=L.index.array;if(L.computeVertexNormals(),L.attributes.normal.getY(198)<0){for(let O=0;O<U.length;O+=3){let H=U[O];U[O]=U[O+1],U[O+1]=H}L.computeVertexNormals()}p.g(L,C)}function E(p,y,R,P,C,L){let D=new Ee(1,1,40,40),B=D.attributes.position,U=D.attributes.uv;for(let O=0;O<B.count;O++){let H=B.getX(O)*(y+2*C),V=-B.getY(O)*(R+2*C),Q=Math.max(0,Math.abs(H)-y/2),G=Math.max(0,Math.abs(V)-R/2),K=Math.max(Q,G)+.25*Math.min(Q,G);B.setXYZ(O,Math.sign(H)*(Math.min(Math.abs(H),y/2)+Q*.1+(Q>.02?.008*Math.sin(V*38):0)+(Q>.01?.006:0)),P-K,Math.sign(V)*(Math.min(Math.abs(V),R/2)+G*.1+(G>.02?.008*Math.sin(H*38):0)+(G>.01?.006:0))),U.setXY(O,H,V)}D.computeVertexNormals(),p.g(D,L)}function T(p,y,R,P){let C=n(p,y,R,P);{let L=new Ee(.43,.42,10,10),D=L.attributes.position;for(let B=0;B<D.count;B++){let U=D.getX(B),O=-D.getY(B);D.setXYZ(B,U,.43-.018*(1-Math.pow(U/.215,2))+(O>.15?-(O-.15)*.25:0),O)}L.computeVertexNormals(),C.g(L,"plastic")}C.b(.43,.02,.42,"plastic",0,.395,0,.01);for(let L=0;L<7;L++)C.g(Oe(.03,.4,.014,.006,2),"plastic",-.15+L*.05,.66,-.235+6e-4*Math.pow(L-3,2)*6,-.16);C.g(Oe(.44,.07,.03,.014,3),"plastic",0,.875,-.27,-.16);for(let L of[-1,1]){C.g(Oe(.03,.46,.03,.01,2),"plastic",L*.2,.66,-.235,-.16),C.g(Oe(.05,.025,.4,.012,3),"plastic",L*.235,.64,-.03),C.g(Oe(.035,.22,.04,.012,2),"plastic",L*.232,.53,.14);for(let D of[-1,1])C.g(Oe(.045,.43,.04,.012,2),"plastic",L*.19,.205,D*.18,D*-.06,0,L*.05)}C.solid(.46,.46,.9)}let f=(p,y,R,P)=>{let C=n(p,y,R,P);C.b(.38,.36,.18,"ceramic",0,.4,-.2,.03),C.b(.4,.035,.2,"ceramic",0,.755,-.2,.012);let L=new We(.2,26,14,0,6.3,Math.PI/2,Math.PI/2);L.scale(.95,1.75,1.25),C.g(L,"ceramic",0,.4,.1),C.g(e(.11,.14,.2,20),"ceramic",0,.1,.02);let D=new ni(.155,.035,10,28);D.scale(1,1.3,.6),C.g(D,"ceramic",0,.415,.1,Math.PI/2),C.g(e(.02,.02,.012,12),"chrome",0,.795,-.2),C.solid(.4,.65,.8)},S=(p,y,R,P,C=1)=>{let L=n(p,y,R,P),D=new We(.25,28,12,0,6.3,Math.PI/2,Math.PI/2);D.scale(1.12,.62,.85),L.g(D,"ceramic",0,.84,.24);let B=new ni(.235,.028,10,32);B.scale(1.12,.85,.7),L.g(B,"ceramic",0,.845,.24,Math.PI/2),L.g(e(.07,.1,.7,18),"ceramic",0,.35,.14),L.b(.5,.05,.12,"ceramic",0,.81,.05,.02),L.g(e(.012,.012,.16,10),"chrome",0,.92,.07),L.g(e(.01,.01,.12,10),"chrome",0,.99,.125,Math.PI/2),C&&(L.b(.5,.66,.02,"goldframe",0,1.25,.012,.005),L.g(new Ee(.44,.6),"mirror",0,1.58,.0235)),L.solid(.5,.45,.85,0,.2)},z=(p,y,R,P,C,L,D)=>{p.b(P,C,.02,"oak",y,R,L,.005);let B=P-.1,U=(G,K)=>{for(let j of[0,1])p.b(B,.011,.012,"oak",y,G+j*(K-.011),L+.014,.004);for(let j of[-1,1])p.b(.011,K,.012,"oak",y+j*(B/2-.005),G,L+.014,.004)},O=.05,H=.022,V=R+.05,Q=R+C-.05;if(D){for(let G=0;G<3;G++)U(Q-O-G*(O+H),O);U(V,Q-V-3*(O+H))}else{for(let G=0;G<2;G++)U(Q-O*1.3-G*(O*1.3+H),O*1.3),U(V+G*(O+H),O);U(V+2*(O+H),Q-V-2*(O*1.3+H)-2*(O+H))}},w=(p,y,R,P,C)=>{p.g(e(.005,.005,.13,8),"black",y,R,P+.032,0,0,C?0:Math.PI/2);for(let D of[-1,1])p.g(e(.004,.004,.03,6),"black",y+(C?0:D*.13*.4),R+(C?D*.13*.4:0),P+.017,Math.PI/2)};{let p=n("W",6.22,2.45,180),y=4.3,R=-y/2,P=8,C=y/P;p.b(y,.1,.5,"black",0,0,.27),p.b(y,.74,.56,"oak",0,.1,.28,.004),p.b(y+.03,.035,.62,"granite",0,.84,.31,.008),p.b(y,.05,.02,"granite",0,.875,.011,.004);for(let U=0;U<P;U++){let O=R+C*(U+.5);if(U===2||U===6)for(let V=0;V<4;V++)p.b(C-.008,.172,.02,"oak",O,.115+V*.18,.57,.005),p.b(C-.1,.011,.012,"oak",O,.15+V*.18,.584,.004),p.b(C-.1,.011,.012,"oak",O,.245+V*.18,.584,.004),w(p,O,.2+V*.18,.58);else z(p,O,.115,C-.008,.71,.57,1),w(p,O+(U%2?-1:1)*(C/2-.03),.7,.58,1)}let L=7,D=3.75/L;p.b(3.75,.72,.32,"oak",-.27,1.5,.16,.004);for(let U=0;U<L;U++){let O=-2.145+D*(U+.5);z(p,O,1.51,D-.008,.7,.33),w(p,O+(U%2?-1:1)*(D/2-.03),1.64,.34,1)}p.b(4.33,.03,.35,"oak",0,2.21,.175,.006),p.b(4.37,.03,.38,"oak",0,2.24,.19,.012),p.b(4.42,.035,.41,"oak",0,2.27,.205,.014),p.b(4.3,.05,.03,"oak",0,1.455,.325,.008);for(let U of[1.5,1.73,1.96])p.b(.5,.02,.3,"oak",1.88,U,.15,.006);p.b(.02,.72,.3,"oak",2.13,1.5,.15,.004);let B=-.55;p.b(.78,.012,.46,"steel",B,.872,.31,.02),p.b(.34,.004,.36,"stove",B-.18,.884,.31,.03),p.b(.34,.004,.36,"stove",B+.19,.884,.31,.03),p.g(e(.014,.014,.26,10),"chrome",B,1,.07),p.g(e(.011,.011,.2,10),"chrome",B,1.13,.16,Math.PI/2),p.b(.58,.02,.5,"stove",1.25,.876,.31,.01);for(let U of[-.14,.14])for(let O of[-.11,.11])p.g(e(.05,.05,.014,16),"steel",1.25+U,.902,.31+O);p.solid(y,.62,.9,0,.31)}{let p=n("W",2.72,5.5,0);p.b(.66,1.72,.64,"white",0,.03,0,.03),p.b(.655,.006,.645,"steel",0,1.2,.001,.002),p.b(.025,.35,.03,"steel",-.28,.75,.335,.008),p.b(.025,.25,.03,"steel",-.28,1.27,.335,.008),p.solid(.66,.66,1.7)}r("W",4.25,2.3,-90,2.3,3.5,"rugKitchen");{let p=n("W",4.1,3.2,-90);p.b(.95,.06,.7,"oak",0,0,0),p.b(.8,.34,.46,"stove",0,.2,0,.02),p.b(.84,.03,.5,"black",0,.54,0,.008),p.b(.5,.2,.01,"glass",0,.27,.235,.003);for(let y of[-1,1])for(let R of[-1,1])p.b(.04,.15,.04,"stove",y*.34,.05,R*.18);p.g(e(.065,.065,2.44,20),"black",.24,1.78,0),p.g(e(.11,.11,.02,20),"black",.24,2.97,0),p.g(e(.09,.075,.11,20),"steel",-.16,.63,0),p.solid(.95,.7,.6)}_("W",4.15,4.28,-90,1.9,"stripe",{d:.8,arm:0,base:"foam"});{let p=n("W",4.15,4.28,-90);for(let R of[-1,1]){let P=new Ji([new t(R*.99,.56,-.34),new t(R*1,.62,-.1),new t(R*1,.6,.2),new t(R*.99,.54,.38),new t(R*.985,.45,.4)]);p.g(new Ds(P,24,.028,10),"wood"),p.g(e(.018,.02,.56,10),"black",R*.985,.28,.34),p.g(e(.018,.02,.56,10),"black",R*.985,.28,-.32)}let y=[];for(let R=0;R<150;R++){let P=R/149,C=new Ee(.016,.07,1,2);C.rotateY(R*37%10/10-.5),C.translate(-.95+1.9*P,.9+.012*Math.sin(R*1.7)-.035,-.405),y.push(C)}p.g(dn(y),"fringe")}{let p=n("W",3.8,5.49,-90);for(let y of[-1,1])for(let R of[-1,1])p.g(e(.014,.014,.72,10),"steel",y*.3,.36,R*.15,R*.08,0,y*-.06);E(p,.76,.42,.745,.16,"cloth"),p.solid(.76,.42,.75)}T("W",4.42,5.46,180);{let p=n("W",2.72,5.5,0);p.b(.9,.62,.46,"oak",0,2.18,-.1,.006);for(let y of[-1,1])p.b(.4,.5,.02,"oak",y*.205,2.24,.135,.005),w(p,y*.05,2.42,.14,1);for(let y of[-1,1])p.b(.05,.66,.03,"wood",y*.45,2.16,.14,.008);p.b(.95,.05,.03,"wood",0,2.79,.14,.008),p.b(.95,.05,.03,"wood",0,2.14,.14,.008)}x("W",3.2,5.5,3.3,.62,18);{let p=n("W",2.72,1.75,0);p.b(1.9,.16,.7,"brocade",0,.02,0,.05),p.b(1.9,.4,.16,"brocade",0,.18,-.26,.06);for(let y of[-.6,0,.6])p.g(Oe(.42,.36,.12,.05,3),"cush2",y,.4,-.13,-.25);p.solid(1.9,.7,.5)}{let p=n("W",3.6,1.55,0);p.g(e(.34,.34,.02,36),"white",0,.34,0),p.g(e(.02,.02,.33,10),"steel",0,.17,0),p.g(e(.17,.2,.02,24),"steel",0,.01,0)}n("W",4.365,.2,90).b(2,.16,.14,"oak",0,2.3,.07,.01),a("W",4.3,3.9);{let p=n("W",.4,5.35,0);for(let y=0;y<5;y++)p.b(1.5,.025,.36,"lightwood",0,.1+y*.45,0);for(let y of[-1,1])p.b(.03,2,.36,"lightwood",y*.76,0,0);for(let y=0;y<4;y++)for(let R=0;R<6;R++)(y*5+R*3)%4&&p.g(e(.05,.05,.17,14),["white","pot","wheat","steel"][(y+R)%4],-.6+R*.24,.21+y*.45,.02);p.solid(1.5,.4,2)}{let p=n("W",1.75,6.2,-90);p.b(.6,.84,.58,"steel",0,.02,0,.015),p.b(.5,.4,.01,"black",0,.28,.292,.004),p.b(.5,.02,.03,"chrome",0,.72,.3,.008),p.b(.58,.02,.55,"stove",0,.86,0,.006);for(let y of[-.14,.14])for(let R of[-.12,.12])p.g(e(.06,.06,.016,18),"black",y,.888,R);p.solid(.6,.6,.9)}a("W",1.2,5.3),A("W",11.8,3.7,180,2.66,{pass:1,cush:[[-.75,"cush",.1],[-.3,"cush2",-.1],[.85,"cush",.1]]}),A("W",9.28,2,90,5.76,{cush:[[-1.9,"cush",.1],[-1.45,"cush2",0],[1.1,"cush",-.1],[1.55,"cush2",.12]]}),A("W",6.76,3.12,0,1.5,{cush:[[.35,"cush",.1],[-.1,"cush2",-.1]]});{let p=n("W",6.72,4.2,0);p.b(.5,.44,.42,"wood",0,0,0,.01),E(p,.5,.42,.455,.16,"cloth"),p.g(e(.09,.06,.1,24),"teal",0,.51,0),p.g(e(.075,.09,.05,24),"teal",0,.585,0),p.g(new We(.016,12,8),"goldframe",0,.62,0),p.solid(.5,.42,.5)}r("W",9,3.55,-90,3.9,2.1,"rugSalon"),r("W",9,5.06,-90,2.6,.9,"rugSalon");{let p=n("W",10.35,3.55,0);p.b(.5,.02,.86,"white",0,.33,0,.01);for(let y of[-1,1])p.b(.022,.035,.86,"white",y*.24,.345,0,.008),p.b(.5,.035,.022,"white",0,.345,y*.42,.008);p.g(new Ee(.42,.72).rotateX(-Math.PI/2),"tray",0,.3515,0),p.b(.42,.06,.76,"white",0,.275,0,.01);for(let y of[-1,1])for(let R of[-1,1]){let P=new Ji([new t(y*.2,.3,R*.37),new t(y*.245,.22,R*.415),new t(y*.2,.1,R*.375),new t(y*.235,.012,R*.41)]);p.g(new Ds(P,14,.021,10),"white"),p.g(new We(.027,12,8),"white",y*.235,.02,R*.41)}p.solid(.5,.86,.38)}for(let p of[0,1]){let y=n("W",8.3+p*.6,5.42,-90);for(let R=0;R<(p?1:3);R++){let P=R*.07;y.b(.44,.025,.42,"plastic",0,.42+P,0,.012);for(let C=0;C<6;C++)y.b(.045,.4,.02,"plastic",-.18+C*.072,.45+P,-.2,.008);y.b(.5,.05,.03,"plastic",0,.84+P,-.2,.014);for(let C of[-1,1])if(y.b(.04,.03,.4,"plastic",C*.24,.62+P,0,.012),y.b(.04,.2,.04,"plastic",C*.24,.43+P,.17,.01),!R)for(let L of[-1,1])y.b(.04,.43,.04,"plastic",C*.2,0,L*.18,.01)}y.solid(.5,.45,.9)}h("W",12.2,3.93,180,1.7,2.66,.72,"drape",{val:"skirtR",side:1}),h("W",9.55,1.63,90,1.8,2.66,.72,"drape",{val:"skirtR",side:-1}),h("W",10.3,5.78,-90,1.7,2.66,.75,"drape",{val:"skirtR",lace:0,bot2:.05,side:-1});{let p=n("W",9.2,3.6,0,6.3);p.g(e(.06,.05,.03),"goldframe",0,-.015,0),p.g(e(.006,.006,.35,6),"black",0,-.19,0),p.g(new We(.055,16,10),"black",0,-.4,0);for(let y=0;y<6;y++){let R=y/6*6.283,P=Math.cos(R)*.26,C=Math.sin(R)*.26,L=new ni(.13,.009,6,14,Math.PI);p.g(L,"black",P/2,-.42,C/2,Math.PI,-R);let D=new We(.085,16,8,0,6.3,0,Math.PI/2);p.g(D,"bulb",P,-.33,C,Math.PI)}}_("W",11.75,8.35,180,2.7,"brocade",{pass:1,d:.86,bh:.84,base:"darkwood",cush:[[-.75,"cush",.1],[.75,"cush2",-.1]]}),_("W",9.6,6.36,90,2.6,"brocade",{d:.86,bh:.84,base:"darkwood",cush:[[.8,"cush",.1],[0,"cush2",-.1]]}),_("W",10.2,9.36,-90,2.1,"brocade",{d:.86,bh:.84,base:"darkwood",cush:[[.2,"cush",.1]]}),l("W",11.7,6.25,90,.6,.5,.74,"darkwood","darkwood"),l("W",8.3,9.5,-90,.56,.45,.62,"darkwood","darkwood");for(let[p,y,R,P]of[[8.87,9.4,.22,.5],[8.35,8.98,.19,.42]]){let C=n("W",p,y,0);C.g(e(R,R,.03,36),"darkwood",0,P-.015,0),C.g(e(R*.86,R*.86,.006,36),"cush2",0,P+.003,0);for(let L=0;L<4;L++){let D=L*Math.PI/2+.78;C.g(e(.02,.014,P-.03,10),"darkwood",Math.cos(D)*R*.72,(P-.03)/2,Math.sin(D)*R*.72)}C.solid(R*2,R*2,P)}for(let[p,y,R]of[[11.7,6.25,.74],[8.3,9.5,.62]]){let P=n("W",p,y,0,3.3+R);P.g(e(.05,.07,.2,16),"pot",0,.1,0);let C=[];for(let L=0;L<34;L++){let D=L*2.4,B=.05+.13*(L*7%11/11),U=.34+.12*(L*5%7/7),O=e(.002,.002,U,3);O.translate(0,U/2,0);let H=e(.009,.004,.07,5);H.translate(0,U+.03,0);let V=dn([O,H]);V.rotateZ(B*2.2),V.rotateY(D),C.push(V)}P.g(dn(C),"wheat",0,.18,0)}r("W",9.6,7.9,0,2.6,3,"rugWinter");{let p=n("W",9.6,8.3,180);p.b(.62,.05,.62,"oak",0,.01,0),p.b(.9,.004,.9,"steel",0,.018,0,.001),p.g(e(.17,.19,.42,28),"stoveG",0,.36,0),p.g(e(.21,.21,.03,28),"stoveG",0,.58,0),p.g(e(.12,.15,.08,24),"black",0,.63,0);for(let y=0;y<3;y++){let R=y*2.09;p.g(e(.012,.016,.14,8),"black",Math.cos(R)*.14,.1,Math.sin(R)*.14)}{let L=(U,O,H)=>{let V=new ni(.14,.06,14,12,Math.PI/2);V.rotateZ(H),p.g(V,"black",U,O,0)},D=(U,O,H,V)=>p.g(e(V,V,O-U,20),"black",(U+O)/2,H,0,0,0,Math.PI/2),B=(U,O,H)=>p.g(e(.06,.06,H-O,20),"black",U,(O+H)/2,0);D(.15,.33-.14,.42,.06),L(.33-.14,.42+.14,-Math.PI/2),B(.33,.42+.14,2.62-.14),L(.33-.14,2.62-.14,0),D(-.5+.14,.33-.14,2.62,.06),L(-.5+.14,2.62+.14,Math.PI),B(-.5,2.62+.14,3),p.g(e(.1,.1,.02,20),"black",-.5,2.985,0),p.g(e(.064,.064,.05,20),"black",.33,1.35,0)}p.g(e(.085,.095,.1,28),"brass",0,.72,0),p.g(e(.05,.085,.03,28),"brass",0,.785,0),p.g(e(.012,.012,.03,10),"brass",0,.815,0),p.solid(.62,.62,.7)}h("W",12.2,7.89,180,1.6,2.55,.05,"drapeB",{rod:"black"}),a("W",9.9,7.2),r("W",6.4,7.75,90,1.55,3.55,"rugHall"),x("B",7.95,3.02,3.3,.75,16),b("W",7.77,7.86,180,3.3+2.42,.44,.36,"picSq");for(let[p,y,R]of[[0,8.66,1.72],[1,8.97,1.56],[2,9.29,1.4]])b("W",7.77,y,180,3.3+R,.25,.36,"pic"+p,"white");{let p=n("W",7.77,7.02,180,3.3+1.55);for(let y=0;y<4;y++){let R=new $e(.1,.1,.012,4);p.g(R,"mirror",-.2+y*.13,y%2?.03:-.03,.008,Math.PI/2)}}b("B",6.2,2.25,0,3.3+1.6,.34,.85,"picTall","goldframe"),n("B",6.75,.95,0).b(.55,.012,.95,"foam",0,.022,0,.004),a("W",6.5,7.7),r("B",7.05,5.65,90,1.1,4.2,"rugCorr");{let p=n("B",8.1,4.25,180);p.b(1.25,.82,.6,"white",0,.03,0,.03),p.b(1.26,.07,.62,"white",0,.85,0,.02),p.b(.14,.02,.02,"steel",0,.84,.32,.006),p.solid(1.25,.62,.9)}g("B",8.13,5.55,180,1.1,2.05,.56,"lightwood",2);{let p=n("B",7.85,7.71,-90);p.b(1,.8,.44,"black",0,0,0,.01);for(let y of[-1,1])p.b(.47,.6,.02,"black",y*.245,.08,.22,.006),u(p,y*.06,.45,.23,1);p.b(.8,.9,.03,"oak",0,.95,-.2,.008),p.g(new Ee(.68,.78),"mirror",0,1.4,-.183),p.solid(1,.44,.85)}{let p=n("B",6.75,7.95,-90);for(let y of[-1,1])p.b(.42,.5,.03,"wood",y*.215,2.3,.01,.008),p.b(.28,.36,.014,"wood",y*.215,2.37,.03,.01),u(p,y*.04,2.55,.03,1)}a("B",7.1,5);for(let p of[2.75,4.3])v("B",p,3.86,90,1.05,"blanketP","darkwood",{under:"plush",plain:1,h0:.9,h1:.98,nofoot:1});{let p=n("B",3.53,3.03,90);p.b(.42,.5,.42,"black",0,0,0,.01);for(let y=0;y<2;y++)p.b(.38,.2,.02,"black",0,.04+y*.23,.21,.005),u(p,0,.14+y*.23,.215);p.solid(.42,.42,.5)}g("B",3.3,6.1,-90,2.9,2.4,.6,"black",6,{panel:1});{let p=n("B",5.88,4.35,180);p.b(.9,1.9,.3,"wood",0,0,0,.006);for(let y=0;y<5;y++){p.b(.82,.3,.012,"black",0,.1+y*.36,.146,.002);for(let R=0;R<13;R++){let P=.18+.07*((R*7+y*3)%5)/5;p.b(.045,P,.18,["cush","pv","wheat","leafy","white","pot"][(R*5+y)%6],-.37+R*.06,.1+y*.36,.1,.003)}}p.solid(.9,.35,1.9)}r("B",3.9,5.15,90,3.6,1.1,"rugPink"),h("B",1.83,4.55,0,1.4,2.55,.05,"drapeY",{rod:"goldframe"}),a("B",3.9,4.7),l("B",3.5,6.95,90,2.7,.72,.76,"marble","black"),n("B",3.5,6.95,90).b(2.72,.016,.74,"goldframe",0,.712,0,.004),l("B",2.25,9.2,0,2.2,.7,.75,"oak","black");{let p=n("B",3.15,9.2,180);p.b(.48,.07,.46,"black",0,.44,0,.03),p.b(.44,.55,.06,"black",0,.58,-.22,.03),p.g(e(.025,.025,.3,12),"steel",0,.28,0);for(let y=0;y<5;y++){let R=y*1.257;p.g(Oe(.035,.028,.27,.01,2),"black",Math.cos(R)*.125,.085,Math.sin(R)*.125,0,Math.PI/2-R),p.g(new We(.03,10,8),"black",Math.cos(R)*.25,.032,Math.sin(R)*.25),p.g(e(.008,.008,.04,8),"steel",Math.cos(R)*.25,.07,Math.sin(R)*.25)}p.g(e(.035,.035,.06,14),"black",0,.1,0);for(let y of[-1,1])p.b(.05,.03,.28,"black",y*.27,.64,-.02,.012),p.b(.03,.2,.04,"black",y*.265,.46,-.06,.008);p.solid(.5,.5,.9)}for(let p of[8.6,9.75]){let y=n("B",5.6,p,180);for(let R=0;R<5;R++)y.b(1,.03,.38,"white",0,.15+R*.46,0,.003);for(let R of[-1,1])for(let P of[-1,1])y.b(.035,2.1,.035,"white",R*.49,0,P*.18,.002);y.solid(1,.4,2)}{let p=n("B",3.9,8.9,0,6.3);p.b(.34,.05,.34,"white",0,-.05,0,.01),p.b(.3,.01,.3,"bulb",0,-.06,0,.003)}{let p=n("B",6.95,10.85,-90),y=1.7,R=.74,P=.56;p.b(y,P-.04,.05,"bath",0,0,R/2-.02,.004);let C=[[0,0,P-.05,14],[0,0,P-.006,14],[.008,.008,P,14],[.075,.075,P,9],[.092,.09,P-.014,7],[.13,.12,P-.28,5],[.2,.17,P-.385,4],[.34,.27,P-.405,3],[y/2,R/2,P-.41,2]],L=72,D=[],B=[];for(let[O,H,V,Q]of C)for(let G=0;G<L;G++){let K=G/L*Math.PI*2,j=Math.cos(K),at=Math.sin(K),et=tt=>Math.sign(tt)*Math.pow(Math.abs(tt),2/Q);D.push((y/2-O)*et(j),V,(R/2-H)*et(at))}for(let O=0;O<C.length-1;O++)for(let H=0;H<L;H++){let V=O*L+H,Q=O*L+(H+1)%L,G=V+L,K=Q+L;B.push(V,G,Q,Q,G,K)}let U=new Ve;U.setAttribute("position",new le(D,3)),U.setAttribute("uv",new le(new Float32Array(D.length/3*2),2)),U.setIndex(B),U.computeVertexNormals(),p.g(U,"ceramic"),p.g(e(.025,.025,.008,16),"chrome",y/2-.32,P-.4,0),p.solid(y,R,P)}f("B",8.12,10,180),S("B",8.43,9.1,180);{let p=n("B",8.42,10.9,180);p.g(e(.011,.011,1.1,10),"chrome",0,1.5,.05),p.g(e(.07,.05,.03,18),"chrome",0,2.02,.16),p.g(e(.01,.01,.12,8),"chrome",0,2.04,.1,Math.PI/2),p.b(.2,.05,.06,"chrome",0,.95,.04,.015)}for(let p of[8.55,9.25]){let y=n("B",6.24,p,0);y.b(.58,.84,.56,"white",0,.01,0,.02),y.b(.6,.74,.58,"drape",0,.1,0,.03),y.b(.62,.012,.6,"cloth",0,.852,0,.004),y.solid(.6,.6,.85)}{let p=n("B",7.1,9.6,0,5.55);p.b(.3,.04,.3,"white",0,-.045,0,.01),p.b(.26,.01,.26,"bulb",0,-.055,0,.003)}{let p=n("B",10.5,6.66,90)}g("B",10.62,6.72,90,1.75,2.15,.6,"black",4,{panel:1,crown:1,drawers:1}),g("B",8.82,8.03,0,.95,1.95,.55,"lightwood",2,{drawers:1}),v("B",9.66,9.45,0,1.6,"blanketF","black",{pil:"cush2"});{let p=n("B",8.78,10.62,0);p.b(.5,.55,.42,"black",0,0,0,.01);for(let y=0;y<2;y++)p.b(.46,.22,.02,"black",0,.04+y*.25,.21,.005),u(p,0,.15+y*.25,.215);p.solid(.5,.42,.55)}r("B",10.75,8.75,0,1.9,2.9,"rugParents");{let p=n("B",12.3,10.72,180);p.b(.95,.78,.44,"black",0,.03,0,.012),p.b(1,.03,.48,"black",0,.81,0,.01);for(let C=0;C<4;C++)for(let L of[-1,1])p.b(.44,.165,.02,"black",L*.23,.06+C*.185,.225,.006),p.g(new ni(.03,.005,6,14,Math.PI),"chrome",L*.23,.155+C*.185,.24,Math.PI);let y=new hn,R=(C,L,D,B)=>{B.moveTo(-C,L),B.lineTo(-C,D),B.quadraticCurveTo(-C*.75,D+.02,-C*.6,D+.1),B.quadraticCurveTo(0,D+.3,C*.6,D+.1),B.quadraticCurveTo(C*.75,D+.02,C,D),B.lineTo(C,L),B.closePath()};R(.38,0,.5,y),p.g(new Fn(y,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),"black",0,.84,-.19);let P=new hn;R(.31,.06,.46,P),p.g(new Rr(P,16),"mirror",0,.84,-.15),p.solid(1,.46,.9)}{let p=n("B",12.12,9.15,180);p.g(e(.03,.03,.66,12),"lightwood",0,.35,0);for(let y=0;y<3;y++){let R=y*2.09;p.g(e(.018,.02,.5,10),"lightwood",Math.cos(R)*.16,.2,Math.sin(R)*.16,Math.sin(R)*.5,0,-Math.cos(R)*.5)}M(p,.4,.72,.3,"cloth"),p.solid(.7,.7,.72)}{let p=n("B",11.45,9.5,90);p.g(Oe(.44,.05,.3,.02,2),"lightwood",0,.4,0);for(let y of[-1,1])for(let R of[-1,1])p.g(e(.016,.018,.4,10),"lightwood",y*.17,.2,R*.1);for(let y of[-1,1])p.g(e(.01,.01,.34,8),"lightwood",0,.16,y*.1,0,0,Math.PI/2);p.solid(.44,.3,.4)}h("B",12.59,9.1,180,1.4,2.55,.05,"drapeP",{rod:"goldframe"}),a("B",10.5,8.6);{let p=n("B",9.12,6.4,90);for(let y of[-1,1])p.b(.42,.5,.03,"wood",y*.215,2.28,.01,.008),p.b(.28,.36,.014,"wood",y*.215,2.35,.03,.01)}f("W",11.85,10.7,180),S("W",10.9,9.93,90),f("W",2.62,7.3,0),S("W",3.7,6.06,90),a("B",9.9,5.3),a("W",3.4,6.8);for(let p=0;p<4;p++)for(let y=0;y<2;y++){let R=n("B",4.95+p%2*0+Math.floor(p/2)*.56,1.72+p%2*.58,0,6.65+y*.33);R.b(.5,.28,.44,y?"hive2":"hive",0,.02,0,.006),R.b(.53,.03,.47,"steel",0,.3,0,.005),R.b(.3,.02,.01,"black",0,.05,.222,.001)}i.solids.push({a:gn("B").p(5,1.98),b:gn("B").p(5.6,1.98),r:.5,z0:6.65,z1:6.65+1,furn:1}),a("B",5.4,1.2,8.48),i.colors={stoveG:[36,54,46],velvet2:[176,150,108],plush:[122,24,44],darkwood:[44,28,26],teal:[40,128,132],fringe:[140,152,112],tray:[226,216,208],drapeB2:[96,76,54],wallpaper:[222,196,172],oak:[192,142,92],black:[28,24,23],brocade:[110,84,56],velvet:[196,170,132],stripe:[140,112,86],cush:[128,30,34],skirt:[226,219,204],ceramic:[244,243,238],white:[236,234,228],drape:[200,178,142],drapeB:[146,104,78],drapeP:[232,188,160],drapeY:[226,202,140],skirtR:[120,26,30],rugHall:[70,70,40],rugCorr:[62,68,44],rugSalon:[185,150,115],rugWinter:[135,124,112],rugKitchen:[66,74,58],rugParents:[74,76,60],rugPink:[217,169,138],blanketP:[170,80,110],blanketF:[226,190,182],lightwood:[208,174,128],plastic:[214,194,158],leafy:[52,92,44],wheat:[190,156,96],granite:[34,34,36],hive:[206,202,186],cush2:[214,198,170],foam:[120,104,86]}}var Se=i=>document.querySelector(i),ss=matchMedia("(pointer:coarse)").matches,ld=new URLSearchParams(location.search),cd=(i,t)=>{let e=Math.min(512,i.width),n=Math.round(e*i.height/i.width),s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.drawImage(i,0,0,e,n);let a=r.getImageData(0,0,e,n),o=new Float32Array(e*n);for(let h=0;h<o.length;h++)o[h]=(a.data[h*4]+a.data[h*4+1]+a.data[h*4+2])/765;for(let h=0;h<n;h++)for(let u=0;u<e;u++){let _=h*e+u,d=(o[h*e+(u+1)%e]-o[h*e+(u+e-1)%e])*3,m=(o[(h+n-1)%n*e+u]-o[(h+1)%n*e+u])*3,v=1/Math.hypot(d,m,1);a.data.set([(-d*v*.5+.5)*255,(-m*v*.5+.5)*255,(v*.5+.5)*255,255],_*4)}r.putImageData(a,0,0);let c=new Un(s);return c.wrapS=c.wrapT=En,c.repeat.copy(t),c.anisotropy=4,c},Vs=i=>new Promise((t,e)=>new Ir().load(i,t,void 0,e)),hd={},qc=(i,t)=>{hd[i]!==t&&(Se(i).textContent=hd[i]=t)},Yc=(i,t)=>{let e=Se(i);e.hidden!==t&&(e.hidden=t)},ll=(i,t)=>(Se("#lt").textContent=i,Se("#lb").style.width=t+"%",new Promise(e=>setTimeout(e,20))),Le;async function __(){await ll("\u0639\u0645 \u062C\u0647\u0651\u0632 \u0627\u0644\u062E\u0627\u0645\u0627\u062A",8),Le=new el({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!ld.get("shot")}),Le.setPixelRatio(Math.min(devicePixelRatio,2)),Le.toneMapping=Br,Le.shadowMap.enabled=!0,Le.shadowMap.type=Ki,Le.shadowMap.autoUpdate=!1,Se("#view").appendChild(Le.domElement);let i=Le.domElement,t=new or,e=new cn(62,1,.05,3e3),[n,s,r,a,o]=await Promise.all([Vs("pano.jpg"),Vs("ground.jpg"),Vs("lm_day.webp").catch(()=>null),Vs("lm_lamp.webp").catch(()=>null),fetch("vbake.bin").then(I=>I.ok?I.arrayBuffer():null).catch(()=>null)]);if(ss&&s.image.width>2048){let I=document.createElement("canvas");I.width=I.height=2048,I.getContext("2d").drawImage(s.image,0,0,2048,2048),s.image=I,s.needsUpdate=!0}let c=rd(ss);await Promise.all(["pic0","pic1","pic2","picTall","picSq","rugHall","rugSalon","brocade","blanketP","blanketF","wallpaper"].map(async I=>{try{let q=await Vs(I+".webp");q.colorSpace=Te,q.anisotropy=8;let X=c[I];I==="brocade"&&(q.wrapS=q.wrapT=En,q.repeat.set(1/.62,1/.62)),I==="wallpaper"&&(q.wrapS=q.wrapT=En,q.repeat.set(1/.7,1/1.5),X.normalMap=cd(q.image,q.repeat),X.normalScale.set(.7,.7),X.roughnessMap=null,X.roughness=.55),I.startsWith("blanket")&&(X.normalMap=cd(q.image,q.repeat),X.normalScale.set(.45,.45),X.roughnessMap=null,X.roughness=.9),X.map=q,X.needsUpdate=!0}catch(q){console.warn(I,q.message)}})),await ll("\u0639\u0645 \u0646\u0628\u0646\u064A \u0627\u0644\u0628\u064A\u062A",45);let h=nd();Xc&&Xc(h),h.ch.pack(26,2048),n.colorSpace=Te,n.mapping=Fi;let u=new ks(Le);{let I=document.createElement("canvas");I.width=1024,I.height=512,I.getContext("2d").drawImage(n.image,0,0,1024,512);let q=new Un(I);q.colorSpace=Te,q.mapping=Fi,t.environment=u.fromEquirectangular(q).texture}let _=new sl(n,5,260,96);_.position.set(4,4.75,-3),_.rotation.y=Math.PI/2,t.environmentRotation.y=Math.PI/2,_.material.toneMapped=!1,_.material.fog=!1,t.add(_),s.colorSpace=Te,s.anisotropy=8,s.repeat.set(1/44,1/44),s.offset.set(20/44,24/44),s.wrapS=s.wrapT=Dn,c.ground=new Ne({map:s,roughness:.95,transparent:!0,color:14078660,normalMap:c.yard.normalMap}),c.ground.normalScale.set(1.1,1.1);let d={value:c.yard.map};d.value.colorSpace=On,d.value.needsUpdate=!0;let m={uDay:{value:1},uLamp:{value:0},uAmb:{value:new ie(0,0,0)},uTint:{value:new ie(1,1,1)},lm2:{value:a},uSpec:{value:1},uRoom:{value:0},uBpos:{value:new J},uBmin:{value:new J},uBmax:{value:new J},uBrot:{value:new jt},roomMap:{value:null}},v=14;if(r)for(let I of[r,a])I.channel=1,I.flipY=!1,I.generateMipmaps=!1,I.minFilter=Je,I.colorSpace=On;let A=(I,q)=>(I.onBeforeCompile=X=>{if(Object.assign(X.uniforms,m),q!=="v"){let Z=ot=>ae[ot].replace("varying vec2 vLightMapUv","centroid varying vec2 vLightMapUv");X.vertexShader=X.vertexShader.replace("#include <uv_pars_vertex>",Z("uv_pars_vertex")),X.fragmentShader=X.fragmentShader.replace("#include <uv_pars_fragment>",Z("uv_pars_fragment"))}I.userData.bulb&&(X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.58)*uLamp*9.;")),q==="v"&&(X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 litD;attribute vec3 litN;centroid varying vec3 vLD;centroid varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLD=litD*litD*`+v+".;vLN=litN*litN*"+v+".;")),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
uniform float uDay,uLamp,uSpec,uRoom;uniform vec3 uBpos,uBmin,uBmax;uniform mat3 uBrot;uniform samplerCube roomMap;uniform vec3 uAmb,uTint;`+(q==="v"?"centroid varying vec3 vLD;centroid varying vec3 vLN;":"uniform sampler2D lm2;")).replace("#include <lights_fragment_maps>",`
#if defined( RE_IndirectDiffuse )
 vec3 eD,eN;
 ${q==="v"?"eD=vLD;eN=vLN;":"eD=texture2D(lightMap,vLightMapUv).rgb;eN=texture2D(lm2,vLightMapUv).rgb;eD*=eD*"+v+".;eN*=eN*"+v+".;"}
 vec3 bakedE=eD*uDay*uTint+eN*uLamp+uAmb; irradiance+=bakedE;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
 vec3 rv=reflect(-geometryViewDir,geometryNormal);rv=normalize(mix(rv,geometryNormal,material.roughness*material.roughness));rv=transformDirectionByInverseViewMatrix(rv,viewMatrix);vec3 envR;
 if(uRoom>.5){ // reflections of the room itself, corrected for where the surface is
  vec3 wp=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz-uBpos;vec3 lp=uBrot*wp,lr=uBrot*rv;lr+=vec3(1e-5);vec3 f=(mix(uBmin,uBmax,step(0.,lr))-lp)/lr;float d=max(.05,min(min(f.x,f.y),f.z));
  envR=textureLod(roomMap,wp+rv*d,roughnessToMip(material.roughness)).rgb;
 }else{envR=textureLod(envMap,envMapRotation*rv,roughnessToMip(material.roughness)).rgb*envMapIntensity*min(1.,dot(bakedE,vec3(.3))*.55)*uSpec;${I.userData.inn?"envR=vec3(1.,.95,.87)*dot(envR,vec3(.2,.5,.3))*.55;":""}}
 radiance+=envR;
#endif`),(I===c.ground||I.userData.ground)&&(X.uniforms.yard=d,X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D yard;`).replace("#include <map_fragment>",`#include <map_fragment>
{float dd=length(vViewPosition),n1=texture2D(yard,vNormalMapUv).r,n2=texture2D(yard,vNormalMapUv*3.7+.31).r,n3=texture2D(yard,vNormalMapUv*.23).r;diffuseColor.rgb*=mix(1.,.28+1.5*n1,.85)*mix(.3+1.4*n2,1.,smoothstep(3.,14.,dd))*(.55+.9*n3);}`).replace("#include <opaque_fragment>",`vec2 gp=abs(vMapUv-.5)*2.;diffuseColor.a=smoothstep(.98,.86,max(gp.x,gp.y));
#include <opaque_fragment>`))},I.customProgramCacheKey=()=>q+(I===c.ground?"g":"")+(I.userData.bulb?"b":"")+(I.userData.inn?"i":""),I);for(let I in c)c[I].shadowSide=Bn;let g={};c.bulb.userData.bulb=1;let l=(I,q)=>{let X=I+(q?"#":"");if(!g[X]){let Z=c[I].clone();Z.userData={...c[I].userData,inn:q},g[X]=A(Z,"v")}return g[X]};if(r)for(let I in c)(!c[I].transparent||I==="ground")&&(c[I].lightMap=r,A(c[I],"l"));let x={ground:new tn,first:new tn,roof:new tn,col:new tn,furn:new tn};for(let I in x)t.add(x[I]);let b=h.ch.geometries();for(let I in b){let[q,X]=I.split("|");if(!c[q]){console.error("mat",q);continue}let Z=new Ge(b[I],c[q]);Z.castShadow=q!=="ground",Z.receiveShadow=!0,Z.name=I,x[X].add(Z),q==="ground"&&(Z.renderOrder=-1)}let M=(I,q,X)=>{let Z=!1;for(let ot=0,gt=X.length-1;ot<X.length;gt=ot++){let pt=X[ot],Ht=X[gt];pt[1]>q!=Ht[1]>q&&I<(Ht[0]-pt[0])*(q-pt[1])/(Ht[1]-pt[1])+pt[0]&&(Z=!Z)}return Z},E=(I,q,X)=>{if(X>3.3-.4&&X<6.3){for(let Z of Oi.rooms)if(Z._p=Z._p||Z.poly.map(li),M(I,q,Z._p))return Z}return null},T=o?new Uint8Array(o):null,f=0,S=(I,q)=>{let X=I.attributes.position.count,Z,ot;T&&f+X*6<=T.length?(Z=T.slice(f,f+X*3),ot=T.slice(f+X*3,f+X*6)):(Z=new Uint8Array(X*3).fill(110),ot=new Uint8Array(X*3).fill(110)),f+=X*6,q&&(Z=new Uint8Array(X*3).fill(72),ot=new Uint8Array(X*3).fill(72)),I.setAttribute("litD",new Pe(Z,3,!0)),I.setAttribute("litN",new Pe(ot,3,!0))},z={};for(let I of h.parts){let q=I.geo.index?I.geo:dn([I.geo]);S(q,c[I.mat].transparent),q.computeBoundingBox();let X=q.boundingBox,Z=(X.min.x+X.max.x)/2,ot=(X.min.y+X.max.y)/2,gt=-(X.min.z+X.max.z)/2,pt=I.g==="furn"&&E(Z,gt,ot-.01),Ht=I.mat+"|"+I.g+"|"+(pt?pt.id:X.max.x-X.min.x>7||X.max.z-X.min.z>7?"~":"~"+Math.floor(Z/8)+Math.floor(gt/9));(z[Ht]=z[Ht]||[]).push(q)}let w=I=>{let q=dn(I);for(let X of["litD","litN"]){let Z=new Uint8Array(q.attributes.position.count*3),ot=0;for(let gt of I)Z.set(gt.attributes[X].array,ot),ot+=gt.attributes[X].array.length;q.setAttribute(X,new Pe(Z,3,!0))}return q},p=[];for(let I in z){let[q,X,Z]=I.split("|"),ot=c[q].transparent,gt=new Ge(w(z[I]),l(q,X==="furn"));gt.castShadow=!ot,gt.receiveShadow=!ot,ot&&(gt.renderOrder=2),X==="furn"&&(gt.userData.room=Z,gt.userData.soft=/^(drape|lace|velvet|skirtR)/.test(q),p.push(gt)),x[X].add(gt)}let y=[],R=[];for(let I of h.doors){let q=new tn;q.position.copy(I.hinge),q.rotation.y=I.ang;let X=id(I.kind,I.w,I.h);for(let Z in X){let ot=dn(X[Z]);S(ot,c[Z].transparent);let gt=new Ge(ot,l(Z));gt.castShadow=!c[Z].transparent,gt.receiveShadow=gt.castShadow,gt.userData.door=I,q.add(gt),R.push(gt)}x[I.g].add(q),I.obj=q,I.t=0,I.open=0,y.push(I),I.center=I.hinge.clone().add(new J(Math.cos(I.ang)*I.w*.5,1,-Math.sin(I.ang)*I.w*.5))}let P=I=>{if(I){for(let q of y)q.pair===I&&q.dir&&(q.open=q.open?0:1);for(let q of h.solids)q.door===I&&(q.off=!q.off)}},C=ol(t,t.environment);ol.grass(s.image);let L=new Nr(16777215,5),D=ss?2048:4096;L.castShadow=!0,L.shadow.mapSize.set(D,D),Object.assign(L.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:1,far:70}),L.shadow.bias=-4e-4,L.shadow.normalBias=.018,L.shadow.radius=2,t.add(L,L.target),L.target.position.set(8,2,-8);let B=new Ur(16777215,r?0:1.6);t.add(B);let U="day",O=1,H=!0,V=(I,q)=>new J(Math.cos(q)*I[0],Math.sin(q),-Math.cos(q)*I[1]).normalize();function Q(I){U=I;let q=Math.PI/180;document.querySelectorAll("[data-tod]").forEach(Z=>Z.setAttribute("aria-pressed",Z.dataset.tod===I));let X={day:{d:V([-.973,.23],31*q),i:5.2,c:[1,.88,.7],day:1,lamp:.3,sky:[1,1,1],tint:[1,1,1],sp:1,env:1},sunset:{d:V([-.55,-.83],9*q),i:3.4,c:[1,.5,.2],day:.38,lamp:.6,sky:[.78,.5,.4],tint:[1.15,.85,.8],sp:.5,env:1},night:{d:V([.4,-.9],50*q),i:.05,c:[.5,.65,1],day:.008,lamp:1,sky:[.022,.032,.06],tint:[.6,.8,1.4],sp:.25,env:1}}[I];L.position.copy(L.target.position).addScaledVector(X.d,38),L.intensity=X.i,L.color.setRGB(...X.c),m.uDay.value=X.day,m.uLamp.value=X.lamp,m.uTint.value.setRGB(...X.tint),m.uSpec.value=X.sp,C.setLight({day:.8,sunset:.35,night:.02}[I]),_.material.color.setRGB(...X.sky),Le.shadowMap.needsUpdate=!0;for(let Z of["glass"])g[Z]&&(g[Z].envMapIntensity=X.sp*1.5);G()}let G=()=>{let I=H?0:(U==="night"?.25:1.1)*(U==="sunset"?.5:1);m.uAmb.value.setRGB(I,I*1.02,I*1.08)},K=1;try{K=+localStorage.getItem("inv")||1}catch{}let j="orbit",at=!1,et={t:new J(6.5,3.4,-6),az:-.62,pol:1.34,r:27},tt={p:new J(6.4,3.3,-7.8),yaw:0,pit:0,vz:0};Se("#b-inv").onclick=()=>{K=-K;try{localStorage.setItem("inv",K)}catch{}};let Ut=(I,q)=>Se(I).setAttribute("aria-pressed",q);function Ct(I){H=I,x.roof.visible=I,Ut("#b-roof",!I),Le.shadowMap.needsUpdate=!0,G()}let Bt=!1;function Vt(I){Bt=I,x.first.visible=!I,x.furn.visible=!I,x.roof.visible=!I&&H;for(let q of x.ground.children)q.visible=!I||q.name.startsWith("ground");Ut("#b-col",I),Le.shadowMap.needsUpdate=!0,I&&j!=="orbit"&&bt("orbit"),$t()}let st=!1,_t=0,xt={up:0,dn:0};function At(I){st=I,_t=0,xt.up=xt.dn=0,Ut("#b-fly",I),Se("#b-fly").textContent=I?"\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650":"\u0637\u064A\u0631 \u0644\u0641\u0648\u0642",document.body.classList.toggle("fly",I)}function bt(I,q){At(!!q),j=I,Ut("#b-out",I==="orbit"),Ut("#b-in",I==="walk"&&!st),document.body.classList.toggle("walk",I==="walk"),I==="walk"&&(Bt&&Vt(!1),H||Ct(!0)),Se("#tip").textContent=st?ss?"\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u062D\u0631\u0651\u0643\u0643\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u25B2 \u0648\u25BC \u0644\u0644\u0639\u0644\u0648. \u0627\u0643\u0628\u0633 \xAB\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650\xBB \u0644\u062A\u0646\u0632\u0644.":"\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD \u0644\u0644\u062D\u0631\u0643\u0629\u060C Q \u0648 Z \u0623\u0648 \u25B2\u25BC \u0644\u0644\u0639\u0644\u0648. \u0627\u0643\u0628\u0633 \xAB\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650\xBB \u0644\u062A\u0646\u0632\u0644.":I==="walk"?ss?"\u062D\u0631\u0651\u0643 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0644\u062A\u0645\u0634\u064A\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D.":"\u0627\u0645\u0634\u0650 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0648\u0633 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D \u0623\u0648 \u064A\u0633\u0643\u0651\u0631.":"\u0627\u0633\u062D\u0628 \u0644\u062A\u0644\u0641\u0651 \u062D\u0648\u0644 \u0627\u0644\u0628\u064A\u062A\u060C \u0648\u0642\u0631\u0651\u0628 \u0628\u0627\u0644\u0639\u062C\u0644\u0629 \u0623\u0648 \u0628\u0623\u0635\u0628\u0639\u064A\u0646.",$t()}let ct=(I,q,X,Z)=>{let ot=pe(I,q,X);tt.p.copy(ot);let gt=pe(Z[0],Z[1],X);tt.yaw=Math.atan2(-(gt.x-ot.x),-(gt.z-ot.z)),tt.pit=-.04,bt("walk")},ut=(I,q,X)=>li([I,q,X]),It=[["\u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642",()=>ct(-3,-9,0,[5,2])],["\u062A\u062D\u062A\u060C \u0639\u0646\u062F \u0627\u0644\u062F\u0631\u062C",()=>ct(...ut(5.6,2.05,"B"),0,ut(2,2.05,"B"))],["\u0627\u0644\u0645\u062F\u062E\u0644",()=>ct(...ut(5.5,.9,"B"),3.3,ut(9,1.2,"B"))],["\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",()=>ct(6.9,9.1,3.3,[6.2,5.9])],["\u0627\u0644\u0645\u0637\u0628\u062E",()=>ct(5.7,5.3,3.3,[3.6,.5])],["\u0627\u0644\u0645\u0648\u0646\u0629",()=>ct(1.8,4.6,3.3,[.6,6.4])],["\u0627\u0644\u0635\u0627\u0644\u0648\u0646",()=>ct(7.1,5.2,3.3,[11.5,2.2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",()=>ct(8.5,8,3.3,[12,7.6])],["\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",()=>ct(13.6,10.4,3.3,[14,2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",()=>ct(...ut(5.6,5.6,"B"),3.3,ut(2,4.2,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",()=>ct(...ut(5.4,7,"B"),3.3,ut(2.4,10.4,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",()=>ct(...ut(6.5,8.5,"B"),3.3,ut(7.3,11,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",()=>ct(...ut(9,7.1,"B"),3.3,ut(12,9.6,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",()=>ct(...ut(9.3,5.8,"B"),3.3,ut(10.6,5,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",()=>ct(4.3,6.6,3.3,[2.3,7.1])],["\u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0648\u0642",()=>ct(...ut(5,.8,"B"),6.65,ut(5.4,2.6,"B"))],["\u0627\u0644\u0633\u0637\u062D",()=>ct(5,7.4,6.65,[4,0])]];Se("#rooms").replaceChildren(...It.map(([I,q])=>{let X=document.createElement("button");return X.textContent=I,X.onclick=()=>{q();let Z=I==="\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"},X}));let zt=32;Se("#b-fly").onclick=()=>{if(st){bt("walk"),tt.pit=Math.max(tt.pit,-.15);return}if(j==="orbit"){let Z=e.position;tt.p.set(Z.x,Math.max(0,Z.y-1.62),Z.z),tt.yaw=Math.atan2(-(et.t.x-Z.x),-(et.t.z-Z.z)),tt.pit=-Math.min(.9,Math.atan2(Z.y-et.t.y,Math.hypot(et.t.x-Z.x,et.t.z-Z.z))),bt("walk",1);return}let I=tt.p.x,q=-tt.p.z,X=h.floors.some(Z=>Z.z>tt.p.y+1.5&&M(I,q,Z.p));bt("walk",1),X?(tt.p.y=6.65+4,tt.pit=-.55):_t=5};for(let[I,q]of[["#b-up","up"],["#b-dn","dn"]]){let X=Se(I);X.addEventListener("pointerdown",Z=>{Z.preventDefault(),X.setPointerCapture(Z.pointerId),xt[q]=1,_t=0});for(let Z of["pointerup","pointercancel","lostpointercapture"])X.addEventListener(Z,()=>xt[q]=0);X.addEventListener("contextmenu",Z=>Z.preventDefault())}let Wt=Se("#labels"),W=[];function $t(){Wt.replaceChildren(),W=[];let I=(q,X,Z)=>{let ot=document.createElement("div");ot.className="lab "+(Z||""),ot.innerHTML=X,Wt.append(ot),W.push({p:q,d:ot})};if(Bt)for(let q of h.cols)I(pe(q.c[0],q.c[1],3.15),`<b>${q.n}</b>`,"s");else if(at)for(let q of Oi.rooms){let X=li(q.at);I(pe(X[0],X[1],3.3+(j==="walk"?1.5:1)),`<b>${q.name}</b><span dir="ltr">${q.size}</span>`)}}let ee=new J;function xe(I,q){for(let{p:X,d:Z}of W){ee.copy(X).project(e);let ot=j==="walk"&&(X.distanceTo(e.position)>6||Math.abs(X.y-e.position.y)>1.6);if(ee.z>1||ot){Z.style.display="none";continue}Z.style.display="",Z.style.transform=`translate(-50%,-50%) translate(${(ee.x+1)/2*I}px,${(1-ee.y)/2*q}px)`}}let Mt={};addEventListener("keydown",I=>{I.target.tagName!=="INPUT"&&(Mt[I.code]=1,I.code==="KeyE"&&ft(),I.code.startsWith("Arrow")&&I.preventDefault())}),addEventListener("keyup",I=>Mt[I.code]=0),addEventListener("blur",()=>{for(let I in Mt)Mt[I]=0});let Me=new Map,Xt=0,Yt=0;i.addEventListener("pointerdown",I=>{i.setPointerCapture(I.pointerId),Me.set(I.pointerId,[I.clientX,I.clientY]),Xt=0,Yt=0}),i.addEventListener("pointermove",I=>{let q=Me.get(I.pointerId);if(!q)return;let X=I.clientX-q[0],Z=I.clientY-q[1];if(Xt+=Math.abs(X)+Math.abs(Z),Me.set(I.pointerId,[I.clientX,I.clientY]),Me.size===2&&j==="orbit"){let[ot,gt]=[...Me.values()],pt=Math.hypot(ot[0]-gt[0],ot[1]-gt[1]);Yt&&(et.r=Math.max(7,Math.min(70,et.r*Yt/pt))),Yt=pt;return}if(j==="orbit")et.az+=X*.006*K,et.pol=Math.max(.12,Math.min(1.5,et.pol-Z*.005));else{let ot=ss?.0052:.0036;tt.yaw-=X*ot*K,tt.pit=Math.max(-1.3,Math.min(1.3,tt.pit-Z*ot))}});let k=I=>{Me.delete(I.pointerId),Yt=0,Xt<7&&I.type==="pointerup"&&it(I.clientX,I.clientY)};i.addEventListener("pointerup",k),i.addEventListener("pointercancel",k),i.addEventListener("wheel",I=>{I.preventDefault(),j==="orbit"&&(et.r=Math.max(7,Math.min(70,et.r*Math.exp(I.deltaY*.001))))},{passive:!1});let N=new Fr;function it(I,q){let X=i.getBoundingClientRect();N.setFromCamera(new wt((I-X.left)/X.width*2-1,1-(q-X.top)/X.height*2),e);let Z=N.intersectObjects(R,!1)[0];Z&&(j==="orbit"||Z.distance<5)&&P(Z.object.userData.door.pair)}let mt=null,ft=()=>mt&&P(mt.pair);Se("#b-door").onclick=ft;let St={x:0,y:0,id:null},Rt=Se("#stick"),ht=Se("#stick i");Rt.addEventListener("pointerdown",I=>{Rt.setPointerCapture(I.pointerId),St.id=I.pointerId,dt(I)});let dt=I=>{if(St.id!==I.pointerId)return;let q=Rt.getBoundingClientRect(),X=q.width/2,Z=(I.clientX-q.left-X)/X,ot=(I.clientY-q.top-X)/X,gt=Math.hypot(Z,ot);gt>1&&(Z/=gt,ot/=gt),St.x=Z,St.y=ot,ht.style.transform=`translate(${Z*X*.55}px,${ot*X*.55}px)`};Rt.addEventListener("pointermove",dt);for(let I of["pointerup","pointercancel"])Rt.addEventListener(I,()=>{St.id=null,St.x=St.y=0,ht.style.transform=""});let Tt=Oi.frames.B,Gt=Math.cos(Tt.deg*Math.PI/180),Y=Math.sin(Tt.deg*Math.PI/180),lt=(I,q)=>{let X=I-Tt.o[0],Z=q-Tt.o[1];return[Gt*X+Y*Z,-Y*X+Gt*Z]};function vt(I,q,X){let Z=X>=-.5?0:-9,[ot,gt]=lt(I,q);for(let pt of h.ramps)if(gt>pt.y[0]-.08&&gt<pt.y[1]+.08&&ot>pt.x0-.02&&ot<pt.x1+.02){let Ht=pt.z0+(pt.z1-pt.z0)*(ot-pt.x0)/(pt.x1-pt.x0);Ht<=X+.45&&Ht>Z&&(Z=Ht)}for(let pt of h.floors)pt.z<=X+.45&&pt.z>Z&&M(I,q,pt.p)&&(Z=pt.z);return Z}let Et=(I,q,X)=>h.floors.some(Z=>Z.z>X+.45&&Z.z-.35<X+1.8&&M(I,q,Z.p)),Lt=.2;function Nt(I){for(let q=0;q<3;q++)for(let X of h.solids){if(X.off||X.z1<I.y+.42||X.z0>I.y+1.65)continue;let Z=X.a[0],ot=X.a[1],gt=X.b[0]-Z,pt=X.b[1]-ot,Ht=I.x,Pt=-I.z,Kt=Math.max(0,Math.min(1,((Ht-Z)*gt+(Pt-ot)*pt)/(gt*gt+pt*pt||1))),_e=Ht-Z-gt*Kt,fe=Pt-ot-pt*Kt,oe=Math.hypot(_e,fe),De=X.r+Lt;if(oe<De){let Ot=De-oe;oe<1e-5&&(_e=-pt,fe=gt,oe=Math.hypot(_e,fe)||1),I.x+=_e/oe*Ot,I.z-=fe/oe*Ot}}}let qt=(I,q)=>Se(I).onclick=q;qt("#b-out",()=>bt("orbit")),qt("#b-in",()=>ct(...ut(5.5,.9,"B"),3.3,ut(9,1.2,"B"))),qt("#b-roof",()=>{j==="walk"&&bt("orbit"),Ct(!H),H||(et.pol=Math.min(et.pol,.62))}),qt("#b-col",()=>Vt(!Bt)),qt("#b-meas",()=>{at=!at,Ut("#b-meas",at),at&&j==="orbit"&&H&&(Ct(!1),et.pol=Math.min(et.pol,.5)),$t()}),document.querySelectorAll("[data-tod]").forEach(I=>I.onclick=()=>Q(I.dataset.tod)),Se("#b-alld").onclick=()=>{let I=y.some(X=>X.open);new Set(y.filter(X=>X.pair&&X.dir&&(I?X.open:!X.open)).map(X=>X.pair)).forEach(P)};let yt=()=>{let I=Se("#view").clientWidth,q=Se("#view").clientHeight;Le.setSize(I,q),e.aspect=I/q,e.updateProjectionMatrix()};new ResizeObserver(yt).observe(Se("#view")),yt(),Q("day"),bt("orbit");let ne=new is(256,{type:Pn}),kt=new Di(.05,400,ne);t.add(kt);let Dt="",Jt=null,be=new Map,xn=ss?6:14;function Jr(I,q){if(Dt=q,Jt=null,m.uRoom.value=0,!I||I.out)return;let X=I._b||(I._b=(()=>{let Ht=I.poly[0].length>2||I.f==="B",Pt=Ht?Tt.deg*Math.PI/180:0,Kt=I._p.map(([we,Ze])=>[Math.cos(Pt)*we+Math.sin(Pt)*Ze,-Math.sin(Pt)*we+Math.cos(Pt)*Ze]),_e=Kt.map(we=>we[0]),fe=Kt.map(we=>we[1]),oe=Math.min(..._e),De=Math.max(..._e),Ot=Math.min(...fe),ze=Math.max(...fe),re=(oe+De)/2,vn=(Ot+ze)/2;return{a:Pt,hx:(De-oe)/2,hy:(ze-Ot)/2,u:Math.cos(Pt)*re-Math.sin(Pt)*vn,v:Math.sin(Pt)*re+Math.cos(Pt)*vn,h:I.ceil||6.3}})()),Z=3.3+1.35;kt.position.set(X.u,Z,-X.v),m.uBpos.value.copy(kt.position),m.uBmin.value.set(-X.hx,3.3-Z,-X.hy),m.uBmax.value.set(X.hx,X.h-Z,X.hy);let ot=Math.cos(X.a),gt=Math.sin(X.a);m.uBrot.value.set(ot,0,-gt,0,1,0,gt,0,ot);let pt=be.get(q);if(pt){be.delete(q),be.set(q,pt),m.roomMap.value=pt.texture,m.uRoom.value=1;return}Jt={key:q,id:I.id,n:-4}}function rs(){if(!Jt)return;let I=Jt.n++;if(I<0)return;if(I<6){kt.coordinateSystem!==Le.coordinateSystem&&(kt.coordinateSystem=Le.coordinateSystem,kt.updateCoordinateSystem()),kt.updateMatrixWorld(!0);let X=C.grp.visible;C.grp.visible=!1;for(let Z of p)Z.visible=Z.userData.room===Jt.id;Le.setRenderTarget(ne,I),Le.render(t,kt.children[I]),Le.setRenderTarget(null);for(let Z of p)Z.visible=!0;hi=!0,C.grp.visible=X;return}let q=u.fromCubemap(ne.texture);if(be.set(Jt.key,q),be.size>xn){let[X,Z]=be.entries().next().value;be.delete(X),Z.dispose()}m.roomMap.value=q.texture,m.uRoom.value=1,Jt=null}let vi=null,yi=null,Gi=!1,kn=new Map,fn=new Ge(new We(20,96,64).scale(-1,1,1),new Ri({toneMapped:!1,depthTest:!1,fog:!1}));fn.rotation.y=-Math.PI/2,fn.visible=!1,fn.frustumCulled=!1,fn.renderOrder=99,t.add(fn),fetch("p360.json").then(I=>I.ok?I.json():[]).then(I=>I.forEach(q=>kn.set(q[0],q[1]))).catch(()=>{});let Hi=Se("#b-360"),Ws=I=>{for(let q in x)x[q].visible=I&&(q!=="roof"||H);_.visible=I,C.grp.visible=I,fn.visible=!I,document.body.classList.toggle("pano",!I),Hi.textContent=I?"\u0635\u0648\u0631\u0629 360":"\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0634\u064A"};Hi.onclick=async()=>{if(vi){vi=null,Ws(!0),bt("walk");return}if(!(Gi||!yi)){Gi=!0,Hi.textContent="\u0644\u062D\u0638\u0629...";try{let I=await Vs(kn.get(yi));I.colorSpace=Te,I.anisotropy=8,I.generateMipmaps=!1,I.minFilter=Je,fn.material.map?.dispose(),fn.material.map=I,fn.material.needsUpdate=!0,vi=yi,Ws(!1),Se("#tip").textContent="\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u0628\u0631\u0645 \u062D\u0648\u0627\u0644\u064A\u0643. \u0627\u0643\u0628\u0633 \xAB\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0634\u064A\xBB \u0644\u062A\u0633\u0643\u0651\u0631 \u0627\u0644\u0635\u0648\u0631\u0629."}catch{Hi.textContent="\u0645\u0627 \u0641\u062A\u062D\u062A\u060C \u062C\u0631\u0651\u0628 \u0643\u0645\u0627\u0646 \u0645\u0631\u0629"}Gi=!1}};let Mi=null,as=()=>fetch("version.json?"+Date.now(),{cache:"no-store"}).then(I=>I.json()).then(I=>{Mi===null?Mi=I.v:I.v!==Mi&&(Se("#b-new").hidden=!1)}).catch(()=>{});as(),setInterval(as,45e3),document.addEventListener("visibilitychange",()=>document.hidden||as());let $r=async()=>{Se("#b-ref").disabled=!0;try{sessionStorage.setItem("at",JSON.stringify({m:j,f:st,p:tt.p.toArray(),y:tt.yaw,i:tt.pit,o:[et.az,et.pol,et.r],t:U}))}catch{}await Promise.race([Promise.all(["./","app.js","p360.json","vbake.bin","lm_day.webp","lm_lamp.webp"].map(I=>fetch(I,{cache:"reload"}).catch(()=>{}))),new Promise(I=>setTimeout(I,6e3))]),location.reload()};Se("#b-new").onclick=Se("#b-ref").onclick=$r;try{let I=JSON.parse(sessionStorage.getItem("at"));sessionStorage.removeItem("at"),I&&([et.az,et.pol,et.r]=I.o,I.t!==U&&Q(I.t),I.m==="walk"&&(tt.p.fromArray(I.p),tt.yaw=I.y,tt.pit=I.i,bt("walk",I.f)))}catch{}let hi=!0,Xs=0,qs=0,os=performance.now(),cl=1.62,Ys=1.35,Kr=new J,Vi=Math.min(devicePixelRatio,2),F=0,$=0,rt=0;function nt(I,q){let X=I-os,Z=Math.max(0,Math.min(.05,X/1e3));if(os=I,!q&&X<120&&!Jt&&(F+=X,++$===45)){let pt=F/45;F=$=0,pt>23&&Vi>1.15&&++rt>1?(rt=0,Vi=Math.max(1.1,Vi*.84),Le.setPixelRatio(Vi)):pt<=23&&(rt=0)}let ot=!1;for(let pt of y)if(Math.abs(pt.t-pt.open)>.001){pt.t+=Math.sign(pt.open-pt.t)*Math.min(Math.abs(pt.open-pt.t),Z*1.9);let Ht=pt.t*pt.t*(3-2*pt.t);pt.kind==="fold"?pt.obj.scale.x=1-.82*Ht:pt.obj.rotation.y=pt.ang+pt.dir*Ht*1.62,ot=!0}(ot?++Xs%8===0:Xs)&&(Le.shadowMap.needsUpdate=!0,ot||(Xs=0));let gt;if(j==="orbit")Kr.set(Math.sin(et.az)*Math.sin(et.pol),Math.cos(et.pol),Math.cos(et.az)*Math.sin(et.pol)),e.position.copy(et.t).addScaledVector(Kr,et.r*Math.max(1,1.15/e.aspect)),e.position.y<.6&&(e.position.y=.6),e.lookAt(et.t),e.fov!==42&&(e.fov=42,e.updateProjectionMatrix()),gt=1.35,mt=null;else{let pt=innerHeight>innerWidth?78:66;e.fov!==pt&&(e.fov=pt,e.updateProjectionMatrix());let Ht=(Mt.KeyD||Mt.ArrowRight?1:0)-(Mt.KeyA||Mt.ArrowLeft?1:0)+St.x,Pt=(Mt.KeyW||Mt.ArrowUp?1:0)-(Mt.KeyS||Mt.ArrowDown?1:0)-St.y,Kt=Math.hypot(Ht,Pt);Kt>1&&(Ht/=Kt,Pt/=Kt);let _e=(st?Mt.ShiftLeft?16:8:Mt.ShiftLeft?5.2:3.5)*Z,fe=Math.sin(tt.yaw),oe=Math.cos(tt.yaw);vi&&(Ht=Pt=0);let De=(Ht*oe-Pt*fe)*_e,Ot=(-Ht*fe-Pt*oe)*_e,ze=st?6:3;for(let Ze=0;Ze<ze;Ze++){let ve=tt.p.x,yn=tt.p.z,he=Et(ve,-yn,tt.p.y);tt.p.x+=De/ze,tt.p.z+=Ot/ze,Nt(tt.p),!he&&Et(tt.p.x,-tt.p.z,tt.p.y)&&(tt.p.x=ve,tt.p.z=yn)}if(st){let Ze=(xt.up||Mt.KeyQ?1:0)-(xt.dn||Mt.KeyZ?1:0),ve=tt.p.y;if(_t>0){let pn=Math.min(_t,Z*5);_t-=pn,ve+=pn}tt.vz+=(Ze*6-tt.vz)*Math.min(1,Z*6),ve=Math.min(zt,ve+tt.vz*Z),ve>tt.p.y?Et(tt.p.x,-tt.p.z,ve)&&(ve=tt.p.y,_t=0,tt.vz=0):ve=Math.max(ve,vt(tt.p.x,-tt.p.z,tt.p.y)),tt.p.y=ve;let yn=tt.p.x-5,he=tt.p.z+8,ke=Math.hypot(yn,he);ke>75&&(tt.p.x-=yn*(1-75/ke),tt.p.z-=he*(1-75/ke))}else{let Ze=vt(tt.p.x,-tt.p.z,tt.p.y),ve=Ze-tt.p.y;tt.p.y+=Math.abs(ve)<.5?ve*Math.min(1,Z*12):Math.sign(ve)*Math.min(Math.abs(ve),Z*(ve<-3?14:6))}st||(qs+=Math.min(1,Kt)*Z*11),e.position.set(tt.p.x,tt.p.y+cl+Math.sin(qs)*.012,tt.p.z),e.rotation.set(tt.pit,tt.yaw,0,"YXZ"),vi&&fn.position.copy(e.position);let re=E(tt.p.x,-tt.p.z,tt.p.y),vn=(re?re.id:"")+U;if(vn!==Dt&&Jr(re,vn),q)for(;Jt;)rs();else rs();qc("#where",st?"\u0627\u0644\u0639\u0644\u0648 "+Math.round(tt.p.y+1.6)+" \u0645":re?re.name:tt.p.y>6.65-.5?"\u0627\u0644\u0633\u0637\u062D":""),gt=re&&!re.out?U==="day"?3.5:U==="sunset"?2.4:1.5:1.35,mt=null;let we=1.7;for(let Ze of y)if(Ze.pair){let ve=Ze.center.distanceTo(new J(tt.p.x,tt.p.y+1,tt.p.z));ve<we&&(we=ve,mt=Ze)}Yc("#b-door",!mt),mt&&qc("#b-door",mt.open?"\u0633\u0643\u0651\u0631 \u0627\u0644\u0628\u0627\u0628":"\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u0627\u0628")}j==="orbit"&&(qc("#where",""),Yc("#b-door",!0),Dt&&(Dt="",m.uRoom.value=0));{let pt=e.position,Ht=!H||j==="walk"&&(!!E(tt.p.x,-tt.p.z,tt.p.y)||tt.p.y>1&&pt.x>-9&&pt.x<20&&pt.z<5&&pt.z>-28);if(Ht!==hi){hi=Ht;for(let Pt of p)!Pt.userData.room.startsWith("~")&&!Pt.userData.soft&&(Pt.visible=Ht)}}if(!vi&&!Gi){let pt=j==="walk"?E(tt.p.x,-tt.p.z,tt.p.y):null;yi=pt&&kn.has(pt.id)?pt.id:null,Yc("#b-360",!yi)}Ys+=(gt-Ys)*(q?1:Math.min(1,Z*2.5)),Le.toneMappingExposure=Ys,Le.render(t,e),xe(i.clientWidth,i.clientHeight)}await ll("\u0639\u0645 \u062D\u0636\u0651\u0631 \u0627\u0644\u0645\u0634\u064A",92);{let I=new Set,q=[];t.traverse(Z=>{Z.isMesh&&(q.push([Z,Z.frustumCulled]),Z.frustumCulled=!1);for(let ot of[].concat(Z.material||[]))for(let gt in ot)ot[gt]?.isTexture&&ot[gt].image&&!ot[gt].isRenderTargetTexture&&I.add(ot[gt])}),I.add(c.yard.map);for(let Z of I)Le.initTexture(Z);let X=[tt.p.clone(),tt.yaw,tt.pit,j,st,et.az,et.pol];j!=="walk"&&ct(6.9,9.1,3.3,[6.2,5.9]),nt(performance.now(),!0),At(!1),(X[3]!==j||X[4])&&(tt.p.copy(X[0]),tt.yaw=X[1],tt.pit=X[2],bt(X[3],X[4]));for(let[Z,ot]of q)Z.frustumCulled=ot;for(let Z of I)Z.image instanceof HTMLCanvasElement&&(Z.userData.size=[Z.image.width,Z.image.height],Z.image.width=Z.image.height=0);os=performance.now()}await ll("\u062E\u0644\u0635\u0646\u0627",100),window.__h={roomAt:E,slabAt:Et,go:ct,c:ut,setMode:bt,setRoof:Ct,setCols:Vt,setTime:Q,toggle:P,doors:y,orb:et,pl:tt,tick:nt,spots:It,keys:Mt,house:h,renderer:Le,scene:t,cam:e,ground:vt,collide:Nt,ready:!0},ld.get("shot")?nt(performance.now(),!0):Le.setAnimationLoop(I=>nt(I)),document.body.classList.add("ready")}__().catch(i=>{console.error(i),Se("#lt").textContent="\u0645\u0627 \u0642\u062F\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D \u064A\u0641\u062A\u062D \u0627\u0644\u0640 3D. \u062C\u0631\u0651\u0628 Chrome \u0623\u0648 Safari \u0645\u062D\u062F\u0651\u062B. ("+(i&&i.message||i)+")"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
