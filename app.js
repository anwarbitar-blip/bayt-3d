var Rh=0,Xl=1,Ch=2;var Yi=1,Ih=2,Is=3,Ti=0,ln=1,An=2,Zi=0,Ps=1,ql=2,Yl=3,Zl=4,Ph=5;var Ji=100,Lh=101,Dh=102,Nh=103,Uh=104,Fh=200,Bh=201,Oh=202,zh=203,Jl=204,$l=205,kh=206,Gh=207,Vh=208,Hh=209,Wh=210,Xh=211,qh=212,Yh=213,Zh=214,Ta=0,Aa=1,Ra=2,ys=3,Ca=4,Ia=5,Pa=6,La=7,Kl=0,Jh=1,$h=2,Qn=0,Ql=1,jl=2,tc=3,ec=4,nc=5,Ur=6,ic=7;var sc=300,ui=301,Ai=302,Ri=303,Fr=304,qn=1e3,wn=1001,Da=1002,De=1003,lo=1004;var rc=1005;var Xe=1006,Kh=1007;var $i=1008;var hn=1009,ac=1010,oc=1011,Ls=1012,co=1013,Fn=1014,Sn=1015,bn=1016,ho=1017,uo=1018,Ki=1020,lc=35902,cc=35899,hc=1021,uc=1022,Bn=1023,Yn=1026,jn=1027,fo=1028,po=1029,Ci=1030,mo=1031;var go=1033,Br=33776,Or=33777,zr=33778,kr=33779,_o=35840,xo=35841,vo=35842,yo=35843,Mo=36196,So=37492,bo=37496,Eo=37488,wo=37489,Gr=37490,To=37491,Ao=37808,Ro=37809,Co=37810,Io=37811,Po=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Bo=37818,Oo=37819,zo=37820,ko=37821,Go=36492,Vo=36494,Ho=36495,Wo=36283,Xo=36284,Vr=36285,qo=36286;var ir=2300,Na=2301,ba=2302,Dl=2303,Nl=2400,Ul=2401,Fl=2402;var Qh=3200;var Yo=0,jh=1,On="",Ie="srgb",sr="srgb-linear",rr="linear",Me="srgb";var Ea=7680;var tu=519,eu=512,nu=513,iu=514,dc=515,su=516,ru=517,fc=518,pc=519,au=35044;var mc="300 es",Tn=2e3,Ms=2001;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ad.Float16Array=Float16Array);function od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){let i=Ss("canvas");return i.style.display="block",i}var Xc={},bs=null;function gc(...i){let t="THREE."+i.shift();bs?bs("log",t,...i):console.log(t,...i)}function lu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=lu(i);let t="THREE."+i.shift();if(bs)bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=lu(i);let t="THREE."+i.shift();if(bs)bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in Xc||(Xc[t]=!0,Qt(...i))}function cu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hu={[Ta]:Ta,[Ra]:Pa,[Ca]:Ca,[ys]:Ia,[Aa]:Aa,[Pa]:Ra,[La]:La,[Ia]:ys},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,Ua=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function ld(i,t){return(i%t+t)%t}function ol(i,t,e){return(1-e)*i+e*t}function Zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],g=n[s+3],p=r[a+0],m=r[a+1],y=r[a+2],T=r[a+3];if(g!==T||l!==p||c!==m||f!==y){let x=l*p+c*m+f*y+g*T;x<0&&(p=-p,m=-m,y=-y,T=-T,x=-x);let h=1-o;if(x<.9995){let u=Math.acos(x),_=Math.sin(u);h=Math.sin(h*u)/_,o=Math.sin(o*u)/_,l=l*h+p*o,c=c*h+m*o,f=f*h+y*o,g=g*h+T*o}else{l=l*h+p*o,c=c*h+m*o,f=f*h+y*o,g=g*h+T*o;let u=1/Math.sqrt(l*l+c*c+f*f+g*g);l*=u,c*=u,f*=u,g*=u}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],g=r[a],p=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+f*g+l*m-c*p,t[e+1]=l*y+f*p+c*g-o*m,t[e+2]=c*y+f*m+o*p-l*g,t[e+3]=f*y-o*g-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),g=o(r/2),p=l(n/2),m=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*f*g+c*m*y,this._y=c*m*g-p*f*y,this._z=c*f*y+p*m*g,this._w=c*f*g-p*m*y;break;case"YXZ":this._x=p*f*g+c*m*y,this._y=c*m*g-p*f*y,this._z=c*f*y-p*m*g,this._w=c*f*g+p*m*y;break;case"ZXY":this._x=p*f*g-c*m*y,this._y=c*m*g+p*f*y,this._z=c*f*y+p*m*g,this._w=c*f*g-p*m*y;break;case"ZYX":this._x=p*f*g-c*m*y,this._y=c*m*g+p*f*y,this._z=c*f*y-p*m*g,this._w=c*f*g+p*m*y;break;case"YZX":this._x=p*f*g+c*m*y,this._y=c*m*g+p*f*y,this._z=c*f*y-p*m*g,this._w=c*f*g-p*m*y;break;case"XZY":this._x=p*f*g-c*m*y,this._y=c*m*g-p*f*y,this._z=c*f*y+p*m*g,this._w=c*f*g+p*m*y;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],g=e[10],p=n+o+g;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(f-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*f,this.y=n+l*f+o*c-r*g,this.z=s+l*g+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new W,qc=new je,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],g=n[7],p=n[2],m=n[5],y=n[8],T=s[0],x=s[3],h=s[6],u=s[1],_=s[4],v=s[7],S=s[2],M=s[5],d=s[8];return r[0]=a*T+o*u+l*S,r[3]=a*x+o*_+l*M,r[6]=a*h+o*v+l*d,r[1]=c*T+f*u+g*S,r[4]=c*x+f*_+g*M,r[7]=c*h+f*v+g*d,r[2]=p*T+m*u+y*S,r[5]=p*x+m*_+y*M,r[8]=p*h+m*v+y*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],g=f*a-o*c,p=o*l-f*r,m=c*r-a*l,y=e*g+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=g*T,t[1]=(s*c-f*n)*T,t[2]=(o*n-s*a)*T,t[3]=p*T,t[4]=(f*e-s*l)*T,t[5]=(s*r-o*e)*T,t[6]=m*T,t[7]=(n*l-c*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new jt,Yc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:rr,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var fe=ud();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=Ss("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var fd=0,ul=new W,tn=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wn,s=wn,r=Xe,a=$i,o=Bn,l=hn,c=i.DEFAULT_ANISOTROPY,f=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ds(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=sc;tn.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],g=l[8],p=l[1],m=l[5],y=l[9],T=l[2],x=l[6],h=l[10];if(Math.abs(f-p)<.01&&Math.abs(g-T)<.01&&Math.abs(y-x)<.01){if(Math.abs(f+p)<.1&&Math.abs(g+T)<.1&&Math.abs(y+x)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(m+1)/2,S=(h+1)/2,M=(f+p)/4,d=(g+T)/4,E=(y+x)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=d/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=d/r,s=E/r),this.set(n,s,r,e),this}let u=Math.sqrt((x-y)*(x-y)+(g-T)*(g-T)+(p-f)*(p-f));return Math.abs(u)<.001&&(u=1),this.x=(x-y)/u,this.y=(g-T)/u,this.z=(p-f)/u,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,f,g,p,m,y,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,g,p,m,y,T,x)}set(t,e,n,s,r,a,o,l,c,f,g,p,m,y,T,x){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=g,h[14]=p,h[3]=m,h[7]=y,h[11]=T,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let p=a*f,m=a*g,y=o*f,T=o*g;e[0]=l*f,e[4]=-l*g,e[8]=c,e[1]=m+y*c,e[5]=p-T*c,e[9]=-o*l,e[2]=T-p*c,e[6]=y+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*f,m=l*g,y=c*f,T=c*g;e[0]=p+T*o,e[4]=y*o-m,e[8]=a*c,e[1]=a*g,e[5]=a*f,e[9]=-o,e[2]=m*o-y,e[6]=T+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*f,m=l*g,y=c*f,T=c*g;e[0]=p-T*o,e[4]=-a*g,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*f,e[9]=T-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*f,m=a*g,y=o*f,T=o*g;e[0]=l*f,e[4]=y*c-m,e[8]=p*c+T,e[1]=l*g,e[5]=T*c+p,e[9]=m*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,y=o*l,T=o*c;e[0]=l*f,e[4]=T-p*g,e[8]=y*g+m,e[1]=g,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=m*g+y,e[10]=p-T*g}else if(t.order==="XZY"){let p=a*l,m=a*c,y=o*l,T=o*c;e[0]=l*f,e[4]=-g,e[8]=c*f,e[1]=p*g+T,e[5]=a*f,e[9]=m*g-y,e[2]=y*g-m,e[6]=o*f,e[10]=T*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fi.crossVectors(n,mn),fi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fi.crossVectors(n,mn)),fi.normalize(),Jr.crossVectors(mn,fi),s[0]=fi.x,s[4]=Jr.x,s[8]=mn.x,s[1]=fi.y,s[5]=Jr.y,s[9]=mn.y,s[2]=fi.z,s[6]=Jr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],g=n[5],p=n[9],m=n[13],y=n[2],T=n[6],x=n[10],h=n[14],u=n[3],_=n[7],v=n[11],S=n[15],M=s[0],d=s[4],E=s[8],P=s[12],b=s[1],R=s[5],A=s[9],L=s[13],I=s[2],N=s[6],F=s[10],U=s[14],G=s[3],z=s[7],X=s[11],j=s[15];return r[0]=a*M+o*b+l*I+c*G,r[4]=a*d+o*R+l*N+c*z,r[8]=a*E+o*A+l*F+c*X,r[12]=a*P+o*L+l*U+c*j,r[1]=f*M+g*b+p*I+m*G,r[5]=f*d+g*R+p*N+m*z,r[9]=f*E+g*A+p*F+m*X,r[13]=f*P+g*L+p*U+m*j,r[2]=y*M+T*b+x*I+h*G,r[6]=y*d+T*R+x*N+h*z,r[10]=y*E+T*A+x*F+h*X,r[14]=y*P+T*L+x*U+h*j,r[3]=u*M+_*b+v*I+S*G,r[7]=u*d+_*R+v*N+S*z,r[11]=u*E+_*A+v*F+S*X,r[15]=u*P+_*L+v*U+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],g=t[6],p=t[10],m=t[14],y=t[3],T=t[7],x=t[11],h=t[15],u=l*m-c*p,_=o*m-c*g,v=o*p-l*g,S=a*m-c*f,M=a*p-l*f,d=a*g-o*f;return e*(T*u-x*_+h*v)-n*(y*u-x*S+h*M)+s*(y*_-T*S+h*d)-r*(y*v-T*M+x*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],g=t[9],p=t[10],m=t[11],y=t[12],T=t[13],x=t[14],h=t[15],u=e*o-n*a,_=e*l-s*a,v=e*c-r*a,S=n*l-s*o,M=n*c-r*o,d=s*c-r*l,E=f*T-g*y,P=f*x-p*y,b=f*h-m*y,R=g*x-p*T,A=g*h-m*T,L=p*h-m*x,I=u*L-_*A+v*R+S*b-M*P+d*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(o*L-l*A+c*R)*N,t[1]=(s*A-n*L-r*R)*N,t[2]=(T*d-x*M+h*S)*N,t[3]=(p*M-g*d-m*S)*N,t[4]=(l*b-a*L-c*P)*N,t[5]=(e*L-s*b+r*P)*N,t[6]=(x*v-y*d-h*_)*N,t[7]=(f*d-p*v+m*_)*N,t[8]=(a*A-o*b+c*E)*N,t[9]=(n*b-e*A-r*E)*N,t[10]=(y*M-T*v+h*u)*N,t[11]=(g*v-f*M-m*u)*N,t[12]=(o*P-a*R-l*E)*N,t[13]=(e*R-n*P+s*E)*N,t[14]=(T*_-y*S-x*u)*N,t[15]=(f*S-g*_+p*u)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,g=o+o,p=r*c,m=r*f,y=r*g,T=a*f,x=a*g,h=o*g,u=l*c,_=l*f,v=l*g,S=n.x,M=n.y,d=n.z;return s[0]=(1-(T+h))*S,s[1]=(m+v)*S,s[2]=(y-_)*S,s[3]=0,s[4]=(m-v)*M,s[5]=(1-(p+h))*M,s[6]=(x+u)*M,s[7]=0,s[8]=(y+_)*d,s[9]=(x-u)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,f=1/o,g=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=g,Pn.elements[9]*=g,Pn.elements[10]*=g,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,f=2*r/(e-t),g=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),y,T;if(l)y=r/(a-r),T=a*r/(a-r);else if(o===Tn)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===Ms)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,f=2/(e-t),g=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),y,T;if(l)y=1/(a-r),T=a/(a-r);else if(o===Tn)y=-2/(a-r),T=-(a+r)/(a-r);else if(o===Ms)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new W,Pn=new pe,pd=new W(0,0,0),md=new W(1,1,1),fi=new W,Jr=new W,mn=new W,Jc=new pe,$c=new je,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],g=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,Kc=new W,as=new je,si=new pe,$r=new W,Zs=new W,_d=new W,xd=new je,Qc=new W(1,0,0),jc=new W(0,1,0),th=new W(0,0,1),eh={type:"added"},vd={type:"removed"},os={type:"childadded",child:null},dl={type:"childremoved",child:null},fl=!0,pl=!0,vn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new xn,n=new je,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=fl,this.matrixWorldAutoUpdate=pl,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Qc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return Kc.copy(t).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Zs,$r,this.up):si.lookAt($r,Zs,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),as.setFromRotationMatrix(si),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),os.child=t,this.dispatchEvent(os),os.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),g=a(t.shapes),p=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pl=t}};vn.DEFAULT_UP=new W(0,1,0);var Qe=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let T of t.hand.values()){let x=e.getJointPose(T,n),h=this._getHandJoint(c,T);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=f.position.distanceTo(g.position),m=.02,y=.005;c.inputState.pinching&&p>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},zi={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ld(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ml(a,r,t+1/3),this.g=ml(a,r,t),this.b=ml(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return fe.workingToColorSpace(Ke.copy(this),t),Math.round(ce(Ke.r*255,0,255))*65536+Math.round(ce(Ke.g*255,0,255))*256+Math.round(ce(Ke.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=f<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ie){fe.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(zi),Ln.s===0&&(Ln.h=zi.h),zi.s===0&&(zi.h=Ln.h);let n=ol(Ln.h,zi.h,e),s=ol(Ln.s,zi.s,e),r=ol(Ln.l,zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new re;re.NAMES=uu;var or=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new W,ri=new W,gl=new W,ai=new W,ls=new W,cs=new W,nh=new W,_l=new W,xl=new W,vl=new W,yl=new Te,Ml=new Te,Sl=new Te,lr=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Dn.subVectors(s,e),ri.subVectors(n,e),gl.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(ri),l=Dn.dot(gl),c=ri.dot(ri),f=ri.dot(gl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let p=1/g,m=(c*l-o*f)*p,y=(a*f-o*l)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,n,s){return Dn.subVectors(n,e),ri.subVectors(t,e),Dn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Dn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),_l.subVectors(t,n);let l=ls.dot(_l),c=cs.dot(_l);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,s);let f=ls.dot(xl),g=cs.dot(xl);if(f>=0&&g<=f)return e.copy(s);let p=l*g-f*c;if(p<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ls,a);vl.subVectors(t,r);let m=ls.dot(vl),y=cs.dot(vl);if(y>=0&&m<=y)return e.copy(r);let T=m*c-l*y;if(T<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(cs,o);let x=f*y-m*g;if(x<=0&&g-f>=0&&m-y>=0)return nh.subVectors(r,s),o=(g-f)/(g-f+(m-y)),e.copy(s).addScaledVector(nh,o);let h=1/(x+T+p);return a=T*h,o=p*h,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),Qr.subVectors(this.max,Js),hs.subVectors(t.a,Js),us.subVectors(t.b,Js),ds.subVectors(t.c,Js),!bl(Md,hs,us,ds,Qr)))return!1;pi.subVectors(us,hs),mi.subVectors(ds,us),ki.subVectors(hs,ds);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-ki.z,ki.y,pi.z,0,-pi.x,mi.z,0,-mi.x,ki.z,0,-ki.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-ki.y,ki.x,0];return bl(e,hs,us,ds,Qr)?(jr.crossVectors(pi,mi),e=[jr.x,jr.y,jr.z],bl(e,hs,us,ds,Qr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new W,new W,new W,new W,new W,new W,new W,new W],Nn=new W,Kr=new Jn,hs=new W,us=new W,ds=new W,pi=new W,mi=new W,ki=new W,Js=new W,Qr=new W,jr=new W,Gi=new W,Md=[1,0,0,0,1,0,0,0,1];function bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),f=n.dot(Gi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Be=new W,ta=new bt,Sd=0,Pe=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?_c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hd(t,this.array)}};var cr=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=new Jn,$s=new W,El=new W,_i=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(El)),this.expandByPoint($s.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ed=0,En=new pe,wl=new vn,fs=new W,gn=new Jn,Ks=new Jn,Vn=new W,ea=new W,na=new W,en=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,gn.min),na.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(ea.addVectors(gn.min,Ks.min),na.addVectors(gn.max,Ks.max),gn.expandByPoint(ea),gn.expandByPoint(na)):(gn.expandByPoint(Ks.min),gn.expandByPoint(Ks.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Vn.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(t,c),Vn.add(fs)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new W,l[P]=new W;let f=new W,g=new W,p=new W,m=new bt,y=new bt,T=new bt,x=new W,h=new W;function u(P,b,R){c[P]=c[b]=c[R]=1,f.fromBufferAttribute(n,P),g.fromBufferAttribute(n,b),p.fromBufferAttribute(n,R),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,b),T.fromBufferAttribute(r,R),g.sub(f),p.sub(f),y.sub(m),T.sub(m);let A=1/(y.x*T.y-T.x*y.y);isFinite(A)&&(x.copy(g).multiplyScalar(T.y).addScaledVector(p,-y.y).multiplyScalar(A),h.copy(p).multiplyScalar(y.x).addScaledVector(g,-T.x).multiplyScalar(A),o[P].add(x),o[b].add(x),o[R].add(x),l[P].add(h),l[b].add(h),l[R].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){let R=_[P],A=R.start,L=R.count;for(let I=A,N=Math.min(t.count,A+L);I<N;I+=3)u(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new W,S=new W,M=new W,d=new W;function E(P){M.fromBufferAttribute(s,P),d.copy(M);let b=o[P];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(d.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(d,v).normalize()),S.crossVectors(d,b);let A=S.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,A)}for(let P=0,b=n.count;P<b;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,f=new W,g=new W;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),T=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,x),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,x),o.add(f),l.add(f),c.add(f),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,g=o.normalized,p=new c.constructor(l.length*f),m=0,y=0;for(let T=0,x=l.length;T<x;T++){o.isInterleavedBufferAttribute?m=l[T]*o.data.stride+o.offset:m=l[T]*f;for(let h=0;h<f;h++)p[y++]=c[m++]}return new Pe(p,f,g)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,g=c.length;f<g;f++){let p=c[f],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let g=0,p=c.length;g<p;g++){let m=c[g];f.push(m.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],g=r[c];for(let p=0,m=g.length;p<m;p++)f.push(g[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new W,wd=new W,Td=new jt,Un=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tl.subVectors(n,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ad=0,xi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Ps,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=$l,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new W,Al=new W,ia=new W,sa=new W,ur=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),f=Math.abs(1-a*a),g,p,m,y;if(f>0)if(g=a*l-o,p=a*o-l,y=r*f,g>=0)if(p>=-y)if(p<=y){let T=1/f;g*=T,p*=T,m=g*(g+a*p+2*o)+p*(a*g+p+2*l)+c}else p=r,g=Math.max(0,-(a*p+o)),m=-g*g+p*(p+2*l)+c;else p=-r,g=Math.max(0,-(a*p+o)),m=-g*g+p*(p+2*l)+c;else p<=-y?(g=Math.max(0,-(-a*r+o)),p=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+p*(p+2*l)+c):p<=y?(g=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(g=Math.max(0,-(a*r+o)),p=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+p*(p+2*l)+c);else p=a>0?-r:r,g=Math.max(0,-(a*p+o)),m=-g*g+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Al).addScaledVector(ia,p),m}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,a=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,a=(t.min.y-p.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-p.z)*g,l=(t.max.z-p.z)*g):(o=(t.max.z-p.z)*g,l=(t.min.z-p.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,g=t.x-a.x,p=t.y-a.y,m=t.z-a.z,y=e.x-a.x,T=e.y-a.y,x=e.z-a.z,h=n.x-a.x,u=n.y-a.y,_=n.z-a.z,v=Math.abs(l),S=Math.abs(c),M=Math.abs(f),d,E,P,b,R,A,L,I,N,F,U,G;if(v>=S&&v>=M?(P=l,A=g,N=y,G=h,l>=0?(d=c,E=f,b=p,R=m,L=T,I=x,F=u,U=_):(d=f,E=c,b=m,R=p,L=x,I=T,F=_,U=u)):S>=M?(P=c,A=p,N=T,G=u,c>=0?(d=f,E=l,b=m,R=g,L=x,I=y,F=_,U=h):(d=l,E=f,b=g,R=m,L=y,I=x,F=h,U=_)):(P=f,A=m,N=x,G=_,f>=0?(d=l,E=c,b=g,R=p,L=y,I=T,F=h,U=u):(d=c,E=l,b=p,R=g,L=T,I=y,F=u,U=h)),P===0)return null;let z=d/P,X=E/P,j=1/P,$=b-z*A,at=R-X*A,J=L-z*N,K=I-X*N,Q=F-z*G,Mt=U-X*G,ct=Q*K-Mt*J,kt=$*Mt-at*Q,ge=J*at-K*$;if(s){if(ct<0||kt<0||ge<0)return null}else if((ct<0||kt<0||ge<0)&&(ct>0||kt>0||ge>0))return null;let Lt=ct+kt+ge;if(Lt===0)return null;let Gt=j*(ct*A+kt*N+ge*G);return(Lt>0?Gt<0:Gt>0)?null:this.at(Gt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ih=new pe,Vi=new ur,ra=new _i,sh=new W,aa=new W,oa=new W,la=new W,rh=new W,ah=new W,oh=new W,ca=new bt,ha=new bt,ua=new bt,Rl=new Te,da=new Te,lh=new W,fa=new W,Fe=class extends vn{constructor(t=new en,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){da.setScalar(0);for(let c=0,f=a.length;c<f;c++){let g=l[c];g!==0&&(Rl.fromBufferAttribute(a[c],e),o?da.addScaledVector(Rl,g):da.addScaledVector(Rl.sub(n),g))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(ra.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ra,sh)===null||Vi.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(ih),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,T=p.length;y<T;y++){let x=p[y],h=a[x.materialIndex],u=Math.max(x.start,m.start),_=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let v=u,S=_;v<S;v+=3){let M=o.getX(v),d=o.getX(v+1),E=o.getX(v+2);s=pa(this,h,t,n,c,f,g,M,d,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),T=Math.min(o.count,m.start+m.count);for(let x=y,h=T;x<h;x+=3){let u=o.getX(x),_=o.getX(x+1),v=o.getX(x+2);s=pa(this,a,t,n,c,f,g,u,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,T=p.length;y<T;y++){let x=p[y],h=a[x.materialIndex],u=Math.max(x.start,m.start),_=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let v=u,S=_;v<S;v+=3){let M=v,d=v+1,E=v+2;s=pa(this,h,t,n,c,f,g,M,d,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),T=Math.min(l.count,m.start+m.count);for(let x=y,h=T;x<h;x+=3){let u=x,_=x+1,v=x+2;s=pa(this,a,t,n,c,f,g,u,_,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ti,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,aa),i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",c,la);let f=Rd(i,t,e,n,aa,oa,la,lh);if(f){let g=new W;lr.getBarycoord(lh,aa,oa,la,g),s&&(i.getVertexAttribute("uv",o,ca),i.getVertexAttribute("uv",l,ha),i.getVertexAttribute("uv",c,ua),f.uv=new bt().addScaledVector(ca,g.x).addScaledVector(ha,g.y).addScaledVector(ua,g.z)),r&&(i.getVertexAttribute("uv1",o,ca),i.getVertexAttribute("uv1",l,ha),i.getVertexAttribute("uv1",c,ua),f.uv1=new bt().addScaledVector(ca,g.x).addScaledVector(ha,g.y).addScaledVector(ua,g.z)),a&&(i.getVertexAttribute("normal",o,rh),i.getVertexAttribute("normal",l,ah),i.getVertexAttribute("normal",c,oh),f.normal=new W().addScaledVector(rh,g.x).addScaledVector(ah,g.y).addScaledVector(oh,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new W,materialIndex:0};lr.getNormal(aa,oa,la,p.normal),f.face=p,f.barycoord=g}return f}var dr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,f=De,g,p){super(null,a,o,l,c,f,s,r,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new pe,ch=new pe,ma=[],hh=new Jn,Cd=new pe,Qs=new Fe,js=new _i,pr=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),hh.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),js.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),ch.multiplyMatrices(n,ps),Qs.matrixWorld=ch,Qs.raycast(t,ma);for(let a=0,o=ma.length;a<o;a++){let l=ma[a];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,fo,Sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new _i,Id=new bt(.5,.5),ga=new W,yi=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],g=r[5],p=r[6],m=r[7],y=r[8],T=r[9],x=r[10],h=r[11],u=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,m-f,h-y,S-u).normalize(),s[1].setComponents(c+a,m+f,h+y,S+u).normalize(),s[2].setComponents(c+o,m+g,h+T,S+_).normalize(),s[3].setComponents(c-o,m-g,h-T,S-_).normalize(),n)s[4].setComponents(l,p,x,v).normalize(),s[5].setComponents(c-l,m-p,h-x,S-v).normalize();else if(s[4].setComponents(c-l,m-p,h-x,S-v).normalize(),e===Tn)s[5].setComponents(c+l,m+p,h+x,S+v).normalize();else if(e===Ms)s[5].setComponents(l,p,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Id.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uh=new pe,za=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mr=class extends tn{constructor(t=[],e=ui,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$n=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends tn{constructor(t,e,n=Fn,s,r,a,o=De,l=De,c,f=Yn,g=1){if(f!==Yn&&f!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends hi{constructor(t,e=Fn,n=ui,s,r,a=De,o=De,l,c=Yn){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],g=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(g,2));function y(T,x,h,u,_,v,S,M,d,E,P){let b=v/d,R=S/E,A=v/2,L=S/2,I=M/2,N=d+1,F=E+1,U=0,G=0,z=new W;for(let X=0;X<F;X++){let j=X*R-L;for(let $=0;$<N;$++){let at=$*b-A;z[T]=at*u,z[x]=j*_,z[h]=I,c.push(z.x,z.y,z.z),z[T]=0,z[x]=0,z[h]=M>0?1:-1,f.push(z.x,z.y,z.z),g.push($/d),g.push(1-X/E),U+=1}}for(let X=0;X<E;X++)for(let j=0;j<d;j++){let $=p+j+N*X,at=p+j+N*(X+1),J=p+(j+1)+N*(X+1),K=p+(j+1)+N*X;l.push($,at,K),l.push(at,J,K),G+=6}o.addGroup(m,G,P),m+=G,p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sn=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],g=[],p=[],m=[],y=0,T=[],x=n/2,h=0;u(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(p,3)),this.setAttribute("uv",new ve(m,2));function u(){let v=new W,S=new W,M=0,d=(e-t)/n;for(let E=0;E<=r;E++){let P=[],b=E/r,R=b*(e-t)+t;for(let A=0;A<=s;A++){let L=A/s,I=L*l+o,N=Math.sin(I),F=Math.cos(I);S.x=R*N,S.y=-b*n+x,S.z=R*F,g.push(S.x,S.y,S.z),v.set(N,d,F).normalize(),p.push(v.x,v.y,v.z),m.push(L,1-b),P.push(y++)}T.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let b=T[P][E],R=T[P+1][E],A=T[P+1][E+1],L=T[P][E+1];(t>0||P!==0)&&(f.push(b,R,L),M+=3),(e>0||P!==r-1)&&(f.push(R,A,L),M+=3)}c.addGroup(h,M,0),h+=M}function _(v){let S=y,M=new bt,d=new W,E=0,P=v===!0?t:e,b=v===!0?1:-1;for(let A=1;A<=s;A++)g.push(0,x*b,0),p.push(0,b,0),m.push(.5,.5),y++;let R=y;for(let A=0;A<=s;A++){let I=A/s*l+o,N=Math.cos(I),F=Math.sin(I);d.x=P*F,d.y=x*b,d.z=P*N,g.push(d.x,d.y,d.z),p.push(0,b,0),M.x=N*.5+.5,M.y=F*.5*b+.5,m.push(M.x,M.y),y++}for(let A=0;A<s;A++){let L=S+A,I=R+A;v===!0?f.push(I,I+1,L):f.push(I+1,I,L),E+=3}c.addGroup(h,E,v===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ka=class i extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(u){let _=new W,v=new W,S=new W;for(let M=0;M<e.length;M+=3)m(e[M+0],_),m(e[M+1],v),m(e[M+2],S),l(_,v,S,u)}function l(u,_,v,S){let M=S+1,d=[];for(let E=0;E<=M;E++){d[E]=[];let P=u.clone().lerp(v,E/M),b=_.clone().lerp(v,E/M),R=M-E;for(let A=0;A<=R;A++)A===0&&E===M?d[E][A]=P:d[E][A]=P.clone().lerp(b,A/R)}for(let E=0;E<M;E++)for(let P=0;P<2*(M-E)-1;P++){let b=Math.floor(P/2);P%2===0?(p(d[E][b+1]),p(d[E+1][b]),p(d[E][b])):(p(d[E][b+1]),p(d[E+1][b+1]),p(d[E+1][b]))}}function c(u){let _=new W;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(u),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function f(){let u=new W;for(let _=0;_<r.length;_+=3){u.x=r[_+0],u.y=r[_+1],u.z=r[_+2];let v=x(u)/2/Math.PI+.5,S=h(u)/Math.PI+.5;a.push(v,1-S)}y(),g()}function g(){for(let u=0;u<a.length;u+=6){let _=a[u+0],v=a[u+2],S=a[u+4],M=Math.max(_,v,S),d=Math.min(_,v,S);M>.9&&d<.1&&(_<.2&&(a[u+0]+=1),v<.2&&(a[u+2]+=1),S<.2&&(a[u+4]+=1))}}function p(u){r.push(u.x,u.y,u.z)}function m(u,_){let v=u*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function y(){let u=new W,_=new W,v=new W,S=new W,M=new bt,d=new bt,E=new bt;for(let P=0,b=0;P<r.length;P+=9,b+=6){u.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),M.set(a[b+0],a[b+1]),d.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),S.copy(u).add(_).add(v).divideScalar(3);let R=x(S);T(M,b+0,u,R),T(d,b+2,_,R),T(E,b+4,v,R)}}function T(u,_,v,S){S<0&&u.x===1&&(a[_]=u.x-1),v.x===0&&v.z===0&&(a[_]=S/2/Math.PI+.5)}function x(u){return Math.atan2(u.z,-u.x)}function h(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],p=n[s+1]-f,m=(a-f)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new bt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new pe;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),g=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(ce(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ce(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*f-m*g+this.aX,c=p*g+m*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ga=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,g){let p=(a-r)/c-(o-r)/(c+f)+(o-a)/f,m=(o-a)/f-(l-a)/(f+g)+(l-o)/g;p*=f,m*=f,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var dh=new W,fh=new W,Cl=new xc,Il=new xc,Pl=new xc,Va=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(fh.subVectors(s[0],s[1]).add(s[0]),c=fh);let g=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(g),m),T=Math.pow(g.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(f),m);T<1e-4&&(T=1),y<1e-4&&(y=T),x<1e-4&&(x=T),Cl.initNonuniformCatmullRom(c.x,g.x,p.x,f.x,y,T,x),Il.initNonuniformCatmullRom(c.y,g.y,p.y,f.y,y,T,x),Pl.initNonuniformCatmullRom(c.z,g.z,p.z,f.z,y,T,x)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,g.x,p.x,f.x,this.tension),Il.initCatmullRom(c.y,g.y,p.y,f.y,this.tension),Pl.initCatmullRom(c.z,g.z,p.z,f.z,this.tension));return n.set(Cl.calc(l),Il.calc(l),Pl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ph(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Pd(i,t){let e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function er(i,t,e,n){return Pd(i,t)+Ld(i,e)+Dd(i,n)}function Nd(i,t){let e=1-i;return e*e*e*t}function Ud(i,t){let e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Bd(i,t){return i*i*i*t}function nr(i,t,e,n,s){return Nd(i,t)+Ud(i,e)+Fd(i,n)+Bd(i,s)}var xr=class extends yn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends yn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y),nr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends yn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends yn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends yn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends yn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y),er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,l.x,c.x,f.x,g.x),ph(o,l.y,c.y,f.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Ga,CatmullRomCurve3:Va,CubicBezierCurve:xr,CubicBezierCurve3:Ha,EllipseCurve:As,LineCurve:vr,LineCurve3:Wa,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Xa,SplineCurve:Mr}),qa=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sr=class extends qa{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vr(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new xr(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends Sr{constructor(t){super(t),this.uuid=Ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sr().fromJSON(s))}return this}};function Od(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=du(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,g=l;for(let p=e;p<s;p+=e){let m=i[p],y=i[p+1];m<o&&(o=m),y<l&&(l=y),m>f&&(f=m),y>g&&(g=y)}c=Math.max(f-o,g-l),c=c!==0?32767/c:0}return br(r,a,e,o,l,c,0),a}function du(i,t,e,n,s){let r;if(s===tf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mh(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(wr(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||Le(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Zd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kd(i,n,s,r):zd(i)){t.push(l.i,i.i,c.i),wr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gd(Wi(i),t),br(i,t,e,n,s,r,2)):a===2&&Vd(i,t,e,n,s,r):br(Wi(i),t,e,n,s,r,1);break}}}function zd(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),g=Math.min(o,l,c),p=Math.max(s,r,a),m=Math.max(o,l,c),y=n.next;for(;y!==t;){if(y.x>=f&&y.x<=p&&y.y>=g&&y.y<=m&&tr(s,o,r,l,a,c,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function kd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,g=r.y,p=a.y,m=Math.min(o,l,c),y=Math.min(f,g,p),T=Math.max(o,l,c),x=Math.max(f,g,p),h=Ol(m,y,t,e,n),u=Ol(T,x,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=h&&v&&v.z<=u;){if(_.x>=m&&_.x<=T&&_.y>=y&&_.y<=x&&_!==s&&_!==a&&tr(o,f,l,g,c,p,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=m&&v.x<=T&&v.y>=y&&v.y<=x&&v!==s&&v!==a&&tr(o,f,l,g,c,p,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=h;){if(_.x>=m&&_.x<=T&&_.y>=y&&_.y<=x&&_!==s&&_!==a&&tr(o,f,l,g,c,p,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=u;){if(v.x>=m&&v.x<=T&&v.y>=y&&v.y<=x&&v!==s&&v!==a&&tr(o,f,l,g,c,p,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Rs(n,s)&&pu(n,e,e.next,s)&&Er(n,s)&&Er(s,n)&&(t.push(n.i,e.i,s.i),wr(e),wr(e.next),e=i=s),e=e.next}while(e!==i);return Wi(e)}function Vd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kd(a,o)){let l=mu(a,o);a=Wi(a,a.next),l=Wi(l,l.next),br(a,t,e,n,s,r,0),br(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($d(c))}s.sort(Wd);for(let r=0;r<s.length;r++)e=Xd(s[r],e);return e}function Wd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xd(i,t){let e=qd(i,t);if(!e)return t;let n=mu(e,i);return Wi(n,n.next),Wi(e,e.next)}function qd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);Er(e,i)&&(g<f||g===f&&(e.x>a.x||e.x===a.x&&Yd(a,e)))&&(a=e,f=g)}e=e.next}while(e!==o);return a}function Yd(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function Zd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ol(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $d(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fu(i,t,e,n,s,r,a,o)}function Kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qd(i,t)&&(Er(i,t)&&Er(t,i)&&jd(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Rs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n){let s=xa(Le(i,t,e)),r=xa(Le(i,t,n)),a=xa(Le(e,n,i)),o=xa(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&_a(i,e,t)||r===0&&_a(i,n,t)||a===0&&_a(e,i,n)||o===0&&_a(e,t,n))}function _a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xa(i){return i>0?1:i<0?-1:0}function Qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Er(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function jd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mu(i,t){let e=zl(i.i,i.x,i.y),n=zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mh(i,t,e,n){let s=zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kl=class{static triangulate(t,e,n=2){return Od(t,e,n)}},Xn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gh(t),_h(n,t);let a=t.length;e.forEach(gh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_h(n,e[l]);let o=kl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xi=class i extends en{constructor(t=new Mi([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,T=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,u=e.UVGenerator!==void 0?e.UVGenerator:ef,_,v=!1,S,M,d,E;if(h){_=h.getSpacedPoints(f),v=!0,p=!1;let et=h.isCatmullRomCurve3?h.closed:!1;S=h.computeFrenetFrames(f,et),M=new W,d=new W,E=new W}p||(x=0,m=0,y=0,T=0);let P=o.extractPoints(c),b=P.shape,R=P.holes;!Xn.isClockWise(b)&&(b=b.reverse());for(let et=0,dt=R.length;et<dt;et++){let lt=R[et];Xn.isClockWise(lt)&&(R[et]=lt.reverse())}function L(et){let lt=10000000000000001e-36,_t=et[0];for(let wt=1;wt<=et.length;wt++){let mt=wt%et.length,pt=et[mt],Ct=pt.x-_t.x,Ut=pt.y-_t.y,Wt=Ct*Ct+Ut*Ut,k=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(_t.x),Math.abs(_t.y)),Ht=lt*k*k;if(Wt<=Ht){et.splice(mt,1),wt--;continue}_t=pt}}L(b),R.forEach(L);let I=R.length,N=b;for(let et=0;et<I;et++){let dt=R[et];b=b.concat(dt)}function F(et,dt,lt){return dt||Jt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,lt)}let U=b.length;function G(et,dt,lt){let _t,wt,mt,pt=et.x-dt.x,Ct=et.y-dt.y,Ut=lt.x-et.x,Wt=lt.y-et.y,k=pt*pt+Ct*Ct,Ht=pt*Wt-Ct*Ut;if(Math.abs(Ht)>Number.EPSILON){let ie=Math.sqrt(k),xe=Math.sqrt(Ut*Ut+Wt*Wt),yt=dt.x-Ct/ie,Ae=dt.y+pt/ie,qt=lt.x-Wt/xe,$t=lt.y+Ut/xe,D=((qt-yt)*Wt-($t-Ae)*Ut)/(pt*Wt-Ct*Ut);_t=yt+pt*D-et.x,wt=Ae+Ct*D-et.y;let C=_t*_t+wt*wt;if(C<=2)return new bt(_t,wt);mt=Math.sqrt(C/2)}else{let ie=!1;pt>Number.EPSILON?Ut>Number.EPSILON&&(ie=!0):pt<-Number.EPSILON?Ut<-Number.EPSILON&&(ie=!0):Math.sign(Ct)===Math.sign(Wt)&&(ie=!0),ie?(_t=-Ct,wt=pt,mt=Math.sqrt(k)):(_t=pt,wt=Ct,mt=Math.sqrt(k/2))}return new bt(_t/mt,wt/mt)}let z=[];for(let et=0,dt=N.length,lt=dt-1,_t=et+1;et<dt;et++,lt++,_t++)lt===dt&&(lt=0),_t===dt&&(_t=0),z[et]=G(N[et],N[lt],N[_t]);let X=[],j,$=z.concat();for(let et=0,dt=I;et<dt;et++){let lt=R[et];j=[];for(let _t=0,wt=lt.length,mt=wt-1,pt=_t+1;_t<wt;_t++,mt++,pt++)mt===wt&&(mt=0),pt===wt&&(pt=0),j[_t]=G(lt[_t],lt[mt],lt[pt]);X.push(j),$=$.concat(j)}let at;if(x===0)at=Xn.triangulateShape(N,R);else{let et=[],dt=[];for(let lt=0;lt<x;lt++){let _t=lt/x,wt=m*Math.cos(_t*Math.PI/2),mt=y*Math.sin(_t*Math.PI/2)+T;for(let pt=0,Ct=N.length;pt<Ct;pt++){let Ut=F(N[pt],z[pt],mt);kt(Ut.x,Ut.y,-wt),_t===0&&et.push(Ut)}for(let pt=0,Ct=I;pt<Ct;pt++){let Ut=R[pt];j=X[pt];let Wt=[];for(let k=0,Ht=Ut.length;k<Ht;k++){let ie=F(Ut[k],j[k],mt);kt(ie.x,ie.y,-wt),_t===0&&Wt.push(ie)}_t===0&&dt.push(Wt)}}at=Xn.triangulateShape(et,dt)}let J=at.length,K=y+T;for(let et=0;et<U;et++){let dt=p?F(b[et],$[et],K):b[et];v?(d.copy(S.normals[0]).multiplyScalar(dt.x),M.copy(S.binormals[0]).multiplyScalar(dt.y),E.copy(_[0]).add(d).add(M),kt(E.x,E.y,E.z)):kt(dt.x,dt.y,0)}for(let et=1;et<=f;et++)for(let dt=0;dt<U;dt++){let lt=p?F(b[dt],$[dt],K):b[dt];v?(d.copy(S.normals[et]).multiplyScalar(lt.x),M.copy(S.binormals[et]).multiplyScalar(lt.y),E.copy(_[et]).add(d).add(M),kt(E.x,E.y,E.z)):kt(lt.x,lt.y,g/f*et)}for(let et=x-1;et>=0;et--){let dt=et/x,lt=m*Math.cos(dt*Math.PI/2),_t=y*Math.sin(dt*Math.PI/2)+T;for(let wt=0,mt=N.length;wt<mt;wt++){let pt=F(N[wt],z[wt],_t);kt(pt.x,pt.y,g+lt)}for(let wt=0,mt=R.length;wt<mt;wt++){let pt=R[wt];j=X[wt];for(let Ct=0,Ut=pt.length;Ct<Ut;Ct++){let Wt=F(pt[Ct],j[Ct],_t);v?kt(Wt.x,Wt.y+_[f-1].y,_[f-1].x+lt):kt(Wt.x,Wt.y,g+lt)}}}Q(),Mt();function Q(){let et=s.length/3;if(p){let dt=0,lt=U*dt;for(let _t=0;_t<J;_t++){let wt=at[_t];ge(wt[2]+lt,wt[1]+lt,wt[0]+lt)}dt=f+x*2,lt=U*dt;for(let _t=0;_t<J;_t++){let wt=at[_t];ge(wt[0]+lt,wt[1]+lt,wt[2]+lt)}}else{for(let dt=0;dt<J;dt++){let lt=at[dt];ge(lt[2],lt[1],lt[0])}for(let dt=0;dt<J;dt++){let lt=at[dt];ge(lt[0]+U*f,lt[1]+U*f,lt[2]+U*f)}}n.addGroup(et,s.length/3-et,0)}function Mt(){let et=s.length/3,dt=0;ct(N,dt),dt+=N.length;for(let lt=0,_t=R.length;lt<_t;lt++){let wt=R[lt];ct(wt,dt),dt+=wt.length}n.addGroup(et,s.length/3-et,1)}function ct(et,dt){let lt=et.length;for(;--lt>=0;){let _t=lt,wt=lt-1;wt<0&&(wt=et.length-1);for(let mt=0,pt=f+x*2;mt<pt;mt++){let Ct=U*mt,Ut=U*(mt+1),Wt=dt+_t+Ct,k=dt+wt+Ct,Ht=dt+wt+Ut,ie=dt+_t+Ut;Lt(Wt,k,Ht,ie)}}}function kt(et,dt,lt){l.push(et),l.push(dt),l.push(lt)}function ge(et,dt,lt){Gt(et),Gt(dt),Gt(lt);let _t=s.length/3,wt=u.generateTopUV(n,s,_t-3,_t-2,_t-1);Yt(wt[0]),Yt(wt[1]),Yt(wt[2])}function Lt(et,dt,lt,_t){Gt(et),Gt(dt),Gt(_t),Gt(dt),Gt(lt),Gt(_t);let wt=s.length/3,mt=u.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);Yt(mt[0]),Yt(mt[1]),Yt(mt[3]),Yt(mt[1]),Yt(mt[2]),Yt(mt[3])}function Gt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,t.options)}},ef={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new bt(r,a),new bt(o,l),new bt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],g=t[n*3+2],p=t[s*3],m=t[s*3+1],y=t[s*3+2],T=t[r*3],x=t[r*3+1],h=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new bt(a,1-l),new bt(c,1-g),new bt(p,1-y),new bt(T,1-h)]:[new bt(o,1-l),new bt(f,1-g),new bt(m,1-y),new bt(x,1-h)]}};function nf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tr=class i extends ka{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qe=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,g=t/o,p=e/l,m=[],y=[],T=[],x=[];for(let h=0;h<f;h++){let u=h*p-a;for(let _=0;_<c;_++){let v=_*g-r;y.push(v,-u,0),T.push(0,0,1),x.push(_/o),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let u=0;u<o;u++){let _=u+c*h,v=u+c*(h+1),S=u+1+c*(h+1),M=u+1+c*h;m.push(_,v,M),m.push(v,S,M)}this.setIndex(m),this.setAttribute("position",new ve(y,3)),this.setAttribute("normal",new ve(T,3)),this.setAttribute("uv",new ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ye=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],g=new W,p=new W,m=[],y=[],T=[],x=[];for(let h=0;h<=n;h++){let u=[],_=h/n,v=a+_*o,S=t*Math.cos(v),M=Math.sqrt(t*t-S*S),d=0;h===0&&a===0?d=.5/e:h===n&&l===Math.PI&&(d=-.5/e);for(let E=0;E<=e;E++){let P=E/e,b=s+P*r;g.x=-M*Math.cos(b),g.y=S,g.z=M*Math.sin(b),y.push(g.x,g.y,g.z),p.copy(g).normalize(),T.push(p.x,p.y,p.z),x.push(P+d,1-_),u.push(c++)}f.push(u)}for(let h=0;h<n;h++)for(let u=0;u<e;u++){let _=f[h][u+1],v=f[h][u],S=f[h+1][u],M=f[h+1][u+1];(h!==0||a>0)&&m.push(_,v,M),(h!==n-1||l<Math.PI)&&m.push(v,S,M)}this.setIndex(m),this.setAttribute("position",new ve(y,3)),this.setAttribute("normal",new ve(T,3)),this.setAttribute("uv",new ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qi=class i extends en{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],g=[],p=new W,m=new W,y=new W;for(let T=0;T<=n;T++){let x=a+T/n*o;for(let h=0;h<=s;h++){let u=h/s*r;m.x=(t+e*Math.cos(x))*Math.cos(u),m.y=(t+e*Math.cos(x))*Math.sin(u),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),p.x=t*Math.cos(u),p.y=t*Math.sin(u),y.subVectors(m,p).normalize(),f.push(y.x,y.y,y.z),g.push(h/s),g.push(T/n)}}for(let T=1;T<=n;T++)for(let x=1;x<=s;x++){let h=(s+1)*T+x-1,u=(s+1)*(T-1)+x-1,_=(s+1)*(T-1)+x,v=(s+1)*T+x;l.push(h,u,v),l.push(u,_,v)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var gu={clone:Qi,merge:rn},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ya=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Za=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,o=2*e-n;break;case Fl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:a=t,l=2*n-e;break;case Fl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),T=y*y,x=T*y,h=-p*x+2*p*T-p*y,u=(1+p)*x+(-1.5-2*p)*T+(-.5+p)*y+1,_=(-1-m)*x+(1.5+m)*T+.5*y,v=m*x-m*T;for(let S=0;S!==o;++S)r[S]=h*a[f+S]+u*a[c+S]+_*a[l+S]+v*a[g+S];return r}},Ka=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),g=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*f;return r}},Qa=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Si{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,g=this.outTangents;if(!f||!g){let y=(n-e)/(s-e),T=1-y;for(let x=0;x!==o;++x)r[x]=a[c+x]*T+a[l+x]*y;return r}let p=o*2,m=t-1;for(let y=0;y!==o;++y){let T=a[c+y],x=a[l+y],h=m*p+y*2,u=g[h],_=g[h+1],v=t*p+y*2,S=f[v],M=f[v+1],d=lf(n,e,u,S,s);r[y]=_u(d,T,_,M,x)}return r}};function _u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function of(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=of(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),va(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;va(this.settings)&&(vh(this.settings.inTangents,t),vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;va(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&od(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,p=g-n,m=g+n;for(let y=0;y!==n;++y){let T=e[g+y];if(T!==e[p+y]||T!==e[m+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Na;var bi=class extends Mn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ir;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="color";var eo=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="number";var no=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ir;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Mh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Mh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var so=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,g){return c.push(f,g),this},this.removeHandler=function(f){let g=c.indexOf(f);return g!==-1&&c.splice(g,2),this},this.getHandler=function(f){for(let g=0,p=c.length;g<p;g+=2){let m=c[g],y=c[g+1];if(m.global&&(m.lastIndex=0),m.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new so,Cs=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,ro=class extends Cs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=wa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let g=gs.get(a);g===void 0&&(g=[],gs.set(a,g)),g.push({onLoad:e,onError:s})}return a}let o=Ss("img");function l(){f(),e&&e(this);let g=gs.get(this)||[];for(let p=0;p<g.length;p++){let m=g[p];m.onLoad&&m.onLoad(this)}gs.delete(this),r.manager.itemEnd(t)}function c(g){f(),s&&s(g),wa.remove(`image:${t}`);let p=gs.get(this)||[];for(let m=0;m<p.length;m++){let y=p[m];y.onError&&y.onError(g)}gs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Rr=class extends Cs{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new ro(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Cr=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ll=new pe,Sh=new W,bh=new W,ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ms||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ya=new W,Ma=new je,Hn=new W,Ir=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ya,Ma,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ya,Ma,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new W,Eh=new bt,wh=new bt,on=class extends Ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,wh),e.subVectors(wh,Eh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(al*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pr=class extends Ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gl=class extends ao{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Gl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Dr=class extends Cr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var _s=-90,xs=1,wi=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(_s,xs,t,e);s.layers=this.layers,this.add(s);let r=new on(_s,xs,t,e);r.layers=this.layers,this.add(r);let a=new on(_s,xs,t,e);a.layers=this.layers,this.add(a);let o=new on(_s,xs,t,e);o.layers=this.layers,this.add(o);let l=new on(_s,xs,t,e);l.layers=this.layers,this.add(l);let c=new on(_s,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},oo=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",cf=new RegExp("["+yc+"]","g"),Mc="[^"+yc+"]",hf="[^"+yc.replace("\\.","")+"]",uf=/((?:WC+[\/:])*)/.source.replace("WC",Mc),df=/(WCOD+)?/.source.replace("WCOD",hf),ff=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),mf=new RegExp("^"+uf+df+ff+pf+"$"),gf=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],Vl=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(t){let e=mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(e.objectIndex)||Sa.includes(s)||Sa.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Vl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var Th=new pe,Nr=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return Hl(t,this,n,e),n.sort(Ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hl(t[s],this,n,e);return n.sort(Ah),n}};function Ah(i,t){return i.distance-t.distance}function Hl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Hl(r[a],t,e,!0)}}var Wl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Sc(i,t,e,n){let s=_f(n);switch(e){case hc:return i*t;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Ci:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case uc:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Br:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case _o:case vo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case So:case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Gr:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Go:case Vo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _f(i){switch(i){case hn:case ac:return{byteLength:1,components:1};case Ls:case oc:case bn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Fn:case co:case Sn:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vf(i){let t=new WeakMap;function e(l,c){let f=l.array,g=l.usage,p=f.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,f,g),l.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,f){let g=c.array,p=c.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,g);else{p.sort(s);let m=0;for(let y=1;y<p.length;y++){let T=p[m],x=p[y];x.start<=T.start+T.count+1?T.count=Math.max(T.count,x.start+x.count-T.start):(++m,p[m]=x)}p.length=m+1;for(let y=0,T=p.length;y<T;y++){let x=p[y];i.bufferSubData(f,x.start*g.BYTES_PER_ELEMENT,g,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rf=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Df=`#ifdef USE_IRIDESCENCE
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
#endif`,Nf=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,up=`#ifdef USE_ANISOTROPY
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,_p=`uniform sampler2D dfgLUT;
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
}`,xp=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:yf,alphahash_pars_fragment:Mf,alphamap_fragment:Sf,alphamap_pars_fragment:bf,alphatest_fragment:Ef,alphatest_pars_fragment:wf,aomap_fragment:Tf,aomap_pars_fragment:Af,batching_pars_vertex:Rf,batching_vertex:Cf,begin_vertex:If,beginnormal_vertex:Pf,bsdfs:Lf,iridescence_fragment:Df,bumpmap_pars_fragment:Nf,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Ff,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:Of,color_fragment:zf,color_pars_fragment:kf,color_pars_vertex:Gf,color_vertex:Vf,common:Hf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Xf,displacementmap_vertex:qf,emissivemap_fragment:Yf,emissivemap_pars_fragment:Zf,colorspace_fragment:Jf,colorspace_pars_fragment:$f,envmap_fragment:Kf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:jf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:_p,lights_fragment_begin:xp,lights_fragment_maps:vp,lights_fragment_end:yp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Ep,logdepthbuf_vertex:wp,map_fragment:Tp,map_pars_fragment:Ap,map_particle_fragment:Rp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Up,morphtarget_vertex:Fp,normal_fragment_begin:Bp,normal_fragment_maps:Op,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Gp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:$p,dithering_fragment:Kp,dithering_pars_fragment:Qp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:xm,background_vert:vm,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:bm,cube_frag:Em,depth_vert:wm,depth_frag:Tm,distance_vert:Am,distance_frag:Rm,equirect_vert:Cm,equirect_frag:Im,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Nm,meshlambert_vert:Um,meshlambert_frag:Fm,meshmatcap_vert:Bm,meshmatcap_frag:Om,meshnormal_vert:zm,meshnormal_frag:km,meshphong_vert:Gm,meshphong_frag:Vm,meshphysical_vert:Hm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:Zm,shadow_vert:Jm,shadow_frag:$m,sprite_vert:Km,sprite_frag:Qm},ji=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Zi});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===$i&&(e.minFilter=Xe),new wi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ko=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wi(1,10,null),this._boxMesh=new Fe(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ui||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qo(i,t,e){return new ji(i,{minFilter:$i,generateMipmaps:t,type:bn,colorSpace:sr,depthBuffer:e})}function Fs(i,t,e){return new Kn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:ln,blending:Zi,depthTest:!1,depthWrite:!1})}function vu(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yu(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jm=256,Mu=256,t0=512,wc=class{constructor(t){this._cubeMapGenerator=new Ko(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zo(6/r),16),jm),o=Math.min(2*a,Mu),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Qo(a,!1,!1),n.texture.minFilter=Xe);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=e0());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(g.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ui||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zo(s),Mu),t0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function e0(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ei={basic:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:rn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:rn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:rn([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:rn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:rn([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:rn([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:rn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:rn([Dt.lights,Dt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ei.physical={uniforms:rn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Jo={r:0,b:0,g:0},n0=new pe,Gu=new jt;Gu.set(-1,0,0,0,1,0,0,0,1);function i0(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,c,f=null,g=0,p=null,m=new WeakMap,y=null;function T(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let d=M.mapping;(d===ui||d===Ai||d===Ri||d===Fr)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(S):M=t.get(M)}return M}function x(S){let M=S.background,d=m.get(S);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(S,d));let E=S.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;y===null&&(y=new wc(i)),d.renderTarget=y.fromTexture(M,E,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=E}return d.renderTarget.texture}function h(S){let M=!1,d=T(S);d===null?_(a,o):d&&d.isColor&&(_(d,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(S,M){let d=T(M);d&&d.isCubeTexture?(c===void 0&&(c=new Fe(new nn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Qi(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gu),c.material.toneMapped=fe.getTransfer(d.colorSpace)!==Me,(f!==d||g!==d.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,g=d.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Fe(new qe(2,2),new Kn({name:"BackgroundMaterial",uniforms:Qi(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(d.colorSpace)!==Me,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||g!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,g=d.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(Jo,vc(i)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:h,addToRenderList:u,dispose:v}}function s0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(R,A,L,I,N){let F=!1,U=g(R,I,L,A);r!==U&&(r=U,c(r.object)),F=m(R,I,L,N),F&&y(R,I,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,v(R,A,L,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function f(R){return i.deleteVertexArray(R)}function g(R,A,L,I){let N=I.wireframe===!0,F=n[A.id];F===void 0&&(F={},n[A.id]=F);let U=R.isInstancedMesh===!0?R.id:0,G=F[U];G===void 0&&(G={},F[U]=G);let z=G[L.id];z===void 0&&(z={},G[L.id]=z);let X=z[N];return X===void 0&&(X=p(l()),z[N]=X),X}function p(R){let A=[],L=[],I=[];for(let N=0;N<e;N++)A[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:I,object:R,attributes:{},index:null}}function m(R,A,L,I){let N=r.attributes,F=A.attributes,U=0,G=L.getAttributes();for(let z in G)if(G[z].location>=0){let j=N[z],$=F[z];if($===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),j===void 0||j.attribute!==$||$&&j.data!==$.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function y(R,A,L,I){let N={},F=A.attributes,U=0,G=L.getAttributes();for(let z in G)if(G[z].location>=0){let j=F[z];j===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(j=R.instanceColor));let $={};$.attribute=j,j&&j.data&&($.data=j.data),N[z]=$,U++}r.attributes=N,r.attributesNum=U,r.index=I}function T(){let R=r.newAttributes;for(let A=0,L=R.length;A<L;A++)R[A]=0}function x(R){h(R,0)}function h(R,A){let L=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;L[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),N[R]!==A&&(i.vertexAttribDivisor(R,A),N[R]=A)}function u(){let R=r.newAttributes,A=r.enabledAttributes;for(let L=0,I=A.length;L<I;L++)A[L]!==R[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function _(R,A,L,I,N,F,U){U===!0?i.vertexAttribIPointer(R,A,L,N,F):i.vertexAttribPointer(R,A,L,I,N,F)}function v(R,A,L,I){T();let N=I.attributes,F=L.getAttributes(),U=A.defaultAttributeValues;for(let G in F){let z=F[G];if(z.location>=0){let X=N[G];if(X===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let j=X.normalized,$=X.itemSize,at=t.get(X);if(at===void 0)continue;let J=at.buffer,K=at.type,Q=at.bytesPerElement,Mt=K===i.INT||K===i.UNSIGNED_INT||X.gpuType===co;if(X.isInterleavedBufferAttribute){let ct=X.data,kt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ge=X.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Lt=0;Lt<z.locationSize;Lt++)h(z.location+Lt,ct.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)x(z.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Lt=0;Lt<z.locationSize;Lt++)_(z.location+Lt,$/z.locationSize,K,j,kt*Q,(ge+$/z.locationSize*Lt)*Q,Mt)}else{if(X.isInstancedBufferAttribute){for(let ct=0;ct<z.locationSize;ct++)h(z.location+ct,X.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ct=0;ct<z.locationSize;ct++)x(z.location+ct);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ct=0;ct<z.locationSize;ct++)_(z.location+ct,$/z.locationSize,K,j,$*Q,$/z.locationSize*ct*Q,Mt)}}else if(U!==void 0){let j=U[G];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(z.location,j);break;case 3:i.vertexAttrib3fv(z.location,j);break;case 4:i.vertexAttrib4fv(z.location,j);break;default:i.vertexAttrib1fv(z.location,j)}}}}u()}function S(){P();for(let R in n){let A=n[R];for(let L in A){let I=A[L];for(let N in I){let F=I[N];for(let U in F)f(F[U].object),delete F[U];delete I[N]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let A=n[R.id];for(let L in A){let I=A[L];for(let N in I){let F=I[N];for(let U in F)f(F[U].object),delete F[U];delete I[N]}}delete n[R.id]}function d(R){for(let A in n){let L=n[A];for(let I in L){let N=L[I];if(N[R.id]===void 0)continue;let F=N[R.id];for(let U in F)f(F[U].object),delete F[U];delete N[R.id]}}}function E(R){for(let A in n){let L=n[A],I=R.isInstancedMesh===!0?R.id:0,N=L[I];if(N!==void 0){for(let F in N){let U=N[F];for(let G in U)f(U[G].object),delete U[G];delete N[F]}delete L[I],Object.keys(L).length===0&&delete n[A]}}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:x,disableUnusedAttributes:u}}function r0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let p=0;for(let m=0;m<f;m++)p+=c[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Bn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let E=d===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==hn&&d!==Sn&&!E&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:u,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:M}}function o0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let m=g.length!==0||p||n!==0||s;return s=p,n=g.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){e=f(g,p,0)},this.setState=function(g,p,m){let y=g.clippingPlanes,T=g.clipIntersection,x=g.clipShadows,h=i.get(g);if(!s||y===null||y.length===0||r&&!x)r?f(null):c();else{let u=r?0:n,_=u*4,v=h.clippingState||null;l.value=v,v=f(y,p,_,m);for(let S=0;S!==_;++S)v[S]=e[S];h.clippingState=v,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=u}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,p,m,y){let T=g!==null?g.length:0,x=null;if(T!==0){if(x=l.value,y!==!0||x===null){let h=m+T*4,u=p.matrixWorldInverse;o.getNormalMatrix(u),(x===null||x.length<h)&&(x=new Float32Array(h));for(let _=0,v=m;_!==T;++_,v+=4)a.copy(g[_]).applyMatrix4(u,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,x}}var Su=256,l0=3,c0=20,Vu=256,Hu=16,h0=3,u0=new W,d0=new re,Us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=u0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(d0));let x=new wi(n,s,f);return x.position.copy(o),x.update(l,t),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,Zo(t))}_fromTexture(t,e){t.mapping===ui||t.mapping===Ai?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qo(t,!1,!1),n=Math.log2(t)-l0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f0(),this._integrationMaterial=p0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-h0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function f0(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function p0(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function m0(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c0}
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
	`)}function g0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Ri||m===Fr)if(t.has(p)){let y=t.get(p).texture;return o(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let T=new ji(y.height);return T.fromEquirectangularTexture(i,p),t.set(p,T),p.addEventListener("dispose",c),o(T.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,y=m===Ri||m===Fr,T=m===ui||m===Ai;if(y||T){let x=e.get(p),h=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new Us(i)),x=y?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let u=p.image;return y&&u&&u.height>0||T&&u&&l(u)?(n===null&&(n=new Us(i)),x=y?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",f),x.texture):null}}}return p}function o(p,m){return m===Ri?p.mapping=ui:m===Fr&&(p.mapping=Ai),p}function l(p){let m=0,y=6;for(let T=0;T<y;T++)p[T]!==void 0&&m++;return m===y}function c(p){let m=p.target;m.removeEventListener("dispose",c);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function f(p){let m=p.target;m.removeEventListener("dispose",f);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function _0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function x0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let x in T)t.update(T[x],i.ARRAY_BUFFER)}function g(y){let T=y.index,x=y.attributes.position,h=0;if(x===void 0)return;let u=T!==null?T.count:x.count-1,_=x.count>=65535?hr:cr,v=new _(Math.ceil(u/3)*6,1),S=v.array;if(T!==null){let d=T.array;h=T.version;for(let E=0,P=0;E<u;E+=3){let b=d[E+0],R=d[E+1],A=d[E+2];S[P++]=b,S[P++]=R,S[P++]=R,S[P++]=A,S[P++]=A,S[P++]=b}}else{h=x.version;for(let d=0,E=0;d<u;d+=3){let P=d+0,b=d+1,R=d+2;S[E++]=P,S[E++]=b,S[E++]=b,S[E++]=R,S[E++]=R,S[E++]=P}}v.version=h;let M=r.get(y);M&&t.remove(M),r.set(y,v)}function p(y){let T=r.get(y);if(T){let x=y.index;x!==null&&T.version<x.version&&g(y)}else g(y);return r.get(y)}function m(){for(let y in s){let T=s[y].deref();T!==void 0&&l(T)}}return{get:c,update:f,getWireframeAttribute:p,dispose:m}}function v0(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,p){i.drawElements(n,p,r,g*a),e.update(p,n,1)}function c(g,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,g*a,m),e.update(p,n,m))}function f(g,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,g,0,m);let T=0;for(let x=0;x<m;x++)T+=p[x];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function y0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M0(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=f!==void 0?f.length:0,p=n.get(o);if(p===void 0||p.count!==g){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],_=0;m===!0&&(_=1),y===!0&&(_=2),T===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*S*4*g),d=new ar(M,v,S,g);d.type=Sn,d.needsUpdate=!0;let E=_*4;for(let b=0;b<g;b++){let R=x[b],A=h[b],L=u[b],I=v*S*4*b;for(let N=0;N<R.count;N++){let F=N*E;m===!0&&(s.fromBufferAttribute(R,N),M[I+F+0]=s.x,M[I+F+1]=s.y,M[I+F+2]=s.z,M[I+F+3]=0),y===!0&&(s.fromBufferAttribute(A,N),M[I+F+4]=s.x,M[I+F+5]=s.y,M[I+F+6]=s.z,M[I+F+7]=0),T===!0&&(s.fromBufferAttribute(L,N),M[I+F+8]=s.x,M[I+F+9]=s.y,M[I+F+10]=s.z,M[I+F+11]=L.itemSize===4?s.w:1)}}p={count:g,texture:d,size:new bt(v,S)},n.set(o,p),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let T=0;T<c.length;T++)m+=c[T];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function S0(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,g=c.geometry,p=t.get(c,g);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return p}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var b0={[Ql]:"LINEAR_TONE_MAPPING",[jl]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[ec]:"ACES_FILMIC_TONE_MAPPING",[Ur]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[nc]:"CUSTOM_TONE_MAPPING"};function E0(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new en;f.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ve([0,2,0,0,2,0],2));let g=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Fe(f,g),m=new Pr(-1,1,1,-1,0,1),y=null,T=null,x=!1,h,u=null,_=[],v=!1,S=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),l!==null&&l.setSize(M,d);for(let E=0;E<_.length;E++){let P=_[E];P.setSize&&P.setSize(M,d)}},this.setEffects=function(M){_=M,v=_.length>0&&_[0].isRenderPass===!0;let d=a.width,E=a.height;_.length>0&&o===null&&(o=new _n(d,E,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(d,E,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(b=>b.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new hi(d,E),r===!0&&(c.format=jn,c.type=Ki)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let b=0;b<_.length;b++){let R=_[b];R.setSize&&R.setSize(d,E),P&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,d){if(x||M.toneMapping===Qn&&_.length===0)return!1;if(u=d,d!==null){let E=d.width,P=d.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return v===!1&&M.setRenderTarget(a),h=M.toneMapping,M.toneMapping=Qn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=h,x=!0;let d=performance.now(),E=(d-S)/1e3;S=d;let P=a,b=o;for(let R=0;R<_.length;R++){let A=_[R];A.enabled!==!1&&(A.render(M,b,P,E),A.needsSwap!==!1&&(P=b,b=b===o?l:o))}if(y!==M.outputColorSpace||T!==M.toneMapping){y=M.outputColorSpace,T=M.toneMapping,g.defines={},fe.getTransfer(y)===Me&&(g.defines.SRGB_TRANSFER="");let R=b0[T];R&&(g.defines[R]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(u),M.render(p,m),u=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),g.dispose()}}var Wu=new tn,Xu=new hi(1,1),qu=new gr(1),Yu=new ar,Zu=new Oa,Ju=new mr,bu=[],Eu=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Ve(e,n)}}function I0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ve(e,n)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Ve(e,n)}}function L0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function F0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function el(i){return i.version===0&&(i.compareFunction=pc,i.needsUpdate=!0),i}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(Xu):r=Wu,e.setTexture2D(t||r,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(qu):r=Ju,e.setTextureCube(t||r,s)}function H0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function W0(i){switch(i){case 5126:return w0;case 35664:return T0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return I0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return U0;case 5125:return F0;case 36294:return B0;case 36295:return O0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return H0}}function X0(i,t){i.uniform1fv(this.addr,t)}function q0(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Y0(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Z0(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function J0(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $0(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K0(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q0(i,t){i.uniform1iv(this.addr,t)}function j0(i,t){i.uniform2iv(this.addr,t)}function tg(i,t){i.uniform3iv(this.addr,t)}function eg(i,t){i.uniform4iv(this.addr,t)}function ng(i,t){i.uniform1uiv(this.addr,t)}function ig(i,t){i.uniform2uiv(this.addr,t)}function sg(i,t){i.uniform3uiv(this.addr,t)}function rg(i,t){i.uniform4uiv(this.addr,t)}function ag(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=el(Xu):a=Wu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function lg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=el(qu):a=Ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function cg(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function hg(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return J0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W0(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function ug(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ru(e,c===void 0?new Tc(o,i,t):new Ac(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Rc(o),Ru(e,g)),e=g}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ug(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Iu=new jt;function mg(i){fe._getMatrix(Iu,fe.workingColorSpace,i);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case rr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(t),o)}else return r}function gg(i,t){let e=mg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _g={[Ql]:"Linear",[jl]:"Reinhard",[tc]:"Cineon",[ec]:"ACESFilmic",[Ur]:"AgX",[ic]:"Neutral",[nc]:"Custom"};function xg(i,t){let e=_g[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new W;function vg(){fe.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function Mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(bg,Eg)}function Eg(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cc(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(wg,Tg)}function Tg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ag={[Yi]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Rg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[Ai]:"ENVMAP_MODE_REFRACTION"};function Ig(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pg={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[Jh]:"ENVMAP_BLENDING_MIX",[$h]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[i.combine]||"ENVMAP_BLENDING_NONE"}function Dg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Rg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ig(e),g=Lg(e),p=yg(e),m=Mg(r),y=s.createProgram(),T,x,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Wr).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Wr).join(`
`),x.length>0&&(x+=`
`)):(T=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),x=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?le.tonemapping_pars_fragment:"",e.toneMapping!==Qn?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Cc(a),a=Lu(a,e),a=Du(a,e),o=Cc(o),o=Lu(o,e),o=Du(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let u=h+T+a,_=h+x+o,v=Cu(s,s.VERTEX_SHADER,u),S=Cu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,v),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(y)||"",A=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(S)||"",I=R.trim(),N=A.trim(),F=L.trim(),U=!0,G=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,v,S);else{let z=Pu(s,v,"vertex"),X=Pu(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+z+`
`+X)}else I!==""?Qt("WebGLProgram: Program Info Log:",I):(N===""||F==="")&&(G=!1);G&&(b.diagnostics={runnable:U,programLog:I,vertexShader:{log:N,prefix:T},fragmentShader:{log:F,prefix:x}})}s.deleteShader(v),s.deleteShader(S),d=new Ns(s,y),E=Sg(s,y)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(y,dg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=S,this}var Ng=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=Ng++,this.code=t,this.usedTimes=0}};function Ug(i){return i===Ci||i===Gr||i===Vr}function Fg(i,t,e,n,s,r){let a=new ws,o=new Ic,l=new Set,c=[],f=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function y(d,E,P,b,R,A){let L=b.fog,I=R.geometry,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||N,F),G=p[d.type],z=n.precision;d.precision!==null&&(z=n.getMaxPrecision(d.precision),z!==d.precision&&Qt("WebGLProgram.getParameters:",d.precision,"not supported, using",z,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=X!==void 0?X.length:0,$=0;I.morphAttributes.position!==void 0&&($=1),I.morphAttributes.normal!==void 0&&($=2),I.morphAttributes.color!==void 0&&($=3);let at,J,K,Q;if(G){let Pt=ei[G];at=Pt.vertexShader,J=Pt.fragmentShader}else{at=d.vertexShader,J=d.fragmentShader;let Pt=o.getVertexShaderStage(d),te=o.getFragmentShaderStage(d);o.update(d,Pt,te),K=Pt.id,Q=te.id}let Mt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),kt=R.isInstancedMesh===!0,ge=R.isBatchedMesh===!0,Lt=!!d.map,Gt=!!d.matcap,Yt=!!U,et=Yt&&U.isPMREMTexture===!0,dt=!!d.aoMap,lt=!!d.lightMap,_t=!!d.bumpMap&&d.wireframe===!1,wt=!!d.normalMap,mt=!!d.displacementMap,pt=!!d.emissiveMap,Ct=!!d.metalnessMap,Ut=!!d.roughnessMap,Wt=d.anisotropy>0,k=d.clearcoat>0,Ht=d.diffuseRoughness>0,ie=d.dispersion>0,xe=d.retroreflectivity>0,yt=d.iridescence>0,Ae=d.sheen>0,qt=d.transmission>0,$t=Wt&&!!d.anisotropyMap,D=k&&!!d.clearcoatMap,C=k&&!!d.clearcoatNormalMap,Z=k&&!!d.clearcoatRoughnessMap,ht=Ht&&!!d.diffuseRoughnessMap,ot=yt&&!!d.iridescenceMap,St=yt&&!!d.iridescenceThicknessMap,Tt=Ae&&!!d.sheenColorMap,nt=Ae&&!!d.sheenRoughnessMap,rt=!!d.specularMap,Et=!!d.specularColorMap,Ot=!!d.specularIntensityMap,V=qt&&!!d.transmissionMap,it=qt&&!!d.thicknessMap,ft=!!d.gradientMap,xt=!!d.alphaMap,At=d.alphaTest>0,It=!!d.alphaHash,Zt=!!d.extensions,ut=Qn;d.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ee=et?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Vt={shaderID:G,shaderType:d.type,shaderName:d.name,vertexShader:at,fragmentShader:J,defines:d.defines,customVertexShaderID:K,customFragmentShaderID:Q,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:z,batching:ge,batchingColor:ge&&R._colorsTexture!==null,instancing:kt,instancingColor:kt&&R.instanceColor!==null,instancingMorph:kt&&R.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Lt,matcap:Gt,envMap:Yt,envMapMode:Yt&&U.mapping,envMapPMREM:et,envMapMaxLod:et?ee.length-1:null,envMapSize:et?ee[0].width:null,aoMap:dt,lightMap:lt,bumpMap:_t,normalMap:wt,displacementMap:mt,emissiveMap:pt,normalMapObjectSpace:wt&&d.normalMapType===jh,normalMapTangentSpace:wt&&d.normalMapType===Yo,packedNormalMap:wt&&d.normalMapType===Yo&&Ug(d.normalMap.format),metalnessMap:Ct,roughnessMap:Ut,anisotropy:Wt,anisotropyMap:$t,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:C,clearcoatRoughnessMap:Z,diffuseRoughness:Ht,diffuseRoughnessMap:ht,dispersion:ie,retroreflection:xe,iridescence:yt,iridescenceMap:ot,iridescenceThicknessMap:St,sheen:Ae,sheenColorMap:Tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:Et,specularIntensityMap:Ot,transmission:qt,transmissionMap:V,thicknessMap:it,gradientMap:ft,opaque:d.transparent===!1&&d.blending===Ps&&d.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:It,combine:d.combine,mapUv:Lt&&m(d.map.channel),aoMapUv:dt&&m(d.aoMap.channel),lightMapUv:lt&&m(d.lightMap.channel),bumpMapUv:_t&&m(d.bumpMap.channel),normalMapUv:wt&&m(d.normalMap.channel),displacementMapUv:mt&&m(d.displacementMap.channel),emissiveMapUv:pt&&m(d.emissiveMap.channel),metalnessMapUv:Ct&&m(d.metalnessMap.channel),roughnessMapUv:Ut&&m(d.roughnessMap.channel),anisotropyMapUv:$t&&m(d.anisotropyMap.channel),clearcoatMapUv:D&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:St&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:nt&&m(d.sheenRoughnessMap.channel),specularMapUv:rt&&m(d.specularMap.channel),specularColorMapUv:Et&&m(d.specularColorMap.channel),specularIntensityMapUv:Ot&&m(d.specularIntensityMap.channel),transmissionMapUv:V&&m(d.transmissionMap.channel),thicknessMapUv:it&&m(d.thicknessMap.channel),alphaMapUv:xt&&m(d.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||Wt),vertexNormals:!!I.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Lt||xt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||I.attributes.normal===void 0&&wt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ct,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:$,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Lt&&d.map.isVideoTexture===!0&&fe.getTransfer(d.map.colorSpace)===Me,decodeVideoTextureEmissive:pt&&d.emissiveMap.isVideoTexture===!0&&fe.getTransfer(d.emissiveMap.colorSpace)===Me,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===An,flipSided:d.side===ln,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Zt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&d.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function T(d){let E=[];if(d.shaderID?E.push(d.shaderID):(E.push(d.customVertexShaderID),E.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)E.push(P),E.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(x(E,d),h(E,d)),E.push(d.customProgramCacheKey),E.join()}function x(d,E){d.push(E.precision),d.push(E.outputColorSpace),d.push(E.envMapMode),d.push(E.envMapPMREM),d.push(E.envMapMaxLod),d.push(E.envMapSize),d.push(E.mapUv),d.push(E.alphaMapUv),d.push(E.lightMapUv),d.push(E.aoMapUv),d.push(E.bumpMapUv),d.push(E.normalMapUv),d.push(E.displacementMapUv),d.push(E.emissiveMapUv),d.push(E.metalnessMapUv),d.push(E.roughnessMapUv),d.push(E.anisotropyMapUv),d.push(E.clearcoatMapUv),d.push(E.clearcoatNormalMapUv),d.push(E.clearcoatRoughnessMapUv),d.push(E.diffuseRoughnessMapUv),d.push(E.iridescenceMapUv),d.push(E.iridescenceThicknessMapUv),d.push(E.sheenColorMapUv),d.push(E.sheenRoughnessMapUv),d.push(E.specularMapUv),d.push(E.specularColorMapUv),d.push(E.specularIntensityMapUv),d.push(E.transmissionMapUv),d.push(E.thicknessMapUv),d.push(E.combine),d.push(E.fogExp2),d.push(E.sizeAttenuation),d.push(E.morphTargetsCount),d.push(E.numSunLights),d.push(E.numDirLights),d.push(E.numPointLights),d.push(E.numSpotLights),d.push(E.numSpotLightMaps),d.push(E.numHemiLights),d.push(E.numRectAreaLights),d.push(E.numSunLightShadows),d.push(E.numDirLightShadows),d.push(E.numPointLightShadows),d.push(E.numSpotLightShadows),d.push(E.numSpotLightShadowsWithMaps),d.push(E.numLightProbeGrids),d.push(E.shadowMapType),d.push(E.toneMapping),d.push(E.numClippingPlanes),d.push(E.numClipIntersection),d.push(E.depthPacking)}function h(d,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function u(d){let E=p[d.type],P;if(E){let b=ei[E];P=gu.clone(b.uniforms)}else P=d.uniforms;return P}function _(d,E){let P=f.get(E);return P!==void 0?++P.usedTimes:(P=new Dg(i,E,d,s),c.push(P),f.set(E,P)),P}function v(d){if(--d.usedTimes===0){let E=c.indexOf(d);c[E]=c[c.length-1],c.pop(),f.delete(d.cacheKey),d.destroy()}}function S(d){o.remove(d)}function M(){o.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:u,acquireProgram:_,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:M}}function Bg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,y,T,x,h){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:m,material:y,materialVariant:a(p),groupOrder:T,renderOrder:p.renderOrder,z:x,group:h},i[t]=u):(u.id=p.id,u.object=p,u.geometry=m,u.material=y,u.materialVariant=a(p),u.groupOrder=T,u.renderOrder=p.renderOrder,u.z=x,u.group=h),t++,u}function l(p,m,y,T,x,h,u){u.reversedDepth===!0&&(x=-x);let _=o(p,m,y,T,x,h);y.transmission>0?n.push(_):y.transparent===!0?s.push(_):e.push(_)}function c(p,m,y,T,x,h){let u=o(p,m,y,T,x,h);y.transmission>0?n.unshift(u):y.transparent===!0?s.unshift(u):e.unshift(u)}function f(p,m){e.length>1&&e.sort(p||Og),n.length>1&&n.sort(m||Fu),s.length>1&&s.sort(m||Fu)}function g(){for(let p=t,m=i.length;p<m;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:f}}function zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new re};break;case"SpotLight":e={position:new W,direction:new W,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Vg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wg(i){let t=new kg,e=Gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new pe,a=new pe;function o(c){let f=0,g=0,p=0,m=0,y=0,T=0,x=0,h=0,u=0,_=0,v=0,S=0,M=0,d=0,E=0,P=0;c.sort(Hg);for(let R=0,A=c.length;R<A;R++){let L=c[R],I=L.color,N=L.intensity,F=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ci?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=I.r*N,g+=I.g*N,p+=I.b*N;else if(L.isSunLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,X=e.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[y]=X,n.sunShadowMap[y]=U;let j=z.getViewportCount();for(let $=0;$<j;$++)n.sunShadowMatrix[T+$]=z.getMatrix($),n.sunShadowCascade[T+$]=z._cascadeData[$];T+=j,y++}n.sun[m]=G,m++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,X=e.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=U,n.directionalShadowMatrix[x]=L.shadow.matrix,S++}n.directional[x]=G,x++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(I).multiplyScalar(N),G.distance=F,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[u]=G;let z=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,z.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[u]=z.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[u]=X,n.spotShadowMap[u]=U,d++}u++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(I).multiplyScalar(N),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=G,_++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let z=L.shadow,X=e.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[h]=X,n.pointShadowMap[h]=U,n.pointShadowMatrix[h]=L.shadow.matrix,M++}n.point[h]=G,h++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(N),G.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[v]=G,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=p;let b=n.hash;(b.sunLength!==m||b.directionalLength!==x||b.pointLength!==h||b.spotLength!==u||b.rectAreaLength!==_||b.hemiLength!==v||b.numSunShadows!==y||b.numDirectionalShadows!==S||b.numPointShadows!==M||b.numSpotShadows!==d||b.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=x,n.spot.length=u,n.rectArea.length=_,n.point.length=h,n.hemi.length=v,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,b.sunLength=m,b.directionalLength=x,b.pointLength=h,b.spotLength=u,b.rectAreaLength=_,b.hemiLength=v,b.numSunShadows=y,b.numDirectionalShadows=S,b.numPointShadows=M,b.numSpotShadows=d,b.numSpotMaps=E,n.version=Vg++)}function l(c,f){let g=0,p=0,m=0,y=0,T=0,x=0,h=f.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let v=c[u];if(v.isSunLight){let S=n.sun[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(h),g++}else if(v.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(h),p++}else if(v.isSpotLight){let S=n.spot[y];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(h),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(h),y++}else if(v.isRectAreaLight){let S=n.rectArea[T];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(h),a.identity(),r.copy(v.matrixWorld),r.premultiply(h),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),T++}else if(v.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(h),m++}else if(v.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let t=new Wg(i),e=[],n=[],s=[];function r(g){f.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function c(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ou(i),t.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`,Zg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Jg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],zu=new pe,Hr=new W,Ec=new W;function $g(i,t,e){let n=new yi,s=new bt,r=new bt,a=new Te,o=new Za,l=new Ja,c={},f=e.maxTextureSize,g={[Ti]:ln,[ln]:Ti,[An]:An},p=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new en;y.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Fe(y,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let h=this.type;this.render=function(M,d,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Ih&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yi);let P=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Zi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let L=h!==this.type;L&&d.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=M.length;I<N;I++){let F=M[I],U=F.shadow;if(U===void 0){Qt("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Is){if(F.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new _n(s.x,s.y,{format:Ci,type:bn,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new hi(s.x,s.y,Sn),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Yn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De}else F.isPointLight?(U.map=new ji(s.x),U.map.depthTexture=new gr(s.x,Fn)):(U.map=new _n(s.x,s.y),U.map.depthTexture=new hi(s.x,s.y,Fn)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Yn,this.type===Yi?(U.map.depthTexture.compareFunction=z?fc:dc,U.map.depthTexture.minFilter=Xe,U.map.depthTexture.magFilter=Xe):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let X=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,E);let j=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let $=0;$<X;$++){let at=U.getCamera($);if(F.isPointLight){let J=U.camera,K=U.matrix,Q=F.distance||J.far;Q!==J.far&&(J.far=Q,J.updateProjectionMatrix()),Hr.setFromMatrixPosition(F.matrixWorld),J.position.copy(Hr),Ec.copy(J.position),Ec.add(Zg[$]),J.up.copy(Jg[$]),J.lookAt(Ec),J.updateMatrixWorld(),K.makeTranslation(-Hr.x,-Hr.y,-Hr.z),zu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(zu,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,$),i.clear();else{$===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport($);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),A.viewport(a)}n=U.getFrustum($),v(d,E,at,F,j,this.type)}U.isPointLightShadow!==!0&&this.type===Is&&u(U,E),U.needsUpdate=!1}h=this.type,x.needsUpdate=!1,i.setRenderTarget(P,b,R)};function u(M,d){let E=t.update(T);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new _n(s.x,s.y,{format:Ci,type:bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,E,p,T,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,E,m,T,null)}function _(M,d,E,P){let b=null,R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)b=R;else if(b=E.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let A=b.uuid,L=d.uuid,I=c[A];I===void 0&&(I={},c[A]=I);let N=I[L];N===void 0&&(N=b.clone(),I[L]=N,d.addEventListener("dispose",S)),b=N}if(b.visible=d.visible,b.wireframe=d.wireframe,P===Is?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:g[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let A=i.properties.get(b);A.light=E}return b}function v(M,d,E,P,b,R){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Is)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=t.update(M),N=M.material;if(Array.isArray(N)){let F=I.groups;for(let U=0,G=F.length;U<G;U++){let z=F[U],X=N[z.materialIndex];if(X&&X.visible){let j=_(M,X,P,R);M.onBeforeShadow(i,M,d,E,I,j,z),i.renderBufferDirect(E,null,I,j,M,z),M.onAfterShadow(i,M,d,E,I,j,z)}}}else if(N.visible){let F=_(M,N,P,R);M.onBeforeShadow(i,M,d,E,I,F,null),i.renderBufferDirect(E,null,I,F,M,null),M.onAfterShadow(i,M,d,E,I,F,null)}}let L=M.children;for(let I=0,N=L.length;I<N;I++)v(L[I],d,E,P,b,R)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let P=c[E],b=M.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function Kg(i,t){function e(){let V=!1,it=new Te,ft=null,xt=new Te(0,0,0,0);return{setMask:function(At){ft!==At&&!V&&(i.colorMask(At,At,At,At),ft=At)},setLocked:function(At){V=At},setClear:function(At,It,Zt,ut,ee){ee===!0&&(At*=ut,It*=ut,Zt*=ut),it.set(At,It,Zt,ut),xt.equals(it)===!1&&(i.clearColor(At,It,Zt,ut),xt.copy(it))},reset:function(){V=!1,ft=null,xt.set(-1,0,0,0)}}}function n(){let V=!1,it=!1,ft=null,xt=null,At=null;return{setReversed:function(It){if(it!==It){let Zt=t.get("EXT_clip_control");It?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),it=It;let ut=At;At=null,this.setClear(ut)}},getReversed:function(){return it},setTest:function(It){It?ct(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(It){ft!==It&&!V&&(i.depthMask(It),ft=It)},setFunc:function(It){if(it&&(It=hu[It]),xt!==It){switch(It){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=It}},setLocked:function(It){V=It},setClear:function(It){At!==It&&(At=It,it&&(It=1-It),i.clearDepth(It))},reset:function(){V=!1,ft=null,xt=null,At=null,it=!1}}}function s(){let V=!1,it=null,ft=null,xt=null,At=null,It=null,Zt=null,ut=null,ee=null;return{setTest:function(Vt){V||(Vt?ct(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Vt){it!==Vt&&!V&&(i.stencilMask(Vt),it=Vt)},setFunc:function(Vt,Pt,te){(ft!==Vt||xt!==Pt||At!==te)&&(i.stencilFunc(Vt,Pt,te),ft=Vt,xt=Pt,At=te)},setOp:function(Vt,Pt,te){(It!==Vt||Zt!==Pt||ut!==te)&&(i.stencilOp(Vt,Pt,te),It=Vt,Zt=Pt,ut=te)},setLocked:function(Vt){V=Vt},setClear:function(Vt){ee!==Vt&&(i.clearStencil(Vt),ee=Vt)},reset:function(){V=!1,it=null,ft=null,xt=null,At=null,It=null,Zt=null,ut=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},g={},p={},m=new WeakMap,y=[],T=null,x=!1,h=null,u=null,_=null,v=null,S=null,M=null,d=null,E=new re(0,0,0),P=0,b=!1,R=null,A=null,L=null,I=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=G>=2);let X=null,j={},$=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),J=new Te().fromArray($),K=new Te().fromArray(at);function Q(V,it,ft,xt){let At=new Uint8Array(4),It=i.createTexture();i.bindTexture(V,It),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ft;Zt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(it+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return It}let Mt={};Mt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(ys),wt(!1),mt(Xl),ct(i.CULL_FACE),lt(Zi);function ct(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function kt(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function ge(V,it){return V===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===it&&p[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),p[i.DRAW_FRAMEBUFFER]=it,p[i.READ_FRAMEBUFFER]=it,!0):p[V]===it?!1:(i.bindFramebuffer(V,it),p[V]=it,!0)}function Lt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),p[V]||null}function Gt(V,it){let ft=y,xt=!1;if(V){ft=m.get(it),ft===void 0&&(ft=[],m.set(it,ft));let At=V.textures;if(ft.length!==At.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Zt=At.length;It<Zt;It++)ft[It]=i.COLOR_ATTACHMENT0+It;ft.length=At.length,xt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ft)}function Yt(V){return T!==V?(i.useProgram(V),T=V,!0):!1}let et={[Ji]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Dh]:i.FUNC_REVERSE_SUBTRACT};et[Nh]=i.MIN,et[Uh]=i.MAX;let dt={[Fh]:i.ZERO,[Bh]:i.ONE,[Oh]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Vh]:i.DST_COLOR,[kh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[qh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(V,it,ft,xt,At,It,Zt,ut,ee,Vt){if(V===Zi){x===!0&&(kt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),V!==Ph){if(V!==h||Vt!==b){if((u!==Ji||S!==Ji)&&(i.blendEquation(i.FUNC_ADD),u=Ji,S=Ji),Vt)switch(V){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",V);break}else switch(V){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",V);break}_=null,v=null,M=null,d=null,E.set(0,0,0),P=0,h=V,b=Vt}return}At=At||it,It=It||ft,Zt=Zt||xt,(it!==u||At!==S)&&(i.blendEquationSeparate(et[it],et[At]),u=it,S=At),(ft!==_||xt!==v||It!==M||Zt!==d)&&(i.blendFuncSeparate(dt[ft],dt[xt],dt[It],dt[Zt]),_=ft,v=xt,M=It,d=Zt),(ut.equals(E)===!1||ee!==P)&&(i.blendColor(ut.r,ut.g,ut.b,ee),E.copy(ut),P=ee),h=V,b=!1}function _t(V,it){V.side===An?kt(i.CULL_FACE):ct(i.CULL_FACE);let ft=V.side===ln;it&&(ft=!ft),wt(ft),V.blending===Ps&&V.transparent===!1?lt(Zi):lt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let xt=V.stencilWrite;o.setTest(xt),xt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(V){R!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),R=V)}function mt(V){V!==Rh?(ct(i.CULL_FACE),V!==A&&(V===Xl?i.cullFace(i.BACK):V===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),A=V}function pt(V){V!==L&&(U&&i.lineWidth(V),L=V)}function Ct(V,it,ft){V?(ct(i.POLYGON_OFFSET_FILL),(I!==it||N!==ft)&&(I=it,N=ft,a.getReversed()&&(it=-it,ft=-ft),i.polygonOffset(it,ft))):kt(i.POLYGON_OFFSET_FILL)}function Ut(V){V?ct(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function Wt(V){V===void 0&&(V=i.TEXTURE0+F-1),X!==V&&(i.activeTexture(V),X=V)}function k(V,it,ft){ft===void 0&&(X===null?ft=i.TEXTURE0+F-1:ft=X);let xt=j[ft];xt===void 0&&(xt={type:void 0,texture:void 0},j[ft]=xt),(xt.type!==V||xt.texture!==it)&&(X!==ft&&(i.activeTexture(ft),X=ft),i.bindTexture(V,it||Mt[V]),xt.type=V,xt.texture=it)}function Ht(){let V=j[X];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function yt(){try{i.texSubImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function D(){try{i.texStorage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function C(){try{i.texStorage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function Z(){try{i.texImage2D(...arguments)}catch(V){Jt("WebGLState:",V)}}function ht(){try{i.texImage3D(...arguments)}catch(V){Jt("WebGLState:",V)}}function ot(V){return g[V]!==void 0?g[V]:i.getParameter(V)}function St(V,it){g[V]!==it&&(i.pixelStorei(V,it),g[V]=it)}function Tt(V){J.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),J.copy(V))}function nt(V){K.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function rt(V,it){let ft=c.get(it);ft===void 0&&(ft=new WeakMap,c.set(it,ft));let xt=ft.get(V);xt===void 0&&(xt=i.getUniformBlockIndex(it,V.name),i.uniformBlockBinding(it,xt,xt),ft.set(V,xt))}function Et(V,it,ft){let At=c.get(it).get(V);l[At]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ft),l[At]=ft)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},X=null,j={},p={},l={},m=new WeakMap,y=[],T=null,x=!1,h=null,u=null,_=null,v=null,S=null,M=null,d=null,E=new re(0,0,0),P=0,b=!1,R=null,A=null,L=null,I=null,N=null,J.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:kt,bindFramebuffer:ge,getBoundFramebuffer:Lt,drawBuffers:Gt,useProgram:Yt,setBlending:lt,setMaterial:_t,setFlipSided:wt,setCullFace:mt,setLineWidth:pt,setPolygonOffset:Ct,setScissorTest:Ut,activeTexture:Wt,bindTexture:k,unbindTexture:Ht,compressedTexImage2D:ie,compressedTexImage3D:xe,texImage2D:Z,texImage3D:ht,pixelStorei:St,getParameter:ot,updateUBOMapping:rt,uniformBlockBinding:Et,texStorage2D:D,texStorage3D:C,texSubImage2D:yt,texSubImage3D:Ae,compressedTexSubImage2D:qt,compressedTexSubImage3D:$t,scissor:Tt,viewport:nt,reset:Ot}}function Qg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,f=new WeakMap,g=new Set,p,m=new WeakMap,y=new Set,T=new FinalizationRegistry(D=>y.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(D,C){return x?new OffscreenCanvas(D,C):Ss("canvas")}function u(D,C,Z){let ht=1,ot=$t(D);if((ot.width>Z||ot.height>Z)&&(ht=Z/Math.max(ot.width,ot.height)),ht<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let St=Math.floor(ht*ot.width),Tt=Math.floor(ht*ot.height);p===void 0&&(p=h(St,Tt));let nt=C?h(St,Tt):p;return nt.width=St,nt.height=Tt,nt.getContext("2d").drawImage(D,0,0,St,Tt),Qt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+St+"x"+Tt+")."),nt}else return"data"in D&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function _(D){return D.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,C,Z,ht,ot,St=!1){if(D!==null){if(i[D]!==void 0)return i[D];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;ht&&(Tt=t.get("EXT_texture_norm16"),Tt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=C;if(C===i.RED&&(Z===i.FLOAT&&(nt=i.R32F),Z===i.HALF_FLOAT&&(nt=i.R16F),Z===i.UNSIGNED_BYTE&&(nt=i.R8),Z===i.UNSIGNED_SHORT&&Tt&&(nt=Tt.R16_EXT),Z===i.SHORT&&Tt&&(nt=Tt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.R8UI),Z===i.UNSIGNED_SHORT&&(nt=i.R16UI),Z===i.UNSIGNED_INT&&(nt=i.R32UI),Z===i.BYTE&&(nt=i.R8I),Z===i.SHORT&&(nt=i.R16I),Z===i.INT&&(nt=i.R32I)),C===i.RG&&(Z===i.FLOAT&&(nt=i.RG32F),Z===i.HALF_FLOAT&&(nt=i.RG16F),Z===i.UNSIGNED_BYTE&&(nt=i.RG8),Z===i.UNSIGNED_SHORT&&Tt&&(nt=Tt.RG16_EXT),Z===i.SHORT&&Tt&&(nt=Tt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Z===i.UNSIGNED_INT&&(nt=i.RG32UI),Z===i.BYTE&&(nt=i.RG8I),Z===i.SHORT&&(nt=i.RG16I),Z===i.INT&&(nt=i.RG32I)),C===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Z===i.UNSIGNED_INT&&(nt=i.RGB32UI),Z===i.BYTE&&(nt=i.RGB8I),Z===i.SHORT&&(nt=i.RGB16I),Z===i.INT&&(nt=i.RGB32I)),C===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Z===i.BYTE&&(nt=i.RGBA8I),Z===i.SHORT&&(nt=i.RGBA16I),Z===i.INT&&(nt=i.RGBA32I)),C===i.RGB&&(Z===i.UNSIGNED_SHORT&&Tt&&(nt=Tt.RGB16_EXT),Z===i.SHORT&&Tt&&(nt=Tt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),C===i.RGBA){let rt=St?rr:fe.getTransfer(ot);Z===i.FLOAT&&(nt=i.RGBA32F),Z===i.HALF_FLOAT&&(nt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(nt=rt===Me?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Tt&&(nt=Tt.RGBA16_EXT),Z===i.SHORT&&Tt&&(nt=Tt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function d(D,C){let Z;return D?C===null||C===Fn||C===Ki?Z=i.DEPTH24_STENCIL8:C===Sn?Z=i.DEPTH32F_STENCIL8:C===Ls&&(Z=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Fn||C===Ki?Z=i.DEPTH_COMPONENT24:C===Sn?Z=i.DEPTH_COMPONENT32F:C===Ls&&(Z=i.DEPTH_COMPONENT16),Z}function E(D,C){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==De&&D.minFilter!==Xe?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function P(D){let C=new WeakRef(D);n.get(D).__ref=C,y.add(C),T.register(D,C,C)}function b(D){let C=n.get(D).__ref;C!==void 0&&(y.delete(C),T.unregister(C))}function R(D){L(D.target)}function A(D){I(D.target)}function L(D){D.removeEventListener("dispose",R),b(D),F(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&g.delete(D)}function I(D){D.removeEventListener("dispose",A),b(D),G(D)}function N(){for(let D of y){let C=D.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):L(C))}y.clear(),g.clear()}function F(D){let C=n.get(D);if(C.__webglInit===void 0)return;let Z=D.source,ht=m.get(Z);if(ht){let ot=ht[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&U(D),Object.keys(ht).length===0&&m.delete(Z)}n.remove(D)}function U(D){let C=n.get(D);i.deleteTexture(C.__webglTexture);let Z=D.source,ht=m.get(Z);delete ht[C.__cacheKey],a.memory.textures--}function G(D){let C=n.get(D);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&L(Z),D.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(C.__webglFramebuffer[ot]))for(let St=0;St<C.__webglFramebuffer[ot].length;St++)i.deleteFramebuffer(C.__webglFramebuffer[ot][St]);else i.deleteFramebuffer(C.__webglFramebuffer[ot]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ot])}else{if(Array.isArray(C.__webglFramebuffer))for(let ot=0;ot<C.__webglFramebuffer.length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[ot]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ot=0;ot<C.__webglColorRenderbuffer.length;ot++)C.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ot]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ht=D.textures;for(let ot=0,St=ht.length;ot<St;ot++){let Tt=n.get(ht[ot]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(ht[ot])}n.remove(D)}let z=0;function X(){z=0}function j(){return z}function $(D){z=D}function at(){let D=z;return D>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function J(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.mipmapsAutoUpdate),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function K(D,C){let Z=n.get(D);if(D.isVideoTexture&&Ae(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let ht=D.image;if(ht===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(Z,D,C);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+C)}function Q(D,C){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){lt(Z,D,C);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+C)}function Mt(D,C){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){lt(Z,D,C);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+C)}function ct(D,C){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){_t(Z,D,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+C)}let kt={[qn]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},ge={[De]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[Kh]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Lt={[eu]:i.NEVER,[pc]:i.ALWAYS,[nu]:i.LESS,[dc]:i.LEQUAL,[iu]:i.EQUAL,[fc]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function Gt(D,C){let Z=C.magFilter,ht=C.minFilter;if(C.type===Sn&&C.format!==Yn&&C.format!==jn&&t.has("OES_texture_float_linear")===!1&&((Z!==De||ht!==De&&ht!==lo)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=De,ht=ht!==De&&ht!==Xe&&C.mipmaps.length>0?lo:De),i.texParameteri(D,i.TEXTURE_WRAP_S,kt[C.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,kt[C.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,kt[C.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ge[Z]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ge[ht]),C.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===De||C.minFilter!==rc&&C.minFilter!==$i||C.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Yt(D,C){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",R),P(C));let ht=C.source,ot=m.get(ht);ot===void 0&&(ot={},m.set(ht,ot));let St=J(C);if(St!==D.__cacheKey){ot[St]===void 0&&(ot[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ot[St].usedTimes++;let Tt=ot[D.__cacheKey];Tt!==void 0&&(ot[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&U(C)),D.__cacheKey=St,D.__webglTexture=ot[St].texture}return Z}function et(D,C,Z){return Math.floor(Math.floor(D/Z)/C)}function dt(D,C,Z,ht){let St=D.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Z,ht,C.data);else{St.sort((Ot,V)=>Ot.start-V.start);let Tt=0;for(let Ot=1;Ot<St.length;Ot++){let V=St[Tt],it=St[Ot],ft=V.start+V.count,xt=et(it.start,C.width,4),At=et(V.start,C.width,4);it.start<=ft+1&&xt===At&&et(it.start+it.count-1,C.width,4)===xt?V.count=Math.max(V.count,it.start+it.count-V.start):(++Tt,St[Tt]=it)}St.length=Tt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ot=0,V=St.length;Ot<V;Ot++){let it=St[Ot],ft=Math.floor(it.start/4),xt=Math.ceil(it.count/4),At=ft%C.width,It=Math.floor(ft/C.width),Zt=xt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,At,It,Zt,ut,Z,ht,C.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function lt(D,C,Z){let ht=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ht=i.TEXTURE_3D);let ot=Yt(D,C),St=C.source;e.bindTexture(ht,D.__webglTexture,i.TEXTURE0+Z);let Tt=n.get(St);if(St.version!==Tt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=fe.getPrimaries(fe.workingColorSpace),ee=C.colorSpace===On?null:fe.getPrimaries(C.colorSpace),Vt=C.colorSpace===On||ut===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let rt=u(C.image,!1,s.maxTextureSize);rt=qt(C,rt);let Et=r.convert(C.format,C.colorSpace),Ot=r.convert(C.type),V=M(C.internalFormat,Et,Ot,C.normalized,C.colorSpace,C.isVideoTexture);Gt(ht,C);let it,ft=C.mipmaps,xt=C.isVideoTexture!==!0,At=Tt.__version===void 0||ot===!0,It=St.dataReady,Zt=E(C,rt);if(C.isDepthTexture)V=d(C.format===jn,C.type),At&&(xt?e.texStorage2D(i.TEXTURE_2D,1,V,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,V,rt.width,rt.height,0,Et,Ot,null));else if(C.isDataTexture)if(ft.length>0){xt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,V,ft[0].width,ft[0].height);for(let ut=0,ee=ft.length;ut<ee;ut++)it=ft[ut],xt?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,it.width,it.height,Et,Ot,it.data):e.texImage2D(i.TEXTURE_2D,ut,V,it.width,it.height,0,Et,Ot,it.data);C.generateMipmaps=!1}else xt?(At&&e.texStorage2D(i.TEXTURE_2D,Zt,V,rt.width,rt.height),It&&dt(C,rt,Et,Ot)):e.texImage2D(i.TEXTURE_2D,0,V,rt.width,rt.height,0,Et,Ot,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){xt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,V,ft[0].width,ft[0].height,rt.depth);for(let ut=0,ee=ft.length;ut<ee;ut++)if(it=ft[ut],C.format!==Bn)if(Et!==null)if(xt){if(It)if(C.layerUpdates.size>0){let Vt=Sc(it.width,it.height,C.format,C.type);for(let Pt of C.layerUpdates){let te=it.data.subarray(Pt*Vt/it.data.BYTES_PER_ELEMENT,(Pt+1)*Vt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Pt,it.width,it.height,1,Et,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,rt.depth,Et,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,V,it.width,it.height,rt.depth,0,it.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,rt.depth,Et,Ot,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,V,it.width,it.height,rt.depth,0,Et,Ot,it.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,V,ft[0].width,ft[0].height);for(let ut=0,ee=ft.length;ut<ee;ut++)it=ft[ut],C.format!==Bn?Et!==null?xt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,it.width,it.height,Et,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,V,it.width,it.height,0,it.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,it.width,it.height,Et,Ot,it.data):e.texImage2D(i.TEXTURE_2D,ut,V,it.width,it.height,0,Et,Ot,it.data)}else if(C.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,V,rt.width,rt.height,rt.depth),It)if(C.layerUpdates.size>0){let ut=Sc(rt.width,rt.height,C.format,C.type);for(let ee of C.layerUpdates){let Vt=rt.data.subarray(ee*ut/rt.data.BYTES_PER_ELEMENT,(ee+1)*ut/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,rt.width,rt.height,1,Et,Ot,Vt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Et,Ot,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,rt.width,rt.height,rt.depth,0,Et,Ot,rt.data);else if(C.isData3DTexture)xt?(At&&e.texStorage3D(i.TEXTURE_3D,Zt,V,rt.width,rt.height,rt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Et,Ot,rt.data)):e.texImage3D(i.TEXTURE_3D,0,V,rt.width,rt.height,rt.depth,0,Et,Ot,rt.data);else if(C.isFramebufferTexture){if(At)if(xt)e.texStorage2D(i.TEXTURE_2D,Zt,V,rt.width,rt.height);else{let ut=rt.width,ee=rt.height;for(let Vt=0;Vt<Zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,V,ut,ee,0,Et,Ot,null),ut>>=1,ee>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ut){ut.appendChild(rt),g.add(C),ut.onpaint=te=>{let we=te.changedElements;for(let Ze of g)we.includes(Ze.image)&&(Ze.needsUpdate=!0)},ut.requestPaint();return}let ee;try{ee=ut.getElementImageDefaultSize(rt)}catch(te){if(te.name!=="InvalidStateError")throw te;ut.requestPaint();return}let Vt=Math.ceil(ee.width),Pt=Math.ceil(ee.height);if(Vt===0||Pt===0)return;(At||D.__width!==Vt||D.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Vt,D.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Vt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(xt&&At){let ut=$t(ft[0]);e.texStorage2D(i.TEXTURE_2D,Zt,V,ut.width,ut.height)}for(let ut=0,ee=ft.length;ut<ee;ut++)it=ft[ut],xt?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Et,Ot,it):e.texImage2D(i.TEXTURE_2D,ut,V,Et,Ot,it);C.generateMipmaps=!1}else if(xt){if(At){let ut=$t(rt);e.texStorage2D(i.TEXTURE_2D,Zt,V,ut.width,ut.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ot,rt)}else e.texImage2D(i.TEXTURE_2D,0,V,Et,Ot,rt);_(C)&&C.mipmapsAutoUpdate===!0&&v(ht),Tt.__version=St.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function _t(D,C,Z){if(C.image.length!==6)return;let ht=Yt(D,C),ot=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let St=n.get(ot);if(ot.version!==St.__version||ht===!0){e.activeTexture(i.TEXTURE0+Z);let Tt=fe.getPrimaries(fe.workingColorSpace),nt=C.colorSpace===On?null:fe.getPrimaries(C.colorSpace),rt=C.colorSpace===On||Tt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Et=C.isCompressedTexture||C.image[0].isCompressedTexture,Ot=C.image[0]&&C.image[0].isDataTexture,V=[];for(let Pt=0;Pt<6;Pt++)!Et&&!Ot?V[Pt]=u(C.image[Pt],!0,s.maxCubemapSize):V[Pt]=Ot?C.image[Pt].image:C.image[Pt],V[Pt]=qt(C,V[Pt]);let it=V[0],ft=r.convert(C.format,C.colorSpace),xt=r.convert(C.type),At=M(C.internalFormat,ft,xt,C.normalized,C.colorSpace),It=C.isVideoTexture!==!0,Zt=St.__version===void 0||ht===!0,ut=ot.dataReady,ee=E(C,it);Gt(i.TEXTURE_CUBE_MAP,C);let Vt;if(C.isDepthTexture){if(At=d(C.format===jn,C.type),Zt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,it.width,it.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,it.width,it.height,0,ft,xt,null)}else if(Et){It&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,At,it.width,it.height);for(let Pt=0;Pt<6;Pt++){Vt=V[Pt].mipmaps;for(let te=0;te<Vt.length;te++){let we=Vt[te];C.format!==Bn?ft!==null?It?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,0,0,we.width,we.height,ft,we.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,At,we.width,we.height,0,we.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,0,0,we.width,we.height,ft,xt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te,At,we.width,we.height,0,ft,xt,we.data)}}}else{if(Vt=C.mipmaps,It&&Zt){Vt.length>0&&ee++;let Pt=$t(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ot){It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,V[Pt].width,V[Pt].height,ft,xt,V[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,V[Pt].width,V[Pt].height,0,ft,xt,V[Pt].data);for(let te=0;te<Vt.length;te++){let Ze=Vt[te].image[Pt].image;It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,0,0,Ze.width,Ze.height,ft,xt,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,At,Ze.width,Ze.height,0,ft,xt,Ze.data)}}else{It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ft,xt,V[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,ft,xt,V[Pt]);for(let te=0;te<Vt.length;te++){let we=Vt[te];It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,0,0,ft,xt,we.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,te+1,At,ft,xt,we.image[Pt])}}}_(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),St.__version=ot.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function wt(D,C,Z,ht,ot,St){let Tt=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),rt=M(Z.internalFormat,Tt,nt,Z.normalized,Z.colorSpace),Et=n.get(C),Ot=n.get(Z);if(Ot.__renderTarget=C,!Et.__hasExternalTextures){let V=Math.max(1,C.width>>St),it=Math.max(1,C.height>>St);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,St,rt,V,it,C.depth,0,Tt,nt,null):e.texImage2D(ot,St,rt,V,it,0,Tt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),yt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ot,Ot.__webglTexture,0,xe(C)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ot,Ot.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,C,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),C.depthBuffer){let ht=C.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,St=d(C.stencilBuffer,ot),Tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(C),St,C.width,C.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(C),St,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,D)}else{let ht=C.textures;for(let ot=0;ot<ht.length;ot++){let St=ht[ot],Tt=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),rt=M(St.internalFormat,Tt,nt,St.normalized,St.colorSpace);yt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(C),rt,C.width,C.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(C),rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,rt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(D,C,Z){let ht=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(C.depthTexture);ot.__renderTarget=C;let St=ht?C.depthTexture.image[0]:C.depthTexture.image;(!ot.__webglTexture||St.width!==C.width||St.height!==C.height)&&(St.width=C.width,St.height=C.height,C.depthTexture.needsUpdate=!0),ht?ct(C.depthTexture,0):K(C.depthTexture,0);let Tt=ot.__webglTexture,nt=xe(C),rt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Et=C.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Yn)yt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,rt,Tt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Et,rt,Tt,0);else if(C.depthTexture.format===jn)yt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,rt,Tt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Et,rt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(D){let C=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let ht=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ht){let ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=ht}if(D.depthTexture&&!C.__autoAllocateDepthBuffer)if(Z)for(let ht=0;ht<6;ht++)pt(C.__webglFramebuffer[ht],D,ht);else D.texture.mipmaps.length>0?pt(C.__webglFramebuffer[0],D,0):pt(C.__webglFramebuffer,D,0);else if(Z){C.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ht]),C.__webglDepthbuffer[ht]===void 0)C.__webglDepthbuffer[ht]=i.createRenderbuffer(),mt(C.__webglDepthbuffer[ht],D,!1);else{let ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,St)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),mt(C.__webglDepthbuffer,D,!1);else{let ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(D,C,Z){let ht=n.get(D);C!==void 0&&wt(ht.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ct(D)}function Wt(D){let C=D.texture,Z=n.get(D),ht=n.get(C);D.addEventListener("dispose",A),P(D);let ot=D.textures,St=D.isWebGLCubeRenderTarget===!0,Tt=ot.length>1;if(Tt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=C.version,a.memory.textures++),St){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(C.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let rt=0;rt<C.mipmaps.length;rt++)Z.__webglFramebuffer[nt][rt]=i.createFramebuffer()}else Z.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<C.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let nt=0,rt=ot.length;nt<rt;nt++){let Et=n.get(ot[nt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&yt(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<ot.length;nt++){let rt=ot[nt];Z.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let Et=r.convert(rt.format,rt.colorSpace),Ot=r.convert(rt.type),V=M(rt.internalFormat,Et,Ot,rt.normalized,rt.colorSpace,D.isXRRenderTarget===!0),it=xe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,V,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,C);for(let nt=0;nt<6;nt++)if(C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)wt(Z.__webglFramebuffer[nt][rt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else wt(Z.__webglFramebuffer[nt],D,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let nt=0,rt=ot.length;nt<rt;nt++){let Et=ot[nt],Ot=n.get(Et),V=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(V=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Ot.__webglTexture),Gt(V,Et),wt(Z.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+nt,V,0),_(Et)&&v(V)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ht.__webglTexture),Gt(nt,C),C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)wt(Z.__webglFramebuffer[rt],D,C,i.COLOR_ATTACHMENT0,nt,rt);else wt(Z.__webglFramebuffer,D,C,i.COLOR_ATTACHMENT0,nt,0);_(C)?v(nt):C.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ct(D)}function k(D){let C=D.textures;for(let Z=0,ht=C.length;Z<ht;Z++){let ot=C[Z];if(_(ot)&&ot.mipmapsAutoUpdate===!0){let St=S(D),Tt=n.get(ot).__webglTexture;e.bindTexture(St,Tt),v(St),e.unbindTexture()}}}let Ht=[];function ie(D){if(D.samples>0){if(yt(D)===!1){let C=D.textures,Z=D.width,ht=D.height,ot=i.COLOR_BUFFER_BIT,St=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(D),nt=C.length>1;if(nt)for(let Et=0;Et<C.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<C.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let Ot=n.get(C[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,ot,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ht.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Et=0;Et<C.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let Ot=n.get(C[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let C=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function xe(D){return Math.min(s.maxSamples,D.samples)}function yt(D){let C=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ae(D){let C=a.render.frame;f.get(D)!==C&&(f.set(D,C),D.update())}function qt(D,C){let Z=D.colorSpace,ht=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==sr&&Z!==On&&(fe.getTransfer(Z)===Me?(ht!==Bn||ot!==hn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",Z)),C}function $t(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=$,this.setTexture2D=K,this.setTexture2DArray=Q,this.setTexture3D=Mt,this.setTextureCube=ct,this.rebindTextures=Ut,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=yt,this.dispose=N}function jg(i,t){function e(n,s=On){let r,a=fe.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ac)return i.BYTE;if(n===oc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===hc)return i.ALPHA;if(n===uc)return i.RGB;if(n===Bn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Br||n===Or||n===zr||n===kr)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===vo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===bo||n===Eo||n===wo||n===Gr||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===So)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Bo||n===Oo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Vo||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===Vr||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kn({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,g=null,p=null,m=null,y=null,T=typeof XRWebGLBinding<"u",x=new Lc,h={},u=e.getContextAttributes(),_=null,v=null,S=[],M=[],d=new bt,E=null,P=null,b=new on;b.viewport=new Te;let R=new on;R.viewport=new Te;let A=[b,R],L=new oo,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let K=S[J];return K===void 0&&(K=new Ts,S[J]=K),K.getTargetRaySpace()},this.getControllerGrip=function(J){let K=S[J];return K===void 0&&(K=new Ts,S[J]=K),K.getGripSpace()},this.getHand=function(J){let K=S[J];return K===void 0&&(K=new Ts,S[J]=K),K.getHandSpace()};function F(J){let K=M.indexOf(J.inputSource);if(K===-1)return;let Q=S[K];Q!==void 0&&(Q.update(J.inputSource,J.frame,c||a),Q.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let J=0;J<S.length;J++){let K=M[J];K!==null&&(M[J]=null,S[J].disconnect(K))}I=null,N=null,x.reset();for(let J in h)delete h[J];if(t.setRenderTarget(_),m=null,p=null,g=null,s=null,v=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(d.width,d.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),u.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,Mt=null,ct=null;u.depth&&(ct=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=u.stencil?jn:Yn,Mt=u.stencil?Ki:Fn);let kt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(kt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new _n(p.textureWidth,p.textureHeight,{format:Bn,type:hn,depthTexture:new hi(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Q={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new _n(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(J){for(let K=0;K<J.removed.length;K++){let Q=J.removed[K],Mt=M.indexOf(Q);Mt>=0&&(M[Mt]=null,S[Mt].disconnect(Q))}for(let K=0;K<J.added.length;K++){let Q=J.added[K],Mt=M.indexOf(Q);if(Mt===-1){for(let kt=0;kt<S.length;kt++)if(kt>=M.length){M.push(Q),Mt=kt;break}else if(M[kt]===null){M[kt]=Q,Mt=kt;break}if(Mt===-1)break}let ct=S[Mt];ct&&ct.connect(Q)}}function z(J,K){K===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(K.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let K=J.near,Q=J.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),L.near=R.near=b.near=K,L.far=R.far=b.far=Q,(I!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,N=L.far),L.layers.mask=J.layers.mask|6,b.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Mt=J.parent,ct=L.cameras;z(L,Mt);for(let kt=0;kt<ct.length;kt++)z(ct[kt],Mt);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),X(J,L,Mt)};function X(J,K,Q){Q===null?J.matrix.copy(K.matrixWorld):(J.matrix.copy(Q.matrixWorld),J.matrix.invert(),J.matrix.multiply(K.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(K.projectionMatrix),J.projectionMatrixInverse.copy(K.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ua*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return h[J]};let j=null;function $(J,K){if(f=K.getViewerPose(c||a),y=K,f!==null){let Q=f.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Mt=!1;Q.length!==L.cameras.length&&(L.cameras.length=0,Mt=!0);for(let Lt=0;Lt<Q.length;Lt++){let Gt=Q[Lt],Yt=null;if(m!==null)Yt=m.getViewport(Gt);else{let dt=g.getViewSubImage(p,Gt);Yt=dt.viewport,Lt===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let et=A[Lt];et===void 0&&(et=new on,et.layers.enable(Lt),et.viewport=new Te,A[Lt]=et),et.matrix.fromArray(Gt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Gt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Lt===0&&(L.matrix.copy(et.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Mt===!0&&L.cameras.push(et)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let Lt=g.getDepthInformation(Q[0]);Lt&&Lt.isValid&&Lt.texture&&x.init(Lt,s.renderState)}if(ct&&ct.includes("camera-access")&&T){t.state.unbindTexture(),g=n.getBinding();for(let Lt=0;Lt<Q.length;Lt++){let Gt=Q[Lt].camera;if(Gt){let Yt=h[Gt];Yt||(Yt=new _r,h[Gt]=Yt);let et=g.getCameraImage(Gt);Yt.sourceTexture=et}}}}for(let Q=0;Q<S.length;Q++){let Mt=M[Q],ct=S[Q];Mt!==null&&ct!==void 0&&ct.update(Mt,K,c||a)}j&&j(J,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),y=null}let at=new ku;at.setAnimationLoop($),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},n_=new pe,$u=new jt;$u.set(-1,0,0,0,1,0,0,0,1);function i_(i,t){function e(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function n(x,h){h.color.getRGB(x.fogColor.value,vc(i)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,u,_,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),g(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),p(x,h),h.isMeshPhysicalMaterial&&m(x,h,v)):h.isMeshMatcapMaterial?(r(x,h),y(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),T(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?l(x,h,u,_):h.isSpriteMaterial?c(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,e(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,e(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,e(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===ln&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,e(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===ln&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,e(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,e(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let u=t.get(h),_=u.envMap,v=u.envMapRotation;_&&(x.envMap.value=_,x.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply($u),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,e(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,u,_){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*u,x.scale.value=_*.5,h.map&&(x.map.value=h.map,e(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,e(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,e(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,e(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function g(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function p(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function m(x,h,u){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ln&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=u.texture,x.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,h){h.matcap&&(x.matcap.value=h.matcap)}function T(x,h){let u=t.get(h).light;x.referencePosition.value.setFromMatrixPosition(u.matrixWorld),x.nearDistance.value=u.shadow.camera.near,x.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s_(i,t,e,n){let s={},r={};function a(u,_){let v=_.program;n.uniformBlockBinding(u,v,s[u.id])}function o(u,_){let v=s[u.id];v===void 0&&(y(u),v=l(u),s[u.id]=v,u.addEventListener("dispose",x));let S=_.program;n.updateUBOMapping(u,S);let M=t.render.frame;r[u.id]!==M&&(c(u),r[u.id]=M)}function l(u){let _=i.createBuffer(),v=u.__size,S=u.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(u){let _=s[u.id],v=u.uniforms,S=u.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,d=v.length;M<d;M++){let E=v[M];if(Array.isArray(E))for(let P=0,b=E.length;P<b;P++)f(E[P],M,P,S);else f(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(u,_,v,S){if(p(u,_,v,S)===!0){let M=u.__offset,d=u.value;if(Array.isArray(d)){let E=0;for(let P=0;P<d.length;P++){let b=d[P],R=T(b,!0);g(b,u.__data,E),E+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,u.__data)}}function g(u,_,v){typeof u=="number"||typeof u=="boolean"?_[v]=u:u.isMatrix3?(_[v]=u.elements[0],_[v+1]=u.elements[1],_[v+2]=u.elements[2],_[v+3]=0,_[v+4]=u.elements[3],_[v+5]=u.elements[4],_[v+6]=u.elements[5],_[v+7]=0,_[v+8]=u.elements[6],_[v+9]=u.elements[7],_[v+10]=u.elements[8],_[v+11]=0):ArrayBuffer.isView(u)?_.set(u.subarray(0,_.length-v),v):u.toArray(_,v)}function p(u,_,v,S){let M=u.value,d=_+"_"+v;if(Array.isArray(M)){S[d]===void 0&&(S[d]=[]);let E=S[d],P=!1;for(let b=0;b<M.length;b++)m(M[b],E,b)===!0&&(P=!0);return P}return m(M,S,d)}function m(u,_,v){if(_[v]===void 0)return typeof u=="number"||typeof u=="boolean"?_[v]=u:ArrayBuffer.isView(u)?_[v]=u.slice():_[v]=u.clone(),!0;{let S=_[v];if(typeof u=="number"||typeof u=="boolean"){if(S!==u)return _[v]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(S.equals(u)===!1)return S.copy(u),!0}}return!1}function y(u){let _=u.uniforms,v=0,S=16;for(let d=0,E=_.length;d<E;d++){let P=Array.isArray(_[d])?_[d]:[_[d]];for(let b=0,R=P.length;b<R;b++){let A=P[b],L=Array.isArray(A.value)?A.value:[A.value],I=Array.isArray(_[d])||Array.isArray(A.value),N=v;for(let U=0,G=L.length;U<G;U++){let z=L[U],X=T(z,I),j=v%S,$=j%X.boundary,at=j+$;v+=$,at!==0&&S-at<X.storage&&(v+=S-at),U===0&&(N=v),v+=X.storage}let F=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new F((v-N)/Float32Array.BYTES_PER_ELEMENT),A.__offset=N}}let M=v%S;return M>0&&(v+=S-M),u.__size=v,u.__cache={},this}function T(u,_){let v={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(v.boundary=4,v.storage=4):u.isVector2?(v.boundary=8,v.storage=8):u.isVector3||u.isColor?(v.boundary=16,v.storage=12):u.isVector4?(v.boundary=16,v.storage=16):u.isMatrix3?(v.boundary=16,v.storage=48):u.isMatrix4?(v.boundary=16,v.storage=64):u.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(v.boundary=16,v.storage=u.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",u),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(u){let _=u.target;_.removeEventListener("dispose",x),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}return{bind:a,update:o,dispose:h}}var r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function a_(){return ti===null&&(ti=new dr(r_,16,16,Ci,bn),ti.name="DFG_LUT",ti.minFilter=Xe,ti.magFilter=Xe,ti.wrapS=wn,ti.wrapT=wn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var jo=class{constructor(t={}){let{canvas:e=ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:m=hn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=m,x=new Set([go,mo,po]),h=new Set([hn,Fn,Ls,Ki,ho,uo]),u=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,d=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,A=null,L=null,I=null,N=null;this._outputColorSpace=Ie;let F=0,U=0,G=null,z=-1,X=null,j=new Te,$=new Te,at=null,J=new re(0),K=0,Q=e.width,Mt=e.height,ct=1,kt=null,ge=null,Lt=new Te(0,0,Q,Mt),Gt=new Te(0,0,Q,Mt),Yt=!1,et=new yi,dt=new za,lt=!1,_t=!1,wt=new pe,mt=new W,pt=new Te,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Wt(){return G===null?ct:1}let k=n;function Ht(w,B){return e.getContext(w,B)}let ie,xe,yt,Ae,qt,$t,D,C,Z,ht,ot,St,Tt,nt,rt,Et,Ot,V,it,ft,xt,At,It;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),k===null){let B="webgl2";if(k=Ht(B,w),k===null)throw Ht(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(w){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Jt("WebGLRenderer: "+w.message),w}function Zt(){ie=new _0(k),ie.init(),xt=new jg(k,ie),xe=new a0(k,ie,t,xt),yt=new Kg(k,ie),xe.reversedDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),L=k.createFramebuffer(),I=k.createFramebuffer(),N=k.createFramebuffer(),Ae=new y0(k),qt=new Bg,$t=new Qg(k,ie,yt,qt,xe,xt,Ae),D=new g0(b),C=new vf(k),At=new s0(k,C),Z=new x0(k,C,Ae,At),ht=new S0(k,Z,C,At,Ae),V=new M0(k,xe,$t),rt=new o0(qt),ot=new Fg(b,D,ie,xe,At,rt),St=new i_(b,qt),Tt=new zg,nt=new Xg(ie),Ot=new i0(b,D,yt,ht,y,l),Et=new $g(b,ht,xe),It=new s_(k,Ae,xe,yt),it=new r0(k,ie,Ae),ft=new v0(k,ie,Ae),Ae.programs=ot.programs,b.capabilities=xe,b.extensions=ie,b.properties=qt,b.renderLists=Tt,b.shadowMap=Et,b.state=yt,b.info=Ae}T!==hn&&(P=new E0(T,e.width,e.height,o,s,r));let ut=new Dc(b,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(w){w===void 0||w===ct||(ct=w,this.setSize(Q,Mt,!1))},this.getSize=function(w){return w.set(Q,Mt)},this.setSize=function(w,B,q=!0){if(ut.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,Mt=B,e.width=Math.floor(w*ct),e.height=Math.floor(B*ct),q===!0&&(e.style.width=w+"px",e.style.height=B+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Q*ct,Mt*ct).floor()},this.setDrawingBufferSize=function(w,B,q){Q=w,Mt=B,ct=q,e.width=Math.floor(w*q),e.height=Math.floor(B*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(T===hn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Lt)},this.setViewport=function(w,B,q,H){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,B,q,H),yt.viewport(j.copy(Lt).multiplyScalar(Wt()).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,B,q,H){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,B,q,H),yt.scissor($.copy(Gt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){yt.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){kt=w},this.setTransparentSort=function(w){ge=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,q=!0){let H=0;if(w){let Y=!1;if(G!==null){let gt=G.texture.format;Y=x.has(gt)}if(Y){let gt=G.texture.type,Nt=h.has(gt),vt=Ot.getClearColor(),Rt=Ot.getClearAlpha(),Ft=vt.r,Xt=vt.g,se=vt.b;Nt?(u[0]=Ft,u[1]=Xt,u[2]=se,u[3]=Rt,k.clearBufferuiv(k.COLOR,0,u)):(_[0]=Ft,_[1]=Xt,_[2]=se,_[3]=Rt,k.clearBufferiv(k.COLOR,0,_))}else H|=k.COLOR_BUFFER_BIT}B&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),A=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),P!==null&&P.dispose(),Ot.dispose(),Tt.dispose(),nt.dispose(),$t.dispose(),qt.dispose(),D.dispose(),ht.dispose(),Z.dispose(),At.dispose(),It.dispose(),ot.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Gs),ut.removeEventListener("sessionend",es),Cn.stop()};function ee(w){w.preventDefault(),gc("WebGLRenderer: Context Lost."),R=!0}function Vt(){gc("WebGLRenderer: Context Restored."),R=!1;let w=Ae.autoReset,B=Et.enabled,q=Et.autoUpdate,H=Et.needsUpdate,Y=Et.type;Zt(),Ae.autoReset=w,Et.enabled=B,Et.autoUpdate=q,Et.needsUpdate=H,Et.type=Y}function Pt(w){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function te(w){let B=w.target;B.removeEventListener("dispose",te),we(B)}function we(w){Ze(w),qt.remove(w)}function Ze(w){let B=qt.get(w).programs;B!==void 0&&(B.forEach(function(q){ot.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&ot.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,H,Y,gt){B===null&&(B=Ct);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=Fi(w,B,q,H,Y);yt.setMaterial(H,Nt);let Rt=q.index,Ft=1;if(H.wireframe===!0){if(Rt=Z.getWireframeAttribute(q),Rt===void 0)return;Ft=2}let Xt=q.drawRange,se=q.attributes.position,Bt=Xt.start*Ft,Kt=(Xt.start+Xt.count)*Ft;gt!==null&&(Bt=Math.max(Bt,gt.start*Ft),Kt=Math.min(Kt,(gt.start+gt.count)*Ft)),Rt!==null?(Bt=Math.max(Bt,0),Kt=Math.min(Kt,Rt.count)):se!=null&&(Bt=Math.max(Bt,0),Kt=Math.min(Kt,se.count));let be=Kt-Bt;if(be<0||be===1/0)return;At.setup(Y,H,vt,q,Rt);let de,oe=it;if(Rt!==null&&(de=C.get(Rt),oe=ft,oe.setIndex(de)),Y.isMesh)H.wireframe===!0?(yt.setLineWidth(H.wireframeLinewidth*Wt()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if(Y.isLine){let Ee=H.linewidth;Ee===void 0&&(Ee=1),yt.setLineWidth(Ee*Wt()),Y.isLineSegments?oe.setMode(k.LINES):Y.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else Y.isPoints?oe.setMode(k.POINTS):Y.isSprite&&oe.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))oe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ee=Y._multiDrawStarts,zt=Y._multiDrawCounts,ze=Y._multiDrawCount,me=Rt?C.get(Rt).bytesPerElement:1,Bi=qt.get(H).currentProgram.getUniforms();for(let Je=0;Je<ze;Je++)Bi.setValue(k,"_gl_DrawID",Je),oe.render(Ee[Je]/me,zt[Je])}else if(Y.isInstancedMesh)oe.renderInstances(Bt,be,Y.count);else if(q.isInstancedBufferGeometry){let Ee=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zt=Math.min(q.instanceCount,Ee);oe.renderInstances(Bt,be,zt)}else oe.render(Bt,be)};function ts(w,B,q,H){A!==null&&w.isNodeMaterial&&A.setObject(H,w),lt===!0&&rt.setState(w,q,!1),w.transparent===!0&&w.side===An&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,pn(w,B,H),w.side=Ti,w.needsUpdate=!0,pn(w,B,H),w.side=An):pn(w,B,H)}this.compile=function(w,B,q=null){q===null&&(q=w),A!==null&&A.renderStart(w,B,q),M=nt.get(q),M.init(B),E.push(M),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),w!==q&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),A!==null&&A.updateLights(M.state.lightsArray),_t=this.localClippingEnabled,lt=rt.init(this.clippingPlanes,_t),lt===!0&&rt.setGlobalState(this.clippingPlanes,B),A!==null&&Et.render(M.state.shadowsArray,q,B);let H=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let Nt=0;Nt<gt.length;Nt++){let vt=gt[Nt];ts(vt,q,B,Y),H.add(vt)}else ts(gt,q,B,Y),H.add(gt)}),M=E.pop(),A!==null&&A.renderEnd(),H},this.compileAsync=function(w,B,q=null){let H=this.compile(w,B,q);return new Promise(Y=>{function gt(){if(H.forEach(function(Nt){let Rt=qt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&H.delete(Nt)}),H.size===0){Y(w);return}setTimeout(gt,10)}ie.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let cn=null;function Ui(w){cn&&cn(w)}function Gs(){Cn.stop()}function es(){Cn.start()}let Cn=new ku;Cn.setAnimationLoop(Ui),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(w){cn=w,ut.setAnimationLoop(w),w===null?Cn.stop():Cn.start()},ut.addEventListener("sessionstart",Gs),ut.addEventListener("sessionend",es),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;A!==null&&A.renderStart(w,B);let q=ut.enabled===!0&&ut.isPresenting===!0,H=P!==null&&(G===null||q)&&P.begin(b,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,B,G),M=nt.get(w,E.length),M.init(B),M.state.textureUnits=$t.getTextureUnits(),E.push(M),wt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?dt.setFromArrayCamera(B):et.setFromProjectionMatrix(wt,Tn,B.reversedDepth),_t=this.localClippingEnabled,lt=rt.init(this.clippingPlanes,_t),S=Tt.get(w,d.length),S.init(),d.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Nt=b.xr.getDepthSensingMesh();Nt!==null&&Vs(Nt,B,-1/0,b.sortObjects)}Vs(w,B,0,b.sortObjects),S.finish(),A!==null&&A.updateLights(M.state.lightsArray),b.sortObjects===!0&&S.sort(kt,ge),Ut=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Ut&&Ot.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&rt.beginShadows();let Y=M.state.shadowsArray;if(Et.render(Y,w,B),lt===!0&&rt.endShadows(),(H&&P.hasRenderPass())===!1){let Nt=S.opaque,vt=S.transmissive;if(M.setupLights(),B.isArrayCamera){let Rt=B.cameras;if(vt.length>0)for(let Ft=0,Xt=Rt.length;Ft<Xt;Ft++){let se=Rt[Ft];Ws(Nt,vt,w,se)}Ut&&Ot.render(w);for(let Ft=0,Xt=Rt.length;Ft<Xt;Ft++){let se=Rt[Ft];Hs(S,w,se,se.viewport)}}else vt.length>0&&Ws(Nt,vt,w,B),Ut&&Ot.render(w),Hs(S,w,B)}G!==null&&U===0&&($t.updateMultisampleRenderTarget(G),$t.updateRenderTargetMipmap(G)),H&&P.end(b),w.isScene===!0&&w.onAfterRender(b,w,B),At.resetDefaultState(),z=-1,X=null,E.pop(),E.length>0?(M=E[E.length-1],$t.setTextureUnits(M.state.textureUnits),lt===!0&&rt.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,A!==null&&A.renderEnd()};function Vs(w,B,q,H){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Nt=B.isArrayCamera?dt:et;if(!w.frustumCulled||w.intersectsFrustum(Nt)){H&&pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(wt);let vt=ht.update(w),Rt=w.material;Rt.visible&&S.push(w,vt,Rt,q,pt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=B.isArrayCamera?dt:et;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let vt=ht.update(w),Rt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),pt.copy(vt.boundingSphere.center)),pt.applyMatrix4(w.matrixWorld).applyMatrix4(wt)),Array.isArray(Rt)){let Ft=vt.groups;for(let Xt=0,se=Ft.length;Xt<se;Xt++){let Bt=Ft[Xt],Kt=Rt[Bt.materialIndex];Kt&&Kt.visible&&S.push(w,vt,Kt,q,pt.z,Bt,B)}}else Rt.visible&&S.push(w,vt,Rt,q,pt.z,null,B)}}}let gt=w.children;for(let Nt=0,vt=gt.length;Nt<vt;Nt++)Vs(gt[Nt],B,q,H)}function Hs(w,B,q,H){let{opaque:Y,transmissive:gt,transparent:Nt}=w;M.setupLightsView(q),lt===!0&&rt.setGlobalState(b.clippingPlanes,q),H&&yt.viewport(j.copy(H)),Y.length>0&&ns(Y,B,q),gt.length>0&&ns(gt,B,q),Nt.length>0&&ns(Nt,B,q),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ws(w,B,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Bt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new _n(1,1,{generateMipmaps:!0,type:Bt?bn:hn,minFilter:$i,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let gt=M.state.transmissionRenderTarget[H.id],Nt=H.viewport||j;gt.setSize(Nt.z*b.transmissionResolutionScale,Nt.w*b.transmissionResolutionScale);let vt=b.getRenderTarget(),Rt=b.getActiveCubeFace(),Ft=b.getActiveMipmapLevel();b.setRenderTarget(gt),b.getClearColor(J),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear(),Ut&&Ot.render(q);let Xt=b.toneMapping;b.toneMapping=Qn;let se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),lt===!0&&rt.setGlobalState(b.clippingPlanes,H),ns(w,q,H),$t.updateMultisampleRenderTarget(gt),$t.updateRenderTargetMipmap(gt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Kt=0,be=B.length;Kt<be;Kt++){let de=B[Kt],{object:oe,geometry:Ee,material:zt,group:ze}=de;if(zt.side===An&&oe.layers.test(H.layers)){let me=zt.side;zt.side=ln,zt.needsUpdate=!0,is(oe,q,H,Ee,zt,ze),zt.side=me,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&($t.updateMultisampleRenderTarget(gt),$t.updateRenderTargetMipmap(gt))}b.setRenderTarget(vt,Rt,Ft),b.setClearColor(J,K),se!==void 0&&(H.viewport=se),b.toneMapping=Xt}function ns(w,B,q){let H=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,gt=w.length;Y<gt;Y++){let Nt=w[Y],{object:vt,geometry:Rt,group:Ft}=Nt,Xt=Nt.material;Xt.allowOverride===!0&&H!==null&&(Xt=H),vt.layers.test(q.layers)&&is(vt,B,q,Rt,Xt,Ft)}}function is(w,B,q,H,Y,gt){A!==null&&Y.isNodeMaterial&&A.setObject(w,Y),w.onBeforeRender(b,B,q,H,Y,gt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(b,B,q,H,w,gt),Y.transparent===!0&&Y.side===An&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,b.renderBufferDirect(q,B,H,Y,w,gt),Y.side=Ti,Y.needsUpdate=!0,b.renderBufferDirect(q,B,H,Y,w,gt),Y.side=An):b.renderBufferDirect(q,B,H,Y,w,gt),w.onAfterRender(b,B,q,H,Y,gt)}function Xs(w){let B=0;for(let q of w)q.texture!==null&&B++;return B}function pn(w,B,q){B.isScene!==!0&&(B=Ct);let H=qt.get(w),Y=M.state.lights,gt=M.state.shadowsArray,Nt=Y.state.version,vt=ot.getParameters(w,Y.state,gt,B,q,M.state.lightProbeGridArray),Rt=ot.getProgramCacheKey(vt),Ft=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=D.get(w.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",te),Ft=new Map,H.programs=Ft,H.programVariants=new Map);let se=Ft.get(Rt);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===Nt)return Yr(w,vt),se}else vt.uniforms=ot.getUniforms(w),A!==null&&w.isNodeMaterial&&A.build(w,q,vt),w.onBeforeCompile(vt,b),se=ot.acquireProgram(vt,Rt),Ft.set(Rt,se),H.uniforms=vt.uniforms;let Bt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Bt.clippingPlanes=rt.uniform),Yr(w,vt),H.needsLights=st(w),H.lightsStateVersion=Nt,H.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.sunLights.value=Y.state.sun,Bt.sunLightShadows.value=Y.state.sunShadow,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Bt.sunShadowCascade.value=Y.state.sunShadowCascade,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),H.numLightProbeGrids=Xs(M.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function qs(w,B,q,H,Y){let gt=qt.get(w),Nt=gt.currentProgram.id+","+H+","+Y,vt=gt.programVariants.get(Nt);return vt===void 0?(vt=pn(w,B,q),gt.programVariants.set(Nt,vt)):(gt.currentProgram=vt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=Y),vt}function Ys(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ns.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Yr(w,B){let q=qt.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Fi(w,B,q,H,Y){B.isScene!==!0&&(B=Ct),$t.resetTextureUnits();let gt=B.fog,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,vt=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:fe.workingColorSpace,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ft=D.get(H.envMap||Nt,Rt),Xt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,se=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Bt=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,be=!!q.morphAttributes.color,de=Qn;H.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(de=b.toneMapping);let oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=oe!==void 0?oe.length:0,zt=qt.get(H),ze=M.state.lights;if(lt===!0&&(_t===!0||w!==X)){let Re=w===X&&H.id===z;rt.setState(H,w,Re)}let me=!1,Bi=!1;H.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==ze.state.version||Y.isBatchedMesh&&zt.batching===!1||!Y.isBatchedMesh&&zt.batching===!0||Y.isBatchedMesh&&zt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&zt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&zt.instancing===!1||!Y.isInstancedMesh&&zt.instancing===!0||Y.isSkinnedMesh&&zt.skinning===!1||!Y.isSkinnedMesh&&zt.skinning===!0||Y.isInstancedMesh&&zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&zt.instancingMorph===!1&&Y.morphTexture!==null||zt.envMap!==Ft||H.fog===!0&&zt.fog!==gt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==rt.numPlanes||zt.numIntersection!==rt.numIntersection)||zt.vertexAlphas!==Xt||zt.vertexTangents!==se||zt.morphTargets!==Bt||zt.morphNormals!==Kt||zt.morphColors!==be||zt.morphTargetsCount!==Ee||zt.numLightProbeGrids!==Xs(M.state.lightProbeGridArray)?me=!0:(zt.outputColorSpace!==vt||zt.toneMapping!==de)&&(Bi=!0):(me=!0,zt.__version=H.version);let Je=zt.currentProgram;(me===!0||Bi===!0)&&(Je=Bi===!0?qs(H,B,Y,vt,de):pn(H,B,Y),A&&H.isNodeMaterial&&A.onUpdateProgram(H,Je,zt));let Zr=!1,di=!1,Oi=!1,_e=Je.getUniforms(),We=zt.uniforms;if(yt.useProgram(Je.program)&&(Zr=!0,di=!0,Oi=!0),H.id!==z&&(z=H.id,di=!0),Zr||X!==w){yt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(k,"projectionMatrix",w.projectionMatrix),_e.setValue(k,"viewMatrix",w.matrixWorldInverse);let ke=_e.map.cameraPosition;ke!==void 0&&ke.setValue(k,mt.setFromMatrixPosition(w.matrixWorld)),xe.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&_e.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),X!==w&&(X=w,di=!0,Oi=!0)}if(zt.needsLights&&(ze.state.sunShadowMap.length>0&&_e.setValue(k,"sunShadowMap",ze.state.sunShadowMap,$t),ze.state.directionalShadowMap.length>0&&_e.setValue(k,"directionalShadowMap",ze.state.directionalShadowMap,$t),ze.state.spotShadowMap.length>0&&_e.setValue(k,"spotShadowMap",ze.state.spotShadowMap,$t),ze.state.pointShadowMap.length>0&&_e.setValue(k,"pointShadowMap",ze.state.pointShadowMap,$t)),Y.isSkinnedMesh){_e.setOptional(k,Y,"bindMatrix"),_e.setOptional(k,Y,"bindMatrixInverse");let Re=Y.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),_e.setValue(k,"boneTexture",Re.boneTexture,$t))}Y.isBatchedMesh&&(_e.setOptional(k,Y,"batchingTexture"),_e.setValue(k,"batchingTexture",Y._matricesTexture,$t),_e.setOptional(k,Y,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",Y._indirectTexture,$t),_e.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",Y._colorsTexture,$t));let In=q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&V.update(Y,q,Je),(di||zt.receiveShadow!==Y.receiveShadow)&&(zt.receiveShadow=Y.receiveShadow,_e.setValue(k,"receiveShadow",Y.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(We.envMapIntensity.value=B.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=a_()),di){if(_e.setValue(k,"toneMappingExposure",b.toneMappingExposure),zt.needsLights&&O(We,Oi),gt&&H.fog===!0&&St.refreshFogUniforms(We,gt),St.refreshMaterialUniforms(We,H,ct,Mt,M.state.transmissionRenderTarget[w.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Re=v,ke=0;for(let Gn of M.state.lightProbeGridArray)Gn.texture!==null&&(Re.textures[ke]=Gn.texture,Re.min[ke]=Gn.boundingBox.min,Re.max[ke]=Gn.boundingBox.max,Re.resolution[ke]=Gn.resolution,Re.intensity[ke]=Gn.intensity,ke++);for(let Gn in Re)Re[Gn].length=ke;We.probesSH.value=Re.textures,We.probesMin.value=Re.min,We.probesMax.value=Re.max,We.probesResolution.value=Re.resolution,We.probesIntensity.value=Re.intensity}Ns.upload(k,Ys(zt),We,$t)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ns.upload(k,Ys(zt),We,$t),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&_e.setValue(k,"center",Y.center),_e.setValue(k,"modelViewMatrix",Y.modelViewMatrix),_e.setValue(k,"normalMatrix",Y.normalMatrix),_e.setValue(k,"modelMatrix",Y.matrixWorld),H.uniformsGroups!==void 0){let Re=H.uniformsGroups;for(let ke=0,Gn=Re.length;ke<Gn;ke++){let Wc=Re[ke];It.update(Wc,Je),It.bind(Wc,Je)}}return Je}function O(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function st(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,B,q){let H=qt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=B,qt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let q=qt.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,q=0){G=w,F=B,U=q;let H=null,Y=!1,gt=!1;if(w){let vt=qt.get(w);if(vt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(k.FRAMEBUFFER,vt.__webglFramebuffer),j.copy(w.viewport),$.copy(w.scissor),at=w.scissorTest,yt.viewport(j),yt.scissor($),yt.setScissorTest(at),z=-1;return}else if(vt.__webglFramebuffer===void 0)$t.setupRenderTarget(w);else if(vt.__hasExternalTextures)$t.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(vt.__boundDepthTexture!==Xt){if(Xt!==null&&qt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(w)}}let Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(gt=!0);let Ft=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[B])?H=Ft[B][q]:H=Ft[B],Y=!0):w.samples>0&&$t.useMultisampledRTT(w)===!1?H=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?H=Ft[q]:H=Ft,j.copy(w.viewport),$.copy(w.scissor),at=w.scissorTest}else j.copy(Lt).multiplyScalar(ct).round(),$.copy(Gt).multiplyScalar(ct).round(),at=Yt;if(q!==0&&(H=L),yt.bindFramebuffer(k.FRAMEBUFFER,H)&&yt.drawBuffers(w,H),yt.viewport(j),yt.scissor($),yt.setScissorTest(at),Y){let vt=qt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,vt.__webglTexture,q)}else if(gt){let vt=B;for(let Rt=0;Rt<w.textures.length;Rt++){let Ft=qt.get(w.textures[Rt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Rt,Ft.__webglTexture,q,vt)}}else if(w!==null&&q!==0){let vt=qt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,q)}z=-1};function tt(w){let B=qt.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=xe.textureFormatReadable(w.format),B.__typeReadable=xe.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,q,H,Y,gt,Nt,vt=0){if(!(w&&w.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Ft=yt.getBoundFramebuffer(k.READ_FRAMEBUFFER);yt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);try{let Xt=w.textures[vt],se=Xt.format,Bt=Xt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let Kt=tt(Xt);if(Kt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-H&&q>=0&&q<=w.height-Y&&k.readPixels(B,q,H,Y,xt.convert(se),xt.convert(Bt),gt)}finally{yt.bindFramebuffer(k.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,H,Y,gt,Nt,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(B>=0&&B<=w.width-H&&q>=0&&q<=w.height-Y){let Ft=yt.getBoundFramebuffer(k.READ_FRAMEBUFFER);yt.bindFramebuffer(k.READ_FRAMEBUFFER,Rt);let Xt=w.textures[vt],se=Xt.format,Bt=Xt.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+vt);let Kt=tt(Xt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.bufferData(k.PIXEL_PACK_BUFFER,gt.byteLength,k.STREAM_READ),k.readPixels(B,q,H,Y,xt.convert(se),xt.convert(Bt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(k.READ_FRAMEBUFFER,Ft);let de=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await cu(k,de,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,gt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(be),k.deleteSync(de),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,q=0){let H=Math.pow(2,-q),Y=Math.floor(w.image.width*H),gt=Math.floor(w.image.height*H),Nt=B!==null?B.x:0,vt=B!==null?B.y:0;$t.setTexture2D(w,0),yt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,Nt,vt,Y,gt),yt.unbindTexture()},this.copyTextureToTexture=function(w,B,q=null,H=null,Y=0,gt=0){let Nt,vt,Rt,Ft,Xt,se,Bt,Kt,be,de=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(q!==null)Nt=q.max.x-q.min.x,vt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Xt=q.min.y,se=q.isBox3?q.min.z:0;else{let _e=Math.pow(2,-Y);Nt=Math.floor(w.width*_e),vt=Math.floor(w.height*_e),w.isDataArrayTexture?Rt=de.depth:w.isData3DTexture?Rt=Math.floor(de.depth*_e):Rt=1,Ft=0,Xt=0,se=0}H!==null?(Bt=H.x,Kt=H.y,be=H.z):(Bt=0,Kt=0,be=0);let oe=xt.convert(B.format),Ee=xt.convert(B.type),zt;B.isData3DTexture?($t.setTexture3D(B,0),zt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),zt=k.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),zt=k.TEXTURE_2D),yt.activeTexture(k.TEXTURE0),yt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),yt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),yt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let ze=yt.getParameter(k.UNPACK_ROW_LENGTH),me=yt.getParameter(k.UNPACK_IMAGE_HEIGHT),Bi=yt.getParameter(k.UNPACK_SKIP_PIXELS),Je=yt.getParameter(k.UNPACK_SKIP_ROWS),Zr=yt.getParameter(k.UNPACK_SKIP_IMAGES);yt.pixelStorei(k.UNPACK_ROW_LENGTH,de.width),yt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de.height),yt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ft),yt.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),yt.pixelStorei(k.UNPACK_SKIP_IMAGES,se);let di=w.isDataArrayTexture||w.isData3DTexture,Oi=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let _e=qt.get(w),We=qt.get(B),In=qt.get(_e.__renderTarget),Re=qt.get(We.__renderTarget);yt.bindFramebuffer(k.READ_FRAMEBUFFER,In.__webglFramebuffer),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<Rt;ke++)di&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,Y,se+ke),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.get(B).__webglTexture,gt,be+ke)),k.blitFramebuffer(Ft,Xt,Ft+Nt,Xt+vt,Bt,Kt,Bt+Nt,Kt+vt,k.DEPTH_BUFFER_BIT,k.NEAREST);yt.bindFramebuffer(k.READ_FRAMEBUFFER,null),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||qt.has(w)){let _e=qt.get(w),We=qt.get(B);yt.bindFramebuffer(k.READ_FRAMEBUFFER,I),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,N);for(let In=0;In<Rt;In++)di?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,Y,se+In):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,Y),Oi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.__webglTexture,gt,be+In):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,We.__webglTexture,gt),Y!==0?k.blitFramebuffer(Ft,Xt,Ft+Nt,Xt+vt,Bt,Kt,Bt+Nt,Kt+vt,k.COLOR_BUFFER_BIT,k.NEAREST):Oi?k.copyTexSubImage3D(zt,gt,Bt,Kt,be+In,Ft,Xt,Nt,vt):k.copyTexSubImage2D(zt,gt,Bt,Kt,Ft,Xt,Nt,vt);yt.bindFramebuffer(k.READ_FRAMEBUFFER,null),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Oi?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(zt,gt,Bt,Kt,be,Nt,vt,Rt,oe,Ee,de.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,gt,Bt,Kt,be,de.width,de.height,Rt,oe,de.data):k.texSubImage3D(zt,gt,Bt,Kt,be,Nt,vt,Rt,oe,Ee,de):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,gt,Bt,Kt,Nt,vt,oe,Ee,de.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,gt,Bt,Kt,de.width,de.height,oe,de.data):k.texSubImage2D(k.TEXTURE_2D,gt,Bt,Kt,Nt,vt,oe,Ee,de);yt.pixelStorei(k.UNPACK_ROW_LENGTH,ze),yt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me),yt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bi),yt.pixelStorei(k.UNPACK_SKIP_ROWS,Je),yt.pixelStorei(k.UNPACK_SKIP_IMAGES,Zr),gt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(zt),yt.unbindTexture()},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&$t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$t.setTextureCube(w,0):w.isData3DTexture?$t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$t.setTexture2DArray(w,0):$t.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){F=0,U=0,G=null,yt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var nl=class extends Fe{constructor(t,e,n,s=128){if(e<=0||n<=0||s<=0)throw new Error("THREE.GroundedSkybox: height, radius, and resolution must be positive.");let r=new Ye(n,2*s,s);r.scale(1,1,-1);let a=r.getAttribute("position"),o=new W;for(let l=0;l<a.count;++l)if(o.fromBufferAttribute(a,l),o.y<0){let c=-e*3/2,f=o.y<c?-e/o.y:1-o.y*o.y/(3*c*c);o.multiplyScalar(f),o.toArray(a.array,3*l)}a.needsUpdate=!0,super(r,new vi({map:t,depthWrite:!1}))}};var Ii={version:1,units:"m",frames:{W:{o:[0,0],deg:0},B:{o:[-1.15,9.45],deg:-20.5}},levels:{ground:0,slab:3,floor1:3.3,ceil1:6.3,roof:6.65,parapet:7.26,tower:9},notes:"Room sizes from the written plan. Door, window, parapet and roof-room sizes are estimates from photos.",walls:[{id:"e-kb-front",a:[0,0],b:[2.17,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kitchen",a:[2.17,0],b:[6.425,0],t:.2,z0:3,z1:6.3,m:["render","kitchen"],ops:[{k:"win",s0:1.36,s1:3.03,z0:4.39,z1:5.51}]},{id:"e-step",a:[6.425,0],b:[6.425,1.43],t:.2,z0:3,z1:6.3,m:["render","kitchen"]},{id:"e-salon",a:[6.425,1.43],b:[12.44,1.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:2.275,s1:3.975,z0:4.43,z1:5.53}]},{id:"e-sb-front",a:[12.44,1.43],b:[15.226,1.43],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-side",a:[15.226,1.43],b:[15.226,11.45],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-p1",a:[15.226,2.15],b:[15.226,2.75],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p2",a:[15.226,6.33],b:[15.226,6.93],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p3",a:[15.226,9.65],b:[15.226,10.25],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-w1a",a:[15.226,11.45],b:[13.25,11.45],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-w1b",a:[13.25,11.45],b:[12.2,11.45],t:.2,z0:3,z1:6.3,m:["paint","render"]},{id:"e-parents",f:"B",a:[12.79,6.92],b:[12.79,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.48,s1:2.88,z0:4.35,z1:5.45}]},{id:"e-parents-back",f:"B",a:[12.79,11.43],b:[8.43,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.39,s1:2.99,z0:3.3,z1:5.6}]},{id:"e-fbath",f:"B",a:[8.43,11.43],b:[5.93,11.43],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:1.08,s1:1.68,z0:4.75,z1:5.3,leafs:1},{k:"win",s0:1.13,s1:1.63,z0:5.72,z1:6.08,leafs:1}]},{id:"e-son-back",f:"B",a:[5.93,11.43],b:[1.63,11.43],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"bdoor",s0:1.53,s1:3.13,z0:3.3,z1:5.6}]},{id:"e-son",f:"B",a:[1.63,11.43],b:[1.63,6.47],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:2.03,s1:3.43,z0:4.35,z1:5.45}]},{id:"e-daughter",f:"B",a:[1.63,6.47],b:[1.63,2.78],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.22,s1:2.62,z0:4.35,z1:5.45}]},{id:"t-far",f:"B",a:[6.07,2.78],b:[1.63,2.78],t:.1,z0:0,z1:6.3,m:["wallpaper","stairwall"]},{id:"t-far2",f:"B",a:[6.07,2.68],b:[1.05,2.68],t:.1,z0:0,z1:6.3,m:["stairwall","stairwall"]},{id:"t-far3",f:"B",a:[1.63,2.78],b:[1.05,2.78],t:.1,z0:0,z1:6.3,m:["render","render"]},{id:"t-far4",f:"B",a:[1.05,2.78],b:[0,2.78],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"],ops:[{k:"win",s0:.55,s1:1.05,z0:3.1,z1:4.6,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:3.1,z1:4.6,leafs:1,plain:1}]},{id:"t-near1",f:"B",a:[0,0],b:[1.05,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-near2",f:"B",a:[1.05,0],b:[3.363,0],t:.2,z0:0,z1:6.3,m:["render","stairwall"]},{id:"t-near3g",f:"B",a:[3.363,0],b:[4.53,0],t:.2,z0:0,z1:3,m:["render","stairwall"]},{id:"t-near3",f:"B",a:[3.363,0],b:[6.07,0],t:.2,z0:3,z1:6.3,m:["bath","stairwall"]},{id:"e-recess",a:[2,8.27],b:[2,6.75],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.5,s1:.9,z0:4.9,z1:5.45,leafs:1}]},{id:"e-pantry-end",a:[2,6.75],b:[0,6.75],t:.2,z0:3,z1:6.3,m:["render","marble"]},{id:"e-pantry",a:[0,6.75],b:[0,4.01],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:.84,s1:1.87,z0:4.59,z1:5.58}]},{id:"e-kb-low2",a:[0,4.01],b:[0,2.06],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kb-pillar",a:[0,2.06],b:[0,1.22],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-kb-low1",a:[0,1.22],b:[0,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"i-balc-pantry",a:[.2,4.01],b:[2.17,4.01],t:.15,z0:3.3,z1:6.3,m:["render","marble"]},{id:"i-k-balc",a:[2.32,.2],b:[2.32,4.08],t:.15,z0:3.3,z1:6.3,m:["kitchen","render"],ops:[{k:"gdoor",s0:2.7,s1:3.55,z0:3.3,z1:5.45,hinge:1}]},{id:"i-k-pantry",a:[2.32,4.08],b:[2.32,5.93],t:.15,z0:3.3,z1:6.3,m:["kitchen","marble"],ops:[{k:"fold",s0:.7,s1:1.47,z0:3.3,z1:5.4}]},{id:"i-pantry-gb",a:[2.32,5.93],b:[2.32,6.75],t:.12,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-k-gb",a:[2.32,5.93],b:[5,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","bath"]},{id:"i-k-hall",a:[5,5.93],b:[6.36,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","paint"],ops:[{k:"glazed",s0:.3,s1:1.15,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-k-salon",a:[6.22,5.93],b:[6.22,1.43],t:.2,z0:3.3,z1:6.3,m:["kitchen","paint"]},{id:"i-salon-hall",a:[6.36,5.78],b:[7.9,5.78],t:.28,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.36,s1:1.21,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-salon-winter",a:[7.9,5.78],b:[12.2,5.78],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"iwin",s0:1.6,s1:3.2,z0:4.2,z1:5.449999999999999}]},{id:"i-winter-hall",a:[7.9,5.91],b:[7.9,9.83],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.5,s1:2.4,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-winter-back0",a:[7.77,9.83],b:[8.05,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-winter-back",a:[8.05,9.83],b:[12.2,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-salon-balc",a:[12.4,1.63],b:[12.4,5.84],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.5,s1:3.1,z0:3.3,z1:5.6}]},{id:"i-winter-balc",a:[12.4,5.84],b:[12.4,9.88],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.25,s1:2.85,z0:3.3,z1:5.6}]},{id:"i-pbath-balc",a:[12.4,9.88],b:[12.4,11.25],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.45,s1:.95,z0:4.9,z1:5.5,leafs:1}]},{id:"i-gb-hall",a:[5.05,6.03],b:[4.64,7.29],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.32,s1:1.04,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-entry",f:"B",a:[6.2,0],b:[6.2,2.74],t:.13,z0:3.3,z1:6.3,m:["paint","stairwall"],ops:[{k:"iron",s0:.32,s1:1.57,z0:3.3,z1:5.52,hinge:1,swing:-1}]},{id:"i-entry2",f:"B",a:[6.2,2.74],b:[6.2,3.36],t:.13,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-corr-door",f:"B",a:[6.2,3.3],b:[8.3,3.3],t:.12,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.5,s1:1.4,z0:3.3,z1:5.4,hinge:0,swing:1}]},{id:"i-daughter-corr",f:"B",a:[6.2,3.36],b:[6.2,6.42],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.9,s1:2.75,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-daughter-son",f:"B",a:[1.83,6.42],b:[6.2,6.42],t:.1,z0:3.3,z1:6.3,m:["paint","marble"]},{id:"i-son-corr",f:"B",a:[5.93,6.52],b:[5.93,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","marble"],ops:[{k:"panel",s0:.25,s1:1.1,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-son-bath",f:"B",a:[5.93,7.95],b:[5.93,11.23],t:.1,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-corr-bath",f:"B",a:[5.93,7.95],b:[8.53,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.45,s1:1.2,z0:3.3,z1:5.35,hinge:0,swing:1}]},{id:"i-pbath-corr",f:"B",a:[8.53,3.6],b:[8.53,6.34],t:.1,z0:3.3,z1:6.3,m:["bath","paint"]},{id:"i-parents-corr",f:"B",a:[8.53,6.34],b:[8.53,8],t:.1,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.28,s1:1.13,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-parents-bath",f:"B",a:[8.53,8],b:[8.53,11.23],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-pbath-parents",f:"B",a:[8.53,6.28],b:[11.75,6.28],t:.12,z0:3.3,z1:6.3,m:["bath","paint"],ops:[{k:"panel",s0:.22,s1:.92,z0:3.3,z1:5.3,hinge:0,swing:-1}]},{id:"sb1",f:"B",a:[5.93,11.43],b:[5.93,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb2",f:"B",a:[5.93,13.13],b:[1.63,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb3",f:"B",a:[1.63,13.13],b:[1.63,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb4",f:"B",a:[1.95,13.13],b:[1.63,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"pb1",f:"B",a:[12.79,11.43],b:[12.79,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb2",f:"B",a:[12.79,13.13],b:[8.35,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb3",f:"B",a:[8.35,13.13],b:[8.35,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb4",f:"B",a:[12.79,13.13],b:[12.47,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"g-work-side",f:"B",a:[1.63,11.43],b:[1.63,2.78],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-back",f:"B",a:[6.2,11.43],b:[1.63,11.43],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-front",f:"B",a:[6.2,2.88],b:[6.2,11.43],t:.15,z0:0,z1:3,m:["block","plaster"],ops:[{k:"black",s0:1.9,s1:2.8,z0:0,z1:2.1,hinge:0,swing:1}]},{id:"g-low",f:"B",a:[12.79,11.43],b:[6.2,11.43],t:.15,z0:0,z1:1.3,m:["block","block"]},{id:"g-ent",f:"B",a:[1.1,.2],b:[1.1,2.58],t:.22,z0:0,z1:.55,m:["stone","stone"]},{id:"r-far",f:"B",a:[6.2,2.78],b:[0,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof"},{id:"r-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:.55,s1:1.05,z0:6.45,z1:7.9,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:6.45,z1:7.9,leafs:1,plain:1}]},{id:"r-near",f:"B",a:[0,0],b:[6.2,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"black",s0:4.85,s1:5.7,z0:6.65,z1:8.6,hinge:0,swing:-1}]},{id:"r-back",f:"B",a:[6.2,0],b:[6.2,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:1.7,s1:2.2,z0:7.5,z1:8.05,leafs:1,plain:1}]}],rooms:[{id:"kitchen",name:"\u0627\u0644\u0645\u0637\u0628\u062E",size:"5.73 \xD7 3.90",at:[4.3,3],floor:"woodtile",poly:[[2.25,.1],[6.32,.1],[6.32,5.99],[2.25,5.99]]},{id:"pantry",name:"\u0627\u0644\u0645\u0648\u0646\u0629",size:"2.34 \xD7 1.97",at:[1.2,5.4],floor:"woodtile",poly:[[.1,4.08],[2.25,4.08],[2.25,6.65],[.1,6.65]]},{id:"kbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0645\u0637\u0628\u062E",size:"3.81 \xD7 1.97",at:[1.1,2.2],floor:"balcony",out:1,poly:[[.1,.1],[2.25,.1],[2.25,4.08],[.1,4.08]]},{id:"salon",name:"\u0627\u0644\u0635\u0627\u0644\u0648\u0646",size:"5.78 \xD7 4.15",at:[9,3.6],floor:"tile",poly:[[6.32,1.5],[12.3,1.5],[12.3,5.85],[6.32,5.85]]},{id:"winter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",size:"4.30 \xD7 3.92",at:[9.2,8.6],floor:"tile",poly:[[7.84,5.85],[12.3,5.85],[12.3,9.88],[7.84,9.88]]},{id:"sbalc",name:"\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",size:"9.87 \xD7 2.80",at:[13.7,6.5],floor:"balcony",out:1,poly:[[12.3,1.5],[15.1,1.5],[15.1,11.35],[12.3,11.35]]},{id:"gbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[3.3,6.9],floor:"bathfloor",poly:[[2.1,5.99],[5,5.99],[5,6.05],[6.13,.1,"B"],[3.4,.1,"B"],[2.1,8.3]]},{id:"hall",name:"\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",size:"2.76 \xD7 3.42",at:[6.4,7.8],floor:"tile",poly:[[5,6.05],[5,5.99],[6.32,5.99],[6.32,5.85],[7.84,5.85],[7.84,9.72],[6.13,3.36,"B"],[6.13,.1,"B"]]},{id:"corr",name:"\u0643\u0648\u0631\u064A\u062F\u0648\u0631 \u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645",size:"2.24 \u0639\u0631\u0636",at:[7.2,5.2,"B"],floor:"tile",poly:[[6.13,3.36,"B"],[8.35,3.36,"B"],[8.48,3.55,"B"],[8.48,8,"B"],[5.88,8,"B"],[5.88,6.47,"B"],[6.13,6.47,"B"]]},{id:"daughter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",size:"4.24 \xD7 3.64",at:[4.6,4.9,"B"],floor:"tile",poly:[[1.73,2.73,"B"],[6.13,2.73,"B"],[6.13,6.47,"B"],[1.73,6.47,"B"]]},{id:"son",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.70 \xD7 4.00",at:[3.9,8.8,"B"],floor:"tile",poly:[[1.73,6.47,"B"],[5.88,6.47,"B"],[5.88,11.33,"B"],[1.73,11.33,"B"]]},{id:"fbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",size:"3.23 \xD7 2.50",at:[6.8,9,"B"],floor:"bathfloor",ceil:5.55,poly:[[5.88,8,"B"],[8.48,8,"B"],[8.48,11.33,"B"],[5.88,11.33,"B"]]},{id:"parents",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.82 \xD7 4.06",at:[9.9,7.3,"B"],floor:"tile",poly:[[8.48,6.34,"B"],[11.7,6.34,"B"],[13.2,11.38],[12.69,6.92,"B"],[12.69,11.33,"B"],[8.48,11.33,"B"]]},{id:"pbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[9.9,5.2,"B"],floor:"bathfloor",poly:[[8,9.88],[12.3,9.88],[12.3,11.35],[11.75,6.34,"B"],[8.48,6.34,"B"],[8.48,3.63,"B"]]},{id:"sonbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.10 \xD7 1.55",at:[3.5,12.2,"B"],floor:"balcony",out:1,poly:[[1.7,11.33,"B"],[5.85,11.33,"B"],[5.85,13.05,"B"],[1.7,13.05,"B"]]},{id:"parbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.15 \xD7 1.55",at:[10.6,12.2,"B"],floor:"balcony",out:1,poly:[[8.43,11.33,"B"],[12.7,11.33,"B"],[12.7,13.05,"B"],[8.43,13.05,"B"]]}],outline:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"],[6.1,2.78,"B"],[6.1,0,"B"],[3.363,0,"B"],[2,6.75],[0,6.75]],roofRail:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"]],roofRail2:[[3.363,0,"B"],[2,6.75],[0,6.75],[0,0]],stairs:{f:"B",x0:1.53,x1:4.53,far:.2,near:6.07,risers:11,low:[.2,1.33],high:[1.45,2.58]},columns:[["C1",.1,1.59,1],["C2",.1,5.99,1],["C3",2.225,1.59,1],["C4",2.225,5.99,1],["C5",6.325,1.59,1],["C6",6.325,5.99,1],["C7",7.926,1.59,0],["C8",7.926,5.9,1],["C9",7.926,9.1,1],["C10",12.23,2.45,1],["C11",12.23,6.2,1],["C12",12.23,9.5,1],["C13",15.126,2.45,1],["C14",15.126,6.235,1],["C15",15.126,9.548,1],["C16",1.73,3.2,1,"B"],["C17",6.1,3.3,1,"B"],["C18",1.73,6.5,1,"B"],["C19",6.1,6.9,1,"B"],["C20",1.73,11,1,"B"],["C21",6.1,11,1,"B"],["C22",4,6.5,1,"B"],["C23",8.5,7.6,1,"B"],["C24",8.5,11,1,"B"],["C25",12.69,7.5,1,"B"],["C26",12.69,11,1,"B"]],wallW1:{a:[15.226,11.45],b:[12,11.45],t:.2}};var Uc=Math.PI/180;function un(i){let t=Ii.frames[i||"W"],e=t.deg*Uc,n=Math.cos(e),s=Math.sin(e);return{c:n,s,p:(r,a)=>[t.o[0]+n*r-s*a,t.o[1]+s*r+n*a],a:e}}var ni=i=>un(i[2]).p(i[0],i[1]),ue=(i,t,e)=>new W(i,e,-t),Nc=class{constructor(){this.list=[]}chart(t,e,n,s){let r={mat:t,g:e,w:Math.max(n,.02),h:Math.max(s,.02),q:[]};return this.list.push(r),r}quad(t,e,n,s,r,a,o,l){let c=n.distanceTo(s),f=n.distanceTo(a),g=this.chart(t,e,c,f);return this.add(g,[n,s,r,a],[[0,0],[c,0],[c,f],[0,f]],o),g}add(t,e,n,s){t.q.push({v:e,st:n,uv:s||n,i:[0,1,2,0,2,3]})}poly(t,e,n,s,r,a=0){let o=n.map(h=>new bt(h[0],h[1]));Xn.area(o)<0&&o.reverse();let l=o.map(h=>h.x),c=o.map(h=>h.y),f=Math.min(...l),g=Math.min(...c),p=this.chart(t,e,Math.max(...l)-f,Math.max(...c)-g),m=Xn.triangulateShape(o,[]),y=[];for(let h of m)r?y.push(h[0],h[1],h[2]):y.push(h[0],h[2],h[1]);let T=Math.cos(-a),x=Math.sin(-a);return p.q.push({v:o.map(h=>ue(h.x,h.y,s)),st:o.map(h=>[h.x-f,h.y-g]),uv:o.map(h=>[T*h.x-x*h.y,x*h.x+T*h.y]),i:y}),p}pack(t,e){let n=[...this.list].sort((o,l)=>l.h*(l.ps||1)-o.h*(o.ps||1)),s=2,r=2,a=0;for(let o of n){let l=t*(o.ps||1);o.pw=Math.ceil(o.w*l)+1,o.ph=Math.ceil(o.h*l)+1,s+o.pw+3>e&&(s=2,r+=a+3,a=0),o.x=s,o.y=r,s+=o.pw+3,a=Math.max(a,o.ph)}if(this.used=r+a,this.size=e,this.px=t,this.used>e)throw new Error("atlas overflow "+this.used)}geometries(){let t={};for(let n of this.list){let s=n.mat+"|"+n.g,r=t[s]||(t[s]={pos:[],nor:[],uv:[],uv1:[],idx:[]});for(let a of n.q){let o=r.pos.length/3,l=new W().subVectors(a.v[a.i[1]],a.v[a.i[0]]).cross(new W().subVectors(a.v[a.i[2]],a.v[a.i[0]])).normalize();a.v.forEach((c,f)=>{r.pos.push(c.x,c.y,c.z),r.nor.push(l.x,l.y,l.z),r.uv.push(a.uv[f][0],a.uv[f][1]),r.uv1.push((n.x+.5+a.st[f][0]/n.w*(n.pw-1))/this.size,(n.y+.5+a.st[f][1]/n.h*(n.ph-1))/this.size)});for(let c of a.i)r.idx.push(o+c)}}let e={};for(let n in t){let s=t[n],r=new en;r.setAttribute("position",new ve(s.pos,3)),r.setAttribute("normal",new ve(s.nor,3)),r.setAttribute("uv",new ve(s.uv,2)),r.setAttribute("uv1",new ve(s.uv1,2)),r.setIndex(s.idx),e[n]=r}return e}},Ku={kitchen:3.3,bath:3.3,marble:3.3,wallpaper:3.3,paint:3.3,stairwall:0};function Qu(i=Ii){let t=new Nc,e=[],n=[],s=[],r=[],a=[],o=(b,R,A,L={})=>(e.push({geo:b,mat:R,g:A,...L}),b),l=i.walls.map(b=>{let R=un(b.f),A=R.p(...b.a),L=R.p(...b.b),I=Math.hypot(L[0]-A[0],L[1]-A[1]);return{o:b,a:A,L:I,dx:(L[0]-A[0])/I,dy:(L[1]-A[1])/I}});function c(b,R,A,L,I,N,F,U){for(let G of[-.02,.02]){let z=R[0]+A*(N+G)-L*I/2,X=R[1]+L*(N+G)+A*I/2;for(let j of l){if(j.o===b||j.o.z0>F+.31||j.o.z1<U-.01)continue;let $=z-j.a[0],at=X-j.a[1],J=$*j.dx+at*j.dy,K=-$*j.dy+at*j.dx;if(J>=-.001&&J<=j.L+.001&&K>=-.001&&K<=j.o.t+.001)return!0}}return!1}function f(b){let R=un(b.f),A=R.p(...b.a),L=R.p(...b.b),I=Math.hypot(L[0]-A[0],L[1]-A[1]),N=(L[0]-A[0])/I,F=(L[1]-A[1])/I,U=b.g||(b.z1<=3?"ground":"first"),G=b.t,z=(mt,pt,Ct)=>ue(A[0]+N*mt-F*pt,A[1]+F*mt+N*pt,Ct),X={A,dx:N,dy:F,t:G,L:I,z0:b.z0,g:U,X:z,ang:Math.atan2(F,N)},j=b.ops||[],$=b.z0,at=b.z1,J=[...new Set([0,I,...j.flatMap(mt=>[mt.s0,mt.s1])])].sort((mt,pt)=>mt-pt),K=[...new Set([$,at,...j.flatMap(mt=>[mt.z0,mt.z1])])].filter(mt=>mt>=$&&mt<=at).sort((mt,pt)=>mt-pt),Q=(mt,pt)=>j.some(Ct=>Ct.s0<mt&&mt<Ct.s1&&Ct.z0<pt&&pt<Ct.z1),Mt=A[0]*N+A[1]*F,ct=b.m,kt=t.chart(ct[0],U,I,at-$),ge=t.chart(ct[1],U,I,at-$),Lt=Ku[ct[0]]??0,Gt=Ku[ct[1]]??0;for(let mt=0;mt<J.length-1;mt++){let pt=J[mt],Ct=J[mt+1],Ut=null,Wt=(k,Ht)=>{t.add(kt,[z(pt,0,k),z(Ct,0,k),z(Ct,0,Ht),z(pt,0,Ht)],[[pt,k-$],[Ct,k-$],[Ct,Ht-$],[pt,Ht-$]],[[Mt+pt,k-Lt],[Mt+Ct,k-Lt],[Mt+Ct,Ht-Lt],[Mt+pt,Ht-Lt]]),t.add(ge,[z(Ct,G,k),z(pt,G,k),z(pt,G,Ht),z(Ct,G,Ht)],[[I-Ct,k-$],[I-pt,k-$],[I-pt,Ht-$],[I-Ct,Ht-$]],[[-Mt-Ct,k-Gt],[-Mt-pt,k-Gt],[-Mt-pt,Ht-Gt],[-Mt-Ct,Ht-Gt]])};for(let k=0;k<K.length-1;k++)Q((pt+Ct)/2,(K[k]+K[k+1])/2)?(Ut&&Wt(...Ut),Ut=null):Ut=Ut?[Ut[0],K[k+1]]:[K[k],K[k+1]];Ut&&Wt(...Ut)}let Yt=ct[0]==="band"?"band":ct[0]==="render"?"render":"paint",et=(mt,pt,Ct,Ut,Wt=Yt)=>t.quad(Wt,U,mt,pt,Ct,Ut),dt=.004;!b.noEnds&&!c(b,A,N,F,G,0,$,at)&&et(z(dt,G,$),z(dt,0,$),z(dt,0,at),z(dt,G,at),ct[1]==="block"?"block":Yt),!b.noEnds&&!c(b,A,N,F,G,I,$,at)&&et(z(I-dt,0,$),z(I-dt,G,$),z(I-dt,G,at),z(I-dt,0,at),ct[0]==="block"?"block":Yt),et(z(0,0,at),z(I,0,at),z(I,G,at),z(0,G,at),at<4?ct[0]:"cut"),$>0&&$!==3.3&&$!==6.3&&et(z(0,G,$),z(I,G,$),z(I,0,$),z(0,0,$));for(let mt of j){let{s0:pt,s1:Ct,z0:Ut,z1:Wt}=mt;et(z(pt,0,Ut),z(pt,G,Ut),z(pt,G,Wt),z(pt,0,Wt)),et(z(Ct,G,Ut),z(Ct,0,Ut),z(Ct,0,Wt),z(Ct,G,Wt)),et(z(pt,G,Wt),z(Ct,G,Wt),z(Ct,0,Wt),z(pt,0,Wt)),Ut>$+.01&&et(z(pt,0,Ut),z(Ct,0,Ut),z(Ct,G,Ut),z(pt,G,Ut))}if($>=2.9&&at===6.3&&!b.noEnds){for(let[mt,pt]of ct.entries())if(["paint","marble","wallpaper"].includes(pt)){let Ct=j.filter(k=>k.z0<=3.3+.01&&k.k!=="win"&&k.k!=="iwin").sort((k,Ht)=>k.s0-Ht.s0),Ut=.01,Wt=(k,Ht)=>{Ht-k>.06&&g(X,k,Ht,mt?G:-.012,mt?G+.012:0,3.3,3.3+.08,"skirt")};for(let k of Ct)Wt(Ut,k.s0-.08),Ut=k.s1+.08;Wt(Ut,I-.01);for(let k of Ct)if(k.k!=="bdoor"&&pt==="paint"){let Ht=k.hinge?k.s0-.2:k.s1+.2;Ht>.1&&Ht<I-.1&&g(X,Ht-.06,Ht+.06,mt?G:-.01,mt?G+.01:0,3.3+1.15,3.3+1.23,"white",.004)}}}let lt=(mt,pt,Ct,Ut,Wt={})=>{let k=G/2;s.push({a:[A[0]+N*mt-F*k,A[1]+F*mt+N*k],b:[A[0]+N*pt-F*k,A[1]+F*pt+N*k],r:k,z0:Ct,z1:Ut,...Wt})},_t=0;for(let mt of[...j].sort((pt,Ct)=>pt.s0-Ct.s0))mt.s0>_t&&lt(_t,mt.s0,$,at),_t=Math.max(_t,mt.s1),mt.k==="win"||mt.k==="iwin"?lt(mt.s0,mt.s1,$,at):(mt.z0>$+.01&&lt(mt.s0,mt.s1,$,mt.z0),mt.z1<at&&lt(mt.s0,mt.s1,mt.z1,at));_t<I&&lt(_t,I,$,at);let wt={A,dx:N,dy:F,t:G,L:I,z0:$,g:U,X:z,ang:Math.atan2(F,N)};for(let mt of j)p(b,mt,wt,lt)}function g(b,R,A,L,I,N,F,U,G=0){let z=G?zn(A-R,F-N,I-L,G):new nn(A-R,F-N,I-L);z.rotateY(b.ang);let X=b.X((R+A)/2,(L+I)/2,(N+F)/2);return z.translate(X.x,X.y,X.z),o(z,U,b.g)}function p(b,R,A,L){let{s0:I,s1:N,z0:F,z1:U}=R,G=A.t;if(R.k==="win"||R.k==="bdoor"){let $=R.k==="bdoor";g(A,I-.09,N+.09,-.03,.04,U,U+.09,"trim"),g(A,I-.09,I,-.03,.04,F,U,"trim"),g(A,N,N+.09,-.03,.04,F,U,"trim"),$||g(A,I-.09-.03,N+.09+.03,-.07,.06,F-.06,F,"trim"),g(A,I,N,.1-.02,.1+.05,U-.05,U,"alu"),g(A,I,N,.1-.02,.1+.05,F,F+($?.03:.05),"alu"),g(A,I,I+.05,.1-.02,.1+.05,F,U,"alu"),g(A,N-.05,N,.1-.02,.1+.05,F,U,"alu");let at=R.leafs||2;if($){let J=(N-I-.1)/2;for(let K of[0,1])n.push({kind:"bal",hinge:A.X(K?N-.05:I+.05,.1+.015,F+.03),ang:A.ang+(K?Math.PI:0),w:J,h:U-F-.09,dir:K?1:-1,g:A.g,pair:b.id+I,name:b.id});s.push({...m(A,I,N,F,U),door:b.id+I})}else{for(let J=1;J<at;J++){let K=I+(N-I)*J/at;g(A,K-.03,K+.03,.1-.01,.1+.045,F,U,"alu")}o(y(A,I,N,.1+.02,F,U),"glass",A.g)}!R.plain&&!$&&x(A,I,N,F+($?.03:0),U-($?.05:0),$),G>.15&&!$&&g(A,I-.02,N+.02,G-.01,G+.05,F-.03,F,"marbleS")}else if(R.k==="iwin"){g(A,I-.02,N+.02,-.03,G+.03,U-.06,U+.02,"blackwood"),g(A,I-.02,N+.02,-.03,G+.03,F-.02,F+.06,"blackwood");for(let X of[I-.02,(I+N)/2-.03,N-.04])g(A,X,X+.06,-.03,G+.03,F,U,"blackwood");o(y(A,I,N,G/2,F,U),"frost",A.g)}else{let z=R.k==="iron",X=R.k==="black",j=z?"iron":X?"blackmetal":R.k==="gdoor"?"alu":"wood",$=X||R.k==="gdoor"?.05:.075;for(let[Mt,ct]of[[-.02,0],[G,G+.02]])g(A,I-$,I+.02,Mt,ct,F,U+$,j),g(A,N-.02,N+$,Mt,ct,F,U+$,j),g(A,I+.02,N-.02,Mt,ct,U-.02,U+$,j);g(A,I,I+.03,0,G,F,U,j),g(A,N-.03,N,0,G,F,U,j),g(A,I+.03,N-.03,0,G,U-.03,U,j);let at=R.swing||1,J=at>0?G-.02:.02,K=R.hinge,Q=K?N-.035:I+.035;if(z){let ct=N-I-.07-.86;n.push({kind:"iron",hinge:A.X(Q,J,F),ang:A.ang+(K?Math.PI:0),w:.86,h:U-F-.035,dir:(K?-1:1)*at,g:A.g,pair:b.id+I,name:b.id}),n.push({kind:"iron2",hinge:A.X(K?I+.035:N-.035,J,F),ang:A.ang+(K?0:Math.PI),w:ct,h:U-F-.035,dir:0,g:A.g,pair:null,name:b.id})}else n.push({kind:R.k,hinge:A.X(Q,J,F),ang:A.ang+(K?Math.PI:0),w:N-I-.07,h:U-F-.035,dir:(K?-1:1)*at,g:A.g,pair:b.id+I,name:b.id});s.push({...m(A,I,N,F,U),door:b.id+I})}}let m=(b,R,A,L,I)=>{let N=b.t/2;return{a:[b.A[0]+b.dx*R-b.dy*N,b.A[1]+b.dy*R+b.dx*N],b:[b.A[0]+b.dx*A-b.dy*N,b.A[1]+b.dy*A+b.dx*N],r:.05,z0:L,z1:I}};function y(b,R,A,L,I,N){let F=new qe(A-R,N-I);F.rotateY(b.ang);let U=b.X((R+A)/2,L,(I+N)/2);return F.translate(U.x,U.y,U.z),F}function T(b,R,A,L=4){for(let I=0;I<R.length-1;I++){let N=new W().subVectors(R[I+1],R[I]),F=N.length(),U=new sn(A,A,F,L,1,!0);U.applyQuaternion(new je().setFromUnitVectors(new W(0,1,0),N.normalize())),U.translate((R[I].x+R[I+1].x)/2,(R[I].y+R[I+1].y)/2,(R[I].z+R[I+1].z)/2),b.push(U)}}function x(b,R,A,L,I){let N=[],F=Math.max(3,Math.round((A-R)/.13)),U=.035;for(let z=0;z<=F;z++){let X=R+.02+(A-R-.04)*z/F;T(N,[b.X(X,U,L),b.X(X,U,I)],.007)}for(let z of[L+.06,I-.06])T(N,[b.X(R,U,z),b.X(A,U,z)],.008);let G=(L+I)/2;for(let z=1;z<F;z+=2){let X=R+.02+(A-R-.04)*z/F,j=(A-R)/F*.8;for(let $ of[-1,1]){let at=[];for(let J=0;J<=10;J++){let K=J/10*Math.PI*2;at.push(b.X(X+j*Math.cos(K)*.8,U,G+$*j*1.4+j*1.2*Math.sin(K)))}T(N,at,.006,3)}}o(dn(N),"ironwork",b.g)}function h(b,R,A,L){let I=[],N=A-R,F=[[0,0],[.12,0],[.25,.07],[.42,.125],[.58,.09],[.72,.015],[.86,-.02],[1,0]];for(let U=0;U<b.length-1;U++){let G=ni(b[U]),z=ni(b[U+1]),X=Math.hypot(z[0]-G[0],z[1]-G[1]),j=(z[0]-G[0])/X,$=(z[1]-G[1])/X;T(I,[ue(G[0],G[1],A),ue(z[0],z[1],A)],.02,8),T(I,[ue(G[0],G[1],R+.07),ue(z[0],z[1],R+.07)],.012);let at=Math.round(X/.115);for(let J=0;J<=at;J++){let K=G[0]+j*X*J/at,Q=G[1]+$*X*J/at;T(I,F.map(([Mt,ct])=>ue(K+$*ct,Q-j*ct,R+N*Mt)),.0085,4)}}o(dn(I),"ironwork",L)}i.walls.forEach(f);for(let b of i.rooms){let R=b.poly.map(ni),A=b.poly[0][2]==="B"?i.frames.B.deg*Uc:0;t.poly(b.floor,"first",R,3.3,!0,A),t.poly(b.out?"render":"ceil","roof",R,(b.ceil||6.3)-.006,!1,A),r.push({p:R,z:3.3})}let u=i.outline.map(ni),_=t.poly("soffit","ground",u,3,!1);t.poly("roof","roof",u.map(b=>b),6.65,!0),r.push({p:u,z:6.65});function v(b,R){let A=b.map(ni),L=A.length;for(let I=0;I<L-1;I++){let N=A[I],F=A[I+1],U=Math.hypot(F[0]-N[0],F[1]-N[1]),G=(F[0]-N[0])/U,z=(F[1]-N[1])/U,X=.06,j=(Q,Mt,ct)=>(Mt[0]-Q[0])*(ct[1]-Mt[1])-(Mt[1]-Q[1])*(ct[0]-Mt[0]),$=I>0&&j(A[I-1],N,F)>0||I===0?X:-X-.2+.2,at=I<L-2&&j(N,F,A[I+2])>0||I===L-2?X:-X,J=[N[0]+z*X-G*($>0?X:-X),N[1]-G*X-z*($>0?X:-X)],K=[F[0]+z*X+G*(at>0?X:-X),F[1]-G*X+z*(at>0?X:-X)];f({id:"par",a:J,b:K,t:.26,z0:6.3-.01,z1:7.26,m:["band","band"],g:"roof",noEnds:1})}}v(i.roofRail),v(i.roofRail2);let S=(b,R)=>un("B").p(b,R);{let R=[S(-.14,-.14),S(6.34,-.14),S(6.34,2.92),S(-.14,2.92)];t.poly("band","roof",R,9,!0),t.poly("band","roof",R,8.48,!1);for(let A=0;A<4;A++){let L=R[A],I=R[(A+1)%4];t.quad("band","roof",ue(...L,8.48),ue(...I,8.48),ue(...I,9),ue(...L,9))}}for(let[b,R]of[[0,.2],[2.58,2.78]]){let A=new Mi;A.moveTo(0,1.36);for(let F=0;F<=12;F++){let U=F/12*Math.PI/2;A.lineTo(1*Math.sin(U),1.36-.75*(1-Math.cos(U)))}A.lineTo(1.06,0),A.lineTo(1.35,0),A.lineTo(1.35,1.36);let L=new Xi(A,{depth:R-b,bevelEnabled:!1});L.applyMatrix4(new pe().makeRotationY(un("B").a));let I=S(0,R),N=ue(I[0],I[1],0);L.translate(N.x,0,N.z),o(L,"render","ground")}{let b=i.stairs,R=b.risers,A=(b.x1-b.x0)/(R-1),L=(G,z,X,j,$,at,J,K)=>{let Q=[S(G,X),S(z,X),S(z,j),S(G,j)];t.poly(J,K,Q,at,!0,un("B").a);for(let Mt=0;Mt<4;Mt++){let ct=Q[Mt],kt=Q[(Mt+1)%4];t.quad(J,K,ue(...ct,$),ue(...kt,$),ue(...kt,at),ue(...ct,at),null)}return Q},I=(G,z,X,j,$)=>{let at=(X-z)/R;for(let Gt=1;Gt<R;Gt++){let Yt=j<0?[b.x1-A*Gt,b.x1-A*(Gt-1)]:[b.x0+A*(Gt-1),b.x0+A*Gt],et=z+at*Gt;L(Yt[0],Yt[1],G[0],G[1],et-at,et-.03,"stone2",$),L(Yt[0]-(j>0?.03:0),Yt[1]+(j<0?.03:0),G[0],G[1],et-.03,et,"terrazzo",$)}let J=j<0?[b.x1,b.x0]:[b.x0,b.x1],K=z-.1,Q=X-at-.1,Mt=S(J[0],G[0]),ct=S(J[0],G[1]),kt=S(J[1],G[1]),ge=S(J[1],G[0]),Lt=[ue(...Mt,K),ue(...ct,K),ue(...kt,Q),ue(...ge,Q)];j<0?t.quad("stairwall",$,Lt[1],Lt[0],Lt[3],Lt[2]):t.quad("stairwall",$,Lt[0],Lt[1],Lt[2],Lt[3]);for(let Gt of G){let Yt=S(J[0],Gt),et=S(J[1],Gt),dt=[ue(...Yt,K),ue(...et,Q),ue(...et,X-at),ue(...Yt,z)],lt=t.chart("stairwall",$,3.4,2),_t=Gt===G[0]==j>0;lt.q.push({v:dt,st:[[0,0],[3,1.3],[3,1.8],[0,.4]],uv:[[0,0],[3,1.3],[3,1.8],[0,.4]],i:_t?[0,1,2,0,2,3]:[0,2,1,0,3,2]})}a.push({f:"B",x0:b.x0,x1:b.x1,y:G,z0:j<0?X:z,z1:j<0?z:X,n:R})},N=(G,z,X,j)=>{let $=L(G,z,.18,2.6,X-.16,X,"terrazzo",j);t.poly("stairwall",j,$,X-.161,!1),r.push({p:$,z:X})};I(b.high,0,1.65,-1,"first"),N(b.far,b.x0,1.65,"first"),I(b.low,1.65,3.3,1,"first"),N(b.x1,b.near+.1,3.3,"first");let F=3.3+(6.65-3.3)/2;I(b.high,3.3,F,-1,"first"),N(b.far,b.x0,F,"first"),I(b.low,F,6.65,1,"roof"),N(b.x1,b.near,6.65,"roof"),r.push({p:[S(4.5,-.3),S(6.1,-.3),S(6.1,.3),S(4.5,.3)],z:6.65}),t.poly("terrazzo","ground",[S(4.3,1.3),S(6.2,1.3),S(6.2,2.68),S(4.3,2.68)],.02,!0,un("B").a),s.push({a:S(b.x1,1.4),b:S(b.x0,1.4),r:.05,z0:0,z1:8.4}),s.push({a:S(b.x1+.02,1.45),b:S(b.x1+.02,2.6),r:.05,z0:6.65-.2,z1:6.65+2});let U=[];for(let G of[1.5,2,2.55])T(U,[ue(...S(b.x1+.03,G),6.65),ue(...S(b.x1+.03,G),6.65+.95)],.018,8);for(let G of[.5,.95])T(U,[ue(...S(b.x1+.03,1.5),6.65+G),ue(...S(b.x1+.03,2.55),6.65+G)],.018,8);o(dn(U),"ironwork","roof")}let M=(b,R,A,L,I,N,F,U,G,z)=>{let X=un(I),j=L?[[R-.1,A-U/2],[R+.1,A-U/2],[R+.1,A+U/2],[R-.1,A+U/2]]:[[R-U/2,A-.1],[R+U/2,A-.1],[R+U/2,A+.1],[R-U/2,A+.1]],$=j.map(at=>X.p(...at));for(let at=0;at<4;at++)t.quad(z,G,ue(...$[at],N),ue(...$[(at+1)%4],N),ue(...$[(at+1)%4],F),ue(...$[at],F),[[0,N],[(at%2,.2),N],[.2,F],[0,F]]);return $},d=[];for(let[b,R,A,L,I]of i.columns){let N=M(b,R,A,L,I,0,3,.8,"col","concrete"),F=un(I).p(R,A);d.push({n:b,c:F,al:L,f:I});let U=L?[0,.3]:[.3,0],G=un(I),z=G.p(R-U[0],A-U[1]),X=G.p(R+U[0],A+U[1]);s.push({a:z,b:X,r:.1,z0:0,z1:3})}f({id:"W1",...i.wallW1,z0:0,z1:3,m:["concrete","concrete"],g:"col"});{let b=[];for(let R=0;R<25;R++){let A=.35+R*.6;if(A>15)break;let L=A<6.4?.2:1.63,I=A<2?6.6:A<7.5?6.2:11.2,N=new nn(.12,.04,I-L);N.translate(A,2.985,-(L+I)/2),b.push(N)}o(dn(b),"concreteV","ground")}let E=3.92,P=4.47;h([[.1,4.01],[.1,2.06]],E,P,"first"),h([[.1,1.22],[.1,.1],[2.17,.1]],E,P,"first"),h([[12.44,1.53],[15.126,1.53],[15.126,2.15]],E,P,"first"),h([[15.126,2.75],[15.126,6.33]],E,P,"first"),h([[15.126,6.93],[15.126,9.65]],E,P,"first"),h([[15.126,10.25],[15.126,11.25]],E,P,"first"),h([[5.85,11.43,"B"],[5.85,13.05,"B"],[1.95,13.05,"B"]],E,P,"first"),h([[1.7,12.85,"B"],[1.7,11.43,"B"]],E,P,"first"),h([[12.71,11.43,"B"],[12.71,12.85,"B"]],E,P,"first"),h([[12.47,13.05,"B"],[8.43,13.05,"B"],[8.43,11.43,"B"]],E,P,"first");{let b=t.poly("ground","ground",[[-20,-24],[24,-24],[24,20],[-20,20]],0,!0);b.ps=.35}return l_(o,ni),{ch:t,parts:e,doors:n,solids:s,floors:r,ramps:a,cols:d,add:o}}function zn(i,t,e,n=.02,s=2){n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let r=new nn(i,t,e,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=new W,c=new W,f=[i/2,t/2,e/2],g=s*2+1,p=(m,y)=>{let T=Math.round((m/y+1)/2*g);return T<=s?-y+n*(T/s):y-n*((g-T)/s)};for(let m=0;m<a.count;m++){l.set(p(a.getX(m),f[0]),p(a.getY(m),f[1]),p(a.getZ(m),f[2])),c.set(Math.max(-f[0]+n,Math.min(f[0]-n,l.x)),Math.max(-f[1]+n,Math.min(f[1]-n,l.y)),Math.max(-f[2]+n,Math.min(f[2]-n,l.z)));let y=l.clone().sub(c);y.lengthSq()>1e-12&&(y.normalize(),l.copy(c).addScaledVector(y,n),o.setXYZ(m,y.x,y.y,y.z)),a.setXYZ(m,l.x,l.y,l.z)}return r}function dn(i){let t=0,e=0;for(let p of i)t+=p.attributes.position.count,e+=p.index?p.index.count:p.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e),o=0,l=0,c=i.length&&i.every(p=>p.attributes.color),f=c?new Float32Array(t*3):null;for(let p of i){let m=p.attributes.position.count;if(n.set(p.attributes.position.array,o*3),s.set(p.attributes.normal.array,o*3),p.attributes.uv&&r.set(p.attributes.uv.array,o*2),c&&f.set(p.attributes.color.array,o*3),p.index)for(let y=0;y<p.index.count;y++)a[l++]=p.index.array[y]+o;else for(let y=0;y<m;y++)a[l++]=o+y;o+=m}let g=new en;return g.setAttribute("position",new Pe(n,3)),g.setAttribute("normal",new Pe(s,3)),g.setAttribute("uv",new Pe(r,2)),c&&g.setAttribute("color",new Pe(f,3)),g.setIndex(new Pe(a,1)),g}function l_(i,t){let e=(r,a,o,l,c,f,g)=>{let p=t([r,a,g]),m=new sn(o,o,c-l,20);m.translate(p[0],(l+c)/2,-p[1]),i(m,f,"roof")},n=Ii.frames.B.deg*Uc,s=(r,a,o,l,c,f,g,p=0)=>{let m=new nn(l,c,f);p&&m.rotateX(p),m.rotateY(n);let y=t([r,a,"B"]);m.translate(y[0],o,-y[1]),i(m,g,"roof")};e(4.1,3.2,.13,6.65,6.65+1.55,"silver");for(let r of[-.2,.2])e(4.1+r,3.2,.09,6.65+1.5,6.65+2.1,"ironwork");e(9.6,8.3,.13,6.65,6.65+1.3,"pvc"),e(9.6,8.3,.12,6.65+1.3,6.65+2.8,"ironwork"),e(7.1,1.9,.1,6.65,6.65+1.35,"pvc"),s(9.45,5.4,6.65+1,1.9,.06,1.95,"pv",-.72);{let r=new sn(.26,.26,2.1,24);r.rotateZ(Math.PI/2),r.rotateY(n);let a=t([9.45,4.45,"B"]);r.translate(a[0],6.65+1.85,-a[1]),i(r,"pvc","roof")}for(let r of[8.6,10.3])s(r,4.6,6.65+.8,.04,1.6,.04,"silver"),s(r,6.1,6.65+.2,.04,.4,.04,"silver");for(let r=0;r<3;r++){s(3+r*1.16,9.4,6.65+.85,1.12,.04,2.1,"pv",-.5);for(let a of[-.5,.5])s(3+r*1.16+a,8.6,6.65+.65,.04,1.3,.04,"silver"),s(3+r*1.16+a,10.2,6.65+.2,.04,.4,.04,"silver")}{let r=zn(1,.85,1,.05);r.rotateY(n);let a=t([5.5,1.9,"B"]);r.translate(a[0],9+.5,-a[1]),i(r,"silver","roof")}}function ju(i,t,e){let n={},s=(p,m,y,T,x)=>{m.translate(y,T,x),(n[p]=n[p]||[]).push(m)},r=(p,m,y)=>new nn(p,m,y),o=i.startsWith("iron"),l=o?"iron":i==="black"?"blackmetal":i==="bal"||i==="gdoor"?"alu":"wood",c=i==="bal"?.06:.1,f=(p,m)=>{s(l,r(c,m-p,.04),c/2,(p+m)/2,0),s(l,r(c,m-p,.04),t-c/2,(p+m)/2,0)},g=(p,m=.1)=>s(l,r(t-2*c,m,.04),t/2,p,0);if(i==="fold"){for(let m=0;m<7;m++)s("wood",r(t/7*.97,e,.02),t*(m+.5)/7,e/2,m%2*.006);return s("brass",r(.02,.12,.03),t-.06,1.05,.025),s("brass",r(.02,.12,.03),t-.06,1.05,-.02),n}if(i==="black"){s(l,r(t,e,.04),t/2,e/2,0);for(let p of[-1,1])for(let m of[e*.27,e*.73])s(l,zn(t-.2,e*.4,.012,.005,1),t/2,m,p*(.04/2+.004))}else if(i==="bal"){f(0,e),g(.05),g(e-.05),g(e*.38,.05),s("glass",r(t-2*c,e-.2,.006),t/2,e/2,0);let p=5;for(let m=1;m<p;m++)s("ironwork",r(.012,e-.1,.012),c+(t-2*c)*m/p,e/2,-.024);for(let m of[.25,e*.5,e-.25])s("ironwork",r(t-2*c,.014,.01),t/2,m,-.026)}else if(i==="gdoor")f(0,e),g(.3,.6),g(e-.05),s("frost",r(t-2*c,e-.7,.006),t/2,e/2+.25,0);else{f(0,e),g(.1,.2),g(e-.06,.12),g(.93,.12);let p=t-2*c,m=(y,T,x=c,h=t-c)=>{s(l,r(h-x,T-y,.018),(x+h)/2,(y+T)/2,0);for(let u of[-1,1])s(l,zn(h-x-.07,T-y-.07,.014,.006,1),(x+h)/2,(y+T)/2,u*.012)};if(i==="glazed"){m(.2,.5),s(l,r(p,.06,.04),t/2,.53,0),m(.56,.87);let y=.99,T=e-.12;s("frost",r(p,T-y,.006),t/2,(y+T)/2,0),s(l,r(.045,T-y,.04),t/2,(y+T)/2,0);for(let x of[1/3,2/3])s(l,r(p,.045,.04),t/2,y+(T-y)*x,0)}else if(t<.5)m(.2,.87),m(.99,e-.12);else{let y=t/2;s(l,r(.08,e-.3,.04),y,e/2,0);for(let[T,x]of[[.2,.87],[.99,1.45],[1.53,e-.12]])for(let[h,u]of[[c,y-.04],[y+.04,t-c]])m(T,x,h,u);s(l,r(p,.08,.04),t/2,1.49,0)}}if(t>.5||i==="bal")for(let p of[-1,1]){let m=t-c/2,y=1.03,T=i==="bal"?"alu":"brass";s(T,r(.035,.2,.008),m,y,p*(.04/2+.004));let x=new sn(.009,.009,.045,10);x.rotateX(Math.PI/2),s(T,x,m,y+.03,p*(.04/2+.025)),s(T,zn(.12,.018,.016,.006,1),m-.05,y+.03,p*(.04/2+.045))}if(!o&&t>.5&&i!=="fold"&&i!=="bal"){for(let p of[.22,e/2,e-.22]){let m=new sn(.009,.009,.09,10);s("brass",m,.002,p,.04/2+.006)}for(let p of[-1,1])s("black",r(.006,.018,.002),t-c/2,1-.045,p*(.04/2+.0095));for(let p of[-1,1])for(let[m,y]of i==="glazed"?[[.2,.5],[.56,.87]]:[])s(l,zn(t-2*c-.16,y-m-.16,.012,.005,1),t/2,(m+y)/2,p*.02);if(i==="glazed"){let m=e-.12;for(let y of[-1,1])for(let T=0;T<2;T++)for(let x=0;x<3;x++){let h=T?t/2+.022:c,u=T?t-c:t/2-.022,_=.99+(m-.99)*x/3+(x?.022:0),v=.99+(m-.99)*(x+1)/3-(x<2?.022:0),S=.011;for(let M of[h+S/2,u-S/2])s(l,r(S,v-_,.01),M,(_+v)/2,y*.009);for(let M of[_+S/2,v-S/2])s(l,r(u-h,S,.01),(h+u)/2,M,y*.009)}}else if(t>=.5&&l==="wood")for(let p of[-1,1]){let m=t/2;for(let[y,T]of[[.2,.87],[.99,1.45],[1.53,e-.12]])for(let[x,h]of[[c,m-.04],[m+.04,t-c]])s(l,zn(h-x-.15,T-y-.15,.012,.005,1),(x+h)/2,(y+T)/2,p*.021)}}return n}function c_(i){let t=new Float32Array(65536),e=i*9301+49297;for(let n=0;n<65536;n++)e=e*16807%2147483647,t[n]=e/2147483647;return t}var Bc=[1,2,3,4,5].map(c_);function td(i,t,e,n){let s=Bc[n%5],r=Math.floor(i),a=Math.floor(t),o=i-r,l=t-a,c=o*o*(3-2*o),f=l*l*(3-2*l),g=m=>(m%e+e)%e,p=(m,y)=>s[g(m)*157+g(y)*311+n*77&65535];return(p(r,a)*(1-c)+p(r+1,a)*c)*(1-f)+(p(r,a+1)*(1-c)+p(r+1,a+1)*c)*f}function ye(i,t,e,n,s=0){let r=.5,a=0,o=0;for(let l=0;l<n;l++)a+=r*td(i*e,t*e,e,s+l),o+=r,r*=.55,e*=2;return a/o}var Fc=(i,t,e)=>i+(t-i)*e,Oc=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Li=(i,t,e)=>(e=Oc((e-i)/(t-i)),e*e*(3-2*e)),He=(i,t,e)=>[Fc(i[0],t[0],e),Fc(i[1],t[1],e),Fc(i[2],t[2],e)];function Ue(i,t,e,n={}){let s=document.createElement("canvas"),r=document.createElement("canvas"),a=document.createElement("canvas");for(let y of[s,r,a])y.width=i,y.height=t;let o=new ImageData(i,t),l=new ImageData(i,t),c=new ImageData(i,t),f=new Float32Array(i*t);for(let y=0;y<t;y++)for(let T=0;T<i;T++){let x=y*i+T,h=e((T+.5)/i,1-(y+.5)/t);o.data.set([h[0],h[1],h[2],255],x*4),f[x]=h[3]||0;let u=(h[4]??.8)*255;c.data.set([255,u,0,255],x*4)}let g=n.bump??1;for(let y=0;y<t;y++)for(let T=0;T<i;T++){let x=y*i+T,h=(f[y*i+(T+1)%i]-f[y*i+(T-1+i)%i])*g,u=(f[(y-1+t)%t*i+T]-f[(y+1)%t*i+T])*g,_=1/Math.hypot(h,u,1);l.data.set([(-h*_*.5+.5)*255,(-u*_*.5+.5)*255,(_*.5+.5)*255,255],x*4)}s.getContext("2d").putImageData(o,0,0),r.getContext("2d").putImageData(l,0,0),a.getContext("2d").putImageData(c,0,0);let p=(y,T)=>{let x=new $n(y);return x.wrapS=x.wrapT=qn,x.anisotropy=8,T&&(x.colorSpace=Ie),x.repeat.set(1/n.w,1/n.h),x},m=new Ne({map:p(s,1),normalMap:p(r),roughnessMap:p(a),roughness:1,metalness:n.metal||0});return n.ns&&m.normalScale.setScalar(n.ns),m}var ii=(i,t,e,n,s)=>{let r=i*e%1,a=t*n%1;return Math.min(Li(0,s*e,Math.min(r,1-r)),Li(0,s*n,Math.min(a,1-a)))},qr=(i,t,e,n,s)=>{let r=Bc[s],a=Math.floor(i*e),o=Math.floor(t*n);return r[a*131+o*517+s*31&65535]};function Di(i,t,e,n,s=0){let r=Bc[s%5],a=i*e,o=t*n,l=Math.floor(a),c=Math.floor(o),f=a-l,g=o-c,p=f*f*(3-2*f),m=g*g*(3-2*g),y=(T,x)=>r[(T%e+e)%e*157+(x%n+n)%n*311+s*77&65535];return(y(l,c)*(1-p)+y(l+1,c)*p)*(1-m)+(y(l,c+1)*(1-p)+y(l+1,c+1)*p)*m}function Os(i,t,e,n,s=6){let r=Di(i,t,4,3,1)*.5+Di(i,t,9,4,2)*.2,a=(i*9+r*2.2)%1,o=Math.pow(a<.82?a/.82:(1-a)/.18,2.2),l=Di(i,t,90,5,3),c=Di(i,t,210,9,4),f=Di(i,t,256,26,0),g=Di(i,t,3,2,2),p=.72-.42*o+(l-.5)*.34+(c-.5)*.3+(g-.5)*.3,m=He(e,n,Oc(p,-.25,1.2)),y=f>.8?1-(f-.8)*1.5:1;return[m[0]*y,m[1]*y*.995,m[2]*y*.985]}var Pi=(i,t,e,n={})=>{let s=Ue(512,512,(r,a)=>{let o=r*e,l=a*e,c=Math.floor(o),f=Math.floor(l),g=(c+f)%2,p=Math.sin(o%1*3.1416),m=Math.sin(l%1*3.1416),y=g?p*.7+.3*m:m*.7+.3*p,T=Di(r,a,128,6,1)*.5+Di(r,a,6,128,2)*.5,x=.8+.16*y+(T-.5)*.3+(ye(r,a,5,3)-.5)*.08;return[Math.min(255,i[0]*x*1.1),Math.min(255,i[1]*x*1.1),Math.min(255,i[2]*x*1.1),y,n.r||.9]},{w:t,h:t,bump:n.b||1.1});return n.side&&(s.side=2),s};function ed(i){let t=i?384:512,e=i?768:1024,n={},s=(h,u,_,v,S,M=2)=>Ue(t,t,(d,E)=>{let P=ye(d,E,4,4),b=ye(d,E,v,3,2),R=1+(P-.5)*_;return[h[0]*R,h[1]*R,h[2]*R,b,u]},{w:M,h:M,bump:3,ns:S});n.render=s([233,218,184],.88,.07,64,.5),n.paint=Ue(e,e,(h,u)=>{let _=ye(h,u,3,3),v=ye(h,u,128,2,1)*.7+ye(h,u,40,2,3)*.3,S=.99+(_-.5)*.018+(v-.5)*.02;return[236*S,230*S,212*S,v,.6+(_-.5)*.12]},{w:1,h:1,bump:1.6,ns:.55}),n.ceil=s([240,238,230],.92,.03,48,.1),n.stairwall=s([232,222,190],.8,.04,64,.2),n.band=s([212,200,172],.9,.1,48,.5),n.plaster=s([205,198,182],.92,.08,48,.4),n.cut=s([120,112,100],.95,.1,40,.4,1),n.concrete=Ue(t,t,(h,u)=>{let _=ye(h,u,4,5),v=td(h*10,u*3,10,1),S=Li(0,.03,Math.min(h*5%1,1-h*5%1)),M=He([150,142,126],[188,180,162],_);return[M[0]*(.94+.06*S),M[1]*(.94+.06*S),M[2]*(.94+.06*S),S*.5+v*.3+ye(h,u,40,2)*.4,.92]},{w:1,h:2,bump:2}),n.concreteV=s([150,142,126],.95,.15,40,.5,1),n.soffit=Ue(t,t,(h,u)=>{let _=ii(h,u,1,5,.006),v=ye(h,u,5,5),S=He([138,130,114],[176,168,148],v);return[S[0]*(.75+.25*_),S[1]*(.75+.25*_),S[2]*(.75+.25*_),_+v*.4,.95]},{w:.6,h:1,bump:2}),n.roof=s([184,175,156],.93,.3,40,.5,5),n.stone=s([166,152,130],.95,.5,16,1.2,1.2),n.stone2=s([196,190,176],.5,.2,48,.15,1),n.block=Ue(e,e,(h,u)=>{let _=Math.floor(u*10),v=(h+_%2*.1)%1,S=ii(v,u,5,10,.0025),M=.9+.14*qr(v,u,5,10,2),d=ye(h,u,32,3),E=He([150,142,128],[222,216,203],S);return[E[0]*M*(.94+.12*d),E[1]*M*(.94+.12*d),E[2]*M*(.94+.12*d),S+d*.25,.95]},{w:2,h:2,bump:3}),n.terrazzo=Ue(e,e,(h,u)=>{let _=ye(h,u,110,2,1),v=ye(h,u,70,2,3),S=ye(h,u,150,1,2),M=[150,142,134];_>.56&&(M=[196,190,182]),v>.6&&(M=[104,92,86]),S>.72&&(M=[222,216,206]);let d=.97+.06*ye(h,u,4,3);return[M[0]*d,M[1]*d,M[2]*d,.5,.34]},{w:1,h:1,bump:0}),n.tile=Ue(e,e,(h,u)=>{let _=ii(h,u,2,2,.0016),v=.985+.03*qr(h,u,2,2,1),S=ye(h,u,5,5),M=He([176,168,154],He([222,215,201],[233,227,215],S),_);return[M[0]*v,M[1]*v,M[2]*v,_,_>.9?.17:.8]},{w:1.2,h:1.2,bump:1.5}),n.woodtile=Ue(e,e,(h,u)=>{let _=Math.floor(h*8),v=(u+_%2*.5)%1,S=ii(h,v,8,2,.0014),M=.9+.2*qr(h,v,8,2,3),d=Os((u*.5+_*.13)%1,h*2%1,[166,122,80],[196,150,104]),E=He([110,84,60],[d[0]*M,d[1]*M,d[2]*M],S);return[E[0],E[1],E[2],S,S>.9?.3:.8]},{w:1.2,h:1.2,bump:1.5}),n.balcony=Ue(e,e,(h,u)=>{let _=ii(h,u,4,4,.002),v=.95+.08*qr(h,u,4,4,1),S=ye(h,u,30,3),M=He([140,128,112],He([196,182,160],[212,200,180],S),_);return[M[0]*v,M[1]*v,M[2]*v,_,.5]},{w:1.2,h:1.2,bump:1.5}),n.bathfloor=Ue(e,e,(h,u)=>{let _=ii(h,u,5,5,.002),v=.9+.18*qr(h,u,5,5,1),S=ye(h,u,20,4),M=He([104,72,60],He([126,76,60],[152,98,78],S),_);return[M[0]*v,M[1]*v,M[2]*v,_,.3]},{w:1,h:1,bump:1.5}),n.kitchen=Ue(e,e*2,(h,u)=>{let _=u*3,v=ye(h,u,64,2),S=ii(h,_%1.2/1.2,3,6,.002),M=Math.abs(_-1.02)<.045;if(_<.975){let d=Os(_*.8%1,h,[170,126,84],[192,146,102],5);return[...He([140,110,80],d,S),S,.25]}if(M)return[...h*12%1<.5?[150,104,66]:[206,182,146],.6,.3];if(_<2.1){let d=ii(h,(_-1.06)/1.04%1,3,4,.002),E=.985+.03*Math.sin(_*160+ye(h,u,8,2)*8);return[...He([196,184,162],[232*E,222*E,200*E],d),d,.22]}return[238,231,212,v*.15,.8]},{w:1.2,h:3,bump:1.3}),n.bath=Ue(e,e*2,(h,u)=>{let _=u*3,v=ii(h,_/1.2%1,4,4,.002),S=Math.abs(_-1.24)<.04;if(_<1.2){let M=ye(h,u,16,4);return[...He([150,120,104],He([168,114,92],[192,140,116],M),v),v,.2]}if(S)return[120,70,54,.7,.2];if(_<2.2){let M=ii(h,(_-1.28)/1.2%1,4,4,.002);return[...He([204,196,184],[236,230,218],M),M,.2]}return[238,234,222,.3,.8]},{w:1.2,h:3,bump:1.3}),n.marble=Ue(e,e,(h,u)=>{let _=ye(h,u,4,5,1),v=Math.abs(ye(h,u,3,5,2)-.5+.3*(_-.5)),S=Li(.012,0,v)*.35;return[...He([240,238,233],[176,174,172],S),.4,.45]},{w:1.6,h:3,bump:.3}),n.wallpaper=Ue(e,e,(h,u)=>{let _=He([222,188,160],[228,196,168],ye(h,u,30,2));for(let[v,S,M,d]of[[3,.2,.3,.11],[4,.6,.1,.07],[5,.35,.75,.05]]){let E=(h*v+S)%1-.5,P=(u*v+M)%1-.5,b=Math.hypot(E,P)/v;(Math.abs(b-d*.5)<.0025||b<.006)&&(_=[240,214,190])}return[..._,.4,.8]},{w:1.6,h:1.6,bump:.3}),n.wood=Ue(t,t,(h,u)=>[...Os(h,u,[92,58,36],[126,84,54]),ye(h,u,40,2),.36],{w:.5,h:1,bump:.6});let r=(h,u,_,v,S=0)=>new Ne({color:new re().setRGB(h/255,u/255,_/255,Ie),roughness:v,metalness:S});n.trim=r(228,220,200,.7),n.marbleS=r(232,226,214,.25),n.alu=r(38,36,36,.4,.4),n.ironwork=r(22,22,23,.55,.4),n.blackwood=r(26,23,22,.35),n.iron=Ue(t,t,(h,u)=>[...Os(h,u,[62,32,22],[84,46,32]),ye(h,u,60,2),.38],{w:.5,h:1,bump:.5}),n.blackmetal=r(30,30,32,.5,.3),n.brass=r(176,140,80,.3,1),n.chrome=r(200,200,200,.2,1),n.white=r(236,234,228,.35),n.glass=new Ne({color:9413544,roughness:.03,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,envMapIntensity:1.6,side:2}),n.frost=new Ne({color:14212312,roughness:.5,transparent:!0,opacity:.72,depthWrite:!1,side:2}),n.silver=r(190,190,190,.3,.9),n.pv=r(16,22,44,.15,.3),n.rust=r(112,66,42,.9),n.pvc=r(206,206,200,.5),n.skirt=r(226,219,204,.35),n.ceramic=r(244,243,238,.12),n.black=r(24,20,19,.18),n.granite=s([34,34,36],.14,.5,90,.02,1),n.plastic=r(214,194,158,.45),n.steel=r(150,152,154,.28,.9),n.stove=r(30,34,32,.35,.5),n.soil=r(70,52,40,.95),n.pot=r(150,92,66,.8),n.wheat=r(190,156,96,.9),n.cush=Pi([128,30,34],.16,64),n.cush2=Pi([214,198,170],.16,64),n.foam=Pi([120,104,86],.16,64),n.skirtR=Pi([120,26,30],.2,64,{b:.8}),n.drape=Pi([200,178,142],.2,64,{b:.8}),n.drapeB=Pi([146,104,78],.2,64,{b:.8}),n.drapeP=Pi([232,188,160],.2,64,{b:.8}),n.drapeY=Pi([226,202,140],.2,64,{b:.8}),n.lace=new Ne({color:16052454,roughness:.95,transparent:!0,opacity:.62,depthWrite:!1,side:2});for(let h of["drape","drapeB","drapeP","drapeY","skirtR"])n[h].side=2;n.ceramic.side=2,n.oak=Ue(t,t,(h,u)=>[...Os(h,u,[176,124,76],[206,158,106]),ye(h,u,40,2),.38],{w:.6,h:1.2,bump:.5}),n.lightwood=Ue(t,t,(h,u)=>[...Os(h,u,[196,158,112],[220,188,144]),.5,.5],{w:.8,h:1.6,bump:.2});let a=(h,u,_,v)=>Ue(t,t,(S,M)=>{let d=S*2%1-.5,E=M*2%1-.5,P=(Math.floor(S*2)+Math.floor(M*2))%2,b=Math.hypot(d,E*.8),R=Math.atan2(E,d),A=.3+.1*Math.cos(R*6)+.04*Math.cos(R*12),L=ye(S,M,20,3),I=Li(.02,-.02,b-A)-Li(.02,-.02,b-A*.62)*.8+Li(.02,-.02,b-.07);P&&(I=Li(.06,.02,Math.abs(Math.sin(d*9+Math.sin(E*12)*1.2)*.3-E*.5)));let N=He(h,u,Oc(I*.9+(L-.5)*.35)),F=.92+.08*Math.sin(S*900);return[N[0]*F,N[1]*F,N[2]*F,L*.5+I*.2,.9]},{w:_,h:_,bump:v});n.brocade=a([62,40,26],[168,138,92],.7,1),n.velvet=Ue(t,t,(h,u)=>{let _=h*4%1-.5,v=u*4%1-.5,S=Math.min(1,Math.hypot(_,v)*2),M=ye(h,u,40,2),d=.86+.14*Math.sqrt(S);return[206*d,180*d,140*d,S*1.2+M*.2,.9]},{w:.5,h:.5,bump:5}),n.stripe=Ue(t,t,(h,u)=>{let _=h*5%1,v=ye(h,u,60,2),S=_<.35?[92,66,48]:_<.5?[196,178,150]:_<.8?[136,104,76]:[210,194,168],M=.92+.12*v;return[S[0]*M,S[1]*M,S[2]*M,v,.95]},{w:.6,h:.6,bump:1}),n.blanketP=a([150,26,70],[236,206,214],1.1,.6),n.blanketF=a([238,214,206],[196,90,104],1.2,.6),n.cloth=a([178,164,126],[206,192,156],.4,.3);let o=(h,u,_,v)=>{let S=document.createElement("canvas");S.width=h,S.height=u;let M=S.getContext("2d");M.fillStyle=_,M.fillRect(0,0,h,u),v(M,h,u);let d=M.getImageData(0,0,h,u);for(let P=0;P<d.data.length;P+=4){let b=.86+.24*Math.random();d.data[P]*=b,d.data[P+1]*=b,d.data[P+2]*=b}M.putImageData(d,0,0);let E=new $n(S);return E.colorSpace=Ie,E.anisotropy=8,new Ne({map:E,roughness:.98})},l=7,c=()=>(l=l*16807%2147483647)/2147483647,f=(h,u,_,v,S,M,d=6)=>{for(let E=0;E<d;E++){let P=E/d*6.283;h.save(),h.translate(u,_),h.rotate(P),h.beginPath(),h.moveTo(0,0),h.quadraticCurveTo(v*.45,-v*.34,v,0),h.quadraticCurveTo(v*.45,v*.34,0,0),h.fillStyle=S,h.fill(),h.strokeStyle=M,h.lineWidth=v*.04,h.stroke(),h.restore()}h.beginPath(),h.arc(u,_,v*.17,0,7),h.fillStyle=M,h.fill()},g=(h,u,_,v)=>{h.strokeStyle=_,h.lineWidth=v,h.lineCap="round",h.beginPath(),h.moveTo(...u[0]);for(let S=1;S<u.length;S+=2)h.quadraticCurveTo(...u[S],...u[S+1]);h.stroke()},p=(h,u,_,v,S,M)=>{h.save(),h.translate(u,_),h.rotate(S),h.beginPath(),h.ellipse(v*.5,0,v*.5,v*.18,0,0,7),h.fillStyle=M,h.fill(),h.restore()},m=(h,u,_,v,S,M)=>{h.strokeStyle=M,h.lineWidth=S,h.strokeRect(v,v,u-2*v,_-2*v)};n.rugHall=o(512,768,"#3d4526",(h,u,_)=>{m(h,u,_,16,18,"#2b331b"),m(h,u,_,34,7,"#8d6c42");for(let[v,S,M]of[[150,180,62],[360,330,70],[170,500,66],[350,660,56]])f(h,v,S,M,"#b39258","#6e4f2c");g(h,[[90,740],[40,560],[170,500],[330,430],[360,330],[300,220],[150,180],[120,90],[230,60]],"#8a6239",7),g(h,[[440,720],[470,600],[350,660],[260,600],[300,520]],"#8a6239",6);for(let v=0;v<22;v++)p(h,70+c()*370,70+c()*620,46,c()*6,v%2?"#9b8450":"#6c5c33")}),n.rugCorr=o(256,1024,"#39432a",(h,u,_)=>{m(h,u,_,10,12,"#262f1a"),m(h,u,_,24,5,"#8d6c42");for(let v=0;v<6;v++)f(h,v%2?170:86,100+v*164,34,"#9f8a5a","#5d4a2b");for(let v=0;v<26;v++)p(h,50+c()*150,60+c()*900,30,c()*6,"#5f6a40")}),n.rugSalon=o(768,512,"#c9b48f",(h,u,_)=>{m(h,u,_,12,24,"#7b2323");for(let[v,S,M]of[[170,150,60],[390,300,72],[620,170,58],[200,390,52],[600,400,54]])f(h,v,S,M,"#8c2f2a","#5e1d1a",9);g(h,[[60,460],[90,300],[170,150],[300,90],[390,300],[500,440],[620,170],[700,90],[720,60]],"#7c5238",6),g(h,[[80,90],[250,300],[200,390],[420,500],[600,400]],"#7c5238",5);for(let v=0;v<34;v++)p(h,60+c()*640,50+c()*400,38,c()*6,v%3?"#93683f":"#9c3b33")});let y=(h,u,_,v,S,M)=>o(h,u,_,d=>{m(d,h,u,14,26,v),m(d,h,u,40,5,S),m(d,h,u,60,18,M),m(d,h,u,80,4,S);for(let E=0;E<90;E++){let P=E%4,b=E/90*4%1,R=P%2?P===1?h-60:60:60+b*(h-120),A=P%2?60+b*(u-120):P?u-60:60;f(d,R,A,10,S,v,5)}d.save(),d.translate(h/2,u/2);for(let[E,P]of[[.36,v],[.33,S],[.3,M],[.2,S],[.17,v],[.08,S]]){d.beginPath();for(let b=0;b<=64;b++){let R=b/64*6.283,A=1+.1*Math.cos(R*12);d.lineTo(Math.cos(R)*h*E*A,Math.sin(R)*u*E*A)}d.fillStyle=P,d.fill()}d.restore();for(let E=0;E<60;E++)p(d,95+c()*(h-190),95+c()*(u-190),20,c()*6,E%2?S:M)});n.rugWinter=y(768,640,"#8c8176","#5c5148","#c9bfae","#7a6d61"),n.rugParents=y(640,512,"#3e4a3c","#2a3329","#a98f5e","#57432e"),n.rugKitchen=o(512,768,"#3e4a38",(h,u,_)=>{let v=["#56624a","#2a3226","#8a8462","#3e4a38"];for(let S=0;S<7;S++)h.fillStyle=v[S%4],h.fillRect(40+S*18,40+S*26,u-80-S*36,_-80-S*52);for(let S=0;S<9;S++)h.fillStyle=v[(S+2)%4],h.fillRect(190,230+S*34,132,15)}),n.rugPink=o(512,512,"#d9a98a",h=>{for(let u=0;u<60;u++)f(h,c()*512,c()*512,20,"#cf9a7a","#e4bfa4")});let T=(h,u,_)=>{let v=o(h,u,"#efe9dc",_);return v.roughness=.5,v},x=(h,u,_,v)=>{h.fillStyle="#1d3a3c",h.beginPath(),h.arc(u/2,_*.4,u*.3,0,7),h.fill(),h.fillStyle=v===1?"#e0b95e":"#dfe6e2",h.beginPath(),h.arc(u*.56,_*.36,u*.13,0,7),h.fill();for(let S=0;S<16;S++)p(h,u*.5+(c()-.5)*u*.4,_*(.55+c()*.3),u*.22,-1.6+(c()-.5)*1.6,["#35584a","#6c8a6a","#24423c"][S%3])};for(let h of[0,1,2])n["pic"+h]=T(192,256,(u,_,v)=>x(u,_,v,h));return n.picTall=T(160,400,(h,u,_)=>{for(let v=0;v<7;v++)f(h,40+c()*80,50+v*36,26,["#d98a5a","#e6c08a","#c9665a"][v%3],"#7a4a30");for(let v=0;v<14;v++)p(h,80+(c()-.5)*60,180+c()*150,46,-1.6+(c()-.5),"#8a9a6a");h.fillStyle="#a8b2b4",h.fillRect(52,330,56,50)}),n.picSq=T(256,200,(h,u,_)=>{h.fillStyle="#2c3a44",h.fillRect(0,0,u,_),h.strokeStyle="#c9a865",h.lineWidth=5,h.strokeRect(14,14,u-28,_-28);for(let v=0;v<6;v++)h.beginPath(),h.arc(60+v*28,100+Math.sin(v*2)*18,20,.3*v,2.6+.5*v),h.stroke()}),n.goldframe=r(140,112,64,.4,.5),n.mirror=new Ne({color:13620950,roughness:.04,metalness:1}),n.leafy=r(52,92,44,.5),n.leafy.side=2,n.bulb=new Ne({color:16774108,roughness:.4}),n.hive=r(206,202,186,.7),n.hive2=r(120,160,176,.7),n}var Rn=i=>{let t=dn(i);if(i[0].attributes.color){let e=new Float32Array(t.attributes.position.count*3),n=0;for(let s of i)e.set(s.attributes.color.array,n),n+=s.attributes.color.array.length;t.setAttribute("color",new Pe(e,3))}return t},nd=11,ae=()=>(nd=nd*16807%2147483647)/2147483647,fn=()=>(ae()+ae()+ae()-1.5)*.9,an=W;function sl(i,t=.9){let e=new Ne({map:i,alphaTest:.3,side:2,roughness:1,vertexColors:!0});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 radiance*=.06;irradiance*=vec3(1.05,1.,.8);
#endif`)},e}function Gc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new $n(n);return s.colorSpace=Ie,s.anisotropy=4,s}var zc=(i,t,e,n,s)=>Gc(256,256,r=>{r.lineCap="round";for(let a=0;a<(s?16:9);a++){let o=-1.57+(ae()-.5)*(s?2.6:2.2),l=90+ae()*110,c=128+(ae()-.5)*30,f=236,g=c+Math.cos(o)*l,p=f+Math.sin(o)*l;r.strokeStyle="#4b3b28",r.lineWidth=s?2.5:2,r.beginPath(),r.moveTo(c,f),r.quadraticCurveTo(c,f-l*.4,g,p),r.stroke();for(let m=0;m<i;m++){let y=.2+.8*ae(),T=c+(g-c)*y,x=f+(p-f)*y,h=o+(ae()-.5)*(s?1.5:2.4),u=t*(.6+.7*ae());r.save(),r.translate(T,x),r.rotate(h),r.fillStyle=n[ae()*n.length|0],r.beginPath(),r.ellipse(u/2,0,u/2,e*(.7+.5*ae()),0,0,7),r.fill(),r.restore()}}});function kc(i,t,e,n,s,r,a=.55,o=-1){for(let l=0;l<e;l++){let c;do c=new an(ae()*2-1,ae()*2-1,ae()*2-1);while(c.length()>1||c.length()<a||c.y<o);let f=new an(c.x*n,c.y*s,c.z*n).add(t),g=r*(.7+.6*ae()),p=new qe(g,g);p.translate(0,g*.3,0);let m=new je().setFromEuler(new xn((ae()-.5)*1.8,ae()*6.28,(ae()-.5)*1.8));p.applyQuaternion(m),p.translate(f.x,f.y,f.z);let y=new an(c.x,c.y*1.1+.25,c.z).normalize(),T=p.attributes.normal;for(let u=0;u<4;u++)T.setXYZ(u,y.x,y.y,y.z);let x=Math.min(1,Math.max(.28,(.5+c.y*.5)*.75+.35*c.length()-.05)),h=new Float32Array(12);for(let u=0;u<4;u++)h[u*3]=x*(.95+.15*ae()),h[u*3+1]=x,h[u*3+2]=x*.82;p.setAttribute("color",new Pe(h,3)),i.push(p)}}function Ni(i,t,e,n,s,r=6,a=.06){let o=e.clone().sub(t),l=o.length(),c=new sn(s,n,l,r,n>.05?4:1,!0),f=c.attributes.position,g=fn()*a*l,p=fn()*a*l;c.translate(0,l/2,0);for(let m=0;m<f.count;m++){let y=f.getY(m)/l,T=Math.sin(y*3.14);f.setX(m,f.getX(m)+g*T),f.setZ(m,f.getZ(m)+p*T)}c.applyQuaternion(new je().setFromUnitVectors(new an(0,1,0),o.clone().normalize())),c.translate(t.x,t.y,t.z),c.computeVertexNormals(),i.push(c)}function id(i,t,e,n,s,r,a){let o=t.clone().addScaledVector(e,n);if(Ni(i,t,o,s,s*.68,s>.04?8:s>.012?5:3,.1),!r)return;let l=r>2?3:2+(ae()>.4?1:0);for(let c=0;c<l;c++){let f=e.clone().add(new an(fn()*1.35,fn()*.8+a,fn()*1.35)).normalize();id(i,c?t.clone().lerp(o,.55+.45*ae()):o,f,n*(.62+.24*ae()),s*(c?.5:.66),r-1,a)}}function rl(i,t){let e=new Qe;i.add(e);let n=[],s=(T,x,h={})=>{let u=new Fe(T,x);return u.castShadow=h.cast!==!1,u.receiveShadow=h.recv!==!1,e.add(u),u},r=T=>(T.envMap=t,T.envMapRotation.y=Math.PI/2,n.push(T),T),a=r(new Ne({color:7035464,roughness:.95,map:Gc(128,256,(T,x,h)=>{let u=T.createImageData(x,h);for(let _=0;_<x*h;_++){let v=_%x/x,S=(_/x|0)/h,M=ye(v,S*.3,16,3),d=110+150*M;u.data.set([d,d*.95,d*.9,255],_*4)}T.putImageData(u,0,0)})}));a.map.wrapS=a.map.wrapT=qn,a.map.repeat.set(2,3);let o=r(new Ne({color:7694170,roughness:.95})),l=r(sl(zc(46,34,1.5,["#3f5a2c","#4d6a33","#33491f","#5b7638"],1))),c=r(sl(zc(34,22,4,["#5d6b45","#73805a","#4a5737","#8a9472"]))),f=r(sl(zc(40,17,4.2,["#4a5a30","#3b4926","#62703f","#556636"]))),g=(T,x,h=0)=>new an(T,h,-x);{let T=[],x=[];for(let[h,u,_,v]of[[-7.3,3,4.6,1.5],[-9.5,7.8,5.6,2],[-13.5,2.2,6.2,2.3],[1.5,-19,6.6,2.3],[-6,-23,6.8,2.4]]){let S=g(h,u,-.1),M=g(h+fn()*.3,u+fn()*.3,_*.62);Ni(x,S,M,.05+_*.018,.04+_*.011,9,.05);for(let d=0;d<7;d++){let E=d*.9+ae();Ni(x,M.clone().add(new an(0,-ae()*_*.1,0)),M.clone().add(new an(Math.cos(E)*v*.6,_*.14+ae()*.3,Math.sin(E)*v*.6)),.05,.02,5,.1)}kc(T,M.clone().add(new an(0,_*.16,0)),Math.round(520*v),v,_*.22,.5,.25,-.5)}s(Rn(x),a),s(Rn(T),l)}{let T=[],x=[];for(let[h,u,_]of[[17.5,-2.6,4.2],[19.5,2.5,3.9],[20.5,7.5,4.1],[18.6,12,3.8]]){let v=g(h,u,-.1),S=g(h+fn()*.2,u+fn()*.2,_*.33);Ni(x,v,S,.17,.13,9,.1);for(let M=0;M<5;M++){let d=M*1.26+ae()*.5,E=S.clone().add(new an(Math.cos(d)*_*.24,_*(.2+.15*ae()),Math.sin(d)*_*.24));Ni(x,S,E,.08,.035,6,.15),kc(T,E,190,_*.25,_*.21,.42,.2)}}s(Rn(x),a),s(Rn(T),c)}{let T=[];for(let[x,h,u,_]of[[-4.6,10.3,4,4],[-6.3,9.4,3.8,4],[-7.6,12.6,4.5,4],[-3,14,4.2,4],[17.3,4.9,3.6,4],[-12.2,-9.3,5.5,5],[-13,-5.6,5.2,5]])for(let v=0;v<2;v++){let S=new an(fn()*.35,1,fn()*.35).normalize();id(T,g(x+v*.15,h,-.1),S,u*.3,u*.016,_,.16)}s(Rn(T),o)}{let T=[];for(let[x,h,u,_]of[[13.9,-.7,.8,1.1],[15.3,-.4,.9,1.5],[16.6,-1.2,.9,1.3],[-2.7,3.6,1,.95],[-3.4,2.2,.7,.8],[-5.2,-4.2,.8,.9],[-11.4,-11.6,1,1.2],[8.5,-10.2,.9,1.1],[11,-8.6,.8,.9]])kc(T,g(x,h,_*.42),360,u,_*.6,.3,.25,-.6);s(Rn(T),f)}{let T=[];for(let x=0;x<60;x++){let h=.1+.24*ae()*ae(),u=new Tr(h,2),_=u.attributes.position,v=ae()*9;for(let E=0;E<_.count;E++){let P=_.getX(E)/h,b=_.getY(E)/h,R=_.getZ(E)/h,A=1+.28*Math.sin(P*2.3+v)*Math.sin(b*2.9+v*2)+.16*Math.sin(R*4.1+v*3)*Math.cos(P*3.7);_.setXYZ(E,P*A*h*1.2,b*A*h*.72,R*A*h)}let S=Rn([u]);S.deleteAttribute("normal"),S.computeVertexNormals(),S.rotateY(ae()*6);let M=x/60,d=x<36?[7.9+M*13.5,-3.2-M*4.5+fn()*.5]:[-3.6+fn()*2,5.4+fn()*1.8];S.translate(d[0],h*.3,-d[1]),T.push(S)}s(Rn(T),r(new Ne({color:11772548,roughness:1})))}let p=Gc(128,128,T=>{for(let x=0;x<46;x++){let h=64+(ae()-.5)*70,u=h+(ae()-.5)*44,_=50+ae()*70;T.strokeStyle=["#5f7a33","#748c40","#4c662a","#8c9450"][ae()*4|0],T.lineWidth=2.4,T.beginPath(),T.moveTo(h,128),T.quadraticCurveTo(h,128-_*.6,u,128-_),T.stroke()}}),m=r(sl(p)),y=[];rl.grass=T=>{let x=document.createElement("canvas");x.width=x.height=220;let h=x.getContext("2d",{willReadFrequently:!0});h.drawImage(T,0,0,220,220);let u=h.getImageData(0,0,220,220).data;for(let R=0;R<26e3&&y.length<5200;R++){let A=-20+44*ae(),L=-24+44*ae(),I=((219-((L+24)/44*219|0))*220+((A+20)/44*219|0))*4;u[I+1]>u[I]+4&&Math.hypot(A-2,L+2)<21.5&&!(A>-2&&A<14.5&&L>-.5&&L<10)&&y.push([A,L])}let _=new qe(.34,.2);_.translate(0,.095,0);let v=_.clone();v.rotateY(1.57);let S=Rn([_,v]),M=S.attributes.normal;for(let R=0;R<M.count;R++)M.setXYZ(R,0,1,0);S.setAttribute("color",new Pe(new Float32Array(M.count*3).fill(1),3));let d=new pr(S,m,y.length),E=new pe,P=new je,b=new re;y.forEach(([R,A],L)=>{let I=.6+ae()*.9;E.compose(g(R,A,-.01),P.setFromAxisAngle(new an(0,1,0),ae()*6),new an(I,I*(.7+.6*ae()),I)),d.setMatrixAt(L,E),d.setColorAt(L,b.setRGB(.75+.4*ae(),.8+.3*ae(),.6+.3*ae()))}),d.receiveShadow=!0,e.add(d)};{let T=[],x=g(5.2,-17.5),h=8,u=M=>.24-.13*M/h,_=[[1,1],[1,-1],[-1,-1],[-1,1]],v=(M,d)=>new an(x.x+_[M%4][0]*u(d),d,x.z+_[M%4][1]*u(d));for(let M=0;M<4;M++){Ni(T,v(M,0),v(M,h),.022,.018,4,0);for(let d=0;d<20;d++)Ni(T,v(M+d%2,d*.4),v(M+1-d%2,d*.4+.4),.01,.01,3,0)}Ni(T,new an(x.x,7,x.z),new an(x.x-1.1,7.5,x.z+.5),.03,.03,6,0),s(Rn(T),r(new Ne({color:12166468,roughness:.6,metalness:.2})));let S=new Ye(.16,16,10);S.scale(1.7,.55,.9),S.translate(x.x-1.25,7.5,x.z+.55),s(S,r(new Ne({color:11975356,roughness:.35,metalness:.5})))}{let T=[],x=[];for(let[h,u]of[[6.6,-15.4],[7.35,-15.1]]){let _=g(h,u),v=new nn(.56,.92,.66,1,1,1),S=v.attributes.position;for(let d=0;d<S.count;d++)S.getY(d)<0&&(S.setX(d,S.getX(d)*.8),S.setZ(d,S.getZ(d)*.78));v.computeVertexNormals(),v.translate(_.x,.56,_.z),T.push(v);let M=new sn(.36,.36,.6,20,1,!1,-.95,1.9);M.scale(1,1,.55),M.rotateZ(Math.PI/2),M.rotateX(-Math.PI/2),M.translate(_.x,.98,_.z),T.push(M);for(let d of[-1,1]){let E=new sn(.1,.1,.05,18);E.rotateZ(Math.PI/2),E.translate(_.x+d*.25,.1,_.z+.27),x.push(E)}}s(Rn(T),r(new Ne({color:3107672,roughness:.55}))),s(Rn(x),r(new Ne({color:1842204,roughness:.8})))}return{grp:e,setLight:T=>{for(let x of n)x.envMapIntensity=T}}}function Vc(i){let t=W,e=(u,_,v,S=20)=>new sn(u,_,v,S);function n(u,_,v,S,M=3.3){let d=un(u),E=d.p(_,v),P=d.a+S*Math.PI/180,b=new pe().makeRotationY(P+Math.PI/2);b.setPosition(E[0],M,-E[1]);let R={m:b,g(A,L,I=0,N=0,F=0,U=0,G=0,z=0){return(U||G||z)&&A.applyMatrix4(new pe().makeRotationFromEuler(new xn(U,G,z))),A.translate(I,N,F),A.applyMatrix4(b),i.add(A,L,"furn"),R},b(A,L,I,N,F=0,U=0,G=0,z=.008){let X=zn(A,L,I,z,z>.03?3:2);return s(X,A,L,I),R.g(X,N,F,U+L/2,G)},solid(A,L,I,N=0,F=0){let U=Math.min(A,L)/2,G=Math.max(A,L)/2-U,z=A>L?new t(N-G,0,F):new t(N,0,F-G),X=A>L?new t(N+G,0,F):new t(N,0,F+G);return z.applyMatrix4(b),X.applyMatrix4(b),i.solids.push({a:[z.x,-z.z],b:[X.x,-X.z],r:U*.96,z0:M,z1:M+I,furn:1}),R}};return R}function s(u){let _=u.attributes.position,v=u.attributes.normal,S=u.attributes.uv;for(let M=0;M<_.count;M++){let d=Math.abs(v.getX(M)),E=Math.abs(v.getY(M)),P=Math.abs(v.getZ(M));E>=d&&E>=P?S.setXY(M,_.getX(M),_.getZ(M)):d>P?S.setXY(M,_.getZ(M),_.getY(M)):S.setXY(M,_.getX(M),_.getY(M))}}let r=(u,_,v,S,M,d,E)=>{let P=new qe(M,d,10,10);P.rotateX(-Math.PI/2),n(u,_,v,S).g(P,E,0,.014,0);let b=new nn(M+.004,.01,d+.004);n(u,_,v,S).g(b,"foam",0,.007,0)},a=(u,_,v,S=6.3)=>{n(u,_,v,0,S).g(e(.05,.05,.025),"white",0,-.014,0).g(e(.004,.004,.42,6),"white",0,-.23,0).g(e(.02,.02,.05,12),"white",0,-.45,0).g(new Ye(.035,14,10),"bulb",0,-.5,0)};function o(u,_,v,S,M,d,E=0,P=.1,b=9){let R=b*6,A=14,L=new qe(1,1,R,A),I=L.attributes.position,N=v-_;for(let F=0;F<I.count;F++){let U=I.getX(F)+.5,G=I.getY(F)+.5,z=U,X=1;if(E){let $=G>.4?(G-.4)/.6:(.4-G)/.4*.35;X=.3+.7*Math.pow($,1.3),z=E>0?1-(1-U)*X:U*X}I.setXYZ(F,_+z*N,S+G*(M-S),P+Math.sin(U*b*6.283)*.028*(.5+.5*X)+.01*Math.sin(U*23+G*5))}L.computeVertexNormals(),u.g(L,d)}function l(u,_,v,S,M,d,E,P,b={}){let R=n(u,_,v,S),A=M/2+.3;if(b.val){let L=new qe(1,1,48,8),I=L.attributes.position;for(let N=0;N<I.count;N++){let F=I.getX(N)+.5,U=I.getY(N)+.5,G=.26+.2*Math.abs(Math.cos(F*Math.PI))+.03*Math.sin(F*40);I.setXYZ(N,(F-.5)*2*A,d-(1-U)*G,.19+.03*Math.sin(U*16+F*5)*(1-U))}L.computeVertexNormals(),R.g(L,b.val),R.b(2*A,.05,.18,b.val,0,d-.02,.1)}else{R.g(e(.014,.014,2*A+.1,10),b.rod||"black",0,d+.02,.11,0,0,Math.PI/2);for(let L of[-1,1])R.g(new Ye(.03,12,8),b.rod||"black",L*(A+.06),d+.02,.11)}o(R,-A,-.02,E,d,P,-1,.11),o(R,.02,A,E,d,P,1,.11),b.lace!==0&&o(R,-M/2-.05,M/2+.05,E+.05,d-.05,"lace",0,.045,14)}let c=(u,_,v,S,M)=>u.b(M?.012:.1,M?.1:.012,.02,"brass",_,v-(M?.05:.006),S+.01,.004);function f(u,_,v,S,M,d,E={}){let P=n(u,_,v,S),b=E.d||.85,R=E.sh||.42,A=E.bh||.85,L=Math.max(1,Math.round(M/.72)),I=E.arm??.16;P.b(M,R-.16,b-.04,E.base||d,0,.05,0,.03);let N=M-2*I;for(let F=0;F<L;F++){let U=-N/2+N*(F+.5)/L;P.b(N/L-.008,.17,b-.2,d,U,R-.13,.08,.05),P.b(N/L-.008,A-R+.08,.2,d,U,R-.04,-b/2+.13,.07)}if(I)for(let F of[-1,1])P.b(I,E.ah||.62,b-.02,d,F*(M/2-I/2),.03,0,.06);return(E.cush||[]).forEach(([F,U,G])=>P.g(zn(.4,.4,.13,.06,3),U,F,R+.22,-b/2+.34,-.3,G||0,.1)),E.pass||P.solid(M,b,A),P}function g(u,_,v,S,M,d,E){let P=n(u,_,v,S),b=2;P.b(M,.28,b,E,0,.06,0,.02),P.b(M-.04,.2,b-.04,"cush2",0,.32,0,.06),P.b(M+.03,.07,b*.8,d,0,.49,.18,.03),P.b(M+.035,.3,b*.78,d,0,.22,.2,.02);let R=new Mi,A=M/2+.03;R.moveTo(-A,0),R.lineTo(-A,.85),R.quadraticCurveTo(-A*.6,.9,-A*.45,1.02),R.quadraticCurveTo(0,1.18,A*.45,1.02),R.quadraticCurveTo(A*.6,.9,A,.85),R.lineTo(A,0);let L=new Xi(R,{depth:.06,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10});P.g(L,E,0,0,-b/2-.07),P.b(M+.04,.42,.05,E,0,0,b/2+.03,.02);let I=M>1.3?2:1;for(let N=0;N<I;N++)P.b(M/I-.12,.13,.4,"cush2",I>1?(N-.5)*M/2:0,.5,-b/2+.28,.06);return P.solid(M,b+.1,.6),P}function p(u,_,v,S,M,d,E,P,b,R={}){let A=n(u,_,v,S);A.b(M,d-.08,E-.03,P,0,.08,-.015,.006),A.b(M-.04,.08,E-.08,P,0,0,-.02);for(let L=0;L<b;L++){let I=M/b,N=-M/2+I*(L+.5),F=R.drawers&&L>=b/2-1&&L<b/2+1,U=F?.62:.1;if(A.b(I-.006,d-U-.02,.02,P,N,U,E/2-.01,.004),R.panel&&A.b(I-.12,d-U-.18,.012,P,N,U+.08,E/2+.004,.008),c(A,N+(L%2?-1:1)*(I/2-.05),d*.5,E/2,1),F)for(let G=0;G<2;G++)A.b(I-.006,.24,.02,P,N,.1+G*.255,E/2-.01,.004),c(A,N,.24+G*.255,E/2,0)}return R.crown&&A.b(M+.06,.07,E+.05,P,0,d-.01,0,.02),A.solid(M,E,d),A}let m=(u,_,v,S,M,d,E,P,b="steel")=>{let R=n(u,_,v,S);R.b(M,.03,d,P,0,E-.03,0,.006);for(let A of[-1,1])for(let L of[-1,1])R.b(.04,E-.03,.04,b,A*(M/2-.05),0,L*(d/2-.05),.004);return R.solid(M,d,E),R},y=(u,_,v,S,M,d,E="leafy",P="pot")=>{let b=n(u,_,v,0,S);b.g(e(.14,.1,.24,22),P,0,.12,0),b.g(e(.125,.125,.02,20),"soil",0,.235,0);let R=[];for(let A=0;A<d;A++){let L=A*2.4,I=.35+.5*(A*37%17/17),N=M*(.45+.5*(A*53%19/19)),F=new qe(.11,N,2,6),U=F.attributes.position;for(let G=0;G<U.count;G++){let z=U.getY(G)/N+.5,X=Math.sin(Math.min(1,z*1.02)*Math.PI)*.95+.06,j=U.getX(G);U.setXYZ(G,j*X,N*(z-.32*I*z*z)*.95,Math.sin(z*1.5)*I*N*.75-Math.abs(j)*.25)}F.computeVertexNormals(),F.rotateY(L),R.push(F)}return b.g(dn(R),E,0,.23,0),b},T=(u,_,v,S,M,d,E,P,b="goldframe")=>{let R=n(u,_,v,S,M);R.b(d+.04,E+.04,.02,b,0,-E/2-.02,.011,.004),R.g(new qe(d,E,4,4),P,0,0,.0225)},x=(u,_,v,S)=>{let M=n(u,_,v,S);M.b(.38,.36,.18,"ceramic",0,.4,-.2,.03),M.b(.4,.035,.2,"ceramic",0,.755,-.2,.012);let d=new Ye(.2,26,14,0,6.3,Math.PI/2,Math.PI/2);d.scale(.95,1.75,1.25),M.g(d,"ceramic",0,.4,.1),M.g(e(.11,.14,.2,20),"ceramic",0,.1,.02);let E=new qi(.155,.035,10,28);E.scale(1,1.3,.6),M.g(E,"ceramic",0,.415,.1,Math.PI/2),M.g(e(.02,.02,.012,12),"chrome",0,.795,-.2),M.solid(.4,.65,.8)},h=(u,_,v,S,M=1)=>{let d=n(u,_,v,S),E=new Ye(.25,28,12,0,6.3,Math.PI/2,Math.PI/2);E.scale(1.12,.62,.85),d.g(E,"ceramic",0,.84,.24);let P=new qi(.235,.028,10,32);P.scale(1.12,.85,.7),d.g(P,"ceramic",0,.845,.24,Math.PI/2),d.g(e(.07,.1,.7,18),"ceramic",0,.35,.14),d.b(.5,.05,.12,"ceramic",0,.81,.05,.02),d.g(e(.012,.012,.16,10),"chrome",0,.92,.07),d.g(e(.01,.01,.12,10),"chrome",0,.99,.125,Math.PI/2),M&&(d.b(.5,.66,.02,"goldframe",0,1.25,.012,.005),d.g(new qe(.44,.6),"mirror",0,1.58,.0235)),d.solid(.5,.45,.85,0,.2)};{let u=n("W",6.22,2.45,180),_=4.3,v=-_/2,S=8,M=_/S;u.b(_,.1,.5,"black",0,0,.27),u.b(_,.74,.56,"oak",0,.1,.28,.004),u.b(_+.03,.035,.62,"granite",0,.84,.31,.008),u.b(_,.05,.02,"granite",0,.875,.011,.004);for(let b=0;b<S;b++){let R=v+M*(b+.5);if(b===2||b===6)for(let L=0;L<4;L++)u.b(M-.008,.172,.02,"oak",R,.115+L*.18,.57,.004),c(u,R,.21+L*.18,.58);else u.b(M-.008,.71,.02,"oak",R,.115,.57,.004),u.b(M-.13,.56,.012,"oak",R,.19,.583,.008),c(u,R+(b%2?-1:1)*(M/2-.05),.72,.58,1)}let d=7,E=3.75/d;u.b(3.75,.72,.32,"oak",-.27,1.5,.16,.004);for(let b=0;b<d;b++){let R=-2.145+E*(b+.5);u.b(E-.008,.7,.02,"oak",R,1.51,.33,.004),u.b(E-.13,.55,.012,"oak",R,1.585,.343,.008),c(u,R+(b%2?-1:1)*(E/2-.05),1.62,.34,1)}u.b(4.35,.06,.37,"oak",0,2.21,.185,.015);for(let b of[1.5,1.73,1.96])u.b(.5,.02,.3,"oak",1.88,b,.15,.006);u.b(.02,.72,.3,"oak",2.13,1.5,.15,.004);let P=-.55;u.b(.78,.012,.46,"steel",P,.872,.31,.02),u.b(.34,.004,.36,"stove",P-.18,.884,.31,.03),u.b(.34,.004,.36,"stove",P+.19,.884,.31,.03),u.g(e(.014,.014,.26,10),"chrome",P,1,.07),u.g(e(.011,.011,.2,10),"chrome",P,1.13,.16,Math.PI/2),u.b(.58,.02,.5,"stove",1.25,.876,.31,.01);for(let b of[-.14,.14])for(let R of[-.11,.11])u.g(e(.05,.05,.014,16),"steel",1.25+b,.902,.31+R);u.solid(_,.62,.9,0,.31)}{let u=n("W",2.72,5.5,0);u.b(.66,1.72,.64,"white",0,.03,0,.03),u.b(.655,.006,.645,"steel",0,1.2,.001,.002),u.b(.025,.35,.03,"steel",-.28,.75,.335,.008),u.b(.025,.25,.03,"steel",-.28,1.27,.335,.008),u.solid(.66,.66,1.7)}r("W",4.25,2.3,-90,2.3,3.5,"rugKitchen");{let u=n("W",4.1,3.2,-90);u.b(.95,.06,.7,"oak",0,0,0),u.b(.8,.34,.46,"stove",0,.2,0,.02),u.b(.84,.03,.5,"black",0,.54,0,.008),u.b(.5,.2,.01,"glass",0,.27,.235,.003);for(let _ of[-1,1])for(let v of[-1,1])u.b(.04,.15,.04,"stove",_*.34,.05,v*.18);u.g(e(.065,.065,2.44,20),"black",.24,1.78,0),u.g(e(.11,.11,.02,20),"black",.24,2.97,0),u.g(e(.09,.075,.11,20),"steel",-.16,.63,0),u.solid(.95,.7,.6)}f("W",4.15,4.45,-90,1.9,"stripe",{d:.8,arm:.14,base:"foam"});{let u=n("W",2.72,1.75,0);u.b(1.9,.16,.7,"brocade",0,.02,0,.05),u.b(1.9,.4,.16,"brocade",0,.18,-.26,.06);for(let _ of[-.6,0,.6])u.g(zn(.42,.36,.12,.05,3),"cush2",_,.4,-.13,-.25);u.solid(1.9,.7,.5)}{let u=n("W",3.6,1.55,0);u.g(e(.34,.34,.02,36),"white",0,.34,0),u.g(e(.02,.02,.33,10),"steel",0,.17,0),u.g(e(.17,.2,.02,24),"steel",0,.01,0)}n("W",4.365,.2,90).b(2,.16,.14,"oak",0,2.3,.07,.01),a("W",4.3,3.9);{let u=n("W",.4,5.35,0);for(let _=0;_<5;_++)u.b(1.5,.025,.36,"lightwood",0,.1+_*.45,0);for(let _ of[-1,1])u.b(.03,2,.36,"lightwood",_*.76,0,0);for(let _=0;_<4;_++)for(let v=0;v<6;v++)(_*5+v*3)%4&&u.g(e(.05,.05,.17,14),["white","pot","wheat","steel"][(_+v)%4],-.6+v*.24,.21+_*.45,.02);u.solid(1.5,.4,2)}{let u=n("W",1.75,6.2,-90);u.b(.6,.84,.58,"steel",0,.02,0,.015),u.b(.5,.4,.01,"black",0,.28,.292,.004),u.b(.5,.02,.03,"chrome",0,.72,.3,.008),u.b(.58,.02,.55,"stove",0,.86,0,.006);for(let _ of[-.14,.14])for(let v of[-.12,.12])u.g(e(.06,.06,.016,18),"black",_,.888,v);u.solid(.6,.6,.9)}a("W",1.2,5.3),f("W",11.78,3.62,180,3.6,"velvet",{pass:1,d:.78,sh:.36,bh:.72,arm:0,cush:[[-1.1,"cush",.1],[.1,"cush2",-.1],[1,"cush",.1]]}),f("W",9.1,2.04,90,4.5,"velvet",{d:.78,sh:.36,bh:.72,arm:0,cush:[[-1.5,"cush",.1],[.3,"cush2",0],[1.3,"cush",-.1]]}),n("W",11.78,2.02,90).b(.82,.3,.8,"velvet",0,.04,0,.05).b(.82,.5,.2,"velvet",0,.26,-.28,.07),r("W",9,3.55,-90,3.9,2.1,"rugSalon"),r("W",9,5.06,-90,2.6,.9,"rugSalon"),m("W",10.5,3.3,0,.5,.8,.42,"white","white").b(.3,.006,.45,"cloth",0,.42,0,.002);for(let u of[0,1]){let _=n("W",8.55+u*.72,5.42,-90);for(let v=0;v<(u?1:3);v++){let S=v*.07;_.b(.44,.025,.42,"plastic",0,.42+S,0,.012);for(let M=0;M<6;M++)_.b(.045,.4,.02,"plastic",-.18+M*.072,.45+S,-.2,.008);_.b(.5,.05,.03,"plastic",0,.84+S,-.2,.014);for(let M of[-1,1])if(_.b(.04,.03,.4,"plastic",M*.24,.62+S,0,.012),_.b(.04,.2,.04,"plastic",M*.24,.43+S,.17,.01),!v)for(let d of[-1,1])_.b(.04,.43,.04,"plastic",M*.2,0,d*.18,.01)}_.solid(.5,.45,.9)}l("W",12.2,3.93,180,1.6,2.62,.72,"drape",{val:"skirtR"}),l("W",9.55,1.63,90,1.7,2.62,.72,"drape",{val:"skirtR"}),l("W",10.3,5.78,-90,1.6,2.62,.75,"drape",{val:"skirtR",lace:0});{let u=n("W",9.2,3.6,0,6.3);u.g(e(.06,.05,.03),"goldframe",0,-.015,0),u.g(e(.006,.006,.35,6),"black",0,-.19,0),u.g(new Ye(.055,16,10),"black",0,-.4,0);for(let _=0;_<6;_++){let v=_/6*6.283,S=Math.cos(v)*.26,M=Math.sin(v)*.26,d=new qi(.13,.009,6,14,Math.PI);u.g(d,"black",S/2,-.42,M/2,Math.PI,-v);let E=new Ye(.085,16,8,0,6.3,0,Math.PI/2);u.g(E,"bulb",S,-.33,M,Math.PI)}}f("W",11.75,8,180,3.1,"brocade",{pass:1,d:.86,bh:.84,cush:[[-.9,"cush",.1],[.9,"cush2",-.1]]}),f("W",9.6,6.36,90,2.6,"brocade",{d:.86,bh:.84,cush:[[.8,"cush",.1],[0,"cush2",-.1]]}),m("W",11.72,6.38,90,.62,.62,.5,"lightwood","oak"),m("W",11.78,9.5,-90,.5,.5,.6,"oak","oak"),f("W",9.9,9.36,-90,2.3,"brocade",{d:.86,bh:.84}),m("W",8.35,9.5,-90,.6,.45,.7,"oak","oak");for(let[u,_,v]of[[11.72,6.38,.5],[8.35,9.5,.7]]){let S=n("W",u,_,0,3.3+v);S.g(e(.05,.07,.2,16),"pot",0,.1,0);let M=[];for(let d=0;d<34;d++){let E=d*2.4,P=.05+.13*(d*7%11/11),b=.34+.12*(d*5%7/7),R=e(.002,.002,b,3);R.translate(0,b/2,0);let A=e(.009,.004,.07,5);A.translate(0,b+.03,0);let L=dn([R,A]);L.rotateZ(P*2.2),L.rotateY(E),M.push(L)}S.g(dn(M),"wheat",0,.18,0)}r("W",9.6,7.9,0,2.6,3,"rugWinter");{let u=n("W",9.6,8.3,180);u.b(.62,.05,.62,"oak",0,.01,0),u.b(.9,.004,.9,"steel",0,.018,0,.001),u.g(e(.17,.19,.42,28),"stove",0,.36,0),u.g(e(.21,.21,.03,28),"black",0,.58,0),u.g(e(.12,.15,.08,24),"black",0,.63,0);for(let _=0;_<3;_++){let v=_*2.09;u.g(e(.012,.016,.14,8),"black",Math.cos(v)*.14,.1,Math.sin(v)*.14)}u.g(e(.055,.055,.24,18),"black",-.22,.45,0,0,0,Math.PI/2),u.g(e(.06,.06,2.5,20),"black",-.33,1.72,0),u.g(e(.1,.1,.02,20),"black",-.33,2.96,0),u.solid(.62,.62,.7)}l("W",12.2,7.89,180,1.6,2.55,.05,"drapeB",{rod:"black"}),a("W",9.9,7.2),r("W",6.4,7.75,90,1.55,3.55,"rugHall"),y("B",7.95,3.02,3.3,.75,16),T("W",7.77,7.86,180,3.3+2.42,.44,.36,"picSq");for(let[u,_,v]of[[0,8.66,1.72],[1,8.97,1.56],[2,9.29,1.4]])T("W",7.77,_,180,3.3+v,.25,.36,"pic"+u,"white");{let u=n("W",7.77,7.02,180,3.3+1.55);for(let _=0;_<4;_++){let v=new sn(.1,.1,.012,4);u.g(v,"mirror",-.2+_*.13,_%2?.03:-.03,.008,Math.PI/2)}}T("B",6.2,2.25,0,3.3+1.6,.34,.85,"picTall","goldframe"),n("B",6.75,.95,0).b(.55,.012,.95,"foam",0,.022,0,.004),a("W",6.5,7.7),r("B",7.05,5.65,90,1.1,4.2,"rugCorr");{let u=n("B",8.1,4.25,180);u.b(1.25,.82,.6,"white",0,.03,0,.03),u.b(1.26,.07,.62,"white",0,.85,0,.02),u.b(.14,.02,.02,"steel",0,.84,.32,.006),u.solid(1.25,.62,.9)}p("B",8.13,5.55,180,1.1,2.05,.56,"lightwood",2);{let u=n("B",7.85,7.71,-90);u.b(1,.8,.44,"black",0,0,0,.01);for(let _ of[-1,1])u.b(.47,.6,.02,"black",_*.245,.08,.22,.006),c(u,_*.06,.45,.23,1);u.b(.8,.9,.03,"oak",0,.95,-.2,.008),u.g(new qe(.68,.78),"mirror",0,1.4,-.183),u.solid(1,.44,.85)}{let u=n("B",6.75,7.95,-90);for(let _ of[-1,1])u.b(.42,.5,.03,"wood",_*.215,2.3,.01,.008),u.b(.28,.36,.014,"wood",_*.215,2.37,.03,.01),c(u,_*.04,2.55,.03,1)}a("B",7.1,5),g("B",2.75,3.86,90,1.05,"blanketP","black"),g("B",4.3,3.86,90,1.05,"blanketP","black");{let u=n("B",3.53,3.03,90);u.b(.42,.5,.42,"black",0,0,0,.01);for(let _=0;_<2;_++)u.b(.38,.2,.02,"black",0,.04+_*.23,.21,.005),c(u,0,.14+_*.23,.215);u.solid(.42,.42,.5)}p("B",3.3,6.1,-90,2.9,2.4,.6,"black",6,{panel:1});{let u=n("B",5.88,4.35,180);u.b(.9,1.9,.3,"wood",0,0,0,.006);for(let _=0;_<5;_++){u.b(.82,.3,.012,"black",0,.1+_*.36,.146,.002);for(let v=0;v<13;v++){let S=.18+.07*((v*7+_*3)%5)/5;u.b(.045,S,.18,["cush","pv","wheat","leafy","white","pot"][(v*5+_)%6],-.37+v*.06,.1+_*.36,.1,.003)}}u.solid(.9,.35,1.9)}r("B",3.9,5.15,90,3.6,1.1,"rugPink"),l("B",1.83,4.55,0,1.4,2.55,.05,"drapeY",{rod:"goldframe"}),a("B",3.9,4.7),m("B",3.5,6.95,90,2.7,.72,.76,"lightwood","black"),m("B",2.25,9.2,0,2.2,.7,.75,"black","black");{let u=n("B",3.15,9.2,180);u.b(.48,.07,.46,"black",0,.44,0,.03),u.b(.44,.55,.06,"black",0,.58,-.22,.03),u.g(e(.025,.025,.3,12),"steel",0,.28,0);for(let _=0;_<5;_++){let v=_*1.257;u.b(.04,.03,.28,"black",0,0,0),u.g(new Ye(.03,10,8),"black",Math.cos(v)*.25,.03,Math.sin(v)*.25)}u.solid(.5,.5,.9)}for(let u of[8.6,9.75]){let _=n("B",5.6,u,180);for(let v=0;v<5;v++)_.b(1,.03,.38,"white",0,.15+v*.46,0,.003);for(let v of[-1,1])for(let S of[-1,1])_.b(.035,2.1,.035,"white",v*.49,0,S*.18,.002);_.solid(1,.4,2)}{let u=n("B",3.9,8.9,0,6.3);u.b(.34,.05,.34,"white",0,-.05,0,.01),u.b(.3,.01,.3,"bulb",0,-.06,0,.003)}{let u=n("B",6.95,10.85,-90),_=1.7,v=.74,S=.56;u.b(_,S-.04,.05,"bath",0,0,v/2-.02,.004),u.b(_,.05,.09,"ceramic",0,S-.05,v/2-.045,.02),u.b(_,.05,.09,"ceramic",0,S-.05,-v/2+.045,.02);for(let P of[-1,1])u.b(.1,.05,v,"ceramic",P*(_/2-.05),S-.05,0,.02);let M=new Ye(1,36,14,0,6.3,Math.PI/2,Math.PI/2);M.scale(_/2-.07,S-.1,v/2-.06);let d=M.index.array;for(let P=0;P<d.length;P+=3){let b=d[P];d[P]=d[P+1],d[P+1]=b}let E=M.attributes.normal;for(let P=0;P<E.count;P++)E.setXYZ(P,-E.getX(P),-E.getY(P),-E.getZ(P));u.g(M,"ceramic",0,S-.02,0),u.solid(_,v,S)}x("B",8.12,10,180),h("B",8.43,9.1,180);{let u=n("B",8.42,10.9,180);u.g(e(.011,.011,1.1,10),"chrome",0,1.5,.05),u.g(e(.07,.05,.03,18),"chrome",0,2.02,.16),u.g(e(.01,.01,.12,8),"chrome",0,2.04,.1,Math.PI/2),u.b(.2,.05,.06,"chrome",0,.95,.04,.015)}for(let u of[8.55,9.25]){let _=n("B",6.24,u,0);_.b(.6,.84,.58,"white",0,.01,0,.02),_.g(e(.17,.17,.012,30),"steel",0,.45,.292,Math.PI/2),_.g(e(.14,.14,.014,30),"stove",0,.45,.294,Math.PI/2),_.b(.62,.012,.6,"cloth",0,.852,0,.004),_.solid(.6,.6,.85)}{let u=n("B",7.1,9.6,0,5.55);u.b(.3,.04,.3,"white",0,-.045,0,.01),u.b(.26,.01,.26,"bulb",0,-.055,0,.003)}{let u=n("B",10.5,6.66,90)}p("B",10.62,6.72,90,1.75,2.15,.6,"black",4,{panel:1,crown:1,drawers:1}),p("B",8.82,8.03,0,.95,1.95,.55,"lightwood",2,{drawers:1}),g("B",9.66,9.45,0,1.6,"blanketF","black");{let u=n("B",8.78,10.62,0);u.b(.5,.55,.42,"black",0,0,0,.01);for(let _=0;_<2;_++)u.b(.46,.22,.02,"black",0,.04+_*.25,.21,.005),c(u,0,.15+_*.25,.215);u.solid(.5,.42,.55)}r("B",10.6,8.7,0,1.9,2.7,"rugParents"),l("B",12.59,9.1,180,1.4,2.55,.05,"drapeP",{rod:"goldframe"}),a("B",10.5,8.6);{let u=n("B",9.12,6.4,90);for(let _ of[-1,1])u.b(.42,.5,.03,"wood",_*.215,2.28,.01,.008),u.b(.28,.36,.014,"wood",_*.215,2.35,.03,.01)}x("W",11.85,10.7,180),h("W",10.9,9.93,90),x("W",2.62,7.3,0),h("W",3.7,6.06,90),a("B",9.9,5.3),a("W",3.4,6.8);for(let u=0;u<4;u++)for(let _=0;_<2;_++){let v=n("B",4.95+u%2*0+Math.floor(u/2)*.56,1.72+u%2*.58,0,6.65+_*.33);v.b(.5,.28,.44,_?"hive2":"hive",0,.02,0,.006),v.b(.53,.03,.47,"steel",0,.3,0,.005),v.b(.3,.02,.01,"black",0,.05,.222,.001)}i.solids.push({a:un("B").p(5,1.98),b:un("B").p(5.6,1.98),r:.5,z0:6.65,z1:6.65+1,furn:1}),a("B",5.4,1.2,8.48),i.colors={oak:[192,142,92],black:[28,24,23],brocade:[110,84,56],velvet:[196,170,132],stripe:[140,112,86],cush:[128,30,34],skirt:[226,219,204],ceramic:[244,243,238],white:[236,234,228],drape:[200,178,142],drapeB:[146,104,78],drapeP:[232,188,160],drapeY:[226,202,140],skirtR:[120,26,30],rugHall:[70,70,40],rugCorr:[62,68,44],rugSalon:[185,150,115],rugWinter:[135,124,112],rugKitchen:[66,74,58],rugParents:[74,76,60],rugPink:[217,169,138],blanketP:[170,80,110],blanketF:[226,190,182],lightwood:[208,174,128],plastic:[214,194,158],leafy:[52,92,44],wheat:[190,156,96],granite:[34,34,36],hive:[206,202,186],cush2:[214,198,170],foam:[120,104,86]}}var Se=i=>document.querySelector(i),zs=matchMedia("(pointer:coarse)").matches,sd=new URLSearchParams(location.search),ks=i=>new Promise((t,e)=>new Rr().load(i,t,void 0,e)),Hc=(i,t)=>(Se("#lt").textContent=i,Se("#lb").style.width=t+"%",new Promise(e=>setTimeout(e,20))),Oe;async function h_(){await Hc("\u0639\u0645 \u062C\u0647\u0651\u0632 \u0627\u0644\u062E\u0627\u0645\u0627\u062A",8),Oe=new jo({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!sd.get("shot")}),Oe.setPixelRatio(Math.min(devicePixelRatio,2)),Oe.toneMapping=Ur,Oe.shadowMap.enabled=!0,Oe.shadowMap.type=Yi,Oe.shadowMap.autoUpdate=!1,Se("#view").appendChild(Oe.domElement);let i=Oe.domElement,t=new or,e=new on(62,1,.05,3e3),[n,s,r,a,o]=await Promise.all([ks("pano.jpg"),ks("ground.jpg"),ks("lm_day.webp").catch(()=>null),ks("lm_lamp.webp").catch(()=>null),fetch("vbake.bin").then(O=>O.ok?O.arrayBuffer():null).catch(()=>null)]),l=ed(zs);await Promise.all(["pic0","pic1","pic2","picTall","picSq","rugHall","rugSalon","brocade"].map(async O=>{try{let st=await ks(O+".webp");st.colorSpace=Ie,st.anisotropy=8;let tt=l[O];O==="brocade"&&(st.wrapS=st.wrapT=qn,st.repeat.set(1/.62,1/.62)),tt.map=st,tt.needsUpdate=!0}catch{}})),await Hc("\u0639\u0645 \u0646\u0628\u0646\u064A \u0627\u0644\u0628\u064A\u062A",45);let c=Qu();Vc&&Vc(c),c.ch.pack(26,2048),n.colorSpace=Ie,n.mapping=Ri;let f=new Us(Oe);{let O=document.createElement("canvas");O.width=1024,O.height=512,O.getContext("2d").drawImage(n.image,0,0,1024,512);let st=new $n(O);st.colorSpace=Ie,st.mapping=Ri,t.environment=f.fromEquirectangular(st).texture}let g=new nl(n,5,260,96);g.position.set(4,4.75,-3),g.rotation.y=Math.PI/2,t.environmentRotation.y=Math.PI/2,g.material.toneMapped=!1,g.material.fog=!1,t.add(g),s.colorSpace=Ie,s.anisotropy=8,s.repeat.set(1/44,1/44),s.offset.set(20/44,24/44),s.wrapS=s.wrapT=wn,l.ground=new Ne({map:s,roughness:.95,transparent:!0,color:14078660});let p=l.render.normalMap,m={uDay:{value:1},uLamp:{value:0},uAmb:{value:new re(0,0,0)},uTint:{value:new re(1,1,1)},lm2:{value:a},uSpec:{value:1},uRoom:{value:0},uBpos:{value:new W},uBmin:{value:new W},uBmax:{value:new W},uBrot:{value:new jt},roomMap:{value:null}},y=14;if(r)for(let O of[r,a])O.channel=1,O.flipY=!1,O.generateMipmaps=!1,O.minFilter=Xe,O.colorSpace=On;let T=(O,st)=>(O.onBeforeCompile=tt=>{Object.assign(tt.uniforms,m),O.userData.bulb&&(tt.fragmentShader=tt.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.58)*uLamp*9.;")),st==="v"&&(tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 litD;attribute vec3 litN;varying vec3 vLD;varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLD=litD*litD*`+y+".;vLN=litN*litN*"+y+".;")),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uDay,uLamp,uSpec,uRoom;uniform vec3 uBpos,uBmin,uBmax;uniform mat3 uBrot;uniform samplerCube roomMap;uniform vec3 uAmb,uTint;`+(st==="v"?"varying vec3 vLD;varying vec3 vLN;":"uniform sampler2D lm2;")).replace("#include <lights_fragment_maps>",`
#if defined( RE_IndirectDiffuse )
 vec3 eD,eN;
 ${st==="v"?"eD=vLD;eN=vLN;":"eD=texture2D(lightMap,vLightMapUv).rgb;eN=texture2D(lm2,vLightMapUv).rgb;eD*=eD*"+y+".;eN*=eN*"+y+".;"}
 vec3 bakedE=eD*uDay*uTint+eN*uLamp+uAmb; irradiance+=bakedE;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
 vec3 rv=reflect(-geometryViewDir,geometryNormal);rv=normalize(mix(rv,geometryNormal,material.roughness*material.roughness));rv=transformDirectionByInverseViewMatrix(rv,viewMatrix);vec3 envR;
 if(uRoom>.5){ // reflections of the room itself, corrected for where the surface is
  vec3 wp=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz-uBpos;vec3 lp=uBrot*wp,lr=uBrot*rv;lr+=vec3(1e-5);vec3 f=(mix(uBmin,uBmax,step(0.,lr))-lp)/lr;float d=max(.05,min(min(f.x,f.y),f.z));
  envR=textureLod(roomMap,wp+rv*d,roughnessToMip(material.roughness)).rgb;
 }else{envR=textureLod(envMap,envMapRotation*rv,roughnessToMip(material.roughness)).rgb*envMapIntensity*min(1.,dot(bakedE,vec3(.3))*.55)*uSpec;${O.userData.inn?"envR=vec3(1.,.95,.87)*dot(envR,vec3(.2,.5,.3))*.55;":""}}
 radiance+=envR;
#endif`),(O===l.ground||O.userData.ground)&&(tt.fragmentShader=tt.fragmentShader.replace("#include <opaque_fragment>",`vec2 gp=abs(vMapUv-.5)*2.;diffuseColor.a=smoothstep(.98,.86,max(gp.x,gp.y));
#include <opaque_fragment>`))},O.customProgramCacheKey=()=>st+(O===l.ground?"g":"")+(O.userData.bulb?"b":"")+(O.userData.inn?"i":""),O);for(let O in l)l[O].shadowSide=An;let x={};l.bulb.userData.bulb=1;let h=(O,st)=>{let tt=O+(st?"#":"");if(!x[tt]){let w=l[O].clone();w.userData={...l[O].userData,inn:st},x[tt]=T(w,"v")}return x[tt]};if(r)for(let O in l)(!l[O].transparent||O==="ground")&&(l[O].lightMap=r,T(l[O],"l"));let u={ground:new Qe,first:new Qe,roof:new Qe,col:new Qe,furn:new Qe};for(let O in u)t.add(u[O]);let _=c.ch.geometries();for(let O in _){let[st,tt]=O.split("|");if(!l[st]){console.error("mat",st);continue}let w=new Fe(_[O],l[st]);w.castShadow=st!=="ground",w.receiveShadow=!0,w.name=O,u[tt].add(w),st==="ground"&&(w.renderOrder=-1)}let v=o?new Uint8Array(o):null,S=0,M=(O,st)=>{let tt=O.attributes.position.count,w,B;v&&S+tt*6<=v.length?(w=v.slice(S,S+tt*3),B=v.slice(S+tt*3,S+tt*6)):(w=new Uint8Array(tt*3).fill(110),B=new Uint8Array(tt*3).fill(110)),S+=tt*6,st&&(w=new Uint8Array(tt*3).fill(72),B=new Uint8Array(tt*3).fill(72)),O.setAttribute("litD",new Pe(w,3,!0)),O.setAttribute("litN",new Pe(B,3,!0))},d={};for(let O of c.parts){let st=O.geo.index?O.geo:dn([O.geo]);M(st,l[O.mat].transparent);let tt=O.mat+"|"+O.g;(d[tt]=d[tt]||[]).push(st)}let E=O=>{let st=dn(O);for(let tt of["litD","litN"]){let w=new Uint8Array(st.attributes.position.count*3),B=0;for(let q of O)w.set(q.attributes[tt].array,B),B+=q.attributes[tt].array.length;st.setAttribute(tt,new Pe(w,3,!0))}return st};for(let O in d){let[st,tt]=O.split("|"),w=l[st].transparent,B=new Fe(E(d[O]),h(st,tt==="furn"));B.castShadow=!w,B.receiveShadow=!w,w&&(B.renderOrder=2),u[tt].add(B)}let P=[],b=[];for(let O of c.doors){let st=new Qe;st.position.copy(O.hinge),st.rotation.y=O.ang;let tt=ju(O.kind,O.w,O.h);for(let w in tt){let B=dn(tt[w]);M(B,l[w].transparent);let q=new Fe(B,h(w));q.castShadow=!l[w].transparent,q.receiveShadow=q.castShadow,q.userData.door=O,st.add(q),b.push(q)}u[O.g].add(st),O.obj=st,O.t=0,O.open=0,P.push(O),O.center=O.hinge.clone().add(new W(Math.cos(O.ang)*O.w*.5,1,-Math.sin(O.ang)*O.w*.5))}let R=O=>{if(O){for(let st of P)st.pair===O&&st.dir&&(st.open=st.open?0:1);for(let st of c.solids)st.door===O&&(st.off=!st.off)}},A=rl(t,t.environment);rl.grass(s.image);let L=new Lr(16777215,5),I=zs?2048:4096;L.castShadow=!0,L.shadow.mapSize.set(I,I),Object.assign(L.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:1,far:70}),L.shadow.bias=-4e-4,L.shadow.normalBias=.018,L.shadow.radius=2,t.add(L,L.target),L.target.position.set(8,2,-8);let N=new Dr(16777215,r?0:1.6);t.add(N);let F="day",U=1,G=!0,z=(O,st)=>new W(Math.cos(st)*O[0],Math.sin(st),-Math.cos(st)*O[1]).normalize();function X(O){F=O;let st=Math.PI/180;document.querySelectorAll("[data-tod]").forEach(w=>w.setAttribute("aria-pressed",w.dataset.tod===O));let tt={day:{d:z([-.973,.23],31*st),i:5.2,c:[1,.88,.7],day:1,lamp:.3,sky:[1,1,1],tint:[1,1,1],sp:1,env:1},sunset:{d:z([-.55,-.83],9*st),i:3.4,c:[1,.5,.2],day:.38,lamp:.6,sky:[.78,.5,.4],tint:[1.15,.85,.8],sp:.5,env:1},night:{d:z([.4,-.9],50*st),i:.05,c:[.5,.65,1],day:.008,lamp:1,sky:[.022,.032,.06],tint:[.6,.8,1.4],sp:.25,env:1}}[O];L.position.copy(L.target.position).addScaledVector(tt.d,38),L.intensity=tt.i,L.color.setRGB(...tt.c),m.uDay.value=tt.day,m.uLamp.value=tt.lamp,m.uTint.value.setRGB(...tt.tint),m.uSpec.value=tt.sp,A.setLight({day:.8,sunset:.35,night:.02}[O]),g.material.color.setRGB(...tt.sky),Oe.shadowMap.needsUpdate=!0;for(let w of["glass"])x[w]&&(x[w].envMapIntensity=tt.sp*1.5);j()}let j=()=>{let O=G?0:(F==="night"?.25:1.1)*(F==="sunset"?.5:1);m.uAmb.value.setRGB(O,O*1.02,O*1.08)},$=1;try{$=+localStorage.getItem("inv")||1}catch{}let at="orbit",J=!1,K={t:new W(6.5,3.4,-6),az:-.62,pol:1.34,r:27},Q={p:new W(6.4,3.3,-7.8),yaw:0,pit:0,vz:0};Se("#b-inv").onclick=()=>{$=-$;try{localStorage.setItem("inv",$)}catch{}};let Mt=(O,st)=>Se(O).setAttribute("aria-pressed",st);function ct(O){G=O,u.roof.visible=O,Mt("#b-roof",!O),Oe.shadowMap.needsUpdate=!0,j()}let kt=!1;function ge(O){kt=O,u.first.visible=!O,u.furn.visible=!O,u.roof.visible=!O&&G;for(let st of u.ground.children)st.visible=!O||st.name.startsWith("ground");Mt("#b-col",O),Oe.shadowMap.needsUpdate=!0,O&&at!=="orbit"&&dt("orbit"),Ut()}let Lt=!1,Gt=0,Yt={up:0,dn:0};function et(O){Lt=O,Gt=0,Yt.up=Yt.dn=0,Mt("#b-fly",O),Se("#b-fly").textContent=O?"\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650":"\u0637\u064A\u0631 \u0644\u0641\u0648\u0642",document.body.classList.toggle("fly",O)}function dt(O,st){et(!!st),at=O,Mt("#b-out",O==="orbit"),Mt("#b-in",O==="walk"&&!Lt),document.body.classList.toggle("walk",O==="walk"),O==="walk"&&(kt&&ge(!1),G||ct(!0)),Se("#tip").textContent=Lt?zs?"\u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0628\u062A\u062D\u0631\u0651\u0643\u0643\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u25B2 \u0648\u25BC \u0644\u0644\u0639\u0644\u0648. \u0627\u0643\u0628\u0633 \xAB\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650\xBB \u0644\u062A\u0646\u0632\u0644.":"\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD \u0644\u0644\u062D\u0631\u0643\u0629\u060C Q \u0648 Z \u0623\u0648 \u25B2\u25BC \u0644\u0644\u0639\u0644\u0648. \u0627\u0643\u0628\u0633 \xAB\u0627\u0646\u0632\u0644 \u0648\u0627\u0645\u0634\u0650\xBB \u0644\u062A\u0646\u0632\u0644.":O==="walk"?zs?"\u062D\u0631\u0651\u0643 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0644\u062A\u0645\u0634\u064A\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D.":"\u0627\u0645\u0634\u0650 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0648\u0633 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D \u0623\u0648 \u064A\u0633\u0643\u0651\u0631.":"\u0627\u0633\u062D\u0628 \u0644\u062A\u0644\u0641\u0651 \u062D\u0648\u0644 \u0627\u0644\u0628\u064A\u062A\u060C \u0648\u0642\u0631\u0651\u0628 \u0628\u0627\u0644\u0639\u062C\u0644\u0629 \u0623\u0648 \u0628\u0623\u0635\u0628\u0639\u064A\u0646.",Ut()}let lt=(O,st,tt,w)=>{let B=ue(O,st,tt);Q.p.copy(B);let q=ue(w[0],w[1],tt);Q.yaw=Math.atan2(-(q.x-B.x),-(q.z-B.z)),Q.pit=-.04,dt("walk")},_t=(O,st,tt)=>ni([O,st,tt]),wt=[["\u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642",()=>lt(-3,-9,0,[5,2])],["\u062A\u062D\u062A\u060C \u0639\u0646\u062F \u0627\u0644\u062F\u0631\u062C",()=>lt(..._t(5.6,2.05,"B"),0,_t(2,2.05,"B"))],["\u0627\u0644\u0645\u062F\u062E\u0644",()=>lt(..._t(5.5,.9,"B"),3.3,_t(9,1.2,"B"))],["\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",()=>lt(6.9,9.1,3.3,[6.2,5.9])],["\u0627\u0644\u0645\u0637\u0628\u062E",()=>lt(5.7,5.3,3.3,[3.6,.5])],["\u0627\u0644\u0645\u0648\u0646\u0629",()=>lt(1.8,4.6,3.3,[.6,6.4])],["\u0627\u0644\u0635\u0627\u0644\u0648\u0646",()=>lt(7.1,5.2,3.3,[11.5,2.2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",()=>lt(8.5,8,3.3,[12,7.6])],["\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",()=>lt(13.6,10.4,3.3,[14,2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",()=>lt(..._t(5.6,5.6,"B"),3.3,_t(2,4.2,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",()=>lt(..._t(5.4,7,"B"),3.3,_t(2.4,10.4,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",()=>lt(..._t(6.5,8.5,"B"),3.3,_t(7.3,11,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",()=>lt(..._t(9,7.1,"B"),3.3,_t(12,9.6,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",()=>lt(..._t(9.3,5.8,"B"),3.3,_t(10.6,5,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",()=>lt(4.3,6.6,3.3,[2.3,7.1])],["\u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0648\u0642",()=>lt(..._t(5,.8,"B"),6.65,_t(5.4,2.6,"B"))],["\u0627\u0644\u0633\u0637\u062D",()=>lt(5,7.4,6.65,[4,0])]];Se("#rooms").replaceChildren(...wt.map(([O,st])=>{let tt=document.createElement("button");return tt.textContent=O,tt.onclick=()=>{st();let w=O==="\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"},tt}));let mt=32;Se("#b-fly").onclick=()=>{if(Lt){dt("walk"),Q.pit=Math.max(Q.pit,-.15);return}if(at==="orbit"){let w=e.position;Q.p.set(w.x,Math.max(0,w.y-1.62),w.z),Q.yaw=Math.atan2(-(K.t.x-w.x),-(K.t.z-w.z)),Q.pit=-Math.min(.9,Math.atan2(w.y-K.t.y,Math.hypot(K.t.x-w.x,K.t.z-w.z))),dt("walk",1);return}let O=Q.p.x,st=-Q.p.z,tt=c.floors.some(w=>w.z>Q.p.y+1.5&&Tt(O,st,w.p));dt("walk",1),tt?(Q.p.y=6.65+4,Q.pit=-.55):Gt=5};for(let[O,st]of[["#b-up","up"],["#b-dn","dn"]]){let tt=Se(O);tt.addEventListener("pointerdown",w=>{w.preventDefault(),tt.setPointerCapture(w.pointerId),Yt[st]=1,Gt=0});for(let w of["pointerup","pointercancel","lostpointercapture"])tt.addEventListener(w,()=>Yt[st]=0);tt.addEventListener("contextmenu",w=>w.preventDefault())}let pt=Se("#labels"),Ct=[];function Ut(){pt.replaceChildren(),Ct=[];let O=(st,tt,w)=>{let B=document.createElement("div");B.className="lab "+(w||""),B.innerHTML=tt,pt.append(B),Ct.push({p:st,d:B})};if(kt)for(let st of c.cols)O(ue(st.c[0],st.c[1],3.15),`<b>${st.n}</b>`,"s");else if(J)for(let st of Ii.rooms){let tt=ni(st.at);O(ue(tt[0],tt[1],3.3+(at==="walk"?1.5:1)),`<b>${st.name}</b><span dir="ltr">${st.size}</span>`)}}let Wt=new W;function k(O,st){for(let{p:tt,d:w}of Ct){Wt.copy(tt).project(e);let B=at==="walk"&&(tt.distanceTo(e.position)>6||Math.abs(tt.y-e.position.y)>1.6);if(Wt.z>1||B){w.style.display="none";continue}w.style.display="",w.style.transform=`translate(-50%,-50%) translate(${(Wt.x+1)/2*O}px,${(1-Wt.y)/2*st}px)`}}let Ht={};addEventListener("keydown",O=>{O.target.tagName!=="INPUT"&&(Ht[O.code]=1,O.code==="KeyE"&&C(),O.code.startsWith("Arrow")&&O.preventDefault())}),addEventListener("keyup",O=>Ht[O.code]=0),addEventListener("blur",()=>{for(let O in Ht)Ht[O]=0});let ie=new Map,xe=0,yt=0;i.addEventListener("pointerdown",O=>{i.setPointerCapture(O.pointerId),ie.set(O.pointerId,[O.clientX,O.clientY]),xe=0,yt=0}),i.addEventListener("pointermove",O=>{let st=ie.get(O.pointerId);if(!st)return;let tt=O.clientX-st[0],w=O.clientY-st[1];if(xe+=Math.abs(tt)+Math.abs(w),ie.set(O.pointerId,[O.clientX,O.clientY]),ie.size===2&&at==="orbit"){let[B,q]=[...ie.values()],H=Math.hypot(B[0]-q[0],B[1]-q[1]);yt&&(K.r=Math.max(7,Math.min(70,K.r*yt/H))),yt=H;return}if(at==="orbit")K.az+=tt*.006*$,K.pol=Math.max(.12,Math.min(1.5,K.pol-w*.005));else{let B=zs?.0052:.0036;Q.yaw-=tt*B*$,Q.pit=Math.max(-1.3,Math.min(1.3,Q.pit-w*B))}});let Ae=O=>{ie.delete(O.pointerId),yt=0,xe<7&&O.type==="pointerup"&&$t(O.clientX,O.clientY)};i.addEventListener("pointerup",Ae),i.addEventListener("pointercancel",Ae),i.addEventListener("wheel",O=>{O.preventDefault(),at==="orbit"&&(K.r=Math.max(7,Math.min(70,K.r*Math.exp(O.deltaY*.001))))},{passive:!1});let qt=new Nr;function $t(O,st){let tt=i.getBoundingClientRect();qt.setFromCamera(new bt((O-tt.left)/tt.width*2-1,1-(st-tt.top)/tt.height*2),e);let w=qt.intersectObjects(b,!1)[0];w&&(at==="orbit"||w.distance<5)&&R(w.object.userData.door.pair)}let D=null,C=()=>D&&R(D.pair);Se("#b-door").onclick=C;let Z={x:0,y:0,id:null},ht=Se("#stick"),ot=Se("#stick i");ht.addEventListener("pointerdown",O=>{ht.setPointerCapture(O.pointerId),Z.id=O.pointerId,St(O)});let St=O=>{if(Z.id!==O.pointerId)return;let st=ht.getBoundingClientRect(),tt=st.width/2,w=(O.clientX-st.left-tt)/tt,B=(O.clientY-st.top-tt)/tt,q=Math.hypot(w,B);q>1&&(w/=q,B/=q),Z.x=w,Z.y=B,ot.style.transform=`translate(${w*tt*.55}px,${B*tt*.55}px)`};ht.addEventListener("pointermove",St);for(let O of["pointerup","pointercancel"])ht.addEventListener(O,()=>{Z.id=null,Z.x=Z.y=0,ot.style.transform=""});let Tt=(O,st,tt)=>{let w=!1;for(let B=0,q=tt.length-1;B<tt.length;q=B++){let H=tt[B],Y=tt[q];H[1]>st!=Y[1]>st&&O<(Y[0]-H[0])*(st-H[1])/(Y[1]-H[1])+H[0]&&(w=!w)}return w},nt=Ii.frames.B,rt=Math.cos(nt.deg*Math.PI/180),Et=Math.sin(nt.deg*Math.PI/180),Ot=(O,st)=>{let tt=O-nt.o[0],w=st-nt.o[1];return[rt*tt+Et*w,-Et*tt+rt*w]};function V(O,st,tt){let w=tt>=-.5?0:-9,[B,q]=Ot(O,st);for(let H of c.ramps)if(q>H.y[0]-.08&&q<H.y[1]+.08&&B>H.x0-.02&&B<H.x1+.02){let Y=H.z0+(H.z1-H.z0)*(B-H.x0)/(H.x1-H.x0);Y<=tt+.45&&Y>w&&(w=Y)}for(let H of c.floors)H.z<=tt+.45&&H.z>w&&Tt(O,st,H.p)&&(w=H.z);return w}let it=.2;function ft(O){for(let st=0;st<3;st++)for(let tt of c.solids){if(tt.off||tt.z1<O.y+.42||tt.z0>O.y+1.65)continue;let w=tt.a[0],B=tt.a[1],q=tt.b[0]-w,H=tt.b[1]-B,Y=O.x,gt=-O.z,Nt=Math.max(0,Math.min(1,((Y-w)*q+(gt-B)*H)/(q*q+H*H||1))),vt=Y-w-q*Nt,Rt=gt-B-H*Nt,Ft=Math.hypot(vt,Rt),Xt=tt.r+it;if(Ft<Xt){let se=Xt-Ft;Ft<1e-5&&(vt=-H,Rt=q,Ft=Math.hypot(vt,Rt)||1),O.x+=vt/Ft*se,O.z-=Rt/Ft*se}}}let xt=(O,st,tt)=>{if(tt>3.3-.4&&tt<6.3){for(let w of Ii.rooms)if(w._p=w._p||w.poly.map(ni),Tt(O,st,w._p))return w}return null},At=(O,st)=>Se(O).onclick=st;At("#b-out",()=>dt("orbit")),At("#b-in",()=>lt(..._t(5.5,.9,"B"),3.3,_t(9,1.2,"B"))),At("#b-roof",()=>{at==="walk"&&dt("orbit"),ct(!G),G||(K.pol=Math.min(K.pol,.62))}),At("#b-col",()=>ge(!kt)),At("#b-meas",()=>{J=!J,Mt("#b-meas",J),J&&at==="orbit"&&G&&(ct(!1),K.pol=Math.min(K.pol,.5)),Ut()}),document.querySelectorAll("[data-tod]").forEach(O=>O.onclick=()=>X(O.dataset.tod)),Se("#b-alld").onclick=()=>{let O=P.some(tt=>tt.open);new Set(P.filter(tt=>tt.pair&&tt.dir&&(O?tt.open:!tt.open)).map(tt=>tt.pair)).forEach(R)};let It=()=>{let O=Se("#view").clientWidth,st=Se("#view").clientHeight;Oe.setSize(O,st),e.aspect=O/st,e.updateProjectionMatrix()};new ResizeObserver(It).observe(Se("#view")),It(),X("day"),dt("orbit");let Zt=new ji(256,{type:bn}),ut=new wi(.05,400,Zt);t.add(ut);let ee="",Vt=null;function Pt(O,st){if(ee=st,m.uRoom.value=0,!O||O.out)return;let tt=O._b||(O._b=(()=>{let Y=O.poly[0].length>2||O.f==="B",gt=Y?nt.deg*Math.PI/180:0,Nt=O._p.map(([de,oe])=>[Math.cos(gt)*de+Math.sin(gt)*oe,-Math.sin(gt)*de+Math.cos(gt)*oe]),vt=Nt.map(de=>de[0]),Rt=Nt.map(de=>de[1]),Ft=Math.min(...vt),Xt=Math.max(...vt),se=Math.min(...Rt),Bt=Math.max(...Rt),Kt=(Ft+Xt)/2,be=(se+Bt)/2;return{a:gt,hx:(Xt-Ft)/2,hy:(Bt-se)/2,u:Math.cos(gt)*Kt-Math.sin(gt)*be,v:Math.sin(gt)*Kt+Math.cos(gt)*be,h:O.ceil||6.3}})()),w=3.3+1.35;ut.position.set(tt.u,w,-tt.v),m.uBpos.value.copy(ut.position),m.uBmin.value.set(-tt.hx,3.3-w,-tt.hy),m.uBmax.value.set(tt.hx,tt.h-w,tt.hy);let B=Math.cos(tt.a),q=Math.sin(tt.a);m.uBrot.value.set(B,0,-q,0,1,0,q,0,B),ut.update(Oe,t);let H=Vt;Vt=f.fromCubemap(Zt.texture),m.roomMap.value=Vt.texture,H&&H.dispose(),m.uRoom.value=1}let te=null,we=null,Ze=!1,ts=new Map,cn=new Fe(new Ye(20,96,64).scale(-1,1,1),new vi({toneMapped:!1,depthTest:!1,fog:!1}));cn.rotation.y=-Math.PI/2,cn.visible=!1,cn.frustumCulled=!1,cn.renderOrder=99,t.add(cn),fetch("p360.json").then(O=>O.ok?O.json():[]).then(O=>O.forEach(st=>ts.set(st[0],st[1]))).catch(()=>{});let Ui=Se("#b-360"),Gs=O=>{for(let st in u)u[st].visible=O&&(st!=="roof"||G);g.visible=O,A.grp.visible=O,cn.visible=!O,document.body.classList.toggle("pano",!O),Ui.textContent=O?"\u0635\u0648\u0631\u0629 360":"\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0634\u064A"};Ui.onclick=async()=>{if(te){te=null,Gs(!0),dt("walk");return}if(!(Ze||!we)){Ze=!0,Ui.textContent="\u0644\u062D\u0638\u0629...";try{let O=await ks(ts.get(we));O.colorSpace=Ie,O.anisotropy=8,O.generateMipmaps=!1,O.minFilter=Xe,cn.material.map?.dispose(),cn.material.map=O,cn.material.needsUpdate=!0,te=we,Gs(!1),Se("#tip").textContent="\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u0628\u0631\u0645 \u062D\u0648\u0627\u0644\u064A\u0643. \u0627\u0643\u0628\u0633 \xAB\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0634\u064A\xBB \u0644\u062A\u0633\u0643\u0651\u0631 \u0627\u0644\u0635\u0648\u0631\u0629."}catch{Ui.textContent="\u0645\u0627 \u0641\u062A\u062D\u062A\u060C \u062C\u0631\u0651\u0628 \u0643\u0645\u0627\u0646 \u0645\u0631\u0629"}Ze=!1}};let es=null,Cn=()=>fetch("version.json?"+Date.now(),{cache:"no-store"}).then(O=>O.json()).then(O=>{es===null?es=O.v:O.v!==es&&(Se("#b-new").hidden=!1)}).catch(()=>{});Cn(),setInterval(Cn,45e3),document.addEventListener("visibilitychange",()=>document.hidden||Cn());let Vs=async()=>{Se("#b-ref").disabled=!0;try{sessionStorage.setItem("at",JSON.stringify({m:at,f:Lt,p:Q.p.toArray(),y:Q.yaw,i:Q.pit,o:[K.az,K.pol,K.r],t:F}))}catch{}await Promise.race([Promise.all(["./","app.js","p360.json","vbake.bin","lm_day.webp","lm_lamp.webp"].map(O=>fetch(O,{cache:"reload"}).catch(()=>{}))),new Promise(O=>setTimeout(O,6e3))]),location.reload()};Se("#b-new").onclick=Se("#b-ref").onclick=Vs;try{let O=JSON.parse(sessionStorage.getItem("at"));sessionStorage.removeItem("at"),O&&([K.az,K.pol,K.r]=O.o,O.t!==F&&X(O.t),O.m==="walk"&&(Q.p.fromArray(O.p),Q.yaw=O.y,Q.pit=O.i,dt("walk",O.f)))}catch{}let Hs=0,Ws=performance.now(),ns=1.62,is=1.35,Xs=new W,pn=Math.min(devicePixelRatio,2),qs=0,Ys=0,Yr=Math.min(devicePixelRatio,zs?2.6:2);function Fi(O,st){let tt=O-Ws,w=Math.max(0,Math.min(.05,tt/1e3));if(Ws=O,!st&&tt<250&&(qs+=tt,++Ys===50)){let H=qs/50;qs=Ys=0;let Y=H>24?Math.max(1.1,pn*.85):H<18?Math.min(Yr,pn*1.1):pn;Math.abs(Y-pn)>.04&&(H>24&&(Fi.cap=pn*.9),pn=Math.min(Y,Fi.cap||9),Oe.setPixelRatio(pn))}let B=!1;for(let H of P)if(Math.abs(H.t-H.open)>.001){H.t+=Math.sign(H.open-H.t)*Math.min(Math.abs(H.open-H.t),w*1.9);let Y=H.t*H.t*(3-2*H.t);H.kind==="fold"?H.obj.scale.x=1-.82*Y:H.obj.rotation.y=H.ang+H.dir*Y*1.62,B=!0}B&&(Oe.shadowMap.needsUpdate=!0);let q;if(at==="orbit")Xs.set(Math.sin(K.az)*Math.sin(K.pol),Math.cos(K.pol),Math.cos(K.az)*Math.sin(K.pol)),e.position.copy(K.t).addScaledVector(Xs,K.r*Math.max(1,1.15/e.aspect)),e.position.y<.6&&(e.position.y=.6),e.lookAt(K.t),e.fov!==42&&(e.fov=42,e.updateProjectionMatrix()),q=1.35,D=null;else{let H=innerHeight>innerWidth?78:66;e.fov!==H&&(e.fov=H,e.updateProjectionMatrix());let Y=(Ht.KeyD||Ht.ArrowRight?1:0)-(Ht.KeyA||Ht.ArrowLeft?1:0)+Z.x,gt=(Ht.KeyW||Ht.ArrowUp?1:0)-(Ht.KeyS||Ht.ArrowDown?1:0)-Z.y,Nt=Math.hypot(Y,gt);Nt>1&&(Y/=Nt,gt/=Nt);let vt=(Lt?Ht.ShiftLeft?16:8:Ht.ShiftLeft?5.2:3.5)*w,Rt=Math.sin(Q.yaw),Ft=Math.cos(Q.yaw);te&&(Y=gt=0);let Xt=(Y*Ft-gt*Rt)*vt,se=(-Y*Rt-gt*Ft)*vt,Bt=Lt?6:3,SLB=(u,v,y)=>c.floors.some(f=>f.z>y+.45&&f.z-.35<y+1.8&&Tt(u,v,f.p));for(let oe=0;oe<Bt;oe++){let ox=Q.p.x,oz=Q.p.z,w0=SLB(ox,-oz,Q.p.y);Q.p.x+=Xt/Bt;Q.p.z+=se/Bt;ft(Q.p);if(!w0&&SLB(Q.p.x,-Q.p.z,Q.p.y)){Q.p.x=ox;Q.p.z=oz}}if(Lt){let oe=(Yt.up||Ht.KeyQ?1:0)-(Yt.dn||Ht.KeyZ?1:0);let NY=Q.p.y;if(Gt>0){let me=Math.min(Gt,w*5);Gt-=me;NY+=me}Q.vz+=(oe*6-Q.vz)*Math.min(1,w*6);NY=Math.min(mt,NY+Q.vz*w);if(NY>Q.p.y){if(SLB(Q.p.x,-Q.p.z,NY)){NY=Q.p.y;Gt=0;Q.vz=0}}else NY=Math.max(NY,V(Q.p.x,-Q.p.z,Q.p.y));Q.p.y=NY;let Ee=Q.p.x-5,zt=Q.p.z+8,ze=Math.hypot(Ee,zt);ze>75&&(Q.p.x-=Ee*(1-75/ze),Q.p.z-=zt*(1-75/ze))}else{let oe=V(Q.p.x,-Q.p.z,Q.p.y),Ee=oe-Q.p.y;Q.p.y+=Math.abs(Ee)<.5?Ee*Math.min(1,w*12):Math.sign(Ee)*Math.min(Math.abs(Ee),w*(Ee<-3?14:6))}Lt||(Hs+=Math.min(1,Nt)*w*11),e.position.set(Q.p.x,Q.p.y+ns+Math.sin(Hs)*.012,Q.p.z),e.rotation.set(Q.pit,Q.yaw,0,"YXZ"),te&&cn.position.copy(e.position);let Kt=xt(Q.p.x,-Q.p.z,Q.p.y),be=(Kt?Kt.id:"")+F;be!==ee&&Pt(Kt,be),Se("#where").textContent=Lt?"\u0627\u0644\u0639\u0644\u0648 "+Math.round(Q.p.y+1.6)+" \u0645":Kt?Kt.name:Q.p.y>6.65-.5?"\u0627\u0644\u0633\u0637\u062D":"",q=Kt&&!Kt.out?F==="day"?3.1:F==="sunset"?2.4:1.5:1.35,D=null;let de=1.7;for(let oe of P)if(oe.pair){let Ee=oe.center.distanceTo(new W(Q.p.x,Q.p.y+1,Q.p.z));Ee<de&&(de=Ee,D=oe)}Se("#b-door").hidden=!D,D&&(Se("#b-door").textContent=D.open?"\u0633\u0643\u0651\u0631 \u0627\u0644\u0628\u0627\u0628":"\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u0627\u0628")}if(at==="orbit"&&(Se("#b-door").hidden=!0,ee&&(ee="",m.uRoom.value=0)),!te&&!Ze){let H=at==="walk"?xt(Q.p.x,-Q.p.z,Q.p.y):null;we=H&&ts.has(H.id)?H.id:null,Ui.hidden=!we}is+=(q-is)*(st?1:Math.min(1,w*2.5)),Oe.toneMappingExposure=is,Oe.render(t,e),k(i.clientWidth,i.clientHeight)}await Hc("\u062E\u0644\u0635\u0646\u0627",100),window.__h={roomAt:xt,go:lt,c:_t,setMode:dt,setRoof:ct,setCols:ge,setTime:X,toggle:R,doors:P,orb:K,pl:Q,tick:Fi,spots:wt,keys:Ht,house:c,renderer:Oe,scene:t,cam:e,ground:V,collide:ft,ready:!0},sd.get("shot")?Fi(performance.now(),!0):Oe.setAnimationLoop(O=>Fi(O)),document.body.classList.add("ready")}h_().catch(i=>{console.error(i),Se("#lt").textContent="\u0645\u0627 \u0642\u062F\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D \u064A\u0641\u062A\u062D \u0627\u0644\u0640 3D. \u062C\u0631\u0651\u0628 Chrome \u0623\u0648 Safari \u0645\u062D\u062F\u0651\u062B. ("+(i&&i.message||i)+")"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
