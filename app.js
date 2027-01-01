var Th=0,Vl=1,wh=2;var $i=1,Ah=2,Ps=3,Ii=0,un=1,Rn=2,Ki=0,Ls=1,Hl=2,Wl=3,Xl=4,Rh=5;var Qi=100,Ch=101,Ih=102,Ph=103,Lh=104,Dh=200,Nh=201,Uh=202,Fh=203,ql=204,Yl=205,Bh=206,Oh=207,zh=208,kh=209,Gh=210,Vh=211,Hh=212,Wh=213,Xh=214,Sa=0,ba=1,Ea=2,vs=3,Ta=4,wa=5,Aa=6,Ra=7,Zl=0,qh=1,Yh=2,ti=0,Jl=1,$l=2,Kl=3,Ql=4,jl=5,Ar=6,tc=7;var ec=300,mi=301,Pi=302,ji=303,Rr=304,Jn=1e3,wn=1001,Ca=1002,De=1003,so=1004;var nc=1005;var Ye=1006,Zh=1007;var ts=1008;var fn=1009,ic=1010,sc=1011,Ds=1012,ro=1013,Bn=1014,En=1015,On=1016,ao=1017,oo=1018,es=1020,rc=35902,ac=35899,oc=1021,lc=1022,zn=1023,$n=1026,ei=1027,lo=1028,co=1029,Li=1030,ho=1031;var uo=1033,Cr=33776,Ir=33777,Pr=33778,Lr=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,xo=37492,vo=37496,yo=37488,Mo=37489,Dr=37490,So=37491,bo=37808,Eo=37809,To=37810,wo=37811,Ao=37812,Ro=37813,Co=37814,Io=37815,Po=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Bo=36492,Oo=36494,zo=36495,ko=36283,Go=36284,Nr=36285,Vo=36286;var Js=2300,Ia=2301,va=2302,Il=2303,Pl=2400,Ll=2401,Dl=2402;var Jh=3200;var Ho=0,$h=1,kn="",Pe="srgb",$s="srgb-linear",Ks="linear",Se="srgb";var ya=7680;var Kh=519,Qh=512,jh=513,tu=514,cc=515,eu=516,nu=517,hc=518,uc=519,iu=35044;var dc="300 es",An=2e3,ys=2001;function id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sd.Float16Array=Float16Array);function rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=Ms("canvas");return i.style.display="block",i}var Vc={},Ss=null;function fc(...i){let t="THREE."+i.shift();Ss?Ss("log",t,...i):console.log(t,...i)}function ru(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=ru(i);let t="THREE."+i.shift();if(Ss)Ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=ru(i);let t="THREE."+i.shift();if(Ss)Ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yn(...i){let t=i.join(" ");t in Vc||(Vc[t]=!0,Qt(...i))}function au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ou={[Sa]:Sa,[Ea]:Aa,[Ta]:Ta,[vs]:wa,[ba]:ba,[Aa]:Ea,[Ra]:Ra,[wa]:vs},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var il=Math.PI/180,Pa=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function sl(i,t,e){return(1-e)*i+e*t}function Wo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ld(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],g=n[s+3],p=r[a+0],m=r[a+1],y=r[a+2],T=r[a+3];if(g!==T||l!==p||c!==m||f!==y){let v=l*p+c*m+f*y+g*T;v<0&&(p=-p,m=-m,y=-y,T=-T,v=-v);let h=1-o;if(v<.9995){let u=Math.acos(v),_=Math.sin(u);h=Math.sin(h*u)/_,o=Math.sin(o*u)/_,l=l*h+p*o,c=c*h+m*o,f=f*h+y*o,g=g*h+T*o}else{l=l*h+p*o,c=c*h+m*o,f=f*h+y*o,g=g*h+T*o;let u=1/Math.sqrt(l*l+c*c+f*f+g*g);l*=u,c*=u,f*=u,g*=u}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],g=r[a],p=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+f*g+l*m-c*p,t[e+1]=l*y+f*p+c*g-o*m,t[e+2]=c*y+f*m+o*p-l*g,t[e+3]=f*y-o*g-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),g=o(r/2),p=l(n/2),m=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*f*g+c*m*y,this._y=c*m*g-p*f*y,this._z=c*f*y+p*m*g,this._w=c*f*g-p*m*y;break;case"YXZ":this._x=p*f*g+c*m*y,this._y=c*m*g-p*f*y,this._z=c*f*y-p*m*g,this._w=c*f*g+p*m*y;break;case"ZXY":this._x=p*f*g-c*m*y,this._y=c*m*g+p*f*y,this._z=c*f*y+p*m*g,this._w=c*f*g-p*m*y;break;case"ZYX":this._x=p*f*g-c*m*y,this._y=c*m*g+p*f*y,this._z=c*f*y-p*m*g,this._w=c*f*g+p*m*y;break;case"YZX":this._x=p*f*g+c*m*y,this._y=c*m*g+p*f*y,this._z=c*f*y-p*m*g,this._w=c*f*g-p*m*y;break;case"XZY":this._x=p*f*g-c*m*y,this._y=c*m*g-p*f*y,this._z=c*f*y+p*m*g,this._w=c*f*g+p*m*y;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],g=e[10],p=n+o+g;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(f-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+l*c+a*g-o*f,this.y=n+l*f+o*c-r*g,this.z=s+l*g+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new V,Hc=new je,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],g=n[7],p=n[2],m=n[5],y=n[8],T=s[0],v=s[3],h=s[6],u=s[1],_=s[4],x=s[7],S=s[2],M=s[5],d=s[8];return r[0]=a*T+o*u+l*S,r[3]=a*v+o*_+l*M,r[6]=a*h+o*x+l*d,r[1]=c*T+f*u+g*S,r[4]=c*v+f*_+g*M,r[7]=c*h+f*x+g*d,r[2]=p*T+m*u+y*S,r[5]=p*v+m*_+y*M,r[8]=p*h+m*x+y*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],g=f*a-o*c,p=o*l-f*r,m=c*r-a*l,y=e*g+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/y;return t[0]=g*T,t[1]=(s*c-f*n)*T,t[2]=(o*n-s*a)*T,t[3]=p*T,t[4]=(f*e-s*l)*T,t[5]=(s*r-o*e)*T,t[6]=m*T,t[7]=(n*l-c*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},al=new ee,Wc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$s]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var me=cd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=Ms("canvas")),is.width=t.width,is.height=t.height;let s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hd=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var ud=0,ll=new V,tn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wn,s=wn,r=Ye,a=ts,o=zn,l=fn,c=i.DEFAULT_ANISOTROPY,f=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ns(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ec)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=ec;tn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],g=l[8],p=l[1],m=l[5],y=l[9],T=l[2],v=l[6],h=l[10];if(Math.abs(f-p)<.01&&Math.abs(g-T)<.01&&Math.abs(y-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(g+T)<.1&&Math.abs(y+v)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(m+1)/2,S=(h+1)/2,M=(f+p)/4,d=(g+T)/4,E=(y+v)/4;return _>x&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=d/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=d/r,s=E/r),this.set(n,s,r,e),this}let u=Math.sqrt((v-y)*(v-y)+(g-T)*(g-T)+(p-f)*(p-f));return Math.abs(u)<.001&&(u=1),this.x=(v-y)/u,this.y=(g-T)/u,this.z=(p-f)/u,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,f,g,p,m,y,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,g,p,m,y,T,v)}set(t,e,n,s,r,a,o,l,c,f,g,p,m,y,T,v){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=g,h[14]=p,h[3]=m,h[7]=y,h[11]=T,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let p=a*f,m=a*g,y=o*f,T=o*g;e[0]=l*f,e[4]=-l*g,e[8]=c,e[1]=m+y*c,e[5]=p-T*c,e[9]=-o*l,e[2]=T-p*c,e[6]=y+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*f,m=l*g,y=c*f,T=c*g;e[0]=p+T*o,e[4]=y*o-m,e[8]=a*c,e[1]=a*g,e[5]=a*f,e[9]=-o,e[2]=m*o-y,e[6]=T+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*f,m=l*g,y=c*f,T=c*g;e[0]=p-T*o,e[4]=-a*g,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*f,e[9]=T-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*f,m=a*g,y=o*f,T=o*g;e[0]=l*f,e[4]=y*c-m,e[8]=p*c+T,e[1]=l*g,e[5]=T*c+p,e[9]=m*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,y=o*l,T=o*c;e[0]=l*f,e[4]=T-p*g,e[8]=y*g+m,e[1]=g,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=m*g+y,e[10]=p-T*g}else if(t.order==="XZY"){let p=a*l,m=a*c,y=o*l,T=o*c;e[0]=l*f,e[4]=-g,e[8]=c*f,e[1]=p*g+T,e[5]=a*f,e[9]=m*g-y,e[2]=y*g-m,e[6]=o*f,e[10]=T*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dd,t,fd)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),xi.crossVectors(n,_n),xi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),xi.crossVectors(n,_n)),xi.normalize(),Xr.crossVectors(_n,xi),s[0]=xi.x,s[4]=Xr.x,s[8]=_n.x,s[1]=xi.y,s[5]=Xr.y,s[9]=_n.y,s[2]=xi.z,s[6]=Xr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],g=n[5],p=n[9],m=n[13],y=n[2],T=n[6],v=n[10],h=n[14],u=n[3],_=n[7],x=n[11],S=n[15],M=s[0],d=s[4],E=s[8],P=s[12],b=s[1],A=s[5],w=s[9],L=s[13],I=s[2],D=s[6],F=s[10],U=s[14],z=s[3],B=s[7],W=s[11],K=s[15];return r[0]=a*M+o*b+l*I+c*z,r[4]=a*d+o*A+l*D+c*B,r[8]=a*E+o*w+l*F+c*W,r[12]=a*P+o*L+l*U+c*K,r[1]=f*M+g*b+p*I+m*z,r[5]=f*d+g*A+p*D+m*B,r[9]=f*E+g*w+p*F+m*W,r[13]=f*P+g*L+p*U+m*K,r[2]=y*M+T*b+v*I+h*z,r[6]=y*d+T*A+v*D+h*B,r[10]=y*E+T*w+v*F+h*W,r[14]=y*P+T*L+v*U+h*K,r[3]=u*M+_*b+x*I+S*z,r[7]=u*d+_*A+x*D+S*B,r[11]=u*E+_*w+x*F+S*W,r[15]=u*P+_*L+x*U+S*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],g=t[6],p=t[10],m=t[14],y=t[3],T=t[7],v=t[11],h=t[15],u=l*m-c*p,_=o*m-c*g,x=o*p-l*g,S=a*m-c*f,M=a*p-l*f,d=a*g-o*f;return e*(T*u-v*_+h*x)-n*(y*u-v*S+h*M)+s*(y*_-T*S+h*d)-r*(y*x-T*M+v*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],g=t[9],p=t[10],m=t[11],y=t[12],T=t[13],v=t[14],h=t[15],u=e*o-n*a,_=e*l-s*a,x=e*c-r*a,S=n*l-s*o,M=n*c-r*o,d=s*c-r*l,E=f*T-g*y,P=f*v-p*y,b=f*h-m*y,A=g*v-p*T,w=g*h-m*T,L=p*h-m*v,I=u*L-_*w+x*A+S*b-M*P+d*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(o*L-l*w+c*A)*D,t[1]=(s*w-n*L-r*A)*D,t[2]=(T*d-v*M+h*S)*D,t[3]=(p*M-g*d-m*S)*D,t[4]=(l*b-a*L-c*P)*D,t[5]=(e*L-s*b+r*P)*D,t[6]=(v*x-y*d-h*_)*D,t[7]=(f*d-p*x+m*_)*D,t[8]=(a*w-o*b+c*E)*D,t[9]=(n*b-e*w-r*E)*D,t[10]=(y*M-T*x+h*u)*D,t[11]=(g*x-f*M-m*u)*D,t[12]=(o*P-a*A-l*E)*D,t[13]=(e*A-n*P+s*E)*D,t[14]=(T*_-y*S-v*u)*D,t[15]=(f*S-g*_+p*u)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,g=o+o,p=r*c,m=r*f,y=r*g,T=a*f,v=a*g,h=o*g,u=l*c,_=l*f,x=l*g,S=n.x,M=n.y,d=n.z;return s[0]=(1-(T+h))*S,s[1]=(m+x)*S,s[2]=(y-_)*S,s[3]=0,s[4]=(m-x)*M,s[5]=(1-(p+h))*M,s[6]=(v+u)*M,s[7]=0,s[8]=(y+_)*d,s[9]=(v-u)*d,s[10]=(1-(p+T))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ln.copy(this);let c=1/a,f=1/o,g=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=g,Ln.elements[9]*=g,Ln.elements[10]*=g,e.setFromRotationMatrix(Ln),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,f=2*r/(e-t),g=2*r/(n-s),p=(e+t)/(e-t),m=(n+s)/(n-s),y,T;if(l)y=r/(a-r),T=a*r/(a-r);else if(o===An)y=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===ys)y=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,f=2/(e-t),g=2/(n-s),p=-(e+t)/(e-t),m=-(n+s)/(n-s),y,T;if(l)y=1/(a-r),T=a/(a-r);else if(o===An)y=-2/(a-r),T=-(a+r)/(a-r);else if(o===ys)y=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new V,Ln=new ge,dd=new V(0,0,0),fd=new V(1,1,1),xi=new V,Xr=new V,_n=new V,qc=new ge,Yc=new je,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],g=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,Zc=new V,rs=new je,li=new ge,qr=new V,ks=new V,md=new V,gd=new je,Jc=new V(1,0,0),$c=new V(0,1,0),Kc=new V(0,0,1),Qc={type:"added"},_d={type:"removed"},as={type:"childadded",child:null},cl={type:"childremoved",child:null},hl=!0,ul=!0,Mn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new yn,n=new je,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ee}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=hl,this.matrixWorldAutoUpdate=ul,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Zc.copy(t).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(ks,qr,this.up):li.lookAt(qr,ks,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(li),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),as.child=t,this.dispatchEvent(as),as.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),g=a(t.shapes),p=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul=t}};Mn.DEFAULT_UP=new V(0,1,0);var Qe=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let T of t.hand.values()){let v=e.getJointPose(T,n),h=this._getHandJoint(c,T);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}let f=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=f.position.distanceTo(g.position),m=.02,y=.005;c.inputState.pinching&&p>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=ad(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dl(a,r,t+1/3),this.g=dl(a,r,t),this.b=dl(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return me.workingToColorSpace(Ke.copy(this),t),Math.round(ce(Ke.r*255,0,255))*65536+Math.round(ce(Ke.g*255,0,255))*256+Math.round(ce(Ke.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=f<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Pe){me.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Vi),Dn.s===0&&(Dn.h=Vi.h),Vi.s===0&&(Vi.h=Dn.h);let n=sl(Dn.h,Vi.h,e),s=sl(Dn.s,Vi.s,e),r=sl(Dn.l,Vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new se;se.NAMES=lu;var js=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new V,ci=new V,fl=new V,hi=new V,os=new V,ls=new V,jc=new V,pl=new V,ml=new V,gl=new V,_l=new we,xl=new we,vl=new we,tr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),ci.subVectors(n,e),fl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(ci),l=Nn.dot(fl),c=ci.dot(ci),f=ci.dot(fl),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let p=1/g,m=(c*l-o*f)*p,y=(a*f-o*l)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _l.setScalar(0),xl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ci.subVectors(t,e),Nn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Nn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),pl.subVectors(t,n);let l=os.dot(pl),c=ls.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,s);let f=os.dot(ml),g=ls.dot(ml);if(f>=0&&g<=f)return e.copy(s);let p=l*g-f*c;if(p<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(os,a);gl.subVectors(t,r);let m=os.dot(gl),y=ls.dot(gl);if(y>=0&&m<=y)return e.copy(r);let T=m*c-l*y;if(T<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(ls,o);let v=f*y-m*g;if(v<=0&&g-f>=0&&m-y>=0)return jc.subVectors(r,s),o=(g-f)/(g-f+(m-y)),e.copy(s).addScaledVector(jc,o);let h=1/(v+T+p);return a=T*h,o=p*h,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gs),Zr.subVectors(this.max,Gs),cs.subVectors(t.a,Gs),hs.subVectors(t.b,Gs),us.subVectors(t.c,Gs),!yl(vd,cs,hs,us,Zr)))return!1;vi.subVectors(hs,cs),yi.subVectors(us,hs),Hi.subVectors(cs,us);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Hi.z,Hi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Hi.z,0,-Hi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Hi.y,Hi.x,0];return yl(e,cs,hs,us,Zr)?(Jr.crossVectors(vi,yi),e=[Jr.x,Jr.y,Jr.z],yl(e,cs,hs,us,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new V,new V,new V,new V,new V,new V,new V,new V],Un=new V,Yr=new Qn,cs=new V,hs=new V,us=new V,vi=new V,yi=new V,Hi=new V,Gs=new V,Zr=new V,Jr=new V,Wi=new V,vd=[1,0,0,0,1,0,0,0,1];function yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),f=n.dot(Wi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Be=new V,$r=new Mt,yd=0,Ce=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$r.fromBufferAttribute(this,e),$r.applyMatrix3(t),this.setXY(e,$r.x,$r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ld(t,this.array)}};var er=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=new Qn,Vs=new V,Ml=new V,Si=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Ml)),this.expandByPoint(Vs.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sd=0,Tn=new ge,Sl=new Mn,ds=new V,xn=new Qn,Hs=new Qn,Xn=new V,Kr=new V,Qr=new V,en=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?nr:er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kr.addVectors(this.boundingBox.min,xn.min),Qr.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Kr.addVectors(xn.min,Hs.min),Qr.addVectors(xn.max,Hs.max),xn.expandByPoint(Kr),xn.expandByPoint(Qr)):(xn.expandByPoint(Hs.min),xn.expandByPoint(Hs.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Xn.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(t,c),Xn.add(ds)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new V,l[P]=new V;let f=new V,g=new V,p=new V,m=new Mt,y=new Mt,T=new Mt,v=new V,h=new V;function u(P,b,A){c[P]=c[b]=c[A]=1,f.fromBufferAttribute(n,P),g.fromBufferAttribute(n,b),p.fromBufferAttribute(n,A),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,b),T.fromBufferAttribute(r,A),g.sub(f),p.sub(f),y.sub(m),T.sub(m);let w=1/(y.x*T.y-T.x*y.y);isFinite(w)&&(v.copy(g).multiplyScalar(T.y).addScaledVector(p,-y.y).multiplyScalar(w),h.copy(p).multiplyScalar(y.x).addScaledVector(g,-T.x).multiplyScalar(w),o[P].add(v),o[b].add(v),o[A].add(v),l[P].add(h),l[b].add(h),l[A].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,b=_.length;P<b;++P){let A=_[P],w=A.start,L=A.count;for(let I=w,D=Math.min(t.count,w+L);I<D;I+=3)u(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new V,S=new V,M=new V,d=new V;function E(P){M.fromBufferAttribute(s,P),d.copy(M);let b=o[P];x.copy(b),x.sub(M.multiplyScalar(M.dot(b))).normalize(),x.lengthSq()===0&&(Math.abs(d.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(d,x).normalize()),S.crossVectors(d,b);let w=S.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,w)}for(let P=0,b=n.count;P<b;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,f=new V,g=new V;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),T=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,v),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,v),o.add(f),l.add(f),c.add(f),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,g=o.normalized,p=new c.constructor(l.length*f),m=0,y=0;for(let T=0,v=l.length;T<v;T++){o.isInterleavedBufferAttribute?m=l[T]*o.data.stride+o.offset:m=l[T]*f;for(let h=0;h<f;h++)p[y++]=c[m++]}return new Ce(p,f,g)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,g=c.length;f<g;f++){let p=c[f],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let g=0,p=c.length;g<p;g++){let m=c[g];f.push(m.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],g=r[c];for(let p=0,m=g.length;p<m;p++)f.push(g[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bl=new V,bd=new V,Ed=new ee,Fn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bl.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Td=0,bi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ls,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Yl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new V,El=new V,jr=new V,ta=new V,ir=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){El.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=ta.dot(this.direction),l=-ta.dot(jr),c=ta.lengthSq(),f=Math.abs(1-a*a),g,p,m,y;if(f>0)if(g=a*l-o,p=a*o-l,y=r*f,g>=0)if(p>=-y)if(p<=y){let T=1/f;g*=T,p*=T,m=g*(g+a*p+2*o)+p*(a*g+p+2*l)+c}else p=r,g=Math.max(0,-(a*p+o)),m=-g*g+p*(p+2*l)+c;else p=-r,g=Math.max(0,-(a*p+o)),m=-g*g+p*(p+2*l)+c;else p<=-y?(g=Math.max(0,-(-a*r+o)),p=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+p*(p+2*l)+c):p<=y?(g=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(g=Math.max(0,-(a*r+o)),p=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+p*(p+2*l)+c);else p=a>0?-r:r,g=Math.max(0,-(a*p+o)),m=-g*g+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(El).addScaledVector(jr,p),m}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,a=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,a=(t.min.y-p.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-p.z)*g,l=(t.max.z-p.z)*g):(o=(t.max.z-p.z)*g,l=(t.min.z-p.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,g=t.x-a.x,p=t.y-a.y,m=t.z-a.z,y=e.x-a.x,T=e.y-a.y,v=e.z-a.z,h=n.x-a.x,u=n.y-a.y,_=n.z-a.z,x=Math.abs(l),S=Math.abs(c),M=Math.abs(f),d,E,P,b,A,w,L,I,D,F,U,z;if(x>=S&&x>=M?(P=l,w=g,D=y,z=h,l>=0?(d=c,E=f,b=p,A=m,L=T,I=v,F=u,U=_):(d=f,E=c,b=m,A=p,L=v,I=T,F=_,U=u)):S>=M?(P=c,w=p,D=T,z=u,c>=0?(d=f,E=l,b=m,A=g,L=v,I=y,F=_,U=h):(d=l,E=f,b=g,A=m,L=y,I=v,F=h,U=_)):(P=f,w=m,D=v,z=_,f>=0?(d=l,E=c,b=g,A=p,L=y,I=T,F=h,U=u):(d=c,E=l,b=p,A=g,L=T,I=y,F=u,U=h)),P===0)return null;let B=d/P,W=E/P,K=1/P,J=b-B*w,at=A-W*w,X=L-B*D,Q=I-W*D,lt=F-B*z,_t=U-W*z,ct=lt*Q-_t*X,zt=J*_t-at*lt,_e=X*at-Q*J;if(s){if(ct<0||zt<0||_e<0)return null}else if((ct<0||zt<0||_e<0)&&(ct>0||zt>0||_e>0))return null;let Ut=ct+zt+_e;if(Ut===0)return null;let Lt=K*(ct*w+zt*D+_e*z);return(Ut>0?Lt<0:Lt>0)?null:this.at(Lt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},th=new ge,Xi=new ir,ea=new Si,eh=new V,na=new V,ia=new V,sa=new V,nh=new V,ih=new V,sh=new V,ra=new Mt,aa=new Mt,oa=new Mt,Tl=new we,la=new we,rh=new V,ca=new V,Oe=class extends Mn{constructor(t=new en,e=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){la.setScalar(0);for(let c=0,f=a.length;c<f;c++){let g=l[c];g!==0&&(Tl.fromBufferAttribute(a[c],e),o?la.addScaledVector(Tl,g):la.addScaledVector(Tl.sub(n),g))}n.add(la)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(ea.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ea,eh)===null||Xi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,T=p.length;y<T;y++){let v=p[y],h=a[v.materialIndex],u=Math.max(v.start,m.start),_=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let x=u,S=_;x<S;x+=3){let M=o.getX(x),d=o.getX(x+1),E=o.getX(x+2);s=ha(this,h,t,n,c,f,g,M,d,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),T=Math.min(o.count,m.start+m.count);for(let v=y,h=T;v<h;v+=3){let u=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);s=ha(this,a,t,n,c,f,g,u,_,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,T=p.length;y<T;y++){let v=p[y],h=a[v.materialIndex],u=Math.max(v.start,m.start),_=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let x=u,S=_;x<S;x+=3){let M=x,d=x+1,E=x+2;s=ha(this,h,t,n,c,f,g,M,d,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),T=Math.min(l.count,m.start+m.count);for(let v=y,h=T;v<h;v+=3){let u=v,_=v+1,x=v+2;s=ha(this,a,t,n,c,f,g,u,_,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function wd(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,na),i.getVertexAttribute("position",l,ia),i.getVertexAttribute("position",c,sa);let f=wd(i,t,e,n,na,ia,sa,rh);if(f){let g=new V;tr.getBarycoord(rh,na,ia,sa,g),s&&(i.getVertexAttribute("uv",o,ra),i.getVertexAttribute("uv",l,aa),i.getVertexAttribute("uv",c,oa),f.uv=new Mt().addScaledVector(ra,g.x).addScaledVector(aa,g.y).addScaledVector(oa,g.z)),r&&(i.getVertexAttribute("uv1",o,ra),i.getVertexAttribute("uv1",l,aa),i.getVertexAttribute("uv1",c,oa),f.uv1=new Mt().addScaledVector(ra,g.x).addScaledVector(aa,g.y).addScaledVector(oa,g.z)),a&&(i.getVertexAttribute("normal",o,nh),i.getVertexAttribute("normal",l,ih),i.getVertexAttribute("normal",c,sh),f.normal=new V().addScaledVector(nh,g.x).addScaledVector(ih,g.y).addScaledVector(sh,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new V,materialIndex:0};tr.getNormal(na,ia,sa,p.normal),f.face=p,f.barycoord=g}return f}var sr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,f=De,g,p){super(null,a,o,l,c,f,s,r,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new ge,ah=new ge,ua=[],oh=new Qn,Ad=new ge,Ws=new Oe,Xs=new Si,ar=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ad)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),oh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Xs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),ah.multiplyMatrices(n,fs),Ws.matrixWorld=ah,Ws.raycast(t,ua);for(let a=0,o=ua.length;a<o;a++){let l=ua[a];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,lo,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new Si,Rd=new Mt(.5,.5),da=new V,Ei=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],g=r[5],p=r[6],m=r[7],y=r[8],T=r[9],v=r[10],h=r[11],u=r[12],_=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-a,m-f,h-y,S-u).normalize(),s[1].setComponents(c+a,m+f,h+y,S+u).normalize(),s[2].setComponents(c+o,m+g,h+T,S+_).normalize(),s[3].setComponents(c-o,m-g,h-T,S-_).normalize(),n)s[4].setComponents(l,p,v,x).normalize(),s[5].setComponents(c-l,m-p,h-v,S-x).normalize();else if(s[4].setComponents(c-l,m-p,h-v,S-x).normalize(),e===An)s[5].setComponents(c+l,m+p,h+v,S+x).normalize();else if(e===ys)s[5].setComponents(l,p,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Rd.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lh=new ge,Ua=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(lh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var or=class extends tn{constructor(t=[],e=mi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends tn{constructor(t,e,n=Bn,s,r,a,o=De,l=De,c,f=$n,g=1){if(f!==$n&&f!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends pi{constructor(t,e=Bn,n=mi,s,r,a=De,o=De,l,c=$n){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],g=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(g,2));function y(T,v,h,u,_,x,S,M,d,E,P){let b=x/d,A=S/E,w=x/2,L=S/2,I=M/2,D=d+1,F=E+1,U=0,z=0,B=new V;for(let W=0;W<F;W++){let K=W*A-L;for(let J=0;J<D;J++){let at=J*b-w;B[T]=at*u,B[v]=K*_,B[h]=I,c.push(B.x,B.y,B.z),B[T]=0,B[v]=0,B[h]=M>0?1:-1,f.push(B.x,B.y,B.z),g.push(J/d),g.push(1-W/E),U+=1}}for(let W=0;W<E;W++)for(let K=0;K<d;K++){let J=p+K+D*W,at=p+K+D*(W+1),X=p+(K+1)+D*(W+1),Q=p+(K+1)+D*W;l.push(J,at,Q),l.push(at,X,Q),z+=6}o.addGroup(m,z,P),m+=z,p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sn=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],g=[],p=[],m=[],y=0,T=[],v=n/2,h=0;u(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(p,3)),this.setAttribute("uv",new Me(m,2));function u(){let x=new V,S=new V,M=0,d=(e-t)/n;for(let E=0;E<=r;E++){let P=[],b=E/r,A=b*(e-t)+t;for(let w=0;w<=s;w++){let L=w/s,I=L*l+o,D=Math.sin(I),F=Math.cos(I);S.x=A*D,S.y=-b*n+v,S.z=A*F,g.push(S.x,S.y,S.z),x.set(D,d,F).normalize(),p.push(x.x,x.y,x.z),m.push(L,1-b),P.push(y++)}T.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let b=T[P][E],A=T[P+1][E],w=T[P+1][E+1],L=T[P][E+1];(t>0||P!==0)&&(f.push(b,A,L),M+=3),(e>0||P!==r-1)&&(f.push(A,w,L),M+=3)}c.addGroup(h,M,0),h+=M}function _(x){let S=y,M=new Mt,d=new V,E=0,P=x===!0?t:e,b=x===!0?1:-1;for(let w=1;w<=s;w++)g.push(0,v*b,0),p.push(0,b,0),m.push(.5,.5),y++;let A=y;for(let w=0;w<=s;w++){let I=w/s*l+o,D=Math.cos(I),F=Math.sin(I);d.x=P*F,d.y=v*b,d.z=P*D,g.push(d.x,d.y,d.z),p.push(0,b,0),M.x=D*.5+.5,M.y=F*.5*b+.5,m.push(M.x,M.y),y++}for(let w=0;w<s;w++){let L=S+w,I=A+w;x===!0?f.push(I,I+1,L):f.push(I+1,I,L),E+=3}c.addGroup(h,E,x===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fa=class i extends en{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(u){let _=new V,x=new V,S=new V;for(let M=0;M<e.length;M+=3)m(e[M+0],_),m(e[M+1],x),m(e[M+2],S),l(_,x,S,u)}function l(u,_,x,S){let M=S+1,d=[];for(let E=0;E<=M;E++){d[E]=[];let P=u.clone().lerp(x,E/M),b=_.clone().lerp(x,E/M),A=M-E;for(let w=0;w<=A;w++)w===0&&E===M?d[E][w]=P:d[E][w]=P.clone().lerp(b,w/A)}for(let E=0;E<M;E++)for(let P=0;P<2*(M-E)-1;P++){let b=Math.floor(P/2);P%2===0?(p(d[E][b+1]),p(d[E+1][b]),p(d[E][b])):(p(d[E][b+1]),p(d[E+1][b+1]),p(d[E+1][b]))}}function c(u){let _=new V;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(u),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function f(){let u=new V;for(let _=0;_<r.length;_+=3){u.x=r[_+0],u.y=r[_+1],u.z=r[_+2];let x=v(u)/2/Math.PI+.5,S=h(u)/Math.PI+.5;a.push(x,1-S)}y(),g()}function g(){for(let u=0;u<a.length;u+=6){let _=a[u+0],x=a[u+2],S=a[u+4],M=Math.max(_,x,S),d=Math.min(_,x,S);M>.9&&d<.1&&(_<.2&&(a[u+0]+=1),x<.2&&(a[u+2]+=1),S<.2&&(a[u+4]+=1))}}function p(u){r.push(u.x,u.y,u.z)}function m(u,_){let x=u*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function y(){let u=new V,_=new V,x=new V,S=new V,M=new Mt,d=new Mt,E=new Mt;for(let P=0,b=0;P<r.length;P+=9,b+=6){u.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),M.set(a[b+0],a[b+1]),d.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),S.copy(u).add(_).add(x).divideScalar(3);let A=v(S);T(M,b+0,u,A),T(d,b+2,_,A),T(E,b+4,x,A)}}function T(u,_,x,S){S<0&&u.x===1&&(a[_]=u.x-1),x.x===0&&x.z===0&&(a[_]=S/2/Math.PI+.5)}function v(u){return Math.atan2(u.z,-u.x)}function h(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],p=n[s+1]-f,m=(a-f)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new ge;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),g=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(ce(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ce(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*f-m*g+this.aX,c=p*g+m*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ba=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,g){let p=(a-r)/c-(o-r)/(c+f)+(o-a)/f,m=(o-a)/f-(l-a)/(f+g)+(l-o)/g;p*=f,m*=f,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ch=new V,hh=new V,wl=new mc,Al=new mc,Rl=new mc,Oa=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(hh.subVectors(s[0],s[1]).add(s[0]),c=hh);let g=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ch.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ch),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(g),m),T=Math.pow(g.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(f),m);T<1e-4&&(T=1),y<1e-4&&(y=T),v<1e-4&&(v=T),wl.initNonuniformCatmullRom(c.x,g.x,p.x,f.x,y,T,v),Al.initNonuniformCatmullRom(c.y,g.y,p.y,f.y,y,T,v),Rl.initNonuniformCatmullRom(c.z,g.z,p.z,f.z,y,T,v)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(c.x,g.x,p.x,f.x,this.tension),Al.initCatmullRom(c.y,g.y,p.y,f.y,this.tension),Rl.initCatmullRom(c.z,g.z,p.z,f.z,this.tension));return n.set(wl.calc(l),Al.calc(l),Rl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cd(i,t){let e=1-i;return e*e*t}function Id(i,t){return 2*(1-i)*i*t}function Pd(i,t){return i*i*t}function Ys(i,t,e,n){return Cd(i,t)+Id(i,e)+Pd(i,n)}function Ld(i,t){let e=1-i;return e*e*e*t}function Dd(i,t){let e=1-i;return 3*e*e*i*t}function Nd(i,t){return 3*(1-i)*i*i*t}function Ud(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return Ld(i,t)+Dd(i,e)+Nd(i,n)+Ud(i,s)}var hr=class extends Sn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Sn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ur=class extends Sn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Sn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Sn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Sn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(uh(o,l.x,c.x,f.x,g.x),uh(o,l.y,c.y,f.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Ba,CatmullRomCurve3:Oa,CubicBezierCurve:hr,CubicBezierCurve3:za,EllipseCurve:As,LineCurve:ur,LineCurve3:ka,QuadraticBezierCurve:dr,QuadraticBezierCurve3:Ga,SplineCurve:fr}),Va=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pr=class extends Va{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ur(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new dr(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new hr(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends pr{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pr().fromJSON(s))}return this}};function Fd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,g=l;for(let p=e;p<s;p+=e){let m=i[p],y=i[p+1];m<o&&(o=m),y<l&&(l=y),m>f&&(f=m),y>g&&(g=y)}c=Math.max(f-o,g-l),c=c!==0?32767/c:0}return mr(r,a,e,o,l,c,0),a}function cu(i,t,e,n,s){let r;if(s===Qd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=dh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=dh(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(_r(r),r=r.next),r}function Yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||Le(e.prev,e,e.next)===0)){if(_r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Od(i,n,s,r):Bd(i)){t.push(l.i,i.i,c.i),_r(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zd(Yi(i),t),mr(i,t,e,n,s,r,2)):a===2&&kd(i,t,e,n,s,r):mr(Yi(i),t,e,n,s,r,1);break}}}function Bd(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),g=Math.min(o,l,c),p=Math.max(s,r,a),m=Math.max(o,l,c),y=n.next;for(;y!==t;){if(y.x>=f&&y.x<=p&&y.y>=g&&y.y<=m&&qs(s,o,r,l,a,c,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Od(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Le(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,g=r.y,p=a.y,m=Math.min(o,l,c),y=Math.min(f,g,p),T=Math.max(o,l,c),v=Math.max(f,g,p),h=Ul(m,y,t,e,n),u=Ul(T,v,t,e,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=h&&x&&x.z<=u;){if(_.x>=m&&_.x<=T&&_.y>=y&&_.y<=v&&_!==s&&_!==a&&qs(o,f,l,g,c,p,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=m&&x.x<=T&&x.y>=y&&x.y<=v&&x!==s&&x!==a&&qs(o,f,l,g,c,p,x.x,x.y)&&Le(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=h;){if(_.x>=m&&_.x<=T&&_.y>=y&&_.y<=v&&_!==s&&_!==a&&qs(o,f,l,g,c,p,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=u;){if(x.x>=m&&x.x<=T&&x.y>=y&&x.y<=v&&x!==s&&x!==a&&qs(o,f,l,g,c,p,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function zd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Rs(n,s)&&uu(n,e,e.next,s)&&gr(n,s)&&gr(s,n)&&(t.push(n.i,e.i,s.i),_r(e),_r(e.next),e=i=s),e=e.next}while(e!==i);return Yi(e)}function kd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jd(a,o)){let l=du(a,o);a=Yi(a,a.next),l=Yi(l,l.next),mr(a,t,e,n,s,r,0),mr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=cu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zd(c))}s.sort(Vd);for(let r=0;r<s.length;r++)e=Hd(s[r],e);return e}function Vd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hd(i,t){let e=Wd(i,t);if(!e)return t;let n=du(e,i);return Yi(n,n.next),Yi(e,e.next)}function Wd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);gr(e,i)&&(g<f||g===f&&(e.x>a.x||e.x===a.x&&Xd(a,e)))&&(a=e,f=g)}e=e.next}while(e!==o);return a}function Xd(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function qd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ul(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function qs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hu(i,t,e,n,s,r,a,o)}function Jd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$d(i,t)&&(gr(i,t)&&gr(t,i)&&Kd(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||Rs(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function uu(i,t,e,n){let s=pa(Le(i,t,e)),r=pa(Le(i,t,n)),a=pa(Le(e,n,i)),o=pa(Le(e,n,t));return!!(s!==r&&a!==o||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||a===0&&fa(e,i,n)||o===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pa(i){return i>0?1:i<0?-1:0}function $d(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function gr(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function du(i,t){let e=Fl(i.i,i.x,i.y),n=Fl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function dh(i,t,e,n){let s=Fl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bl=class{static triangulate(t,e,n=2){return Fd(t,e,n)}},Zn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fh(t),ph(n,t);let a=t.length;e.forEach(fh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ph(n,e[l]);let o=Bl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zi=class i extends en{constructor(t=new wi([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,T=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,u=e.UVGenerator!==void 0?e.UVGenerator:jd,_,x=!1,S,M,d,E;if(h){_=h.getSpacedPoints(f),x=!0,p=!1;let j=h.isCatmullRomCurve3?h.closed:!1;S=h.computeFrenetFrames(f,j),M=new V,d=new V,E=new V}p||(v=0,m=0,y=0,T=0);let P=o.extractPoints(c),b=P.shape,A=P.holes;!Zn.isClockWise(b)&&(b=b.reverse());for(let j=0,mt=A.length;j<mt;j++){let ft=A[j];Zn.isClockWise(ft)&&(A[j]=ft.reverse())}function L(j){let ft=10000000000000001e-36,It=j[0];for(let xt=1;xt<=j.length;xt++){let pt=xt%j.length,ot=j[pt],Et=ot.x-It.x,Bt=ot.y-It.y,Wt=Et*Et+Bt*Bt,O=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(It.x),Math.abs(It.y)),te=ft*O*O;if(Wt<=te){j.splice(pt,1),xt--;continue}It=ot}}L(b),A.forEach(L);let I=A.length,D=b;for(let j=0;j<I;j++){let mt=A[j];b=b.concat(mt)}function F(j,mt,ft){return mt||$t("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(mt,ft)}let U=b.length;function z(j,mt,ft){let It,xt,pt,ot=j.x-mt.x,Et=j.y-mt.y,Bt=ft.x-j.x,Wt=ft.y-j.y,O=ot*ot+Et*Et,te=ot*Wt-Et*Bt;if(Math.abs(te)>Number.EPSILON){let ae=Math.sqrt(O),fe=Math.sqrt(Bt*Bt+Wt*Wt),vt=mt.x-Et/ae,ve=mt.y+ot/ae,Xt=ft.x-Wt/fe,Kt=ft.y+Bt/fe,N=((Xt-vt)*Wt-(Kt-ve)*Bt)/(ot*Wt-Et*Bt);It=vt+ot*N-j.x,xt=ve+Et*N-j.y;let R=It*It+xt*xt;if(R<=2)return new Mt(It,xt);pt=Math.sqrt(R/2)}else{let ae=!1;ot>Number.EPSILON?Bt>Number.EPSILON&&(ae=!0):ot<-Number.EPSILON?Bt<-Number.EPSILON&&(ae=!0):Math.sign(Et)===Math.sign(Wt)&&(ae=!0),ae?(It=-Et,xt=ot,pt=Math.sqrt(O)):(It=ot,xt=Et,pt=Math.sqrt(O/2))}return new Mt(It/pt,xt/pt)}let B=[];for(let j=0,mt=D.length,ft=mt-1,It=j+1;j<mt;j++,ft++,It++)ft===mt&&(ft=0),It===mt&&(It=0),B[j]=z(D[j],D[ft],D[It]);let W=[],K,J=B.concat();for(let j=0,mt=I;j<mt;j++){let ft=A[j];K=[];for(let It=0,xt=ft.length,pt=xt-1,ot=It+1;It<xt;It++,pt++,ot++)pt===xt&&(pt=0),ot===xt&&(ot=0),K[It]=z(ft[It],ft[pt],ft[ot]);W.push(K),J=J.concat(K)}let at;if(v===0)at=Zn.triangulateShape(D,A);else{let j=[],mt=[];for(let ft=0;ft<v;ft++){let It=ft/v,xt=m*Math.cos(It*Math.PI/2),pt=y*Math.sin(It*Math.PI/2)+T;for(let ot=0,Et=D.length;ot<Et;ot++){let Bt=F(D[ot],B[ot],pt);zt(Bt.x,Bt.y,-xt),It===0&&j.push(Bt)}for(let ot=0,Et=I;ot<Et;ot++){let Bt=A[ot];K=W[ot];let Wt=[];for(let O=0,te=Bt.length;O<te;O++){let ae=F(Bt[O],K[O],pt);zt(ae.x,ae.y,-xt),It===0&&Wt.push(ae)}It===0&&mt.push(Wt)}}at=Zn.triangulateShape(j,mt)}let X=at.length,Q=y+T;for(let j=0;j<U;j++){let mt=p?F(b[j],J[j],Q):b[j];x?(d.copy(S.normals[0]).multiplyScalar(mt.x),M.copy(S.binormals[0]).multiplyScalar(mt.y),E.copy(_[0]).add(d).add(M),zt(E.x,E.y,E.z)):zt(mt.x,mt.y,0)}for(let j=1;j<=f;j++)for(let mt=0;mt<U;mt++){let ft=p?F(b[mt],J[mt],Q):b[mt];x?(d.copy(S.normals[j]).multiplyScalar(ft.x),M.copy(S.binormals[j]).multiplyScalar(ft.y),E.copy(_[j]).add(d).add(M),zt(E.x,E.y,E.z)):zt(ft.x,ft.y,g/f*j)}for(let j=v-1;j>=0;j--){let mt=j/v,ft=m*Math.cos(mt*Math.PI/2),It=y*Math.sin(mt*Math.PI/2)+T;for(let xt=0,pt=D.length;xt<pt;xt++){let ot=F(D[xt],B[xt],It);zt(ot.x,ot.y,g+ft)}for(let xt=0,pt=A.length;xt<pt;xt++){let ot=A[xt];K=W[xt];for(let Et=0,Bt=ot.length;Et<Bt;Et++){let Wt=F(ot[Et],K[Et],It);x?zt(Wt.x,Wt.y+_[f-1].y,_[f-1].x+ft):zt(Wt.x,Wt.y,g+ft)}}}lt(),_t();function lt(){let j=s.length/3;if(p){let mt=0,ft=U*mt;for(let It=0;It<X;It++){let xt=at[It];_e(xt[2]+ft,xt[1]+ft,xt[0]+ft)}mt=f+v*2,ft=U*mt;for(let It=0;It<X;It++){let xt=at[It];_e(xt[0]+ft,xt[1]+ft,xt[2]+ft)}}else{for(let mt=0;mt<X;mt++){let ft=at[mt];_e(ft[2],ft[1],ft[0])}for(let mt=0;mt<X;mt++){let ft=at[mt];_e(ft[0]+U*f,ft[1]+U*f,ft[2]+U*f)}}n.addGroup(j,s.length/3-j,0)}function _t(){let j=s.length/3,mt=0;ct(D,mt),mt+=D.length;for(let ft=0,It=A.length;ft<It;ft++){let xt=A[ft];ct(xt,mt),mt+=xt.length}n.addGroup(j,s.length/3-j,1)}function ct(j,mt){let ft=j.length;for(;--ft>=0;){let It=ft,xt=ft-1;xt<0&&(xt=j.length-1);for(let pt=0,ot=f+v*2;pt<ot;pt++){let Et=U*pt,Bt=U*(pt+1),Wt=mt+It+Et,O=mt+xt+Et,te=mt+xt+Bt,ae=mt+It+Bt;Ut(Wt,O,te,ae)}}}function zt(j,mt,ft){l.push(j),l.push(mt),l.push(ft)}function _e(j,mt,ft){Lt(j),Lt(mt),Lt(ft);let It=s.length/3,xt=u.generateTopUV(n,s,It-3,It-2,It-1);Ot(xt[0]),Ot(xt[1]),Ot(xt[2])}function Ut(j,mt,ft,It){Lt(j),Lt(mt),Lt(It),Lt(mt),Lt(ft),Lt(It);let xt=s.length/3,pt=u.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Ot(pt[0]),Ot(pt[1]),Ot(pt[3]),Ot(pt[1]),Ot(pt[2]),Ot(pt[3])}function Lt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Ot(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nl[s.type]().fromJSON(s)),new i(n,t.options)}},jd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new Mt(r,a),new Mt(o,l),new Mt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],g=t[n*3+2],p=t[s*3],m=t[s*3+1],y=t[s*3+2],T=t[r*3],v=t[r*3+1],h=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Mt(a,1-l),new Mt(c,1-g),new Mt(p,1-y),new Mt(T,1-h)]:[new Mt(o,1-l),new Mt(f,1-g),new Mt(m,1-y),new Mt(v,1-h)]}};function tf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xr=class i extends Fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qe=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,g=t/o,p=e/l,m=[],y=[],T=[],v=[];for(let h=0;h<f;h++){let u=h*p-a;for(let _=0;_<c;_++){let x=_*g-r;y.push(x,-u,0),T.push(0,0,1),v.push(_/o),v.push(1-h/l)}}for(let h=0;h<l;h++)for(let u=0;u<o;u++){let _=u+c*h,x=u+c*(h+1),S=u+1+c*(h+1),M=u+1+c*h;m.push(_,x,M),m.push(x,S,M)}this.setIndex(m),this.setAttribute("position",new Me(y,3)),this.setAttribute("normal",new Me(T,3)),this.setAttribute("uv",new Me(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rn=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],g=new V,p=new V,m=[],y=[],T=[],v=[];for(let h=0;h<=n;h++){let u=[],_=h/n,x=a+_*o,S=t*Math.cos(x),M=Math.sqrt(t*t-S*S),d=0;h===0&&a===0?d=.5/e:h===n&&l===Math.PI&&(d=-.5/e);for(let E=0;E<=e;E++){let P=E/e,b=s+P*r;g.x=-M*Math.cos(b),g.y=S,g.z=M*Math.sin(b),y.push(g.x,g.y,g.z),p.copy(g).normalize(),T.push(p.x,p.y,p.z),v.push(P+d,1-_),u.push(c++)}f.push(u)}for(let h=0;h<n;h++)for(let u=0;u<e;u++){let _=f[h][u+1],x=f[h][u],S=f[h+1][u],M=f[h+1][u+1];(h!==0||a>0)&&m.push(_,x,M),(h!==n-1||l<Math.PI)&&m.push(x,S,M)}this.setIndex(m),this.setAttribute("position",new Me(y,3)),this.setAttribute("normal",new Me(T,3)),this.setAttribute("uv",new Me(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ji=class i extends en{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],g=[],p=new V,m=new V,y=new V;for(let T=0;T<=n;T++){let v=a+T/n*o;for(let h=0;h<=s;h++){let u=h/s*r;m.x=(t+e*Math.cos(v))*Math.cos(u),m.y=(t+e*Math.cos(v))*Math.sin(u),m.z=e*Math.sin(v),c.push(m.x,m.y,m.z),p.x=t*Math.cos(u),p.y=t*Math.sin(u),y.subVectors(m,p).normalize(),f.push(y.x,y.y,y.z),g.push(h/s),g.push(T/n)}}for(let T=1;T<=n;T++)for(let v=1;v<=s;v++){let h=(s+1)*T+v-1,u=(s+1)*(T-1)+v-1,_=(s+1)*(T-1)+v,x=(s+1)*T+v;l.push(h,u,x),l.push(u,_,x)}this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(mh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ef(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var fu={clone:ns,merge:an},nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ne=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Wa=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,o=2*e-n;break;case Dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,l=2*n-e;break;case Dl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),T=y*y,v=T*y,h=-p*v+2*p*T-p*y,u=(1+p)*v+(-1.5-2*p)*T+(-.5+p)*y+1,_=(-1-m)*v+(1.5+m)*T+.5*y,x=m*v-m*T;for(let S=0;S!==o;++S)r[S]=h*a[f+S]+u*a[c+S]+_*a[l+S]+x*a[g+S];return r}},Ya=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),g=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*f;return r}},Za=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,g=this.outTangents;if(!f||!g){let y=(n-e)/(s-e),T=1-y;for(let v=0;v!==o;++v)r[v]=a[c+v]*T+a[l+v]*y;return r}let p=o*2,m=t-1;for(let y=0;y!==o;++y){let T=a[c+y],v=a[l+y],h=m*p+y*2,u=g[h],_=g[h+1],x=t*p+y*2,S=f[x],M=f[x+1],d=af(n,e,u,S,s);r[y]=pu(d,T,_,M,v)}return r}};function pu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function af(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=rf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ma(t.settings)&&(n.settings={inTangents:ps(t.settings.inTangents,Array),outTangents:ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Js:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case Il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ma(this.settings)&&(gh(this.settings.inTangents,t),gh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ma(this.settings)&&(_h(this.settings.inTangents,t),_h(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*n,p=g-n,m=g+n;for(let y=0;y!==n;++y){let T=e[g+y];if(T!==e[p+y]||T!==e[m+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _h(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Ia;var Ri=class extends bn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Js;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var Ka=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends bn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Js;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var Ma={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(xh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!xh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var to=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,g){return c.push(f,g),this},this.removeHandler=function(f){let g=c.indexOf(f);return g!==-1&&c.splice(g,2),this},this.getHandler=function(f){for(let g=0,p=c.length;g<p;g+=2){let m=c[g],y=c[g+1];if(m.global&&(m.lastIndex=0),m.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mu=new to,Cs=class{constructor(t){this.manager=t!==void 0?t:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=new WeakMap,eo=class extends Cs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ma.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let g=ms.get(a);g===void 0&&(g=[],ms.set(a,g)),g.push({onLoad:e,onError:s})}return a}let o=Ms("img");function l(){f(),e&&e(this);let g=ms.get(this)||[];for(let p=0;p<g.length;p++){let m=g[p];m.onLoad&&m.onLoad(this)}ms.delete(this),r.manager.itemEnd(t)}function c(g){f(),s&&s(g),Ma.remove(`image:${t}`);let p=ms.get(this)||[];for(let m=0;m<p.length;m++){let y=p[m];y.onError&&y.onError(g)}ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ma.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var yr=class extends Cs{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Mr=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Cl=new ge,vh=new V,yh=new V,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ga=new V,_a=new je,qn=new V,Sr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,_a,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ga,_a,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new V,Mh=new Mt,Sh=new Mt,hn=class extends Sr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,Sh),e.subVectors(Sh,Mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var br=class extends Sr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ol=class extends no{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Tr=class extends Mr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gs=-90,_s=1,Is=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(gs,_s,t,e);s.layers=this.layers,this.add(s);let r=new hn(gs,_s,t,e);r.layers=this.layers,this.add(r);let a=new hn(gs,_s,t,e);a.layers=this.layers,this.add(a);let o=new hn(gs,_s,t,e);o.layers=this.layers,this.add(o);let l=new hn(gs,_s,t,e);l.layers=this.layers,this.add(l);let c=new hn(gs,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},io=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _c="\\[\\]\\.:\\/",of=new RegExp("["+_c+"]","g"),xc="[^"+_c+"]",lf="[^"+_c.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",xc),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xc),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xc),ff=new RegExp("^"+cf+hf+uf+df+"$"),pf=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],zl=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(of,"")}static parseTrackName(t){let e=ff.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(s)||xa.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=zl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var bh=new ge,wr=class{constructor(t,e,n=0,s=1/0){this.ray=new ir(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(t,e=!0,n=[]){return kl(t,this,n,e),n.sort(Eh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)kl(t[s],this,n,e);return n.sort(Eh),n}};function Eh(i,t){return i.distance-t.distance}function kl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)kl(r[a],t,e,!0)}}var Gl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function vc(i,t,e,n){let s=mf(n);switch(e){case oc:return i*t;case lo:return i*t/s.components*s.byteLength;case co:return i*t/s.components*s.byteLength;case Li:return i*t*2/s.components*s.byteLength;case ho:return i*t*2/s.components*s.byteLength;case lc:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case uo:return i*t*4/s.components*s.byteLength;case Cr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(t,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(t,8)/2;case _o:case xo:case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case Dr:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Oo:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ko:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nr:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mf(i){switch(i){case fn:case ic:return{byteLength:1,components:1};case Ds:case sc:case On:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Bn:case ro:case En:return{byteLength:4,components:1};case rc:case ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i){let t=new WeakMap;function e(l,c){let f=l.array,g=l.usage,p=f.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,f,g),l.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,f){let g=c.array,p=c.updateRanges;if(i.bindBuffer(f,l),p.length===0)i.bufferSubData(f,0,g);else{p.sort(s);let m=0;for(let y=1;y<p.length;y++){let T=p[m],v=p[y];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++m,p[m]=v)}p.length=m+1;for(let y=0,T=p.length;y<T;y++){let v=p[y];i.bufferSubData(f,v.start*g.BYTES_PER_ELEMENT,g,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
} // validated`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ANISOTROPY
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
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
}`,gp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,wm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,km=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:xf,alphahash_pars_fragment:vf,alphamap_fragment:yf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:bf,aomap_fragment:Ef,aomap_pars_fragment:Tf,batching_pars_vertex:wf,batching_vertex:Af,begin_vertex:Rf,beginnormal_vertex:Cf,bsdfs:If,iridescence_fragment:Pf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Ff,color_fragment:Bf,color_pars_fragment:Of,color_pars_vertex:zf,color_vertex:kf,common:Gf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Kf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:cp,envmap_vertex:jf,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:_p,lights_fragment_end:xp,lightprobes_pars_fragment:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:bp,map_fragment:Ep,map_pars_fragment:Tp,map_particle_fragment:wp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Bp,normal_pars_vertex:Op,normal_vertex:zp,normalmap_pars_fragment:kp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:$p,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:xm,backgroundCube_vert:vm,backgroundCube_frag:ym,cube_vert:Mm,cube_frag:Sm,depth_vert:bm,depth_frag:Em,distance_vert:Tm,distance_frag:wm,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Bm,meshnormal_frag:Om,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Hm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:$m},Br=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ki});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===ts&&(e.minFilter=Ye),new Is(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Yo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Is(1,10,null),this._boxMesh=new Oe(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zo(i,t,e){return new Br(i,{minFilter:ts,generateMipmaps:t,type:On,colorSpace:$s,depthBuffer:e})}function Bs(i,t,e){return new jn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:un,blending:Ki,depthTest:!1,depthWrite:!1})}function gu(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _u(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Km=256,xu=256,Qm=512,Sc=class{constructor(t){this._cubeMapGenerator=new Yo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wo(6/r),16),Km),o=Math.min(2*a,xu),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zo(a,!1,!1),n.texture.minFilter=Ye);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jm());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(g.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wo(s),xu),Qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jm(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ii={basic:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:an([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:an([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new se(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:an([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:an([Dt.points,Dt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:an([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:an([Dt.common,Dt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:an([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:an([Dt.sprite,Dt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:an([Dt.common,Dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:an([Dt.lights,Dt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Xo={r:0,b:0,g:0},t0=new ge,Ou=new ee;Ou.set(-1,0,0,0,1,0,0,0,1);function e0(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,c,f=null,g=0,p=null,m=new WeakMap,y=null;function T(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let d=M.mapping;(d===mi||d===Pi||d===ji||d===Rr)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(S):M=t.get(M)}return M}function v(S){let M=S.background,d=m.get(S);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(S,d));let E=S.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;y===null&&(y=new Sc(i)),d.renderTarget=y.fromTexture(M,E,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=E}return d.renderTarget.texture}function h(S){let M=!1,d=T(S);d===null?_(a,o):d&&d.isColor&&(_(d,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(S,M){let d=T(M);d&&d.isCubeTexture?(c===void 0&&(c=new Oe(new nn(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:ns(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ou),c.material.toneMapped=me.getTransfer(d.colorSpace)!==Se,(f!==d||g!==d.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,g=d.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Oe(new qe(2,2),new jn({name:"BackgroundMaterial",uniforms:ns(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(d.colorSpace)!==Se,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||g!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,g=d.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(Xo,gc(i)),e.buffers.color.setClear(Xo.r,Xo.g,Xo.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:h,addToRenderList:u,dispose:x}}function n0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(A,w,L,I,D){let F=!1,U=g(A,I,L,w);r!==U&&(r=U,c(r.object)),F=m(A,I,L,D),F&&y(A,I,L,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(A,w,L,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function f(A){return i.deleteVertexArray(A)}function g(A,w,L,I){let D=I.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let U=A.isInstancedMesh===!0?A.id:0,z=F[U];z===void 0&&(z={},F[U]=z);let B=z[L.id];B===void 0&&(B={},z[L.id]=B);let W=B[D];return W===void 0&&(W=p(l()),B[D]=W),W}function p(A){let w=[],L=[],I=[];for(let D=0;D<e;D++)w[D]=0,L[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:I,object:A,attributes:{},index:null}}function m(A,w,L,I){let D=r.attributes,F=w.attributes,U=0,z=L.getAttributes();for(let B in z)if(z[B].location>=0){let K=D[B],J=F[B];if(J===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),K===void 0||K.attribute!==J||J&&K.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function y(A,w,L,I){let D={},F=w.attributes,U=0,z=L.getAttributes();for(let B in z)if(z[B].location>=0){let K=F[B];K===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));let J={};J.attribute=K,K&&K.data&&(J.data=K.data),D[B]=J,U++}r.attributes=D,r.attributesNum=U,r.index=I}function T(){let A=r.newAttributes;for(let w=0,L=A.length;w<L;w++)A[w]=0}function v(A){h(A,0)}function h(A,w){let L=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;L[A]=1,I[A]===0&&(i.enableVertexAttribArray(A),I[A]=1),D[A]!==w&&(i.vertexAttribDivisor(A,w),D[A]=w)}function u(){let A=r.newAttributes,w=r.enabledAttributes;for(let L=0,I=w.length;L<I;L++)w[L]!==A[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function _(A,w,L,I,D,F,U){U===!0?i.vertexAttribIPointer(A,w,L,D,F):i.vertexAttribPointer(A,w,L,I,D,F)}function x(A,w,L,I){T();let D=I.attributes,F=L.getAttributes(),U=w.defaultAttributeValues;for(let z in F){let B=F[z];if(B.location>=0){let W=D[z];if(W===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let K=W.normalized,J=W.itemSize,at=t.get(W);if(at===void 0)continue;let X=at.buffer,Q=at.type,lt=at.bytesPerElement,_t=Q===i.INT||Q===i.UNSIGNED_INT||W.gpuType===ro;if(W.isInterleavedBufferAttribute){let ct=W.data,zt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,_e=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Ut=0;Ut<B.locationSize;Ut++)h(B.location+Ut,ct.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ut=0;Ut<B.locationSize;Ut++)v(B.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ut=0;Ut<B.locationSize;Ut++)_(B.location+Ut,J/B.locationSize,Q,K,zt*lt,(_e+J/B.locationSize*Ut)*lt,_t)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)h(B.location+ct,W.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<B.locationSize;ct++)v(B.location+ct);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ct=0;ct<B.locationSize;ct++)_(B.location+ct,J/B.locationSize,Q,K,J*lt,J/B.locationSize*ct*lt,_t)}}else if(U!==void 0){let K=U[z];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(B.location,K);break;case 3:i.vertexAttrib3fv(B.location,K);break;case 4:i.vertexAttrib4fv(B.location,K);break;default:i.vertexAttrib1fv(B.location,K)}}}}u()}function S(){P();for(let A in n){let w=n[A];for(let L in w){let I=w[L];for(let D in I){let F=I[D];for(let U in F)f(F[U].object),delete F[U];delete I[D]}}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let w=n[A.id];for(let L in w){let I=w[L];for(let D in I){let F=I[D];for(let U in F)f(F[U].object),delete F[U];delete I[D]}}delete n[A.id]}function d(A){for(let w in n){let L=n[w];for(let I in L){let D=L[I];if(D[A.id]===void 0)continue;let F=D[A.id];for(let U in F)f(F[U].object),delete F[U];delete D[A.id]}}}function E(A){for(let w in n){let L=n[w],I=A.isInstancedMesh===!0?A.id:0,D=L[I];if(D!==void 0){for(let F in D){let U=D[F];for(let z in U)f(U[z].object),delete U[z];delete D[F]}delete L[I],Object.keys(L).length===0&&delete n[w]}}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:v,disableUnusedAttributes:u}}function i0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let p=0;for(let m=0;m<f;m++)p+=c[m];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==zn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let E=d===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==fn&&d!==En&&!E&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:u,maxVaryings:_,maxFragmentUniforms:x,maxSamples:S,samples:M}}function r0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let m=g.length!==0||p||n!==0||s;return s=p,n=g.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){e=f(g,p,0)},this.setState=function(g,p,m){let y=g.clippingPlanes,T=g.clipIntersection,v=g.clipShadows,h=i.get(g);if(!s||y===null||y.length===0||r&&!v)r?f(null):c();else{let u=r?0:n,_=u*4,x=h.clippingState||null;l.value=x,x=f(y,p,_,m);for(let S=0;S!==_;++S)x[S]=e[S];h.clippingState=x,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=u}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,p,m,y){let T=g!==null?g.length:0,v=null;if(T!==0){if(v=l.value,y!==!0||v===null){let h=m+T*4,u=p.matrixWorldInverse;o.getNormalMatrix(u),(v===null||v.length<h)&&(v=new Float32Array(h));for(let _=0,x=m;_!==T;++_,x+=4)a.copy(g[_]).applyMatrix4(u,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,v}}var vu=256,a0=3,o0=20,zu=256,ku=16,l0=3,c0=new V,h0=new se,Fs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=c0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(h0));let v=new Is(n,s,f);return v.position.copy(o),v.update(l,t),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=y,t.background=T,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vu,Wo(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Pi?this._setSize(t.image.length===0?vu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zo(t,!1,!1),n=Math.log2(t)-a0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u0(),this._integrationMaterial=d0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-l0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function u0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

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
	`)}function d0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function f0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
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
	`)}function p0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===ji||m===Rr)if(t.has(p)){let y=t.get(p).texture;return o(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let T=new Br(y.height);return T.fromEquirectangularTexture(i,p),t.set(p,T),p.addEventListener("dispose",c),o(T.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,y=m===ji||m===Rr,T=m===mi||m===Pi;if(y||T){let v=e.get(p),h=v!==void 0?v.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new Fs(i)),v=y?n.fromEquirectangular(p,v):n.fromCubemap(p,v),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),v.texture;if(v!==void 0)return v.texture;{let u=p.image;return y&&u&&u.height>0||T&&u&&l(u)?(n===null&&(n=new Fs(i)),v=y?n.fromEquirectangular(p):n.fromCubemap(p),v.texture.pmremVersion=p.pmremVersion,e.set(p,v),p.addEventListener("dispose",f),v.texture):null}}}return p}function o(p,m){return m===ji?p.mapping=mi:m===Rr&&(p.mapping=Pi),p}function l(p){let m=0,y=6;for(let T=0;T<y;T++)p[T]!==void 0&&m++;return m===y}function c(p){let m=p.target;m.removeEventListener("dispose",c);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function f(p){let m=p.target;m.removeEventListener("dispose",f);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function m0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let v in y.attributes)t.remove(y.attributes[v]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let T=r.get(y);T&&(t.remove(T),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function f(y){let T=y.attributes;for(let v in T)t.update(T[v],i.ARRAY_BUFFER)}function g(y){let T=y.index,v=y.attributes.position,h=0;if(v===void 0)return;let u=T!==null?T.count:v.count-1,_=v.count>=65535?nr:er,x=new _(Math.ceil(u/3)*6,1),S=x.array;if(T!==null){let d=T.array;h=T.version;for(let E=0,P=0;E<u;E+=3){let b=d[E+0],A=d[E+1],w=d[E+2];S[P++]=b,S[P++]=A,S[P++]=A,S[P++]=w,S[P++]=w,S[P++]=b}}else{h=v.version;for(let d=0,E=0;d<u;d+=3){let P=d+0,b=d+1,A=d+2;S[E++]=P,S[E++]=b,S[E++]=b,S[E++]=A,S[E++]=A,S[E++]=P}}x.version=h;let M=r.get(y);M&&t.remove(M),r.set(y,x)}function p(y){let T=r.get(y);if(T){let v=y.index;v!==null&&T.version<v.version&&g(y)}else g(y);return r.get(y)}function m(){for(let y in s){let T=s[y].deref();T!==void 0&&l(T)}}return{get:c,update:f,getWireframeAttribute:p,dispose:m}}function _0(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,p){i.drawElements(n,p,r,g*a),e.update(p,n,1)}function c(g,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,g*a,m),e.update(p,n,m))}function f(g,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,g,0,m);let T=0;for(let v=0;v<m;v++)T+=p[v];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function x0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v0(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=f!==void 0?f.length:0,p=n.get(o);if(p===void 0||p.count!==g){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],_=0;m===!0&&(_=1),y===!0&&(_=2),T===!0&&(_=3);let x=o.attributes.position.count*_,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*S*4*g),d=new Qs(M,x,S,g);d.type=En,d.needsUpdate=!0;let E=_*4;for(let b=0;b<g;b++){let A=v[b],w=h[b],L=u[b],I=x*S*4*b;for(let D=0;D<A.count;D++){let F=D*E;m===!0&&(s.fromBufferAttribute(A,D),M[I+F+0]=s.x,M[I+F+1]=s.y,M[I+F+2]=s.z,M[I+F+3]=0),y===!0&&(s.fromBufferAttribute(w,D),M[I+F+4]=s.x,M[I+F+5]=s.y,M[I+F+6]=s.z,M[I+F+7]=0),T===!0&&(s.fromBufferAttribute(L,D),M[I+F+8]=s.x,M[I+F+9]=s.y,M[I+F+10]=s.z,M[I+F+11]=L.itemSize===4?s.w:1)}}p={count:g,texture:d,size:new Mt(x,S)},n.set(o,p),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let T=0;T<c.length;T++)m+=c[T];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function y0(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,g=c.geometry,p=t.get(c,g);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return p}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var M0={[Jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Ql]:"ACES_FILMIC_TONE_MAPPING",[Ar]:"AGX_TONE_MAPPING",[tc]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function S0(i,t,e,n,s,r){let a=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new en;f.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Me([0,2,0,0,2,0],2));let g=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Oe(f,g),m=new br(-1,1,1,-1,0,1),y=null,T=null,v=!1,h,u=null,_=[],x=!1,S=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),l!==null&&l.setSize(M,d);for(let E=0;E<_.length;E++){let P=_[E];P.setSize&&P.setSize(M,d)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let d=a.width,E=a.height;_.length>0&&o===null&&(o=new vn(d,E,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new vn(d,E,{type:On,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(b=>b.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new pi(d,E),r===!0&&(c.format=ei,c.type=es)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let b=0;b<_.length;b++){let A=_[b];A.setSize&&A.setSize(d,E),P&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,d){if(v||M.toneMapping===ti&&_.length===0)return!1;if(u=d,d!==null){let E=d.width,P=d.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return x===!1&&M.setRenderTarget(a),h=M.toneMapping,M.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=h,v=!0;let d=performance.now(),E=(d-S)/1e3;S=d;let P=a,b=o;for(let A=0;A<_.length;A++){let w=_[A];w.enabled!==!1&&(w.render(M,b,P,E),w.needsSwap!==!1&&(P=b,b=b===o?l:o))}if(y!==M.outputColorSpace||T!==M.toneMapping){y=M.outputColorSpace,T=M.toneMapping,g.defines={},me.getTransfer(y)===Se&&(g.defines.SRGB_TRANSFER="");let A=M0[T];A&&(g.defines[A]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(u),M.render(p,m),u=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),g.dispose()}}var Gu=new tn,Vu=new pi(1,1),Hu=new lr(1),Wu=new Qs,Xu=new Na,qu=new or,yu=[],Mu=[],Su=new Float32Array(16),bu=new Float32Array(9),Eu=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),Ve(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),Ve(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),Ve(e,n)}}function I0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Ko(i){return i.version===0&&(i.compareFunction=uc,i.needsUpdate=!0),i}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(Vu):r=Gu,e.setTexture2D(t||r,s)}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(Hu):r=qu,e.setTextureCube(t||r,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wu,s)}function V0(i){switch(i){case 5126:return b0;case 35664:return E0;case 35665:return T0;case 35666:return w0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return G0}}function H0(i,t){i.uniform1fv(this.addr,t)}function W0(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function X0(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function q0(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function Y0(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J0(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $0(i,t){i.uniform1iv(this.addr,t)}function K0(i,t){i.uniform2iv(this.addr,t)}function Q0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function tg(i,t){i.uniform1uiv(this.addr,t)}function eg(i,t){i.uniform2uiv(this.addr,t)}function ng(i,t){i.uniform3uiv(this.addr,t)}function ig(i,t){i.uniform4uiv(this.addr,t)}function sg(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(Vu):a=Gu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xu,r[a])}function ag(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(Hu):a=qu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=$o(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wu,r[a])}function lg(i){switch(i){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return $0;case 35667:case 35671:return K0;case 35668:case 35672:return Q0;case 35669:case 35673:return j0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Tc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){let n=i.name,s=n.length;for(yc.lastIndex=0;;){let r=yc.exec(n),a=yc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tu(e,c===void 0?new bc(o,i,t):new Ec(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Tc(o),Tu(e,g)),e=g}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Au=new ee;function fg(i){me._getMatrix(Au,me.workingColorSpace,i);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(t),o)}else return r}function pg(i,t){let e=fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mg={[Jl]:"Linear",[$l]:"Reinhard",[Kl]:"Cineon",[Ql]:"ACESFilmic",[Ar]:"AgX",[tc]:"Neutral",[jl]:"Custom"};function gg(i,t){let e=mg[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new V;function _g(){me.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(Mg,Sg)}function Sg(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wc(e)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(bg,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tg={[$i]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function wg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ag={[Pi]:"ENVMAP_MODE_REFRACTION"};function Rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ag[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cg={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Rg(e),g=Ig(e),p=xg(e),m=vg(r),y=s.createProgram(),T,v,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),v.length>0&&(v+=`
`)):(T=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),v=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?oe.tonemapping_pars_fragment:"",e.toneMapping!==ti?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),a=wc(a),a=Cu(a,e),a=Iu(a,e),o=wc(o),o=Cu(o,e),o=Iu(o,e),a=Pu(a),o=Pu(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let u=h+T+a,_=h+v+o,x=wu(s,s.VERTEX_SHADER,u),S=wu(s,s.FRAGMENT_SHADER,_);s.attachShader(y,x),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(b){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(y)||"",w=s.getShaderInfoLog(x)||"",L=s.getShaderInfoLog(S)||"",I=A.trim(),D=w.trim(),F=L.trim(),U=!0,z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,x,S);else{let B=Ru(s,x,"vertex"),W=Ru(s,S,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+B+`
`+W)}else I!==""?Qt("WebGLProgram: Program Info Log:",I):(D===""||F==="")&&(z=!1);z&&(b.diagnostics={runnable:U,programLog:I,vertexShader:{log:D,prefix:T},fragmentShader:{log:F,prefix:v}})}s.deleteShader(x),s.deleteShader(S),d=new Us(s,y),E=yg(s,y)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(y,hg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=x,this.fragmentShader=S,this}var Lg=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rc(t),e.set(t,n)),n}},Rc=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Dg(i){return i===Li||i===Dr||i===Nr}function Ng(i,t,e,n,s,r){let a=new Es,o=new Ac,l=new Set,c=[],f=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function y(d,E,P,b,A,w){let L=b.fog,I=A.geometry,D=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=t.get(d.envMap||D,F),z=p[d.type],B=n.precision;d.precision!==null&&(B=n.getMaxPrecision(d.precision),B!==d.precision&&Qt("WebGLProgram.getParameters:",d.precision,"not supported, using",B,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=W!==void 0?W.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let at,X,Q,lt;if(z){let At=ii[z];at=At.vertexShader,X=At.fragmentShader}else{at=d.vertexShader,X=d.fragmentShader;let At=o.getVertexShaderStage(d),k=o.getFragmentShaderStage(d);o.update(d,At,k),Q=At.id,lt=k.id}let _t=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),zt=A.isInstancedMesh===!0,_e=A.isBatchedMesh===!0,Ut=!!d.map,Lt=!!d.matcap,Ot=!!U,j=Ot&&U.isPMREMTexture===!0,mt=!!d.aoMap,ft=!!d.lightMap,It=!!d.bumpMap&&d.wireframe===!1,xt=!!d.normalMap,pt=!!d.displacementMap,ot=!!d.emissiveMap,Et=!!d.metalnessMap,Bt=!!d.roughnessMap,Wt=d.anisotropy>0,O=d.clearcoat>0,te=d.diffuseRoughness>0,ae=d.dispersion>0,fe=d.retroreflectivity>0,vt=d.iridescence>0,ve=d.sheen>0,Xt=d.transmission>0,Kt=Wt&&!!d.anisotropyMap,N=O&&!!d.clearcoatMap,R=O&&!!d.clearcoatNormalMap,q=O&&!!d.clearcoatRoughnessMap,ut=te&&!!d.diffuseRoughnessMap,rt=vt&&!!d.iridescenceMap,St=vt&&!!d.iridescenceThicknessMap,Tt=ve&&!!d.sheenColorMap,it=ve&&!!d.sheenRoughnessMap,st=!!d.specularMap,bt=!!d.specularColorMap,Ft=!!d.specularIntensityMap,G=Xt&&!!d.transmissionMap,tt=Xt&&!!d.thicknessMap,dt=!!d.gradientMap,gt=!!d.alphaMap,wt=d.alphaTest>0,Pt=!!d.alphaHash,qt=!!d.extensions,ht=ti;d.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ht=i.toneMapping);let ne=j?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Vt={shaderID:z,shaderType:d.type,shaderName:d.name,vertexShader:at,fragmentShader:X,defines:d.defines,customVertexShaderID:Q,customFragmentShaderID:lt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:B,batching:_e,batchingColor:_e&&A._colorsTexture!==null,instancing:zt,instancingColor:zt&&A.instanceColor!==null,instancingMorph:zt&&A.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ut,matcap:Lt,envMap:Ot,envMapMode:Ot&&U.mapping,envMapPMREM:j,envMapMaxLod:j?ne.length-1:null,envMapSize:j?ne[0].width:null,aoMap:mt,lightMap:ft,bumpMap:It,normalMap:xt,displacementMap:pt,emissiveMap:ot,normalMapObjectSpace:xt&&d.normalMapType===$h,normalMapTangentSpace:xt&&d.normalMapType===Ho,packedNormalMap:xt&&d.normalMapType===Ho&&Dg(d.normalMap.format),metalnessMap:Et,roughnessMap:Bt,anisotropy:Wt,anisotropyMap:Kt,clearcoat:O,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:te,diffuseRoughnessMap:ut,dispersion:ae,retroreflection:fe,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:St,sheen:ve,sheenColorMap:Tt,sheenRoughnessMap:it,specularMap:st,specularColorMap:bt,specularIntensityMap:Ft,transmission:Xt,transmissionMap:G,thicknessMap:tt,gradientMap:dt,opaque:d.transparent===!1&&d.blending===Ls&&d.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:Pt,combine:d.combine,mapUv:Ut&&m(d.map.channel),aoMapUv:mt&&m(d.aoMap.channel),lightMapUv:ft&&m(d.lightMap.channel),bumpMapUv:It&&m(d.bumpMap.channel),normalMapUv:xt&&m(d.normalMap.channel),displacementMapUv:pt&&m(d.displacementMap.channel),emissiveMapUv:ot&&m(d.emissiveMap.channel),metalnessMapUv:Et&&m(d.metalnessMap.channel),roughnessMapUv:Bt&&m(d.roughnessMap.channel),anisotropyMapUv:Kt&&m(d.anisotropyMap.channel),clearcoatMapUv:N&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:R&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:St&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(d.sheenRoughnessMap.channel),specularMapUv:st&&m(d.specularMap.channel),specularColorMapUv:bt&&m(d.specularColorMap.channel),specularIntensityMapUv:Ft&&m(d.specularIntensityMap.channel),transmissionMapUv:G&&m(d.transmissionMap.channel),thicknessMapUv:tt&&m(d.thicknessMap.channel),alphaMapUv:gt&&m(d.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(xt||Wt),vertexNormals:!!I.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(Ut||gt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||I.attributes.normal===void 0&&xt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ct,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:J,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ut&&d.map.isVideoTexture===!0&&me.getTransfer(d.map.colorSpace)===Se,decodeVideoTextureEmissive:ot&&d.emissiveMap.isVideoTexture===!0&&me.getTransfer(d.emissiveMap.colorSpace)===Se,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Rn,flipSided:d.side===un,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:qt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&d.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function T(d){let E=[];if(d.shaderID?E.push(d.shaderID):(E.push(d.customVertexShaderID),E.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)E.push(P),E.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(v(E,d),h(E,d)),E.push(d.customProgramCacheKey),E.join()}function v(d,E){d.push(E.precision),d.push(E.outputColorSpace),d.push(E.envMapMode),d.push(E.envMapPMREM),d.push(E.envMapMaxLod),d.push(E.envMapSize),d.push(E.mapUv),d.push(E.alphaMapUv),d.push(E.lightMapUv),d.push(E.aoMapUv),d.push(E.bumpMapUv),d.push(E.normalMapUv),d.push(E.displacementMapUv),d.push(E.emissiveMapUv),d.push(E.metalnessMapUv),d.push(E.roughnessMapUv),d.push(E.anisotropyMapUv),d.push(E.clearcoatMapUv),d.push(E.clearcoatNormalMapUv),d.push(E.clearcoatRoughnessMapUv),d.push(E.diffuseRoughnessMapUv),d.push(E.iridescenceMapUv),d.push(E.iridescenceThicknessMapUv),d.push(E.sheenColorMapUv),d.push(E.sheenRoughnessMapUv),d.push(E.specularMapUv),d.push(E.specularColorMapUv),d.push(E.specularIntensityMapUv),d.push(E.transmissionMapUv),d.push(E.thicknessMapUv),d.push(E.combine),d.push(E.fogExp2),d.push(E.sizeAttenuation),d.push(E.morphTargetsCount),d.push(E.numSunLights),d.push(E.numDirLights),d.push(E.numPointLights),d.push(E.numSpotLights),d.push(E.numSpotLightMaps),d.push(E.numHemiLights),d.push(E.numRectAreaLights),d.push(E.numSunLightShadows),d.push(E.numDirLightShadows),d.push(E.numPointLightShadows),d.push(E.numSpotLightShadows),d.push(E.numSpotLightShadowsWithMaps),d.push(E.numLightProbeGrids),d.push(E.shadowMapType),d.push(E.toneMapping),d.push(E.numClippingPlanes),d.push(E.numClipIntersection),d.push(E.depthPacking)}function h(d,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function u(d){let E=p[d.type],P;if(E){let b=ii[E];P=fu.clone(b.uniforms)}else P=d.uniforms;return P}function _(d,E){let P=f.get(E);return P!==void 0?++P.usedTimes:(P=new Pg(i,E,d,s),c.push(P),f.set(E,P)),P}function x(d){if(--d.usedTimes===0){let E=c.indexOf(d);c[E]=c[c.length-1],c.pop(),f.delete(d.cacheKey),d.destroy()}}function S(d){o.remove(d)}function M(){o.dispose()}return{getParameters:y,getProgramCacheKey:T,getUniforms:u,acquireProgram:_,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:M}}function Ug(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,y,T,v,h){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:m,material:y,materialVariant:a(p),groupOrder:T,renderOrder:p.renderOrder,z:v,group:h},i[t]=u):(u.id=p.id,u.object=p,u.geometry=m,u.material=y,u.materialVariant=a(p),u.groupOrder=T,u.renderOrder=p.renderOrder,u.z=v,u.group=h),t++,u}function l(p,m,y,T,v,h,u){u.reversedDepth===!0&&(v=-v);let _=o(p,m,y,T,v,h);y.transmission>0?n.push(_):y.transparent===!0?s.push(_):e.push(_)}function c(p,m,y,T,v,h){let u=o(p,m,y,T,v,h);y.transmission>0?n.unshift(u):y.transparent===!0?s.unshift(u):e.unshift(u)}function f(p,m){e.length>1&&e.sort(p||Fg),n.length>1&&n.sort(m||Du),s.length>1&&s.sort(m||Du)}function g(){for(let p=t,m=i.length;p<m;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:f}}function Bg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nu,i.set(n,[a])):s>=r.length?(a=new Nu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new se};break;case"SpotLight":e={position:new V,direction:new V,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kg=0;function Gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){let t=new Og,e=zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ge,a=new ge;function o(c){let f=0,g=0,p=0,m=0,y=0,T=0,v=0,h=0,u=0,_=0,x=0,S=0,M=0,d=0,E=0,P=0;c.sort(Gg);for(let A=0,w=c.length;A<w;A++){let L=c[A],I=L.color,D=L.intensity,F=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Li?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=I.r*D,g+=I.g*D,p+=I.b*D;else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,W=e.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[y]=W,n.sunShadowMap[y]=U;let K=B.getViewportCount();for(let J=0;J<K;J++)n.sunShadowMatrix[T+J]=B.getMatrix(J),n.sunShadowCascade[T+J]=B._cascadeData[J];T+=K,y++}n.sun[m]=z,m++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,W=e.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[v]=W,n.directionalShadowMap[v]=U,n.directionalShadowMatrix[v]=L.shadow.matrix,S++}n.directional[v]=z,v++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(I).multiplyScalar(D),z.distance=F,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[u]=z;let B=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,B.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[u]=B.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[u]=W,n.spotShadowMap[u]=U,d++}u++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(I).multiplyScalar(D),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[_]=z,_++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let B=L.shadow,W=e.get(L);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[h]=W,n.pointShadowMap[h]=U,n.pointShadowMatrix[h]=L.shadow.matrix,M++}n.point[h]=z,h++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(D),z.groundColor.copy(L.groundColor).multiplyScalar(D),n.hemi[x]=z,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=p;let b=n.hash;(b.sunLength!==m||b.directionalLength!==v||b.pointLength!==h||b.spotLength!==u||b.rectAreaLength!==_||b.hemiLength!==x||b.numSunShadows!==y||b.numDirectionalShadows!==S||b.numPointShadows!==M||b.numSpotShadows!==d||b.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=v,n.spot.length=u,n.rectArea.length=_,n.point.length=h,n.hemi.length=x,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,b.sunLength=m,b.directionalLength=v,b.pointLength=h,b.spotLength=u,b.rectAreaLength=_,b.hemiLength=x,b.numSunShadows=y,b.numDirectionalShadows=S,b.numPointShadows=M,b.numSpotShadows=d,b.numSpotMaps=E,n.version=kg++)}function l(c,f){let g=0,p=0,m=0,y=0,T=0,v=0,h=f.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let x=c[u];if(x.isSunLight){let S=n.sun[g];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(h),g++}else if(x.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(h),p++}else if(x.isSpotLight){let S=n.spot[y];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(h),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(h),y++}else if(x.isRectAreaLight){let S=n.rectArea[T];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(h),a.identity(),r.copy(x.matrixWorld),r.premultiply(h),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),T++}else if(x.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(h),m++}else if(x.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(h),v++}}}return{setup:o,setupView:l,state:n}}function Uu(i){let t=new Vg(i),e=[],n=[],s=[];function r(g){f.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function l(){t.setup(e),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function c(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uu(i),t.set(s,[o])):r>=a.length?(o=new Uu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,qg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Yg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Fu=new ge,Ur=new V,Mc=new V;function Zg(i,t,e){let n=new Ei,s=new Mt,r=new Mt,a=new we,o=new Wa,l=new Xa,c={},f=e.maxTextureSize,g={[Ii]:un,[un]:Ii,[Rn]:Rn},p=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new en;y.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Oe(y,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let h=this.type;this.render=function(M,d,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Ah&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let P=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Ki),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let L=h!==this.type;L&&d.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=M.length;I<D;I++){let F=M[I],U=F.shadow;if(U===void 0){Qt("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ps){if(F.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new vn(s.x,s.y,{format:Li,type:On,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new pi(s.x,s.y,En),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=$n,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De}else F.isPointLight?(U.map=new Br(s.x),U.map.depthTexture=new lr(s.x,Bn)):(U.map=new vn(s.x,s.y),U.map.depthTexture=new pi(s.x,s.y,Bn)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=$n,this.type===$i?(U.map.depthTexture.compareFunction=B?hc:cc,U.map.depthTexture.minFilter=Ye,U.map.depthTexture.magFilter=Ye):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=De,U.map.depthTexture.magFilter=De);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let W=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,E);let K=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:E.layers;for(let J=0;J<W;J++){let at=U.getCamera(J);if(F.isPointLight){let X=U.camera,Q=U.matrix,lt=F.distance||X.far;lt!==X.far&&(X.far=lt,X.updateProjectionMatrix()),Ur.setFromMatrixPosition(F.matrixWorld),X.position.copy(Ur),Mc.copy(X.position),Mc.add(qg[J]),X.up.copy(Yg[J]),X.lookAt(Mc),X.updateMatrixWorld(),Q.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Fu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Fu,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,J),i.clear();else{J===0&&(i.setRenderTarget(U.map),i.clear());let X=U.getViewport(J);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),w.viewport(a)}n=U.getFrustum(J),x(d,E,at,F,K,this.type)}U.isPointLightShadow!==!0&&this.type===Ps&&u(U,E),U.needsUpdate=!1}h=this.type,v.needsUpdate=!1,i.setRenderTarget(P,b,A)};function u(M,d){let E=t.update(T);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new vn(s.x,s.y,{format:Li,type:On}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,E,p,T,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,E,m,T,null)}function _(M,d,E,P){let b=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)b=A;else if(b=E.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let w=b.uuid,L=d.uuid,I=c[w];I===void 0&&(I={},c[w]=I);let D=I[L];D===void 0&&(D=b.clone(),I[L]=D,d.addEventListener("dispose",S)),b=D}if(b.visible=d.visible,b.wireframe=d.wireframe,P===Ps?b.side=d.shadowSide!==null?d.shadowSide:d.side:b.side=d.shadowSide!==null?d.shadowSide:g[d.side],b.alphaMap=d.alphaMap,b.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,b.map=d.map,b.clipShadows=d.clipShadows,b.clippingPlanes=d.clippingPlanes,b.clipIntersection=d.clipIntersection,b.displacementMap=d.displacementMap,b.displacementScale=d.displacementScale,b.displacementBias=d.displacementBias,b.wireframeLinewidth=d.wireframeLinewidth,b.linewidth=d.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let w=i.properties.get(b);w.light=E}return b}function x(M,d,E,P,b,A){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Ps)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=t.update(M),D=M.material;if(Array.isArray(D)){let F=I.groups;for(let U=0,z=F.length;U<z;U++){let B=F[U],W=D[B.materialIndex];if(W&&W.visible){let K=_(M,W,P,A);M.onBeforeShadow(i,M,d,E,I,K,B),i.renderBufferDirect(E,null,I,K,M,B),M.onAfterShadow(i,M,d,E,I,K,B)}}}else if(D.visible){let F=_(M,D,P,A);M.onBeforeShadow(i,M,d,E,I,F,null),i.renderBufferDirect(E,null,I,F,M,null),M.onAfterShadow(i,M,d,E,I,F,null)}}let L=M.children;for(let I=0,D=L.length;I<D;I++)x(L[I],d,E,P,b,A)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let P=c[E],b=M.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function Jg(i,t){function e(){let G=!1,tt=new we,dt=null,gt=new we(0,0,0,0);return{setMask:function(wt){dt!==wt&&!G&&(i.colorMask(wt,wt,wt,wt),dt=wt)},setLocked:function(wt){G=wt},setClear:function(wt,Pt,qt,ht,ne){ne===!0&&(wt*=ht,Pt*=ht,qt*=ht),tt.set(wt,Pt,qt,ht),gt.equals(tt)===!1&&(i.clearColor(wt,Pt,qt,ht),gt.copy(tt))},reset:function(){G=!1,dt=null,gt.set(-1,0,0,0)}}}function n(){let G=!1,tt=!1,dt=null,gt=null,wt=null;return{setReversed:function(Pt){if(tt!==Pt){let qt=t.get("EXT_clip_control");Pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),tt=Pt;let ht=wt;wt=null,this.setClear(ht)}},getReversed:function(){return tt},setTest:function(Pt){Pt?ct(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(Pt){dt!==Pt&&!G&&(i.depthMask(Pt),dt=Pt)},setFunc:function(Pt){if(tt&&(Pt=ou[Pt]),gt!==Pt){switch(Pt){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Pt}},setLocked:function(Pt){G=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,tt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){G=!1,dt=null,gt=null,wt=null,tt=!1}}}function s(){let G=!1,tt=null,dt=null,gt=null,wt=null,Pt=null,qt=null,ht=null,ne=null;return{setTest:function(Vt){G||(Vt?ct(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!G&&(i.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,At,k){(dt!==Vt||gt!==At||wt!==k)&&(i.stencilFunc(Vt,At,k),dt=Vt,gt=At,wt=k)},setOp:function(Vt,At,k){(Pt!==Vt||qt!==At||ht!==k)&&(i.stencilOp(Vt,At,k),Pt=Vt,qt=At,ht=k)},setLocked:function(Vt){G=Vt},setClear:function(Vt){ne!==Vt&&(i.clearStencil(Vt),ne=Vt)},reset:function(){G=!1,tt=null,dt=null,gt=null,wt=null,Pt=null,qt=null,ht=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},g={},p={},m=new WeakMap,y=[],T=null,v=!1,h=null,u=null,_=null,x=null,S=null,M=null,d=null,E=new se(0,0,0),P=0,b=!1,A=null,w=null,L=null,I=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=z>=2);let W=null,K={},J=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),X=new we().fromArray(J),Q=new we().fromArray(at);function lt(G,tt,dt,gt){let wt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(G,Pt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<dt;qt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(tt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Pt}let _t={};_t[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(vs),xt(!1),pt(Vl),ct(i.CULL_FACE),ft(Ki);function ct(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function zt(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function _e(G,tt){return G===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===tt&&p[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),p[i.DRAW_FRAMEBUFFER]=tt,p[i.READ_FRAMEBUFFER]=tt,!0):p[G]===tt?!1:(i.bindFramebuffer(G,tt),p[G]=tt,!0)}function Ut(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),p[G]||null}function Lt(G,tt){let dt=y,gt=!1;if(G){dt=m.get(tt),dt===void 0&&(dt=[],m.set(tt,dt));let wt=G.textures;if(dt.length!==wt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,qt=wt.length;Pt<qt;Pt++)dt[Pt]=i.COLOR_ATTACHMENT0+Pt;dt.length=wt.length,gt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(dt)}function Ot(G){return T!==G?(i.useProgram(G),T=G,!0):!1}let j={[Qi]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};j[Ph]=i.MIN,j[Lh]=i.MAX;let mt={[Dh]:i.ZERO,[Nh]:i.ONE,[Uh]:i.SRC_COLOR,[ql]:i.SRC_ALPHA,[Gh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Yl]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Oh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Hh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(G,tt,dt,gt,wt,Pt,qt,ht,ne,Vt){if(G===Ki){v===!0&&(zt(i.BLEND),v=!1);return}if(v===!1&&(ct(i.BLEND),v=!0),G!==Rh){if(G!==h||Vt!==b){if((u!==Qi||S!==Qi)&&(i.blendEquation(i.FUNC_ADD),u=Qi,S=Qi),Vt)switch(G){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",G);break}else switch(G){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",G);break}_=null,x=null,M=null,d=null,E.set(0,0,0),P=0,h=G,b=Vt}return}wt=wt||tt,Pt=Pt||dt,qt=qt||gt,(tt!==u||wt!==S)&&(i.blendEquationSeparate(j[tt],j[wt]),u=tt,S=wt),(dt!==_||gt!==x||Pt!==M||qt!==d)&&(i.blendFuncSeparate(mt[dt],mt[gt],mt[Pt],mt[qt]),_=dt,x=gt,M=Pt,d=qt),(ht.equals(E)===!1||ne!==P)&&(i.blendColor(ht.r,ht.g,ht.b,ne),E.copy(ht),P=ne),h=G,b=!1}function It(G,tt){G.side===Rn?zt(i.CULL_FACE):ct(i.CULL_FACE);let dt=G.side===un;tt&&(dt=!dt),xt(dt),G.blending===Ls&&G.transparent===!1?ft(Ki):ft(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let gt=G.stencilWrite;o.setTest(gt),gt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Et(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function pt(G){G!==Th?(ct(i.CULL_FACE),G!==w&&(G===Vl?i.cullFace(i.BACK):G===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),w=G}function ot(G){G!==L&&(U&&i.lineWidth(G),L=G)}function Et(G,tt,dt){G?(ct(i.POLYGON_OFFSET_FILL),(I!==tt||D!==dt)&&(I=tt,D=dt,a.getReversed()&&(tt=-tt,dt=-dt),i.polygonOffset(tt,dt))):zt(i.POLYGON_OFFSET_FILL)}function Bt(G){G?ct(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function Wt(G){G===void 0&&(G=i.TEXTURE0+F-1),W!==G&&(i.activeTexture(G),W=G)}function O(G,tt,dt){dt===void 0&&(W===null?dt=i.TEXTURE0+F-1:dt=W);let gt=K[dt];gt===void 0&&(gt={type:void 0,texture:void 0},K[dt]=gt),(gt.type!==G||gt.texture!==tt)&&(W!==dt&&(i.activeTexture(dt),W=dt),i.bindTexture(G,tt||_t[G]),gt.type=G,gt.texture=tt)}function te(){let G=K[W];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function vt(){try{i.texSubImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function ve(){try{i.texSubImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function N(){try{i.texStorage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function R(){try{i.texStorage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function q(){try{i.texImage2D(...arguments)}catch(G){$t("WebGLState:",G)}}function ut(){try{i.texImage3D(...arguments)}catch(G){$t("WebGLState:",G)}}function rt(G){return g[G]!==void 0?g[G]:i.getParameter(G)}function St(G,tt){g[G]!==tt&&(i.pixelStorei(G,tt),g[G]=tt)}function Tt(G){X.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),X.copy(G))}function it(G){Q.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function st(G,tt){let dt=c.get(tt);dt===void 0&&(dt=new WeakMap,c.set(tt,dt));let gt=dt.get(G);gt===void 0&&(gt=i.getUniformBlockIndex(tt,G.name),i.uniformBlockBinding(tt,gt,gt),dt.set(G,gt))}function bt(G,tt,dt){let wt=c.get(tt).get(G);l[wt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,dt),l[wt]=dt)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},W=null,K={},p={},l={},m=new WeakMap,y=[],T=null,v=!1,h=null,u=null,_=null,x=null,S=null,M=null,d=null,E=new se(0,0,0),P=0,b=!1,A=null,w=null,L=null,I=null,D=null,X.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:zt,bindFramebuffer:_e,getBoundFramebuffer:Ut,drawBuffers:Lt,useProgram:Ot,setBlending:ft,setMaterial:It,setFlipSided:xt,setCullFace:pt,setLineWidth:ot,setPolygonOffset:Et,setScissorTest:Bt,activeTexture:Wt,bindTexture:O,unbindTexture:te,compressedTexImage2D:ae,compressedTexImage3D:fe,texImage2D:q,texImage3D:ut,pixelStorei:St,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:bt,texStorage2D:N,texStorage3D:R,texSubImage2D:vt,texSubImage3D:ve,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:Tt,viewport:it,reset:Ft}}function $g(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,f=new WeakMap,g=new Set,p,m=new WeakMap,y=new Set,T=new FinalizationRegistry(N=>y.delete(N)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,R){return v?new OffscreenCanvas(N,R):Ms("canvas")}function u(N,R,q){let ut=1,rt=Kt(N);if((rt.width>q||rt.height>q)&&(ut=q/Math.max(rt.width,rt.height)),ut<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let St=Math.floor(ut*rt.width),Tt=Math.floor(ut*rt.height);p===void 0&&(p=h(St,Tt));let it=R?h(St,Tt):p;return it.width=St,it.height=Tt,it.getContext("2d").drawImage(N,0,0,St,Tt),Qt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+St+"x"+Tt+")."),it}else return"data"in N&&Qt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function _(N){return N.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function x(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,R,q,ut,rt,St=!1){if(N!==null){if(i[N]!==void 0)return i[N];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Tt;ut&&(Tt=t.get("EXT_texture_norm16"),Tt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=R;if(R===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8),q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.R16_EXT),q===i.SHORT&&Tt&&(it=Tt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),R===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8),q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RG16_EXT),q===i.SHORT&&Tt&&(it=Tt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),R===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),R===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),R===i.RGB&&(q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RGB16_EXT),q===i.SHORT&&Tt&&(it=Tt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),R===i.RGBA){let st=St?Ks:me.getTransfer(rt);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=st===Se?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RGBA16_EXT),q===i.SHORT&&Tt&&(it=Tt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function d(N,R){let q;return N?R===null||R===Bn||R===es?q=i.DEPTH24_STENCIL8:R===En?q=i.DEPTH32F_STENCIL8:R===Ds&&(q=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bn||R===es?q=i.DEPTH_COMPONENT24:R===En?q=i.DEPTH_COMPONENT32F:R===Ds&&(q=i.DEPTH_COMPONENT16),q}function E(N,R){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==De&&N.minFilter!==Ye?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function P(N){let R=new WeakRef(N);n.get(N).__ref=R,y.add(R),T.register(N,R,R)}function b(N){let R=n.get(N).__ref;R!==void 0&&(y.delete(R),T.unregister(R))}function A(N){L(N.target)}function w(N){I(N.target)}function L(N){N.removeEventListener("dispose",A),b(N),F(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&g.delete(N)}function I(N){N.removeEventListener("dispose",w),b(N),z(N)}function D(){for(let N of y){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):L(R))}y.clear(),g.clear()}function F(N){let R=n.get(N);if(R.__webglInit===void 0)return;let q=N.source,ut=m.get(q);if(ut){let rt=ut[R.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&U(N),Object.keys(ut).length===0&&m.delete(q)}n.remove(N)}function U(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let q=N.source,ut=m.get(q);delete ut[R.__cacheKey],a.memory.textures--}function z(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&L(q),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(R.__webglFramebuffer[rt]))for(let St=0;St<R.__webglFramebuffer[rt].length;St++)i.deleteFramebuffer(R.__webglFramebuffer[rt][St]);else i.deleteFramebuffer(R.__webglFramebuffer[rt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[rt])}else{if(Array.isArray(R.__webglFramebuffer))for(let rt=0;rt<R.__webglFramebuffer.length;rt++)i.deleteFramebuffer(R.__webglFramebuffer[rt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let rt=0;rt<R.__webglColorRenderbuffer.length;rt++)R.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[rt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ut=N.textures;for(let rt=0,St=ut.length;rt<St;rt++){let Tt=n.get(ut[rt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(ut[rt])}n.remove(N)}let B=0;function W(){B=0}function K(){return B}function J(N){B=N}function at(){let N=B;return N>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,N}function X(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function Q(N,R){let q=n.get(N);if(N.isVideoTexture&&ve(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let ut=N.image;if(ut===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,N,R);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+R)}function lt(N,R){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){ft(q,N,R);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+R)}function _t(N,R){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){ft(q,N,R);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+R)}function ct(N,R){let q=n.get(N);if(N.version>0&&q.__version!==N.version){It(q,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+R)}let zt={[Jn]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},_e={[De]:i.NEAREST,[so]:i.NEAREST_MIPMAP_NEAREST,[nc]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Zh]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Ut={[Qh]:i.NEVER,[uc]:i.ALWAYS,[jh]:i.LESS,[cc]:i.LEQUAL,[tu]:i.EQUAL,[hc]:i.GEQUAL,[eu]:i.GREATER,[nu]:i.NOTEQUAL};function Lt(N,R){let q=R.magFilter,ut=R.minFilter;if(R.type===En&&R.format!==$n&&R.format!==ei&&t.has("OES_texture_float_linear")===!1&&((q!==De||ut!==De&&ut!==so)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=De,ut=ut!==De&&ut!==Ye&&R.mipmaps.length>0?so:De),i.texParameteri(N,i.TEXTURE_WRAP_S,zt[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,zt[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,zt[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,_e[q]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,_e[ut]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ut[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===De||R.minFilter!==nc&&R.minFilter!==ts||R.type===En&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ot(N,R){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A),P(R));let ut=R.source,rt=m.get(ut);rt===void 0&&(rt={},m.set(ut,rt));let St=X(R);if(St!==N.__cacheKey){rt[St]===void 0&&(rt[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),rt[St].usedTimes++;let Tt=rt[N.__cacheKey];Tt!==void 0&&(rt[N.__cacheKey].usedTimes--,Tt.usedTimes===0&&U(R)),N.__cacheKey=St,N.__webglTexture=rt[St].texture}return q}function j(N,R,q){return Math.floor(Math.floor(N/q)/R)}function mt(N,R,q,ut){let St=N.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,q,ut,R.data);else{St.sort((Ft,G)=>Ft.start-G.start);let Tt=0;for(let Ft=1;Ft<St.length;Ft++){let G=St[Tt],tt=St[Ft],dt=G.start+G.count,gt=j(tt.start,R.width,4),wt=j(G.start,R.width,4);tt.start<=dt+1&&gt===wt&&j(tt.start+tt.count-1,R.width,4)===gt?G.count=Math.max(G.count,tt.start+tt.count-G.start):(++Tt,St[Tt]=tt)}St.length=Tt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ft=0,G=St.length;Ft<G;Ft++){let tt=St[Ft],dt=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),wt=dt%R.width,Pt=Math.floor(dt/R.width),qt=gt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Pt,qt,ht,q,ut,R.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function ft(N,R,q){let ut=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ut=i.TEXTURE_3D);let rt=Ot(N,R),St=R.source;e.bindTexture(ut,N.__webglTexture,i.TEXTURE0+q);let Tt=n.get(St);if(St.version!==Tt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ht=me.getPrimaries(me.workingColorSpace),ne=R.colorSpace===kn?null:me.getPrimaries(R.colorSpace),Vt=R.colorSpace===kn||ht===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let st=u(R.image,!1,s.maxTextureSize);st=Xt(R,st);let bt=r.convert(R.format,R.colorSpace),Ft=r.convert(R.type),G=M(R.internalFormat,bt,Ft,R.normalized,R.colorSpace,R.isVideoTexture);Lt(ut,R);let tt,dt=R.mipmaps,gt=R.isVideoTexture!==!0,wt=Tt.__version===void 0||rt===!0,Pt=St.dataReady,qt=E(R,st);if(R.isDepthTexture)G=d(R.format===ei,R.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,G,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,G,st.width,st.height,0,bt,Ft,null));else if(R.isDataTexture)if(dt.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,qt,G,dt[0].width,dt[0].height);for(let ht=0,ne=dt.length;ht<ne;ht++)tt=dt[ht],gt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,bt,Ft,tt.data):e.texImage2D(i.TEXTURE_2D,ht,G,tt.width,tt.height,0,bt,Ft,tt.data);R.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,qt,G,st.width,st.height),Pt&&mt(R,st,bt,Ft)):e.texImage2D(i.TEXTURE_2D,0,G,st.width,st.height,0,bt,Ft,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,G,dt[0].width,dt[0].height,st.depth);for(let ht=0,ne=dt.length;ht<ne;ht++)if(tt=dt[ht],R.format!==zn)if(bt!==null)if(gt){if(Pt)if(R.layerUpdates.size>0){let Vt=vc(tt.width,tt.height,R.format,R.type);for(let At of R.layerUpdates){let k=tt.data.subarray(At*Vt/tt.data.BYTES_PER_ELEMENT,(At+1)*Vt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,At,tt.width,tt.height,1,bt,k)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,st.depth,bt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,G,tt.width,tt.height,st.depth,0,tt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,tt.width,tt.height,st.depth,bt,Ft,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,G,tt.width,tt.height,st.depth,0,bt,Ft,tt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,qt,G,dt[0].width,dt[0].height);for(let ht=0,ne=dt.length;ht<ne;ht++)tt=dt[ht],R.format!==zn?bt!==null?gt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,bt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,G,tt.width,tt.height,0,tt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,tt.width,tt.height,bt,Ft,tt.data):e.texImage2D(i.TEXTURE_2D,ht,G,tt.width,tt.height,0,bt,Ft,tt.data)}else if(R.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,G,st.width,st.height,st.depth),Pt)if(R.layerUpdates.size>0){let ht=vc(st.width,st.height,R.format,R.type);for(let ne of R.layerUpdates){let Vt=st.data.subarray(ne*ht/st.data.BYTES_PER_ELEMENT,(ne+1)*ht/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,st.width,st.height,1,bt,Ft,Vt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,Ft,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,st.width,st.height,st.depth,0,bt,Ft,st.data);else if(R.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,qt,G,st.width,st.height,st.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,Ft,st.data)):e.texImage3D(i.TEXTURE_3D,0,G,st.width,st.height,st.depth,0,bt,Ft,st.data);else if(R.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,qt,G,st.width,st.height);else{let ht=st.width,ne=st.height;for(let Vt=0;Vt<qt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,G,ht,ne,0,bt,Ft,null),ht>>=1,ne>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ht){ht.appendChild(st),g.add(R),ht.onpaint=k=>{let nt=k.changedElements;for(let et of g)nt.includes(et.image)&&(et.needsUpdate=!0)},ht.requestPaint();return}let ne;try{ne=ht.getElementImageDefaultSize(st)}catch(k){if(k.name!=="InvalidStateError")throw k;ht.requestPaint();return}let Vt=Math.ceil(ne.width),At=Math.ceil(ne.height);if(Vt===0||At===0)return;(wt||N.__width!==Vt||N.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Vt,N.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Vt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(gt&&wt){let ht=Kt(dt[0]);e.texStorage2D(i.TEXTURE_2D,qt,G,ht.width,ht.height)}for(let ht=0,ne=dt.length;ht<ne;ht++)tt=dt[ht],gt?Pt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,bt,Ft,tt):e.texImage2D(i.TEXTURE_2D,ht,G,bt,Ft,tt);R.generateMipmaps=!1}else if(gt){if(wt){let ht=Kt(st);e.texStorage2D(i.TEXTURE_2D,qt,G,ht.width,ht.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ft,st)}else e.texImage2D(i.TEXTURE_2D,0,G,bt,Ft,st);_(R)&&R.mipmapsAutoUpdate===!0&&x(ut),Tt.__version=St.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function It(N,R,q){if(R.image.length!==6)return;let ut=Ot(N,R),rt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);let St=n.get(rt);if(rt.version!==St.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);let Tt=me.getPrimaries(me.workingColorSpace),it=R.colorSpace===kn?null:me.getPrimaries(R.colorSpace),st=R.colorSpace===kn||Tt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let bt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ft=R.image[0]&&R.image[0].isDataTexture,G=[];for(let At=0;At<6;At++)!bt&&!Ft?G[At]=u(R.image[At],!0,s.maxCubemapSize):G[At]=Ft?R.image[At].image:R.image[At],G[At]=Xt(R,G[At]);let tt=G[0],dt=r.convert(R.format,R.colorSpace),gt=r.convert(R.type),wt=M(R.internalFormat,dt,gt,R.normalized,R.colorSpace),Pt=R.isVideoTexture!==!0,qt=St.__version===void 0||ut===!0,ht=rt.dataReady,ne=E(R,tt);Lt(i.TEXTURE_CUBE_MAP,R);let Vt;if(R.isDepthTexture){if(wt=d(R.format===ei,R.type),qt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,tt.width,tt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,tt.width,tt.height,0,dt,gt,null)}else if(bt){Pt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,wt,tt.width,tt.height);for(let At=0;At<6;At++){Vt=G[At].mipmaps;for(let k=0;k<Vt.length;k++){let nt=Vt[k];R.format!==zn?dt!==null?Pt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k,0,0,nt.width,nt.height,dt,nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k,wt,nt.width,nt.height,0,nt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k,0,0,nt.width,nt.height,dt,gt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k,wt,nt.width,nt.height,0,dt,gt,nt.data)}}}else{if(Vt=R.mipmaps,Pt&&qt){Vt.length>0&&ne++;let At=Kt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Ft){Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,G[At].width,G[At].height,dt,gt,G[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,G[At].width,G[At].height,0,dt,gt,G[At].data);for(let k=0;k<Vt.length;k++){let et=Vt[k].image[At].image;Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k+1,0,0,et.width,et.height,dt,gt,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k+1,wt,et.width,et.height,0,dt,gt,et.data)}}else{Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,dt,gt,G[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,dt,gt,G[At]);for(let k=0;k<Vt.length;k++){let nt=Vt[k];Pt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k+1,0,0,dt,gt,nt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,k+1,wt,dt,gt,nt.image[At])}}}_(R)&&R.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),St.__version=rt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function xt(N,R,q,ut,rt,St){let Tt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),st=M(q.internalFormat,Tt,it,q.normalized,q.colorSpace),bt=n.get(R),Ft=n.get(q);if(Ft.__renderTarget=R,!bt.__hasExternalTextures){let G=Math.max(1,R.width>>St),tt=Math.max(1,R.height>>St);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,St,st,G,tt,R.depth,0,Tt,it,null):e.texImage2D(rt,St,st,G,tt,0,Tt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),vt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,rt,Ft.__webglTexture,0,fe(R)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,rt,Ft.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(N,R,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let ut=R.depthTexture,rt=ut&&ut.isDepthTexture?ut.type:null,St=d(R.stencilBuffer,rt),Tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(R),St,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(R),St,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,St,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,N)}else{let ut=R.textures;for(let rt=0;rt<ut.length;rt++){let St=ut[rt],Tt=r.convert(St.format,St.colorSpace),it=r.convert(St.type),st=M(St.internalFormat,Tt,it,St.normalized,St.colorSpace);vt(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(R),st,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(N,R,q){let ut=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(R.depthTexture);rt.__renderTarget=R;let St=ut?R.depthTexture.image[0]:R.depthTexture.image;(!rt.__webglTexture||St.width!==R.width||St.height!==R.height)&&(St.width=R.width,St.height=R.height,R.depthTexture.needsUpdate=!0),ut?ct(R.depthTexture,0):Q(R.depthTexture,0);let Tt=rt.__webglTexture,it=fe(R),st=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,bt=R.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===$n)vt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,st,Tt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,bt,st,Tt,0);else if(R.depthTexture.format===ei)vt(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,st,Tt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,bt,st,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(N){let R=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ut=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ut){let rt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ut.removeEventListener("dispose",rt)};ut.addEventListener("dispose",rt),R.__depthDisposeCallback=rt}R.__boundDepthTexture=ut}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let ut=0;ut<6;ut++)ot(R.__webglFramebuffer[ut],N,ut);else N.texture.mipmaps.length>0?ot(R.__webglFramebuffer[0],N,0):ot(R.__webglFramebuffer,N,0);else if(q){R.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ut]),R.__webglDepthbuffer[ut]===void 0)R.__webglDepthbuffer[ut]=i.createRenderbuffer(),pt(R.__webglDepthbuffer[ut],N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,St)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),pt(R.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(N,R,q){let ut=n.get(N);R!==void 0&&xt(ut.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Et(N)}function Wt(N){let R=N.texture,q=n.get(N),ut=n.get(R);N.addEventListener("dispose",w),P(N);let rt=N.textures,St=N.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=R.version,a.memory.textures++),St){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(R.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let st=0;st<R.mipmaps.length;st++)q.__webglFramebuffer[it][st]=i.createFramebuffer()}else q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<R.mipmaps.length;it++)q.__webglFramebuffer[it]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let it=0,st=rt.length;it<st;it++){let bt=n.get(rt[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&vt(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let bt=r.convert(st.format,st.colorSpace),Ft=r.convert(st.type),G=M(st.internalFormat,bt,Ft,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),tt=fe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,G,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,R);for(let it=0;it<6;it++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)xt(q.__webglFramebuffer[it][st],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else xt(q.__webglFramebuffer[it],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(R)?x(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let it=0,st=rt.length;it<st;it++){let bt=rt[it],Ft=n.get(bt),G=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Ft.__webglTexture),Lt(G,bt),xt(q.__webglFramebuffer,N,bt,i.COLOR_ATTACHMENT0+it,G,0),_(bt)&&x(G)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),Lt(it,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)xt(q.__webglFramebuffer[st],N,R,i.COLOR_ATTACHMENT0,it,st);else xt(q.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,it,0);_(R)?x(it):R.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Et(N)}function O(N){let R=N.textures;for(let q=0,ut=R.length;q<ut;q++){let rt=R[q];if(_(rt)&&rt.mipmapsAutoUpdate===!0){let St=S(N),Tt=n.get(rt).__webglTexture;e.bindTexture(St,Tt),x(St),e.unbindTexture()}}}let te=[];function ae(N){if(N.samples>0){if(vt(N)===!1){let R=N.textures,q=N.width,ut=N.height,rt=i.COLOR_BUFFER_BIT,St=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(N),it=R.length>1;if(it)for(let bt=0;bt<R.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<R.length;bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Ft=n.get(R[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,q,ut,0,0,q,ut,rt,i.NEAREST),l===!0&&(te.length=0,te.push(i.COLOR_ATTACHMENT0+bt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&te.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<R.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Ft=n.get(R[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function fe(N){return Math.min(s.maxSamples,N.samples)}function vt(N){let R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ve(N){let R=a.render.frame;f.get(N)!==R&&(f.set(N,R),N.update())}function Xt(N,R){let q=N.colorSpace,ut=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==$s&&q!==kn&&(me.getTransfer(q)===Se?(ut!==zn||rt!==fn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),R}function Kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=J,this.setTexture2D=Q,this.setTexture2DArray=lt,this.setTexture3D=_t,this.setTextureCube=ct,this.rebindTextures=Bt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=vt,this.dispose=D}function Kg(i,t){function e(n,s=kn){let r,a=me.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===lc)return i.RGB;if(n===zn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===lo)return i.RED;if(n===co)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===uo)return i.RGBA_INTEGER;if(n===Cr||n===Ir||n===Pr||n===Lr)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===xo||n===vo||n===yo||n===Mo||n===Dr||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===xo)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===Eo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Po)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===Oo||n===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ko||n===Go||n===Nr||n===Vo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:Qg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,g=null,p=null,m=null,y=null,T=typeof XRWebGLBinding<"u",v=new Cc,h={},u=e.getContextAttributes(),_=null,x=null,S=[],M=[],d=new Mt,E=null,P=null,b=new hn;b.viewport=new we;let A=new hn;A.viewport=new we;let w=[b,A],L=new io,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new Ts,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new Ts,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new Ts,S[X]=Q),Q.getHandSpace()};function F(X){let Q=M.indexOf(X.inputSource);if(Q===-1)return;let lt=S[Q];lt!==void 0&&(lt.update(X.inputSource,X.frame,c||a),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let X=0;X<S.length;X++){let Q=M[X];Q!==null&&(M[X]=null,S[X].disconnect(Q))}I=null,D=null,v.reset();for(let X in h)delete h[X];if(t.setRenderTarget(_),m=null,p=null,g=null,s=null,x=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(d.width,d.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),u.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,_t=null,ct=null;u.depth&&(ct=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=u.stencil?ei:$n,_t=u.stencil?es:Bn);let zt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(zt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new vn(p.textureWidth,p.textureHeight,{format:zn,type:fn,depthTexture:new pi(p.textureWidth,p.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let lt={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new vn(m.framebufferWidth,m.framebufferHeight,{format:zn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(X){for(let Q=0;Q<X.removed.length;Q++){let lt=X.removed[Q],_t=M.indexOf(lt);_t>=0&&(M[_t]=null,S[_t].disconnect(lt))}for(let Q=0;Q<X.added.length;Q++){let lt=X.added[Q],_t=M.indexOf(lt);if(_t===-1){for(let zt=0;zt<S.length;zt++)if(zt>=M.length){M.push(lt),_t=zt;break}else if(M[zt]===null){M[zt]=lt,_t=zt;break}if(_t===-1)break}let ct=S[_t];ct&&ct.connect(lt)}}function B(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,lt=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(lt=v.depthFar)),L.near=A.near=b.near=Q,L.far=A.far=b.far=lt,(I!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,D=L.far),L.layers.mask=X.layers.mask|6,b.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;let _t=X.parent,ct=L.cameras;B(L,_t);for(let zt=0;zt<ct.length;zt++)B(ct[zt],_t);L.projectionMatrix.copy(b.projectionMatrix),L.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),W(X,L,_t)};function W(X,Q,lt){lt===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(X){return h[X]};let K=null;function J(X,Q){if(f=Q.getViewerPose(c||a),y=Q,f!==null){let lt=f.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let _t=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,_t=!0);for(let Ut=0;Ut<lt.length;Ut++){let Lt=lt[Ut],Ot=null;if(m!==null)Ot=m.getViewport(Lt);else{let mt=g.getViewSubImage(p,Lt);Ot=mt.viewport,Ut===0&&(t.setRenderTargetTextures(x,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(x))}let j=w[Ut];j===void 0&&(j=new hn,j.layers.enable(Ut),j.viewport=new we,w[Ut]=j),j.matrix.fromArray(Lt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Lt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ut===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),_t===!0&&L.cameras.push(j)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let Ut=g.getDepthInformation(lt[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(Ut,s.renderState)}if(ct&&ct.includes("camera-access")&&T){t.state.unbindTexture(),g=n.getBinding();for(let Ut=0;Ut<lt.length;Ut++){let Lt=lt[Ut].camera;if(Lt){let Ot=h[Lt];Ot||(Ot=new cr,h[Lt]=Ot);let j=g.getCameraImage(Lt);Ot.sourceTexture=j}}}}for(let lt=0;lt<S.length;lt++){let _t=M[lt],ct=S[lt];_t!==null&&ct!==void 0&&ct.update(_t,Q,c||a)}K&&K(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),y=null}let at=new Bu;at.setAnimationLoop(J),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},t_=new ge,Yu=new ee;Yu.set(-1,0,0,0,1,0,0,0,1);function e_(i,t){function e(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function n(v,h){h.color.getRGB(v.fogColor.value,gc(i)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function s(v,h,u,_,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(v,h):h.isMeshLambertMaterial?(r(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(v,h),g(v,h)):h.isMeshPhongMaterial?(r(v,h),f(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(v,h),p(v,h),h.isMeshPhysicalMaterial&&m(v,h,x)):h.isMeshMatcapMaterial?(r(v,h),y(v,h)):h.isMeshDepthMaterial?r(v,h):h.isMeshDistanceMaterial?(r(v,h),T(v,h)):h.isMeshNormalMaterial?r(v,h):h.isLineBasicMaterial?(a(v,h),h.isLineDashedMaterial&&o(v,h)):h.isPointsMaterial?l(v,h,u,_):h.isSpriteMaterial?c(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,e(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,e(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,e(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===un&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,e(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===un&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,e(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,e(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);let u=t.get(h),_=u.envMap,x=u.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Yu),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,v.aoMapTransform))}function a(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,e(h.map,v.mapTransform))}function o(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function l(v,h,u,_){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*u,v.scale.value=_*.5,h.map&&(v.map.value=h.map,e(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,e(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function c(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,e(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,e(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function f(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function g(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function p(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function m(v,h,u){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===un&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=u.texture,v.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,h){h.matcap&&(v.matcap.value=h.matcap)}function T(v,h){let u=t.get(h).light;v.referencePosition.value.setFromMatrixPosition(u.matrixWorld),v.nearDistance.value=u.shadow.camera.near,v.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,t,e,n){let s={},r={};function a(u,_){let x=_.program;n.uniformBlockBinding(u,x,s[u.id])}function o(u,_){let x=s[u.id];x===void 0&&(y(u),x=l(u),s[u.id]=x,u.addEventListener("dispose",v));let S=_.program;n.updateUBOMapping(u,S);let M=t.render.frame;r[u.id]!==M&&(c(u),r[u.id]=M)}function l(u){let _=i.createBuffer(),x=u.__size,S=u.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(u){let _=s[u.id],x=u.uniforms,S=u.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,d=x.length;M<d;M++){let E=x[M];if(Array.isArray(E))for(let P=0,b=E.length;P<b;P++)f(E[P],M,P,S);else f(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(u,_,x,S){if(p(u,_,x,S)===!0){let M=u.__offset,d=u.value;if(Array.isArray(d)){let E=0;for(let P=0;P<d.length;P++){let b=d[P],A=T(b,!0);g(b,u.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,u.__data)}}function g(u,_,x){typeof u=="number"||typeof u=="boolean"?_[x]=u:u.isMatrix3?(_[x]=u.elements[0],_[x+1]=u.elements[1],_[x+2]=u.elements[2],_[x+3]=0,_[x+4]=u.elements[3],_[x+5]=u.elements[4],_[x+6]=u.elements[5],_[x+7]=0,_[x+8]=u.elements[6],_[x+9]=u.elements[7],_[x+10]=u.elements[8],_[x+11]=0):ArrayBuffer.isView(u)?_.set(u.subarray(0,_.length-x),x):u.toArray(_,x)}function p(u,_,x,S){let M=u.value,d=_+"_"+x;if(Array.isArray(M)){S[d]===void 0&&(S[d]=[]);let E=S[d],P=!1;for(let b=0;b<M.length;b++)m(M[b],E,b)===!0&&(P=!0);return P}return m(M,S,d)}function m(u,_,x){if(_[x]===void 0)return typeof u=="number"||typeof u=="boolean"?_[x]=u:ArrayBuffer.isView(u)?_[x]=u.slice():_[x]=u.clone(),!0;{let S=_[x];if(typeof u=="number"||typeof u=="boolean"){if(S!==u)return _[x]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(S.equals(u)===!1)return S.copy(u),!0}}return!1}function y(u){let _=u.uniforms,x=0,S=16;for(let d=0,E=_.length;d<E;d++){let P=Array.isArray(_[d])?_[d]:[_[d]];for(let b=0,A=P.length;b<A;b++){let w=P[b],L=Array.isArray(w.value)?w.value:[w.value],I=Array.isArray(_[d])||Array.isArray(w.value),D=x;for(let U=0,z=L.length;U<z;U++){let B=L[U],W=T(B,I),K=x%S,J=K%W.boundary,at=K+J;x+=J,at!==0&&S-at<W.storage&&(x+=S-at),U===0&&(D=x),x+=W.storage}let F=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new F((x-D)/Float32Array.BYTES_PER_ELEMENT),w.__offset=D}}let M=x%S;return M>0&&(x+=S-M),u.__size=x,u.__cache={},this}function T(u,_){let x={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(x.boundary=4,x.storage=4):u.isVector2?(x.boundary=8,x.storage=8):u.isVector3||u.isColor?(x.boundary=16,x.storage=12):u.isVector4?(x.boundary=16,x.storage=16):u.isMatrix3?(x.boundary=16,x.storage=48):u.isMatrix4?(x.boundary=16,x.storage=64):u.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(x.boundary=16,x.storage=u.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",u),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(u){let _=u.target;_.removeEventListener("dispose",v),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}return{bind:a,update:o,dispose:h}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function s_(){return ni===null&&(ni=new sr(i_,16,16,Li,On),ni.name="DFG_LUT",ni.minFilter=Ye,ni.magFilter=Ye,ni.wrapS=wn,ni.wrapT=wn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Jo=class{constructor(t={}){let{canvas:e=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:m=fn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let T=m,v=new Set([uo,ho,co]),h=new Set([fn,Bn,Ds,es,ao,oo]),u=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,d=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1,w=null,L=null,I=null,D=null;this._outputColorSpace=Pe;let F=0,U=0,z=null,B=-1,W=null,K=new we,J=new we,at=null,X=new se(0),Q=0,lt=e.width,_t=e.height,ct=1,zt=null,_e=null,Ut=new we(0,0,lt,_t),Lt=new we(0,0,lt,_t),Ot=!1,j=new Ei,mt=new Ua,ft=!1,It=!1,xt=new ge,pt=new V,ot=new we,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Wt(){return z===null?ct:1}let O=n;function te(C,H){return e.getContext(C,H)}let ae,fe,vt,ve,Xt,Kt,N,R,q,ut,rt,St,Tt,it,st,bt,Ft,G,tt,dt,gt,wt,Pt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let H="webgl2";if(O=te(H,C),O===null)throw te(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(C){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),$t("WebGLRenderer: "+C.message),C}function qt(){ae=new m0(O),ae.init(),gt=new Kg(O,ae),fe=new s0(O,ae,t,gt),vt=new Jg(O,ae),fe.reversedDepthBuffer&&p&&vt.buffers.depth.setReversed(!0),L=O.createFramebuffer(),I=O.createFramebuffer(),D=O.createFramebuffer(),ve=new x0(O),Xt=new Ug,Kt=new $g(O,ae,vt,Xt,fe,gt,ve),N=new p0(b),R=new _f(O),wt=new n0(O,R),q=new g0(O,R,ve,wt),ut=new y0(O,q,R,wt,ve),G=new v0(O,fe,Kt),st=new r0(Xt),rt=new Ng(b,N,ae,fe,wt,st),St=new e_(b,Xt),Tt=new Bg,it=new Hg(ae),Ft=new e0(b,N,vt,ut,y,l),bt=new Zg(b,ut,fe),Pt=new n_(O,ve,fe,vt),tt=new i0(O,ae,ve),dt=new _0(O,ae,ve),ve.programs=rt.programs,b.capabilities=fe,b.extensions=ae,b.properties=Xt,b.renderLists=Tt,b.shadowMap=bt,b.state=vt,b.info=ve}T!==fn&&(P=new S0(T,e.width,e.height,o,s,r));let ht=new Ic(b,O);this.xr=ht,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(C){C===void 0||C===ct||(ct=C,this.setSize(lt,_t,!1))},this.getSize=function(C){return C.set(lt,_t)},this.setSize=function(C,H,$=!0){if(ht.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=C,_t=H,e.width=Math.floor(C*ct),e.height=Math.floor(H*ct),$===!0&&(e.style.width=C+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(lt*ct,_t*ct).floor()},this.setDrawingBufferSize=function(C,H,$){lt=C,_t=H,ct=$,e.width=Math.floor(C*$),e.height=Math.floor(H*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(T===fn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(K)},this.getViewport=function(C){return C.copy(Ut)},this.setViewport=function(C,H,$,Y){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,H,$,Y),vt.viewport(K.copy(Ut).multiplyScalar(Wt()).round())},this.getScissor=function(C){return C.copy(Lt)},this.setScissor=function(C,H,$,Y){C.isVector4?Lt.set(C.x,C.y,C.z,C.w):Lt.set(C,H,$,Y),vt.scissor(J.copy(Lt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(C){vt.setScissorTest(Ot=C)},this.setOpaqueSort=function(C){zt=C},this.setTransparentSort=function(C){_e=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,$=!0){let Y=0;if(C){let Z=!1;if(z!==null){let Rt=z.texture.format;Z=v.has(Rt)}if(Z){let Rt=z.texture.type,kt=h.has(Rt),Ct=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Jt=Ct.r,jt=Ct.g,pe=Ct.b;kt?(u[0]=Jt,u[1]=jt,u[2]=pe,u[3]=Nt,O.clearBufferuiv(O.COLOR,0,u)):(_[0]=Jt,_[1]=jt,_[2]=pe,_[3]=Nt,O.clearBufferiv(O.COLOR,0,_))}else Y|=O.COLOR_BUFFER_BIT}H&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),w=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),P!==null&&P.dispose(),Ft.dispose(),Tt.dispose(),it.dispose(),Kt.dispose(),Xt.dispose(),N.dispose(),ut.dispose(),q.dispose(),wt.dispose(),Pt.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Zt),ht.removeEventListener("sessionend",Ie),ln.stop()};function ne(C){C.preventDefault(),fc("WebGLRenderer: Context Lost."),A=!0}function Vt(){fc("WebGLRenderer: Context Restored."),A=!1;let C=ve.autoReset,H=bt.enabled,$=bt.autoUpdate,Y=bt.needsUpdate,Z=bt.type;qt(),ve.autoReset=C,bt.enabled=H,bt.autoUpdate=$,bt.needsUpdate=Y,bt.type=Z}function At(C){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function k(C){let H=C.target;H.removeEventListener("dispose",k),nt(H)}function nt(C){et(C),Xt.remove(C)}function et(C){let H=Xt.get(C).programs;H!==void 0&&(H.forEach(function($){rt.releaseProgram($)}),(C.isShaderMaterial||C.isNodeMaterial)&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,$,Y,Z,Rt){H===null&&(H=Et);let kt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=Vr(C,H,$,Y,Z);vt.setMaterial(Y,kt);let Nt=$.index,Jt=1;if(Y.wireframe===!0){if(Nt=q.getWireframeAttribute($),Nt===void 0)return;Jt=2}let jt=$.drawRange,pe=$.attributes.position,Ht=jt.start*Jt,le=(jt.start+jt.count)*Jt;Rt!==null&&(Ht=Math.max(Ht,Rt.start*Jt),le=Math.min(le,(Rt.start+Rt.count)*Jt)),Nt!==null?(Ht=Math.max(Ht,0),le=Math.min(le,Nt.count)):pe!=null&&(Ht=Math.max(Ht,0),le=Math.min(le,pe.count));let Ue=le-Ht;if(Ue<0||Ue===1/0)return;wt.setup(Z,Y,Ct,$,Nt);let Te,Ee=tt;if(Nt!==null&&(Te=R.get(Nt),Ee=dt,Ee.setIndex(Te)),Z.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*Wt()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(Z.isLine){let Ze=Y.linewidth;Ze===void 0&&(Ze=1),vt.setLineWidth(Ze*Wt()),Z.isLineSegments?Ee.setMode(O.LINES):Z.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else Z.isPoints?Ee.setMode(O.POINTS):Z.isSprite&&Ee.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ze=Z._multiDrawStarts,Gt=Z._multiDrawCounts,cn=Z._multiDrawCount,ye=Nt?R.get(Nt).bytesPerElement:1,ki=Xt.get(Y).currentProgram.getUniforms();for(let Je=0;Je<cn;Je++)ki.setValue(O,"_gl_DrawID",Je),Ee.render(Ze[Je]/ye,Gt[Je])}else if(Z.isInstancedMesh)Ee.renderInstances(Ht,Ue,Z.count);else if($.isInstancedBufferGeometry){let Ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Gt=Math.min($.instanceCount,Ze);Ee.renderInstances(Ht,Ue,Gt)}else Ee.render(Ht,Ue)};function yt(C,H,$,Y){w!==null&&C.isNodeMaterial&&w.setObject(Y,C),ft===!0&&st.setState(C,$,!1),C.transparent===!0&&C.side===Rn&&C.forceSinglePass===!1?(C.side=un,C.needsUpdate=!0,oi(C,H,Y),C.side=Ii,C.needsUpdate=!0,oi(C,H,Y),C.side=Rn):oi(C,H,Y)}this.compile=function(C,H,$=null){$===null&&($=C),w!==null&&w.renderStart(C,H,$),M=it.get($),M.init(H),E.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),C!==$&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),w!==null&&w.updateLights(M.state.lightsArray),It=this.localClippingEnabled,ft=st.init(this.clippingPlanes,It),ft===!0&&st.setGlobalState(this.clippingPlanes,H),w!==null&&bt.render(M.state.shadowsArray,$,H);let Y=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Rt=Z.material;if(Rt)if(Array.isArray(Rt))for(let kt=0;kt<Rt.length;kt++){let Ct=Rt[kt];yt(Ct,$,H,Z),Y.add(Ct)}else yt(Rt,$,H,Z),Y.add(Rt)}),M=E.pop(),w!==null&&w.renderEnd(),Y},this.compileAsync=function(C,H,$=null){let Y=this.compile(C,H,$);return new Promise(Z=>{function Rt(){if(Y.forEach(function(kt){let Nt=Xt.get(kt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(kt)}),Y.size===0){Z(C);return}setTimeout(Rt,10)}ae.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Yt=null;function he(C){Yt&&Yt(C)}function Zt(){ln.stop()}function Ie(){ln.start()}let ln=new Bu;ln.setAnimationLoop(he),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(C){Yt=C,ht.setAnimationLoop(C),C===null?ln.stop():ln.start()},ht.addEventListener("sessionstart",Zt),ht.addEventListener("sessionend",Ie),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;w!==null&&w.renderStart(C,H);let $=ht.enabled===!0&&ht.isPresenting===!0,Y=P!==null&&(z===null||$)&&P.begin(b,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(H),H=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,H,z),M=it.get(C,E.length),M.init(H),M.state.textureUnits=Kt.getTextureUnits(),E.push(M),xt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?mt.setFromArrayCamera(H):j.setFromProjectionMatrix(xt,An,H.reversedDepth),It=this.localClippingEnabled,ft=st.init(this.clippingPlanes,It),S=Tt.get(C,d.length),S.init(),d.push(S),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let kt=b.xr.getDepthSensingMesh();kt!==null&&In(kt,H,-1/0,b.sortObjects)}In(C,H,0,b.sortObjects),S.finish(),w!==null&&w.updateLights(M.state.lightsArray),b.sortObjects===!0&&S.sort(zt,_e),Bt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Bt&&Ft.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),ft===!0&&st.beginShadows();let Z=M.state.shadowsArray;if(bt.render(Z,C,H),ft===!0&&st.endShadows(),(Y&&P.hasRenderPass())===!1){let kt=S.opaque,Ct=S.transmissive;if(M.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(Ct.length>0)for(let Jt=0,jt=Nt.length;Jt<jt;Jt++){let pe=Nt[Jt];Hn(kt,Ct,C,pe)}Bt&&Ft.render(C);for(let Jt=0,jt=Nt.length;Jt<jt;Jt++){let pe=Nt[Jt];Vn(S,C,pe,pe.viewport)}}else Ct.length>0&&Hn(kt,Ct,C,H),Bt&&Ft.render(C),Vn(S,C,H)}z!==null&&U===0&&(Kt.updateMultisampleRenderTarget(z),Kt.updateRenderTargetMipmap(z)),Y&&P.end(b),C.isScene===!0&&C.onAfterRender(b,C,H),wt.resetDefaultState(),B=-1,W=null,E.pop(),E.length>0?(M=E[E.length-1],Kt.setTextureUnits(M.state.textureUnits),ft===!0&&st.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,w!==null&&w.renderEnd()};function In(C,H,$,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let kt=H.isArrayCamera?mt:j;if(!C.frustumCulled||C.intersectsFrustum(kt)){Y&&ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xt);let Ct=ut.update(C),Nt=C.material;Nt.visible&&S.push(C,Ct,Nt,$,ot.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let kt=H.isArrayCamera?mt:j;if(!C.frustumCulled||C.intersectsFrustum(kt)){let Ct=ut.update(C),Nt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ot.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ot.copy(Ct.boundingSphere.center)),ot.applyMatrix4(C.matrixWorld).applyMatrix4(xt)),Array.isArray(Nt)){let Jt=Ct.groups;for(let jt=0,pe=Jt.length;jt<pe;jt++){let Ht=Jt[jt],le=Nt[Ht.materialIndex];le&&le.visible&&S.push(C,Ct,le,$,ot.z,Ht,H)}}else Nt.visible&&S.push(C,Ct,Nt,$,ot.z,null,H)}}}let Rt=C.children;for(let kt=0,Ct=Rt.length;kt<Ct;kt++)In(Rt[kt],H,$,Y)}function Vn(C,H,$,Y){let{opaque:Z,transmissive:Rt,transparent:kt}=C;M.setupLightsView($),ft===!0&&st.setGlobalState(b.clippingPlanes,$),Y&&vt.viewport(K.copy(Y)),Z.length>0&&dn(Z,H,$),Rt.length>0&&dn(Rt,H,$),kt.length>0&&dn(kt,H,$),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Hn(C,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Ht=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:Ht?On:fn,minFilter:ts,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[Y.id],kt=Y.viewport||K;Rt.setSize(kt.z*b.transmissionResolutionScale,kt.w*b.transmissionResolutionScale);let Ct=b.getRenderTarget(),Nt=b.getActiveCubeFace(),Jt=b.getActiveMipmapLevel();b.setRenderTarget(Rt),b.getClearColor(X),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),Bt&&Ft.render($);let jt=b.toneMapping;b.toneMapping=ti;let pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),ft===!0&&st.setGlobalState(b.clippingPlanes,Y),dn(C,$,Y),Kt.updateMultisampleRenderTarget(Rt),Kt.updateRenderTargetMipmap(Rt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let le=0,Ue=H.length;le<Ue;le++){let Te=H[le],{object:Ee,geometry:Ze,material:Gt,group:cn}=Te;if(Gt.side===Rn&&Ee.layers.test(Y.layers)){let ye=Gt.side;Gt.side=un,Gt.needsUpdate=!0,Fi(Ee,$,Y,Ze,Gt,cn),Gt.side=ye,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Kt.updateMultisampleRenderTarget(Rt),Kt.updateRenderTargetMipmap(Rt))}b.setRenderTarget(Ct,Nt,Jt),b.setClearColor(X,Q),pe!==void 0&&(Y.viewport=pe),b.toneMapping=jt}function dn(C,H,$){let Y=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Rt=C.length;Z<Rt;Z++){let kt=C[Z],{object:Ct,geometry:Nt,group:Jt}=kt,jt=kt.material;jt.allowOverride===!0&&Y!==null&&(jt=Y),Ct.layers.test($.layers)&&Fi(Ct,H,$,Nt,jt,Jt)}}function Fi(C,H,$,Y,Z,Rt){w!==null&&Z.isNodeMaterial&&w.setObject(C,Z),C.onBeforeRender(b,H,$,Y,Z,Rt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(b,H,$,Y,C,Rt),Z.transparent===!0&&Z.side===Rn&&Z.forceSinglePass===!1?(Z.side=un,Z.needsUpdate=!0,b.renderBufferDirect($,H,Y,Z,C,Rt),Z.side=Ii,Z.needsUpdate=!0,b.renderBufferDirect($,H,Y,Z,C,Rt),Z.side=Rn):b.renderBufferDirect($,H,Y,Z,C,Rt),C.onAfterRender(b,H,$,Y,Z,Rt)}function Bi(C){let H=0;for(let $ of C)$.texture!==null&&H++;return H}function oi(C,H,$){H.isScene!==!0&&(H=Et);let Y=Xt.get(C),Z=M.state.lights,Rt=M.state.shadowsArray,kt=Z.state.version,Ct=rt.getParameters(C,Z.state,Rt,H,$,M.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Ct),Jt=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let jt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=N.get(C.envMap||Y.environment,jt),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Jt===void 0&&(C.addEventListener("dispose",k),Jt=new Map,Y.programs=Jt,Y.programVariants=new Map);let pe=Jt.get(Nt);if(pe!==void 0){if(Y.currentProgram===pe&&Y.lightsStateVersion===kt)return zi(C,Ct),pe}else Ct.uniforms=rt.getUniforms(C),w!==null&&C.isNodeMaterial&&w.build(C,$,Ct),C.onBeforeCompile(Ct,b),pe=rt.acquireProgram(Ct,Nt),Jt.set(Nt,pe),Y.uniforms=Ct.uniforms;let Ht=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=st.uniform),zi(C,Ct),Y.needsLights=Hr(C),Y.lightsStateVersion=kt,Y.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.sunLights.value=Z.state.sun,Ht.sunLightShadows.value=Z.state.sunShadow,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ht.sunShadowCascade.value=Z.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Bi(M.state.lightProbeGridArray),Y.currentProgram=pe,Y.uniformsList=null,pe}function nl(C,H,$,Y,Z){let Rt=Xt.get(C),kt=Rt.currentProgram.id+","+Y+","+Z,Ct=Rt.programVariants.get(kt);return Ct===void 0?(Ct=oi(C,H,$),Rt.programVariants.set(kt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=Y,Rt.toneMapping=Z),Ct}function Oi(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Us.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function zi(C,H){let $=Xt.get(C);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Vr(C,H,$,Y,Z){H.isScene!==!0&&(H=Et),Kt.resetTextureUnits();let Rt=H.fog,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Ct=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:me.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Jt=N.get(Y.envMap||kt,Nt),jt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pe=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!$.morphAttributes.position,le=!!$.morphAttributes.normal,Ue=!!$.morphAttributes.color,Te=ti;Y.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Te=b.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ze=Ee!==void 0?Ee.length:0,Gt=Xt.get(Y),cn=M.state.lights;if(ft===!0&&(It===!0||C!==W)){let Ae=C===W&&Y.id===B;st.setState(Y,C,Ae)}let ye=!1,ki=!1;Y.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==cn.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Jt||Y.fog===!0&&Gt.fog!==Rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==pe||Gt.morphTargets!==Ht||Gt.morphNormals!==le||Gt.morphColors!==Ue||Gt.morphTargetsCount!==Ze||Gt.numLightProbeGrids!==Bi(M.state.lightProbeGridArray)?ye=!0:(Gt.outputColorSpace!==Ct||Gt.toneMapping!==Te)&&(ki=!0):(ye=!0,Gt.__version=Y.version);let Je=Gt.currentProgram;(ye===!0||ki===!0)&&(Je=ki===!0?nl(Y,H,Z,Ct,Te):oi(Y,H,Z),w&&Y.isNodeMaterial&&w.onUpdateProgram(Y,Je,Gt));let Wr=!1,_i=!1,Gi=!1,xe=Je.getUniforms(),Xe=Gt.uniforms;if(vt.useProgram(Je.program)&&(Wr=!0,_i=!0,Gi=!0),Y.id!==B&&(B=Y.id,_i=!0),Wr||W!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(O,"projectionMatrix",C.projectionMatrix),xe.setValue(O,"viewMatrix",C.matrixWorldInverse);let ke=xe.map.cameraPosition;ke!==void 0&&ke.setValue(O,pt.setFromMatrixPosition(C.matrixWorld)),fe.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),W!==C&&(W=C,_i=!0,Gi=!0)}if(Gt.needsLights&&(cn.state.sunShadowMap.length>0&&xe.setValue(O,"sunShadowMap",cn.state.sunShadowMap,Kt),cn.state.directionalShadowMap.length>0&&xe.setValue(O,"directionalShadowMap",cn.state.directionalShadowMap,Kt),cn.state.spotShadowMap.length>0&&xe.setValue(O,"spotShadowMap",cn.state.spotShadowMap,Kt),cn.state.pointShadowMap.length>0&&xe.setValue(O,"pointShadowMap",cn.state.pointShadowMap,Kt)),Z.isSkinnedMesh){xe.setOptional(O,Z,"bindMatrix"),xe.setOptional(O,Z,"bindMatrixInverse");let Ae=Z.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),xe.setValue(O,"boneTexture",Ae.boneTexture,Kt))}Z.isBatchedMesh&&(xe.setOptional(O,Z,"batchingTexture"),xe.setValue(O,"batchingTexture",Z._matricesTexture,Kt),xe.setOptional(O,Z,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",Z._indirectTexture,Kt),xe.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",Z._colorsTexture,Kt));let Pn=$.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&G.update(Z,$,Je),(_i||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,xe.setValue(O,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(Xe.envMapIntensity.value=H.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=s_()),_i){if(xe.setValue(O,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&gi(Xe,Gi),Rt&&Y.fog===!0&&St.refreshFogUniforms(Xe,Rt),St.refreshMaterialUniforms(Xe,Y,ct,_t,M.state.transmissionRenderTarget[C.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ae=x,ke=0;for(let Wn of M.state.lightProbeGridArray)Wn.texture!==null&&(Ae.textures[ke]=Wn.texture,Ae.min[ke]=Wn.boundingBox.min,Ae.max[ke]=Wn.boundingBox.max,Ae.resolution[ke]=Wn.resolution,Ae.intensity[ke]=Wn.intensity,ke++);for(let Wn in Ae)Ae[Wn].length=ke;Xe.probesSH.value=Ae.textures,Xe.probesMin.value=Ae.min,Xe.probesMax.value=Ae.max,Xe.probesResolution.value=Ae.resolution,Xe.probesIntensity.value=Ae.intensity}Us.upload(O,Oi(Gt),Xe,Kt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Us.upload(O,Oi(Gt),Xe,Kt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(O,"center",Z.center),xe.setValue(O,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(O,"normalMatrix",Z.normalMatrix),xe.setValue(O,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ae=Y.uniformsGroups;for(let ke=0,Wn=Ae.length;ke<Wn;ke++){let Gc=Ae[ke];Pt.update(Gc,Je),Pt.bind(Gc,Je)}}return Je}function gi(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Hr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,H,$){let Y=Xt.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Xt.get(C.texture).__webglTexture=H,Xt.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let $=Xt.get(C);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,$=0){z=C,F=H,U=$;let Y=null,Z=!1,Rt=!1;if(C){let Ct=Xt.get(C);if(Ct.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(O.FRAMEBUFFER,Ct.__webglFramebuffer),K.copy(C.viewport),J.copy(C.scissor),at=C.scissorTest,vt.viewport(K),vt.scissor(J),vt.setScissorTest(at),B=-1;return}else if(Ct.__webglFramebuffer===void 0)Kt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)Kt.rebindTextures(C,Xt.get(C.texture).__webglTexture,Xt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let jt=C.depthTexture;if(Ct.__boundDepthTexture!==jt){if(jt!==null&&Xt.has(jt)&&(C.width!==jt.image.width||C.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Rt=!0);let Jt=Xt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?Y=Jt[H][$]:Y=Jt[H],Z=!0):C.samples>0&&Kt.useMultisampledRTT(C)===!1?Y=Xt.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[$]:Y=Jt,K.copy(C.viewport),J.copy(C.scissor),at=C.scissorTest}else K.copy(Ut).multiplyScalar(ct).round(),J.copy(Lt).multiplyScalar(ct).round(),at=Ot;if($!==0&&(Y=L),vt.bindFramebuffer(O.FRAMEBUFFER,Y)&&vt.drawBuffers(C,Y),vt.viewport(K),vt.scissor(J),vt.setScissorTest(at),Z){let Ct=Xt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,$)}else if(Rt){let Ct=H;for(let Nt=0;Nt<C.textures.length;Nt++){let Jt=Xt.get(C.textures[Nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Nt,Jt.__webglTexture,$,Ct)}}else if(C!==null&&$!==0){let Ct=Xt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,$)}B=-1};function kc(C){let H=Xt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=fe.textureFormatReadable(C.format),H.__typeReadable=fe.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,$,Y,Z,Rt,kt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Nt=Nt[kt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Jt=vt.getBoundFramebuffer(O.READ_FRAMEBUFFER);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);try{let jt=C.textures[Ct],pe=jt.format,Ht=jt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let le=kc(jt);if(le.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&$>=0&&$<=C.height-Z&&O.readPixels(H,$,Y,Z,gt.convert(pe),gt.convert(Ht),Rt)}finally{vt.bindFramebuffer(O.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(C,H,$,Y,Z,Rt,kt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Xt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Nt=Nt[kt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(H>=0&&H<=C.width-Y&&$>=0&&$<=C.height-Z){let Jt=vt.getBoundFramebuffer(O.READ_FRAMEBUFFER);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);let jt=C.textures[Ct],pe=jt.format,Ht=jt.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let le=kc(jt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.bufferData(O.PIXEL_PACK_BUFFER,Rt.byteLength,O.STREAM_READ),O.readPixels(H,$,Y,Z,gt.convert(pe),gt.convert(Ht),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(O.READ_FRAMEBUFFER,Jt);let Te=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await au(O,Te,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Rt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ue),O.deleteSync(Te),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(C.image.width*Y),Rt=Math.floor(C.image.height*Y),kt=H!==null?H.x:0,Ct=H!==null?H.y:0;Kt.setTexture2D(C,0),vt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,kt,Ct,Z,Rt),vt.unbindTexture()},this.copyTextureToTexture=function(C,H,$=null,Y=null,Z=0,Rt=0){let kt,Ct,Nt,Jt,jt,pe,Ht,le,Ue,Te=C.isCompressedTexture?C.mipmaps[Rt]:C.image;if($!==null)kt=$.max.x-$.min.x,Ct=$.max.y-$.min.y,Nt=$.isBox3?$.max.z-$.min.z:1,Jt=$.min.x,jt=$.min.y,pe=$.isBox3?$.min.z:0;else{let xe=Math.pow(2,-Z);kt=Math.floor(C.width*xe),Ct=Math.floor(C.height*xe),C.isDataArrayTexture?Nt=Te.depth:C.isData3DTexture?Nt=Math.floor(Te.depth*xe):Nt=1,Jt=0,jt=0,pe=0}Y!==null?(Ht=Y.x,le=Y.y,Ue=Y.z):(Ht=0,le=0,Ue=0);let Ee=gt.convert(H.format),Ze=gt.convert(H.type),Gt;H.isData3DTexture?(Kt.setTexture3D(H,0),Gt=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Kt.setTexture2DArray(H,0),Gt=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(H,0),Gt=O.TEXTURE_2D),vt.activeTexture(O.TEXTURE0),vt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),vt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),vt.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let cn=vt.getParameter(O.UNPACK_ROW_LENGTH),ye=vt.getParameter(O.UNPACK_IMAGE_HEIGHT),ki=vt.getParameter(O.UNPACK_SKIP_PIXELS),Je=vt.getParameter(O.UNPACK_SKIP_ROWS),Wr=vt.getParameter(O.UNPACK_SKIP_IMAGES);vt.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,Jt),vt.pixelStorei(O.UNPACK_SKIP_ROWS,jt),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,pe);let _i=C.isDataArrayTexture||C.isData3DTexture,Gi=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let xe=Xt.get(C),Xe=Xt.get(H),Pn=Xt.get(xe.__renderTarget),Ae=Xt.get(Xe.__renderTarget);vt.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ke=0;ke<Nt;ke++)_i&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(C).__webglTexture,Z,pe+ke),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(H).__webglTexture,Rt,Ue+ke)),O.blitFramebuffer(Jt,jt,Jt+kt,jt+Ct,Ht,le,Ht+kt,le+Ct,O.DEPTH_BUFFER_BIT,O.NEAREST);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Xt.has(C)){let xe=Xt.get(C),Xe=Xt.get(H);vt.bindFramebuffer(O.READ_FRAMEBUFFER,I),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,D);for(let Pn=0;Pn<Nt;Pn++)_i?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,Z,pe+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Z),Gi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xe.__webglTexture,Rt,Ue+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Xe.__webglTexture,Rt),Z!==0?O.blitFramebuffer(Jt,jt,Jt+kt,jt+Ct,Ht,le,Ht+kt,le+Ct,O.COLOR_BUFFER_BIT,O.NEAREST):Gi?O.copyTexSubImage3D(Gt,Rt,Ht,le,Ue+Pn,Jt,jt,kt,Ct):O.copyTexSubImage2D(Gt,Rt,Ht,le,Jt,jt,kt,Ct);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gi?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Gt,Rt,Ht,le,Ue,kt,Ct,Nt,Ee,Ze,Te.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,Rt,Ht,le,Ue,Te.width,Te.height,Nt,Ee,Te.data):O.texSubImage3D(Gt,Rt,Ht,le,Ue,kt,Ct,Nt,Ee,Ze,Te):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Rt,Ht,le,kt,Ct,Ee,Ze,Te.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Rt,Ht,le,Te.width,Te.height,Ee,Te.data):O.texSubImage2D(O.TEXTURE_2D,Rt,Ht,le,kt,Ct,Ee,Ze,Te);vt.pixelStorei(O.UNPACK_ROW_LENGTH,cn),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,ki),vt.pixelStorei(O.UNPACK_SKIP_ROWS,Je),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,Wr),Rt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&O.generateMipmap(Gt),vt.unbindTexture()},this.initRenderTarget=function(C){Xt.get(C).__webglFramebuffer===void 0&&Kt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Kt.setTextureCube(C,0):C.isData3DTexture?Kt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Kt.setTexture2DArray(C,0):Kt.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){F=0,U=0,z=null,vt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Qo=class extends Oe{constructor(t,e,n,s=128){if(e<=0||n<=0||s<=0)throw new Error("THREE.GroundedSkybox: height, radius, and resolution must be positive.");let r=new rn(n,2*s,s);r.scale(1,1,-1);let a=r.getAttribute("position"),o=new V;for(let l=0;l<a.count;++l)if(o.fromBufferAttribute(a,l),o.y<0){let c=-e*3/2,f=o.y<c?-e/o.y:1-o.y*o.y/(3*c*c);o.multiplyScalar(f),o.toArray(a.array,3*l)}a.needsUpdate=!0,super(r,new ws({map:t,depthWrite:!1}))}};var Di={version:1,units:"m",frames:{W:{o:[0,0],deg:0},B:{o:[-1.15,9.45],deg:-20.5}},levels:{ground:0,slab:3,floor1:3.3,ceil1:6.3,roof:6.65,parapet:7.26,tower:9},notes:"Room sizes from the written plan. Door, window, parapet and roof-room sizes are estimates from photos.",walls:[{id:"e-kb-front",a:[0,0],b:[2.17,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kitchen",a:[2.17,0],b:[6.425,0],t:.2,z0:3,z1:6.3,m:["render","kitchen"],ops:[{k:"win",s0:1.36,s1:3.03,z0:4.39,z1:5.51}]},{id:"e-step",a:[6.425,0],b:[6.425,1.43],t:.2,z0:3,z1:6.3,m:["render","kitchen"]},{id:"e-salon",a:[6.425,1.43],b:[12.44,1.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:2.275,s1:3.975,z0:4.43,z1:5.53}]},{id:"e-sb-front",a:[12.44,1.43],b:[15.226,1.43],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-side",a:[15.226,1.43],b:[15.226,11.45],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-sb-p1",a:[15.226,2.15],b:[15.226,2.75],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p2",a:[15.226,6.33],b:[15.226,6.93],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-sb-p3",a:[15.226,9.65],b:[15.226,10.25],t:.2,z0:3.92,z1:6.3,m:["render","render"]},{id:"e-w1a",a:[15.226,11.45],b:[13.25,11.45],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-w1b",a:[13.25,11.45],b:[12.2,11.45],t:.2,z0:3,z1:6.3,m:["paint","render"]},{id:"e-parents",f:"B",a:[12.79,6.92],b:[12.79,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.48,s1:2.88,z0:4.35,z1:5.45}]},{id:"e-parents-back",f:"B",a:[12.79,11.43],b:[8.43,11.43],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.39,s1:2.99,z0:3.3,z1:5.6}]},{id:"e-fbath",f:"B",a:[8.43,11.43],b:[5.93,11.43],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:1.08,s1:1.68,z0:4.75,z1:5.3,leafs:1},{k:"win",s0:1.13,s1:1.63,z0:5.72,z1:6.08,leafs:1}]},{id:"e-son-back",f:"B",a:[5.93,11.43],b:[1.63,11.43],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"bdoor",s0:1.53,s1:3.13,z0:3.3,z1:5.6}]},{id:"e-son",f:"B",a:[1.63,11.43],b:[1.63,6.47],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:2.03,s1:3.43,z0:4.35,z1:5.45}]},{id:"e-daughter",f:"B",a:[1.63,6.47],b:[1.63,2.78],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"win",s0:1.22,s1:2.62,z0:4.35,z1:5.45}]},{id:"t-far",f:"B",a:[6.07,2.78],b:[1.63,2.78],t:.1,z0:0,z1:6.3,m:["wallpaper","stairwall"]},{id:"t-far2",f:"B",a:[6.07,2.68],b:[1.05,2.68],t:.1,z0:0,z1:6.3,m:["stairwall","stairwall"]},{id:"t-far3",f:"B",a:[1.63,2.78],b:[1.05,2.78],t:.1,z0:0,z1:6.3,m:["render","render"]},{id:"t-far4",f:"B",a:[1.05,2.78],b:[0,2.78],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"],ops:[{k:"win",s0:.55,s1:1.05,z0:3.1,z1:4.6,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:3.1,z1:4.6,leafs:1,plain:1}]},{id:"t-near1",f:"B",a:[0,0],b:[1.05,0],t:.2,z0:1.35,z1:6.3,m:["render","stairwall"]},{id:"t-near2",f:"B",a:[1.05,0],b:[3.363,0],t:.2,z0:0,z1:6.3,m:["render","stairwall"]},{id:"t-near3g",f:"B",a:[3.363,0],b:[4.53,0],t:.2,z0:0,z1:3,m:["render","stairwall"]},{id:"t-near3",f:"B",a:[3.363,0],b:[6.07,0],t:.2,z0:3,z1:6.3,m:["bath","stairwall"]},{id:"e-recess",a:[2,8.27],b:[2,6.75],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.5,s1:.9,z0:4.9,z1:5.45,leafs:1}]},{id:"e-pantry-end",a:[2,6.75],b:[0,6.75],t:.2,z0:3,z1:6.3,m:["render","marble"]},{id:"e-pantry",a:[0,6.75],b:[0,4.01],t:.2,z0:3,z1:6.3,m:["render","marble"],ops:[{k:"win",s0:.84,s1:1.87,z0:4.59,z1:5.58}]},{id:"e-kb-low2",a:[0,4.01],b:[0,2.06],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"e-kb-pillar",a:[0,2.06],b:[0,1.22],t:.2,z0:3,z1:6.3,m:["render","render"]},{id:"e-kb-low1",a:[0,1.22],b:[0,0],t:.2,z0:3,z1:3.92,m:["render","render"]},{id:"i-balc-pantry",a:[.2,4.01],b:[2.17,4.01],t:.15,z0:3.3,z1:6.3,m:["render","marble"]},{id:"i-k-balc",a:[2.32,.2],b:[2.32,4.08],t:.15,z0:3.3,z1:6.3,m:["kitchen","render"],ops:[{k:"gdoor",s0:2.7,s1:3.55,z0:3.3,z1:5.45,hinge:1}]},{id:"i-k-pantry",a:[2.32,4.08],b:[2.32,5.93],t:.15,z0:3.3,z1:6.3,m:["kitchen","marble"],ops:[{k:"fold",s0:.7,s1:1.47,z0:3.3,z1:5.4}]},{id:"i-pantry-gb",a:[2.32,5.93],b:[2.32,6.75],t:.12,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-k-gb",a:[2.32,5.93],b:[5,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","bath"]},{id:"i-k-hall",a:[5,5.93],b:[6.36,5.93],t:.13,z0:3.3,z1:6.3,m:["kitchen","paint"],ops:[{k:"glazed",s0:.3,s1:1.15,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-k-salon",a:[6.22,5.93],b:[6.22,1.43],t:.2,z0:3.3,z1:6.3,m:["kitchen","paint"]},{id:"i-salon-hall",a:[6.36,5.78],b:[7.9,5.78],t:.28,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.36,s1:1.21,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-salon-winter",a:[7.9,5.78],b:[12.2,5.78],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"iwin",s0:1.6,s1:3.2,z0:4.2,z1:5.449999999999999}]},{id:"i-winter-hall",a:[7.9,5.91],b:[7.9,9.83],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.5,s1:2.4,z0:3.3,z1:5.4,hinge:1,swing:-1}]},{id:"i-winter-back0",a:[7.77,9.83],b:[8.05,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-winter-back",a:[8.05,9.83],b:[12.2,9.83],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-salon-balc",a:[12.4,1.63],b:[12.4,5.84],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.5,s1:3.1,z0:3.3,z1:5.6}]},{id:"i-winter-balc",a:[12.4,5.84],b:[12.4,9.88],t:.2,z0:3,z1:6.3,m:["render","paint"],ops:[{k:"bdoor",s0:1.25,s1:2.85,z0:3.3,z1:5.6}]},{id:"i-pbath-balc",a:[12.4,9.88],b:[12.4,11.25],t:.2,z0:3,z1:6.3,m:["render","bath"],ops:[{k:"win",s0:.45,s1:.95,z0:4.9,z1:5.5,leafs:1}]},{id:"i-gb-hall",a:[5.05,6.03],b:[4.64,7.29],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.32,s1:1.04,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-entry",f:"B",a:[6.2,0],b:[6.2,2.74],t:.13,z0:3.3,z1:6.3,m:["paint","stairwall"],ops:[{k:"iron",s0:.32,s1:1.57,z0:3.3,z1:5.52,hinge:1,swing:-1}]},{id:"i-entry2",f:"B",a:[6.2,2.74],b:[6.2,3.36],t:.13,z0:3.3,z1:6.3,m:["paint","paint"]},{id:"i-corr-door",f:"B",a:[6.2,3.3],b:[8.3,3.3],t:.12,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.5,s1:1.4,z0:3.3,z1:5.4,hinge:0,swing:1}]},{id:"i-daughter-corr",f:"B",a:[6.2,3.36],b:[6.2,6.42],t:.13,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:1.9,s1:2.75,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-daughter-son",f:"B",a:[1.83,6.42],b:[6.2,6.42],t:.1,z0:3.3,z1:6.3,m:["paint","marble"]},{id:"i-son-corr",f:"B",a:[5.93,6.52],b:[5.93,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","marble"],ops:[{k:"panel",s0:.25,s1:1.1,z0:3.3,z1:5.4,hinge:1,swing:1}]},{id:"i-son-bath",f:"B",a:[5.93,7.95],b:[5.93,11.23],t:.1,z0:3.3,z1:6.3,m:["bath","marble"]},{id:"i-corr-bath",f:"B",a:[5.93,7.95],b:[8.53,7.95],t:.1,z0:3.3,z1:6.3,m:["paint","bath"],ops:[{k:"panel",s0:.45,s1:1.2,z0:3.3,z1:5.35,hinge:0,swing:1}]},{id:"i-pbath-corr",f:"B",a:[8.53,3.6],b:[8.53,6.34],t:.1,z0:3.3,z1:6.3,m:["bath","paint"]},{id:"i-parents-corr",f:"B",a:[8.53,6.34],b:[8.53,8],t:.1,z0:3.3,z1:6.3,m:["paint","paint"],ops:[{k:"glazed",s0:.28,s1:1.13,z0:3.3,z1:5.4,hinge:0,swing:-1}]},{id:"i-parents-bath",f:"B",a:[8.53,8],b:[8.53,11.23],t:.1,z0:3.3,z1:6.3,m:["paint","bath"]},{id:"i-pbath-parents",f:"B",a:[8.53,6.28],b:[11.75,6.28],t:.12,z0:3.3,z1:6.3,m:["bath","paint"],ops:[{k:"panel",s0:.22,s1:.92,z0:3.3,z1:5.3,hinge:0,swing:-1}]},{id:"sb1",f:"B",a:[5.93,11.43],b:[5.93,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb2",f:"B",a:[5.93,13.13],b:[1.63,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb3",f:"B",a:[1.63,13.13],b:[1.63,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"sb4",f:"B",a:[1.95,13.13],b:[1.63,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"pb1",f:"B",a:[12.79,11.43],b:[12.79,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb2",f:"B",a:[12.79,13.13],b:[8.35,13.13],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb3",f:"B",a:[8.35,13.13],b:[8.35,11.43],t:.15,z0:3,z1:3.92,m:["render","render"]},{id:"pb4",f:"B",a:[12.79,13.13],b:[12.47,13.13],t:.3,z0:3.92,z1:6.3,m:["render","render"]},{id:"g-work-side",f:"B",a:[1.63,11.43],b:[1.63,2.78],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-back",f:"B",a:[6.2,11.43],b:[1.63,11.43],t:.15,z0:0,z1:3,m:["block","plaster"]},{id:"g-work-front",f:"B",a:[6.2,2.88],b:[6.2,11.43],t:.15,z0:0,z1:3,m:["block","plaster"],ops:[{k:"black",s0:1.9,s1:2.8,z0:0,z1:2.1,hinge:0,swing:1}]},{id:"g-low",f:"B",a:[12.79,11.43],b:[6.2,11.43],t:.15,z0:0,z1:1.3,m:["block","block"]},{id:"g-ent",f:"B",a:[1.1,.2],b:[1.1,2.58],t:.22,z0:0,z1:.55,m:["stone","stone"]},{id:"r-far",f:"B",a:[6.2,2.78],b:[0,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof"},{id:"r-front",f:"B",a:[0,2.78],b:[0,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:.55,s1:1.05,z0:6.45,z1:7.9,leafs:1,plain:1},{k:"win",s0:1.73,s1:2.23,z0:6.45,z1:7.9,leafs:1,plain:1}]},{id:"r-near",f:"B",a:[0,0],b:[6.2,0],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"black",s0:4.85,s1:5.7,z0:6.65,z1:8.6,hinge:0,swing:-1}]},{id:"r-back",f:"B",a:[6.2,0],b:[6.2,2.78],t:.2,z0:6.3,z1:8.5,m:["render","stairwall"],g:"roof",ops:[{k:"win",s0:1.7,s1:2.2,z0:7.5,z1:8.05,leafs:1,plain:1}]}],rooms:[{id:"kitchen",name:"\u0627\u0644\u0645\u0637\u0628\u062E",size:"5.73 \xD7 3.90",at:[4.3,3],floor:"woodtile",poly:[[2.25,.1],[6.32,.1],[6.32,5.99],[2.25,5.99]]},{id:"pantry",name:"\u0627\u0644\u0645\u0648\u0646\u0629",size:"2.34 \xD7 1.97",at:[1.2,5.4],floor:"woodtile",poly:[[.1,4.08],[2.25,4.08],[2.25,6.65],[.1,6.65]]},{id:"kbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0645\u0637\u0628\u062E",size:"3.81 \xD7 1.97",at:[1.1,2.2],floor:"balcony",out:1,poly:[[.1,.1],[2.25,.1],[2.25,4.08],[.1,4.08]]},{id:"salon",name:"\u0627\u0644\u0635\u0627\u0644\u0648\u0646",size:"5.78 \xD7 4.15",at:[9,3.6],floor:"tile",poly:[[6.32,1.5],[12.3,1.5],[12.3,5.85],[6.32,5.85]]},{id:"winter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",size:"4.30 \xD7 3.92",at:[9.2,8.6],floor:"tile",poly:[[7.84,5.85],[12.3,5.85],[12.3,9.88],[7.84,9.88]]},{id:"sbalc",name:"\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",size:"9.87 \xD7 2.80",at:[13.7,6.5],floor:"balcony",out:1,poly:[[12.3,1.5],[15.1,1.5],[15.1,11.35],[12.3,11.35]]},{id:"gbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[3.3,6.9],floor:"bathfloor",poly:[[2.1,5.99],[5,5.99],[5,6.05],[6.13,.1,"B"],[3.4,.1,"B"],[2.1,8.3]]},{id:"hall",name:"\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",size:"2.76 \xD7 3.42",at:[6.4,7.8],floor:"tile",poly:[[5,6.05],[5,5.99],[6.32,5.99],[6.32,5.85],[7.84,5.85],[7.84,9.72],[6.13,3.36,"B"],[6.13,.1,"B"]]},{id:"corr",name:"\u0643\u0648\u0631\u064A\u062F\u0648\u0631 \u063A\u0631\u0641 \u0627\u0644\u0646\u0648\u0645",size:"2.24 \u0639\u0631\u0636",at:[7.2,5.2,"B"],floor:"tile",poly:[[6.13,3.36,"B"],[8.35,3.36,"B"],[8.48,3.55,"B"],[8.48,8,"B"],[5.88,8,"B"],[5.88,6.47,"B"],[6.13,6.47,"B"]]},{id:"daughter",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",size:"4.24 \xD7 3.64",at:[4.6,4.9,"B"],floor:"tile",poly:[[1.73,2.73,"B"],[6.13,2.73,"B"],[6.13,6.47,"B"],[1.73,6.47,"B"]]},{id:"son",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.70 \xD7 4.00",at:[3.9,8.8,"B"],floor:"tile",poly:[[1.73,6.47,"B"],[5.88,6.47,"B"],[5.88,11.33,"B"],[1.73,11.33,"B"]]},{id:"fbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",size:"3.23 \xD7 2.50",at:[6.8,9,"B"],floor:"bathfloor",ceil:5.55,poly:[[5.88,8,"B"],[8.48,8,"B"],[8.48,11.33,"B"],[5.88,11.33,"B"]]},{id:"parents",name:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.82 \xD7 4.06",at:[9.9,7.3,"B"],floor:"tile",poly:[[8.48,6.34,"B"],[11.7,6.34,"B"],[13.2,11.38],[12.69,6.92,"B"],[12.69,11.33,"B"],[8.48,11.33,"B"]]},{id:"pbath",name:"\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",size:"\u062A\u0642\u062F\u064A\u0631\u064A",at:[9.9,5.2,"B"],floor:"bathfloor",poly:[[8,9.88],[12.3,9.88],[12.3,11.35],[11.75,6.34,"B"],[8.48,6.34,"B"],[8.48,3.63,"B"]]},{id:"sonbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0635\u0628\u064A",size:"4.10 \xD7 1.55",at:[3.5,12.2,"B"],floor:"balcony",out:1,poly:[[1.7,11.33,"B"],[5.85,11.33,"B"],[5.85,13.05,"B"],[1.7,13.05,"B"]]},{id:"parbalc",name:"\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0623\u0647\u0644",size:"4.15 \xD7 1.55",at:[10.6,12.2,"B"],floor:"balcony",out:1,poly:[[8.43,11.33,"B"],[12.7,11.33,"B"],[12.7,13.05,"B"],[8.43,13.05,"B"]]}],outline:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"],[6.1,2.78,"B"],[6.1,0,"B"],[3.363,0,"B"],[2,6.75],[0,6.75]],roofRail:[[0,0],[6.425,0],[6.425,1.43],[15.226,1.43],[15.226,11.45],[12.79,6.92,"B"],[12.79,13.13,"B"],[8.35,13.13,"B"],[8.35,11.43,"B"],[5.93,11.43,"B"],[5.93,13.13,"B"],[1.63,13.13,"B"],[1.63,2.78,"B"]],roofRail2:[[3.363,0,"B"],[2,6.75],[0,6.75],[0,0]],stairs:{f:"B",x0:1.53,x1:4.53,far:.2,near:6.07,risers:11,low:[.2,1.33],high:[1.45,2.58]},columns:[["C1",.1,1.59,1],["C2",.1,5.99,1],["C3",2.225,1.59,1],["C4",2.225,5.99,1],["C5",6.325,1.59,1],["C6",6.325,5.99,1],["C7",7.926,1.59,0],["C8",7.926,5.9,1],["C9",7.926,9.1,1],["C10",12.23,2.45,1],["C11",12.23,6.2,1],["C12",12.23,9.5,1],["C13",15.126,2.45,1],["C14",15.126,6.235,1],["C15",15.126,9.548,1],["C16",1.73,3.2,1,"B"],["C17",6.1,3.3,1,"B"],["C18",1.73,6.5,1,"B"],["C19",6.1,6.9,1,"B"],["C20",1.73,11,1,"B"],["C21",6.1,11,1,"B"],["C22",4,6.5,1,"B"],["C23",8.5,7.6,1,"B"],["C24",8.5,11,1,"B"],["C25",12.69,7.5,1,"B"],["C26",12.69,11,1,"B"]],wallW1:{a:[15.226,11.45],b:[12,11.45],t:.2}};var Lc=Math.PI/180;function pn(i){let t=Di.frames[i||"W"],e=t.deg*Lc,n=Math.cos(e),s=Math.sin(e);return{c:n,s,p:(r,a)=>[t.o[0]+n*r-s*a,t.o[1]+s*r+n*a],a:e}}var si=i=>pn(i[2]).p(i[0],i[1]),ue=(i,t,e)=>new V(i,e,-t),Pc=class{constructor(){this.list=[]}chart(t,e,n,s){let r={mat:t,g:e,w:Math.max(n,.02),h:Math.max(s,.02),q:[]};return this.list.push(r),r}quad(t,e,n,s,r,a,o,l){let c=n.distanceTo(s),f=n.distanceTo(a),g=this.chart(t,e,c,f);return this.add(g,[n,s,r,a],[[0,0],[c,0],[c,f],[0,f]],o),g}add(t,e,n,s){t.q.push({v:e,st:n,uv:s||n,i:[0,1,2,0,2,3]})}poly(t,e,n,s,r,a=0){let o=n.map(h=>new Mt(h[0],h[1]));Zn.area(o)<0&&o.reverse();let l=o.map(h=>h.x),c=o.map(h=>h.y),f=Math.min(...l),g=Math.min(...c),p=this.chart(t,e,Math.max(...l)-f,Math.max(...c)-g),m=Zn.triangulateShape(o,[]),y=[];for(let h of m)r?y.push(h[0],h[1],h[2]):y.push(h[0],h[2],h[1]);let T=Math.cos(-a),v=Math.sin(-a);return p.q.push({v:o.map(h=>ue(h.x,h.y,s)),st:o.map(h=>[h.x-f,h.y-g]),uv:o.map(h=>[T*h.x-v*h.y,v*h.x+T*h.y]),i:y}),p}pack(t,e){let n=[...this.list].sort((o,l)=>l.h*(l.ps||1)-o.h*(o.ps||1)),s=2,r=2,a=0;for(let o of n){let l=t*(o.ps||1);o.pw=Math.ceil(o.w*l)+1,o.ph=Math.ceil(o.h*l)+1,s+o.pw+3>e&&(s=2,r+=a+3,a=0),o.x=s,o.y=r,s+=o.pw+3,a=Math.max(a,o.ph)}if(this.used=r+a,this.size=e,this.px=t,this.used>e)throw new Error("atlas overflow "+this.used)}geometries(){let t={};for(let n of this.list){let s=n.mat+"|"+n.g,r=t[s]||(t[s]={pos:[],nor:[],uv:[],uv1:[],idx:[]});for(let a of n.q){let o=r.pos.length/3,l=new V().subVectors(a.v[a.i[1]],a.v[a.i[0]]).cross(new V().subVectors(a.v[a.i[2]],a.v[a.i[0]])).normalize();a.v.forEach((c,f)=>{r.pos.push(c.x,c.y,c.z),r.nor.push(l.x,l.y,l.z),r.uv.push(a.uv[f][0],a.uv[f][1]),r.uv1.push((n.x+.5+a.st[f][0]/n.w*(n.pw-1))/this.size,(n.y+.5+a.st[f][1]/n.h*(n.ph-1))/this.size)});for(let c of a.i)r.idx.push(o+c)}}let e={};for(let n in t){let s=t[n],r=new en;r.setAttribute("position",new Me(s.pos,3)),r.setAttribute("normal",new Me(s.nor,3)),r.setAttribute("uv",new Me(s.uv,2)),r.setAttribute("uv1",new Me(s.uv1,2)),r.setIndex(s.idx),e[n]=r}return e}},Zu={kitchen:3.3,bath:3.3,marble:3.3,wallpaper:3.3,paint:3.3,stairwall:0};function Ju(i=Di){let t=new Pc,e=[],n=[],s=[],r=[],a=[],o=(b,A,w,L={})=>(e.push({geo:b,mat:A,g:w,...L}),b),l=i.walls.map(b=>{let A=pn(b.f),w=A.p(...b.a),L=A.p(...b.b),I=Math.hypot(L[0]-w[0],L[1]-w[1]);return{o:b,a:w,L:I,dx:(L[0]-w[0])/I,dy:(L[1]-w[1])/I}});function c(b,A,w,L,I,D,F,U){for(let z of[-.02,.02]){let B=A[0]+w*(D+z)-L*I/2,W=A[1]+L*(D+z)+w*I/2;for(let K of l){if(K.o===b||K.o.z0>F+.31||K.o.z1<U-.01)continue;let J=B-K.a[0],at=W-K.a[1],X=J*K.dx+at*K.dy,Q=-J*K.dy+at*K.dx;if(X>=-.001&&X<=K.L+.001&&Q>=-.001&&Q<=K.o.t+.001)return!0}}return!1}function f(b){let A=pn(b.f),w=A.p(...b.a),L=A.p(...b.b),I=Math.hypot(L[0]-w[0],L[1]-w[1]),D=(L[0]-w[0])/I,F=(L[1]-w[1])/I,U=b.g||(b.z1<=3?"ground":"first"),z=b.t,B=(pt,ot,Et)=>ue(w[0]+D*pt-F*ot,w[1]+F*pt+D*ot,Et),W={A:w,dx:D,dy:F,t:z,L:I,z0:b.z0,g:U,X:B,ang:Math.atan2(F,D)},K=b.ops||[],J=b.z0,at=b.z1,X=[...new Set([0,I,...K.flatMap(pt=>[pt.s0,pt.s1])])].sort((pt,ot)=>pt-ot),Q=[...new Set([J,at,...K.flatMap(pt=>[pt.z0,pt.z1])])].filter(pt=>pt>=J&&pt<=at).sort((pt,ot)=>pt-ot),lt=(pt,ot)=>K.some(Et=>Et.s0<pt&&pt<Et.s1&&Et.z0<ot&&ot<Et.z1),_t=w[0]*D+w[1]*F,ct=b.m,zt=t.chart(ct[0],U,I,at-J),_e=t.chart(ct[1],U,I,at-J),Ut=Zu[ct[0]]??0,Lt=Zu[ct[1]]??0;for(let pt=0;pt<X.length-1;pt++){let ot=X[pt],Et=X[pt+1],Bt=null,Wt=(O,te)=>{t.add(zt,[B(ot,0,O),B(Et,0,O),B(Et,0,te),B(ot,0,te)],[[ot,O-J],[Et,O-J],[Et,te-J],[ot,te-J]],[[_t+ot,O-Ut],[_t+Et,O-Ut],[_t+Et,te-Ut],[_t+ot,te-Ut]]),t.add(_e,[B(Et,z,O),B(ot,z,O),B(ot,z,te),B(Et,z,te)],[[I-Et,O-J],[I-ot,O-J],[I-ot,te-J],[I-Et,te-J]],[[-_t-Et,O-Lt],[-_t-ot,O-Lt],[-_t-ot,te-Lt],[-_t-Et,te-Lt]])};for(let O=0;O<Q.length-1;O++)lt((ot+Et)/2,(Q[O]+Q[O+1])/2)?(Bt&&Wt(...Bt),Bt=null):Bt=Bt?[Bt[0],Q[O+1]]:[Q[O],Q[O+1]];Bt&&Wt(...Bt)}let Ot=ct[0]==="band"?"band":ct[0]==="render"?"render":"paint",j=(pt,ot,Et,Bt,Wt=Ot)=>t.quad(Wt,U,pt,ot,Et,Bt),mt=.004;!b.noEnds&&!c(b,w,D,F,z,0,J,at)&&j(B(mt,z,J),B(mt,0,J),B(mt,0,at),B(mt,z,at),ct[1]==="block"?"block":Ot),!b.noEnds&&!c(b,w,D,F,z,I,J,at)&&j(B(I-mt,0,J),B(I-mt,z,J),B(I-mt,z,at),B(I-mt,0,at),ct[0]==="block"?"block":Ot),j(B(0,0,at),B(I,0,at),B(I,z,at),B(0,z,at),at<4?ct[0]:"cut"),J>0&&J!==3.3&&J!==6.3&&j(B(0,z,J),B(I,z,J),B(I,0,J),B(0,0,J));for(let pt of K){let{s0:ot,s1:Et,z0:Bt,z1:Wt}=pt;j(B(ot,0,Bt),B(ot,z,Bt),B(ot,z,Wt),B(ot,0,Wt)),j(B(Et,z,Bt),B(Et,0,Bt),B(Et,0,Wt),B(Et,z,Wt)),j(B(ot,z,Wt),B(Et,z,Wt),B(Et,0,Wt),B(ot,0,Wt)),Bt>J+.01&&j(B(ot,0,Bt),B(Et,0,Bt),B(Et,z,Bt),B(ot,z,Bt))}if(J>=2.9&&at===6.3&&!b.noEnds){for(let[pt,ot]of ct.entries())if(["paint","marble","wallpaper"].includes(ot)){let Et=K.filter(O=>O.z0<=3.3+.01&&O.k!=="win"&&O.k!=="iwin").sort((O,te)=>O.s0-te.s0),Bt=.01,Wt=(O,te)=>{te-O>.06&&g(W,O,te,pt?z:-.012,pt?z+.012:0,3.3,3.3+.08,"skirt")};for(let O of Et)Wt(Bt,O.s0-.08),Bt=O.s1+.08;Wt(Bt,I-.01);for(let O of Et)if(O.k!=="bdoor"&&ot==="paint"){let te=O.hinge?O.s0-.2:O.s1+.2;te>.1&&te<I-.1&&g(W,te-.06,te+.06,pt?z:-.01,pt?z+.01:0,3.3+1.15,3.3+1.23,"white",.004)}}}let ft=(pt,ot,Et,Bt,Wt={})=>{let O=z/2;s.push({a:[w[0]+D*pt-F*O,w[1]+F*pt+D*O],b:[w[0]+D*ot-F*O,w[1]+F*ot+D*O],r:O,z0:Et,z1:Bt,...Wt})},It=0;for(let pt of[...K].sort((ot,Et)=>ot.s0-Et.s0))pt.s0>It&&ft(It,pt.s0,J,at),It=Math.max(It,pt.s1),pt.k==="win"||pt.k==="iwin"?ft(pt.s0,pt.s1,J,at):(pt.z0>J+.01&&ft(pt.s0,pt.s1,J,pt.z0),pt.z1<at&&ft(pt.s0,pt.s1,pt.z1,at));It<I&&ft(It,I,J,at);let xt={A:w,dx:D,dy:F,t:z,L:I,z0:J,g:U,X:B,ang:Math.atan2(F,D)};for(let pt of K)p(b,pt,xt,ft)}function g(b,A,w,L,I,D,F,U,z=0){let B=z?Gn(w-A,F-D,I-L,z):new nn(w-A,F-D,I-L);B.rotateY(b.ang);let W=b.X((A+w)/2,(L+I)/2,(D+F)/2);return B.translate(W.x,W.y,W.z),o(B,U,b.g)}function p(b,A,w,L){let{s0:I,s1:D,z0:F,z1:U}=A,z=w.t;if(A.k==="win"||A.k==="bdoor"){let J=A.k==="bdoor";g(w,I-.09,D+.09,-.03,.04,U,U+.09,"trim"),g(w,I-.09,I,-.03,.04,F,U,"trim"),g(w,D,D+.09,-.03,.04,F,U,"trim"),J||g(w,I-.09-.03,D+.09+.03,-.07,.06,F-.06,F,"trim"),g(w,I,D,.1-.02,.1+.05,U-.05,U,"alu"),g(w,I,D,.1-.02,.1+.05,F,F+(J?.03:.05),"alu"),g(w,I,I+.05,.1-.02,.1+.05,F,U,"alu"),g(w,D-.05,D,.1-.02,.1+.05,F,U,"alu");let at=A.leafs||2;if(J){let X=(D-I-.1)/2;for(let Q of[0,1])n.push({kind:"bal",hinge:w.X(Q?D-.05:I+.05,.1+.015,F+.03),ang:w.ang+(Q?Math.PI:0),w:X,h:U-F-.09,dir:Q?1:-1,g:w.g,pair:b.id+I,name:b.id});s.push({...m(w,I,D,F,U),door:b.id+I})}else{for(let X=1;X<at;X++){let Q=I+(D-I)*X/at;g(w,Q-.03,Q+.03,.1-.01,.1+.045,F,U,"alu")}o(y(w,I,D,.1+.02,F,U),"glass",w.g)}!A.plain&&!J&&v(w,I,D,F+(J?.03:0),U-(J?.05:0),J),z>.15&&!J&&g(w,I-.02,D+.02,z-.01,z+.05,F-.03,F,"marbleS")}else if(A.k==="iwin"){g(w,I-.02,D+.02,-.03,z+.03,U-.06,U+.02,"blackwood"),g(w,I-.02,D+.02,-.03,z+.03,F-.02,F+.06,"blackwood");for(let W of[I-.02,(I+D)/2-.03,D-.04])g(w,W,W+.06,-.03,z+.03,F,U,"blackwood");o(y(w,I,D,z/2,F,U),"frost",w.g)}else{let B=A.k==="iron",W=A.k==="black",K=B?"iron":W?"blackmetal":A.k==="gdoor"?"alu":"wood",J=W||A.k==="gdoor"?.05:.075;for(let[_t,ct]of[[-.02,0],[z,z+.02]])g(w,I-J,I+.02,_t,ct,F,U+J,K),g(w,D-.02,D+J,_t,ct,F,U+J,K),g(w,I+.02,D-.02,_t,ct,U-.02,U+J,K);g(w,I,I+.03,0,z,F,U,K),g(w,D-.03,D,0,z,F,U,K),g(w,I+.03,D-.03,0,z,U-.03,U,K);let at=A.swing||1,X=at>0?z-.02:.02,Q=A.hinge,lt=Q?D-.035:I+.035;if(B){let ct=D-I-.07-.86;n.push({kind:"iron",hinge:w.X(lt,X,F),ang:w.ang+(Q?Math.PI:0),w:.86,h:U-F-.035,dir:(Q?-1:1)*at,g:w.g,pair:b.id+I,name:b.id}),n.push({kind:"iron2",hinge:w.X(Q?I+.035:D-.035,X,F),ang:w.ang+(Q?0:Math.PI),w:ct,h:U-F-.035,dir:0,g:w.g,pair:null,name:b.id})}else n.push({kind:A.k,hinge:w.X(lt,X,F),ang:w.ang+(Q?Math.PI:0),w:D-I-.07,h:U-F-.035,dir:(Q?-1:1)*at,g:w.g,pair:b.id+I,name:b.id});s.push({...m(w,I,D,F,U),door:b.id+I})}}let m=(b,A,w,L,I)=>{let D=b.t/2;return{a:[b.A[0]+b.dx*A-b.dy*D,b.A[1]+b.dy*A+b.dx*D],b:[b.A[0]+b.dx*w-b.dy*D,b.A[1]+b.dy*w+b.dx*D],r:.05,z0:L,z1:I}};function y(b,A,w,L,I,D){let F=new qe(w-A,D-I);F.rotateY(b.ang);let U=b.X((A+w)/2,L,(I+D)/2);return F.translate(U.x,U.y,U.z),F}function T(b,A,w,L=4){for(let I=0;I<A.length-1;I++){let D=new V().subVectors(A[I+1],A[I]),F=D.length(),U=new sn(w,w,F,L,1,!0);U.applyQuaternion(new je().setFromUnitVectors(new V(0,1,0),D.normalize())),U.translate((A[I].x+A[I+1].x)/2,(A[I].y+A[I+1].y)/2,(A[I].z+A[I+1].z)/2),b.push(U)}}function v(b,A,w,L,I){let D=[],F=Math.max(3,Math.round((w-A)/.13)),U=.035;for(let B=0;B<=F;B++){let W=A+.02+(w-A-.04)*B/F;T(D,[b.X(W,U,L),b.X(W,U,I)],.007)}for(let B of[L+.06,I-.06])T(D,[b.X(A,U,B),b.X(w,U,B)],.008);let z=(L+I)/2;for(let B=1;B<F;B+=2){let W=A+.02+(w-A-.04)*B/F,K=(w-A)/F*.8;for(let J of[-1,1]){let at=[];for(let X=0;X<=10;X++){let Q=X/10*Math.PI*2;at.push(b.X(W+K*Math.cos(Q)*.8,U,z+J*K*1.4+K*1.2*Math.sin(Q)))}T(D,at,.006,3)}}o(mn(D),"ironwork",b.g)}function h(b,A,w,L){let I=[],D=w-A,F=[[0,0],[.12,0],[.25,.07],[.42,.125],[.58,.09],[.72,.015],[.86,-.02],[1,0]];for(let U=0;U<b.length-1;U++){let z=si(b[U]),B=si(b[U+1]),W=Math.hypot(B[0]-z[0],B[1]-z[1]),K=(B[0]-z[0])/W,J=(B[1]-z[1])/W;T(I,[ue(z[0],z[1],w),ue(B[0],B[1],w)],.02,8),T(I,[ue(z[0],z[1],A+.07),ue(B[0],B[1],A+.07)],.012);let at=Math.round(W/.115);for(let X=0;X<=at;X++){let Q=z[0]+K*W*X/at,lt=z[1]+J*W*X/at;T(I,F.map(([_t,ct])=>ue(Q+J*ct,lt-K*ct,A+D*_t)),.0085,4)}}o(mn(I),"ironwork",L)}i.walls.forEach(f);for(let b of i.rooms){let A=b.poly.map(si),w=b.poly[0][2]==="B"?i.frames.B.deg*Lc:0;t.poly(b.floor,"first",A,3.3,!0,w),t.poly(b.out?"render":"ceil","roof",A,(b.ceil||6.3)-.006,!1,w),r.push({p:A,z:3.3})}let u=i.outline.map(si),_=t.poly("soffit","ground",u,3,!1);t.poly("roof","roof",u.map(b=>b),6.65,!0),r.push({p:u,z:6.65});function x(b,A){let w=b.map(si),L=w.length;for(let I=0;I<L-1;I++){let D=w[I],F=w[I+1],U=Math.hypot(F[0]-D[0],F[1]-D[1]),z=(F[0]-D[0])/U,B=(F[1]-D[1])/U,W=.06,K=(lt,_t,ct)=>(_t[0]-lt[0])*(ct[1]-_t[1])-(_t[1]-lt[1])*(ct[0]-_t[0]),J=I>0&&K(w[I-1],D,F)>0||I===0?W:-W-.2+.2,at=I<L-2&&K(D,F,w[I+2])>0||I===L-2?W:-W,X=[D[0]+B*W-z*(J>0?W:-W),D[1]-z*W-B*(J>0?W:-W)],Q=[F[0]+B*W+z*(at>0?W:-W),F[1]-z*W+B*(at>0?W:-W)];f({id:"par",a:X,b:Q,t:.26,z0:6.3-.01,z1:7.26,m:["band","band"],g:"roof",noEnds:1})}}x(i.roofRail),x(i.roofRail2);let S=(b,A)=>pn("B").p(b,A);{let A=[S(-.14,-.14),S(6.34,-.14),S(6.34,2.92),S(-.14,2.92)];t.poly("band","roof",A,9,!0),t.poly("band","roof",A,8.48,!1);for(let w=0;w<4;w++){let L=A[w],I=A[(w+1)%4];t.quad("band","roof",ue(...L,8.48),ue(...I,8.48),ue(...I,9),ue(...L,9))}}for(let[b,A]of[[0,.2],[2.58,2.78]]){let w=new wi;w.moveTo(0,1.36);for(let F=0;F<=12;F++){let U=F/12*Math.PI/2;w.lineTo(1*Math.sin(U),1.36-.75*(1-Math.cos(U)))}w.lineTo(1.06,0),w.lineTo(1.35,0),w.lineTo(1.35,1.36);let L=new Zi(w,{depth:A-b,bevelEnabled:!1});L.applyMatrix4(new ge().makeRotationY(pn("B").a));let I=S(0,A),D=ue(I[0],I[1],0);L.translate(D.x,0,D.z),o(L,"render","ground")}{let b=i.stairs,A=b.risers,w=(b.x1-b.x0)/(A-1),L=(z,B,W,K,J,at,X,Q)=>{let lt=[S(z,W),S(B,W),S(B,K),S(z,K)];t.poly(X,Q,lt,at,!0,pn("B").a);for(let _t=0;_t<4;_t++){let ct=lt[_t],zt=lt[(_t+1)%4];t.quad(X,Q,ue(...ct,J),ue(...zt,J),ue(...zt,at),ue(...ct,at),null)}return lt},I=(z,B,W,K,J)=>{let at=(W-B)/A;for(let Lt=1;Lt<A;Lt++){let Ot=K<0?[b.x1-w*Lt,b.x1-w*(Lt-1)]:[b.x0+w*(Lt-1),b.x0+w*Lt],j=B+at*Lt;L(Ot[0],Ot[1],z[0],z[1],j-at,j-.03,"stone2",J),L(Ot[0]-(K>0?.03:0),Ot[1]+(K<0?.03:0),z[0],z[1],j-.03,j,"terrazzo",J)}let X=K<0?[b.x1,b.x0]:[b.x0,b.x1],Q=B-.1,lt=W-at-.1,_t=S(X[0],z[0]),ct=S(X[0],z[1]),zt=S(X[1],z[1]),_e=S(X[1],z[0]),Ut=[ue(..._t,Q),ue(...ct,Q),ue(...zt,lt),ue(..._e,lt)];K<0?t.quad("stairwall",J,Ut[1],Ut[0],Ut[3],Ut[2]):t.quad("stairwall",J,Ut[0],Ut[1],Ut[2],Ut[3]);for(let Lt of z){let Ot=S(X[0],Lt),j=S(X[1],Lt),mt=[ue(...Ot,Q),ue(...j,lt),ue(...j,W-at),ue(...Ot,B)],ft=t.chart("stairwall",J,3.4,2),It=Lt===z[0]==K>0;ft.q.push({v:mt,st:[[0,0],[3,1.3],[3,1.8],[0,.4]],uv:[[0,0],[3,1.3],[3,1.8],[0,.4]],i:It?[0,1,2,0,2,3]:[0,2,1,0,3,2]})}a.push({f:"B",x0:b.x0,x1:b.x1,y:z,z0:K<0?W:B,z1:K<0?B:W,n:A})},D=(z,B,W,K)=>{let J=L(z,B,.18,2.6,W-.16,W,"terrazzo",K);t.poly("stairwall",K,J,W-.161,!1),r.push({p:J,z:W})};I(b.high,0,1.65,-1,"first"),D(b.far,b.x0,1.65,"first"),I(b.low,1.65,3.3,1,"first"),D(b.x1,b.near+.1,3.3,"first");let F=3.3+(6.65-3.3)/2;I(b.high,3.3,F,-1,"first"),D(b.far,b.x0,F,"first"),I(b.low,F,6.65,1,"roof"),D(b.x1,b.near,6.65,"roof"),r.push({p:[S(4.5,-.3),S(6.1,-.3),S(6.1,.3),S(4.5,.3)],z:6.65}),t.poly("terrazzo","ground",[S(4.3,1.3),S(6.2,1.3),S(6.2,2.68),S(4.3,2.68)],.02,!0,pn("B").a),s.push({a:S(b.x1,1.4),b:S(b.x0,1.4),r:.05,z0:0,z1:8.4}),s.push({a:S(b.x1+.02,1.45),b:S(b.x1+.02,2.6),r:.05,z0:6.65-.2,z1:6.65+2});let U=[];for(let z of[1.5,2,2.55])T(U,[ue(...S(b.x1+.03,z),6.65),ue(...S(b.x1+.03,z),6.65+.95)],.018,8);for(let z of[.5,.95])T(U,[ue(...S(b.x1+.03,1.5),6.65+z),ue(...S(b.x1+.03,2.55),6.65+z)],.018,8);o(mn(U),"ironwork","roof")}let M=(b,A,w,L,I,D,F,U,z,B)=>{let W=pn(I),K=L?[[A-.1,w-U/2],[A+.1,w-U/2],[A+.1,w+U/2],[A-.1,w+U/2]]:[[A-U/2,w-.1],[A+U/2,w-.1],[A+U/2,w+.1],[A-U/2,w+.1]],J=K.map(at=>W.p(...at));for(let at=0;at<4;at++)t.quad(B,z,ue(...J[at],D),ue(...J[(at+1)%4],D),ue(...J[(at+1)%4],F),ue(...J[at],F),[[0,D],[(at%2,.2),D],[.2,F],[0,F]]);return J},d=[];for(let[b,A,w,L,I]of i.columns){let D=M(b,A,w,L,I,0,3,.8,"col","concrete"),F=pn(I).p(A,w);d.push({n:b,c:F,al:L,f:I});let U=L?[0,.3]:[.3,0],z=pn(I),B=z.p(A-U[0],w-U[1]),W=z.p(A+U[0],w+U[1]);s.push({a:B,b:W,r:.1,z0:0,z1:3})}f({id:"W1",...i.wallW1,z0:0,z1:3,m:["concrete","concrete"],g:"col"});{let b=[];for(let A=0;A<25;A++){let w=.35+A*.6;if(w>15)break;let L=w<6.4?.2:1.63,I=w<2?6.6:w<7.5?6.2:11.2,D=new nn(.12,.04,I-L);D.translate(w,2.985,-(L+I)/2),b.push(D)}o(mn(b),"concreteV","ground")}let E=3.92,P=4.47;h([[.1,4.01],[.1,2.06]],E,P,"first"),h([[.1,1.22],[.1,.1],[2.17,.1]],E,P,"first"),h([[12.44,1.53],[15.126,1.53],[15.126,2.15]],E,P,"first"),h([[15.126,2.75],[15.126,6.33]],E,P,"first"),h([[15.126,6.93],[15.126,9.65]],E,P,"first"),h([[15.126,10.25],[15.126,11.25]],E,P,"first"),h([[5.85,11.43,"B"],[5.85,13.05,"B"],[1.95,13.05,"B"]],E,P,"first"),h([[1.7,12.85,"B"],[1.7,11.43,"B"]],E,P,"first"),h([[12.71,11.43,"B"],[12.71,12.85,"B"]],E,P,"first"),h([[12.47,13.05,"B"],[8.43,13.05,"B"],[8.43,11.43,"B"]],E,P,"first");{let b=t.poly("ground","ground",[[-20,-24],[24,-24],[24,20],[-20,20]],0,!0);b.ps=.35}return a_(o,si),{ch:t,parts:e,doors:n,solids:s,floors:r,ramps:a,cols:d,add:o}}function Gn(i,t,e,n=.02,s=2){n=Math.min(n,i/2-.001,t/2-.001,e/2-.001);let r=new nn(i,t,e,s*2+1,s*2+1,s*2+1),a=r.attributes.position,o=r.attributes.normal,l=new V,c=new V,f=[i/2,t/2,e/2],g=s*2+1,p=(m,y)=>{let T=Math.round((m/y+1)/2*g);return T<=s?-y+n*(T/s):y-n*((g-T)/s)};for(let m=0;m<a.count;m++){l.set(p(a.getX(m),f[0]),p(a.getY(m),f[1]),p(a.getZ(m),f[2])),c.set(Math.max(-f[0]+n,Math.min(f[0]-n,l.x)),Math.max(-f[1]+n,Math.min(f[1]-n,l.y)),Math.max(-f[2]+n,Math.min(f[2]-n,l.z)));let y=l.clone().sub(c);y.lengthSq()>1e-12&&(y.normalize(),l.copy(c).addScaledVector(y,n),o.setXYZ(m,y.x,y.y,y.z)),a.setXYZ(m,l.x,l.y,l.z)}return r}function mn(i){let t=0,e=0;for(let p of i)t+=p.attributes.position.count,e+=p.index?p.index.count:p.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e),o=0,l=0,c=i.length&&i.every(p=>p.attributes.color),f=c?new Float32Array(t*3):null;for(let p of i){let m=p.attributes.position.count;if(n.set(p.attributes.position.array,o*3),s.set(p.attributes.normal.array,o*3),p.attributes.uv&&r.set(p.attributes.uv.array,o*2),c&&f.set(p.attributes.color.array,o*3),p.index)for(let y=0;y<p.index.count;y++)a[l++]=p.index.array[y]+o;else for(let y=0;y<m;y++)a[l++]=o+y;o+=m}let g=new en;return g.setAttribute("position",new Ce(n,3)),g.setAttribute("normal",new Ce(s,3)),g.setAttribute("uv",new Ce(r,2)),c&&g.setAttribute("color",new Ce(f,3)),g.setIndex(new Ce(a,1)),g}function a_(i,t){let e=(r,a,o,l,c,f,g)=>{let p=t([r,a,g]),m=new sn(o,o,c-l,20);m.translate(p[0],(l+c)/2,-p[1]),i(m,f,"roof")},n=Di.frames.B.deg*Lc,s=(r,a,o,l,c,f,g,p=0)=>{let m=new nn(l,c,f);p&&m.rotateX(p),m.rotateY(n);let y=t([r,a,"B"]);m.translate(y[0],o,-y[1]),i(m,g,"roof")};e(4.1,3.2,.13,6.65,6.65+1.55,"silver");for(let r of[-.2,.2])e(4.1+r,3.2,.09,6.65+1.5,6.65+2.1,"ironwork");e(9.6,8.3,.13,6.65,6.65+1.3,"pvc"),e(9.6,8.3,.12,6.65+1.3,6.65+2.8,"ironwork"),e(7.1,1.9,.1,6.65,6.65+1.35,"pvc"),s(9.45,5.4,6.65+1,1.9,.06,1.95,"pv",-.72);{let r=new sn(.26,.26,2.1,24);r.rotateZ(Math.PI/2),r.rotateY(n);let a=t([9.45,4.45,"B"]);r.translate(a[0],6.65+1.85,-a[1]),i(r,"pvc","roof")}for(let r of[8.6,10.3])s(r,4.6,6.65+.8,.04,1.6,.04,"silver"),s(r,6.1,6.65+.2,.04,.4,.04,"silver");for(let r=0;r<3;r++){s(3+r*1.16,9.4,6.65+.85,1.12,.04,2.1,"pv",-.5);for(let a of[-.5,.5])s(3+r*1.16+a,8.6,6.65+.65,.04,1.3,.04,"silver"),s(3+r*1.16+a,10.2,6.65+.2,.04,.4,.04,"silver")}{let r=Gn(1,.85,1,.05);r.rotateY(n);let a=t([5.5,1.9,"B"]);r.translate(a[0],9+.5,-a[1]),i(r,"silver","roof")}}function $u(i,t,e){let n={},s=(p,m,y,T,v)=>{m.translate(y,T,v),(n[p]=n[p]||[]).push(m)},r=(p,m,y)=>new nn(p,m,y),o=i.startsWith("iron"),l=o?"iron":i==="black"?"blackmetal":i==="bal"||i==="gdoor"?"alu":"wood",c=i==="bal"?.06:.1,f=(p,m)=>{s(l,r(c,m-p,.04),c/2,(p+m)/2,0),s(l,r(c,m-p,.04),t-c/2,(p+m)/2,0)},g=(p,m=.1)=>s(l,r(t-2*c,m,.04),t/2,p,0);if(i==="fold"){for(let m=0;m<7;m++)s("wood",r(t/7*.97,e,.02),t*(m+.5)/7,e/2,m%2*.006);return s("brass",r(.02,.12,.03),t-.06,1.05,.025),s("brass",r(.02,.12,.03),t-.06,1.05,-.02),n}if(i==="black"){s(l,r(t,e,.04),t/2,e/2,0);for(let p of[-1,1])for(let m of[e*.27,e*.73])s(l,Gn(t-.2,e*.4,.012,.005,1),t/2,m,p*(.04/2+.004))}else if(i==="bal"){f(0,e),g(.05),g(e-.05),g(e*.38,.05),s("glass",r(t-2*c,e-.2,.006),t/2,e/2,0);let p=5;for(let m=1;m<p;m++)s("ironwork",r(.012,e-.1,.012),c+(t-2*c)*m/p,e/2,-.024);for(let m of[.25,e*.5,e-.25])s("ironwork",r(t-2*c,.014,.01),t/2,m,-.026)}else if(i==="gdoor")f(0,e),g(.3,.6),g(e-.05),s("frost",r(t-2*c,e-.7,.006),t/2,e/2+.25,0);else{f(0,e),g(.1,.2),g(e-.06,.12),g(.93,.12);let p=t-2*c,m=(y,T,v=c,h=t-c)=>{s(l,r(h-v,T-y,.018),(v+h)/2,(y+T)/2,0);for(let u of[-1,1])s(l,Gn(h-v-.07,T-y-.07,.014,.006,1),(v+h)/2,(y+T)/2,u*.012)};if(i==="glazed"){m(.2,.5),s(l,r(p,.06,.04),t/2,.53,0),m(.56,.87);let y=.99,T=e-.12;s("frost",r(p,T-y,.006),t/2,(y+T)/2,0),s(l,r(.045,T-y,.04),t/2,(y+T)/2,0);for(let v of[1/3,2/3])s(l,r(p,.045,.04),t/2,y+(T-y)*v,0)}else if(t<.5)m(.2,.87),m(.99,e-.12);else{let y=t/2;s(l,r(.08,e-.3,.04),y,e/2,0);for(let[T,v]of[[.2,.87],[.99,1.45],[1.53,e-.12]])for(let[h,u]of[[c,y-.04],[y+.04,t-c]])m(T,v,h,u);s(l,r(p,.08,.04),t/2,1.49,0)}}if(t>.5||i==="bal")for(let p of[-1,1]){let m=t-c/2,y=1.03,T=i==="bal"?"alu":"brass";s(T,r(.035,.2,.008),m,y,p*(.04/2+.004));let v=new sn(.009,.009,.045,10);v.rotateX(Math.PI/2),s(T,v,m,y+.03,p*(.04/2+.025)),s(T,Gn(.12,.018,.016,.006,1),m-.05,y+.03,p*(.04/2+.045))}if(!o&&t>.5&&i!=="fold"&&i!=="bal"){for(let p of[.22,e/2,e-.22]){let m=new sn(.009,.009,.09,10);s("brass",m,.002,p,.04/2+.006)}for(let p of[-1,1])s("black",r(.006,.018,.002),t-c/2,1-.045,p*(.04/2+.0095));for(let p of[-1,1])for(let[m,y]of i==="glazed"?[[.2,.5],[.56,.87]]:[])s(l,Gn(t-2*c-.16,y-m-.16,.012,.005,1),t/2,(m+y)/2,p*.02);if(i==="glazed"){let m=e-.12;for(let y of[-1,1])for(let T=0;T<2;T++)for(let v=0;v<3;v++){let h=T?t/2+.022:c,u=T?t-c:t/2-.022,_=.99+(m-.99)*v/3+(v?.022:0),x=.99+(m-.99)*(v+1)/3-(v<2?.022:0),S=.011;for(let M of[h+S/2,u-S/2])s(l,r(S,x-_,.01),M,(_+x)/2,y*.009);for(let M of[_+S/2,x-S/2])s(l,r(u-h,S,.01),(h+u)/2,M,y*.009)}}else if(t>=.5&&l==="wood")for(let p of[-1,1]){let m=t/2;for(let[y,T]of[[.2,.87],[.99,1.45],[1.53,e-.12]])for(let[v,h]of[[c,m-.04],[m+.04,t-c]])s(l,Gn(h-v-.15,T-y-.15,.012,.005,1),(v+h)/2,(y+T)/2,p*.021)}}return n}function o_(i){let t=new Float32Array(65536),e=i*9301+49297;for(let n=0;n<65536;n++)e=e*16807%2147483647,t[n]=e/2147483647;return t}var Ku=[1,2,3,4,5].map(o_);function Qu(i,t,e,n){let s=Ku[n%5],r=Math.floor(i),a=Math.floor(t),o=i-r,l=t-a,c=o*o*(3-2*o),f=l*l*(3-2*l),g=m=>(m%e+e)%e,p=(m,y)=>s[g(m)*157+g(y)*311+n*77&65535];return(p(r,a)*(1-c)+p(r+1,a)*c)*(1-f)+(p(r,a+1)*(1-c)+p(r+1,a+1)*c)*f}function be(i,t,e,n,s=0){let r=.5,a=0,o=0;for(let l=0;l<n;l++)a+=r*Qu(i*e,t*e,e,s+l),o+=r,r*=.55,e*=2;return a/o}var Dc=(i,t,e)=>i+(t-i)*e,Nc=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ni=(i,t,e)=>(e=Nc((e-i)/(t-i)),e*e*(3-2*e)),He=(i,t,e)=>[Dc(i[0],t[0],e),Dc(i[1],t[1],e),Dc(i[2],t[2],e)];function ze(i,t,e,n={}){let s=document.createElement("canvas"),r=document.createElement("canvas"),a=document.createElement("canvas");for(let y of[s,r,a])y.width=i,y.height=t;let o=new ImageData(i,t),l=new ImageData(i,t),c=new ImageData(i,t),f=new Float32Array(i*t);for(let y=0;y<t;y++)for(let T=0;T<i;T++){let v=y*i+T,h=e((T+.5)/i,1-(y+.5)/t);o.data.set([h[0],h[1],h[2],255],v*4),f[v]=h[3]||0;let u=(h[4]??.8)*255;c.data.set([255,u,0,255],v*4)}let g=n.bump??1;for(let y=0;y<t;y++)for(let T=0;T<i;T++){let v=y*i+T,h=(f[y*i+(T+1)%i]-f[y*i+(T-1+i)%i])*g,u=(f[(y-1+t)%t*i+T]-f[(y+1)%t*i+T])*g,_=1/Math.hypot(h,u,1);l.data.set([(-h*_*.5+.5)*255,(-u*_*.5+.5)*255,(_*.5+.5)*255,255],v*4)}s.getContext("2d").putImageData(o,0,0),r.getContext("2d").putImageData(l,0,0),a.getContext("2d").putImageData(c,0,0);let p=(y,T)=>{let v=new Ti(y);return v.wrapS=v.wrapT=Jn,v.anisotropy=8,T&&(v.colorSpace=Pe),v.repeat.set(1/n.w,1/n.h),v},m=new Ne({map:p(s,1),normalMap:p(r),roughnessMap:p(a),roughness:1,metalness:n.metal||0});return n.ns&&m.normalScale.setScalar(n.ns),m}var ai=(i,t,e,n,s)=>{let r=i*e%1,a=t*n%1;return Math.min(Ni(0,s*e,Math.min(r,1-r)),Ni(0,s*n,Math.min(a,1-a)))},zr=(i,t,e,n,s)=>{let r=Ku[s],a=Math.floor(i*e),o=Math.floor(t*n);return r[a*131+o*517+s*31&65535]};function zs(i,t,e,n,s=6){let r=be(i,t,s,4,1),a=be((i*1+r*.06)%1,t,4,3,2),o=be(i,t%1,64,2,3);return He(e,n,Nc(.5+Math.sin((i*14+a*5)*6.283)*.28+(o-.5)*.5))}function ju(i){let t=i?384:512,e=i?768:1024,n={},s=(h,u,_,x,S,M=2)=>ze(t,t,(d,E)=>{let P=be(d,E,4,4),b=be(d,E,x,3,2),A=1+(P-.5)*_;return[h[0]*A,h[1]*A,h[2]*A,b,u]},{w:M,h:M,bump:3,ns:S});n.render=s([233,218,184],.88,.07,64,.5),n.paint=s([236,230,212],.8,.035,64,.18),n.ceil=s([240,238,230],.92,.03,48,.1),n.stairwall=s([232,222,190],.8,.04,64,.2),n.band=s([212,200,172],.9,.1,48,.5),n.plaster=s([205,198,182],.92,.08,48,.4),n.cut=s([120,112,100],.95,.1,40,.4,1),n.concrete=ze(t,t,(h,u)=>{let _=be(h,u,4,5),x=Qu(h*10,u*3,10,1),S=Ni(0,.03,Math.min(h*5%1,1-h*5%1)),M=He([150,142,126],[188,180,162],_);return[M[0]*(.94+.06*S),M[1]*(.94+.06*S),M[2]*(.94+.06*S),S*.5+x*.3+be(h,u,40,2)*.4,.92]},{w:1,h:2,bump:2}),n.concreteV=s([150,142,126],.95,.15,40,.5,1),n.soffit=ze(t,t,(h,u)=>{let _=ai(h,u,1,5,.006),x=be(h,u,5,5),S=He([138,130,114],[176,168,148],x);return[S[0]*(.75+.25*_),S[1]*(.75+.25*_),S[2]*(.75+.25*_),_+x*.4,.95]},{w:.6,h:1,bump:2}),n.roof=s([184,175,156],.93,.3,40,.5,5),n.stone=s([166,152,130],.95,.5,16,1.2,1.2),n.stone2=s([196,190,176],.5,.2,48,.15,1),n.block=ze(e,e,(h,u)=>{let _=Math.floor(u*10),x=(h+_%2*.1)%1,S=ai(x,u,5,10,.0025),M=.9+.14*zr(x,u,5,10,2),d=be(h,u,32,3),E=He([150,142,128],[222,216,203],S);return[E[0]*M*(.94+.12*d),E[1]*M*(.94+.12*d),E[2]*M*(.94+.12*d),S+d*.25,.95]},{w:2,h:2,bump:3}),n.terrazzo=ze(e,e,(h,u)=>{let _=be(h,u,110,2,1),x=be(h,u,70,2,3),S=be(h,u,150,1,2),M=[150,142,134];_>.56&&(M=[196,190,182]),x>.6&&(M=[104,92,86]),S>.72&&(M=[222,216,206]);let d=.97+.06*be(h,u,4,3);return[M[0]*d,M[1]*d,M[2]*d,.5,.34]},{w:1,h:1,bump:0}),n.tile=ze(e,e,(h,u)=>{let _=ai(h,u,2,2,.0016),x=.985+.03*zr(h,u,2,2,1),S=be(h,u,5,5),M=He([176,168,154],He([222,215,201],[233,227,215],S),_);return[M[0]*x,M[1]*x,M[2]*x,_,_>.9?.17:.8]},{w:1.2,h:1.2,bump:1.5}),n.woodtile=ze(e,e,(h,u)=>{let _=Math.floor(h*8),x=(u+_%2*.5)%1,S=ai(h,x,8,2,.0014),M=.9+.2*zr(h,x,8,2,3),d=zs((u*.5+_*.13)%1,h*2%1,[166,122,80],[196,150,104]),E=He([110,84,60],[d[0]*M,d[1]*M,d[2]*M],S);return[E[0],E[1],E[2],S,S>.9?.3:.8]},{w:1.2,h:1.2,bump:1.5}),n.balcony=ze(e,e,(h,u)=>{let _=ai(h,u,4,4,.002),x=.95+.08*zr(h,u,4,4,1),S=be(h,u,30,3),M=He([140,128,112],He([196,182,160],[212,200,180],S),_);return[M[0]*x,M[1]*x,M[2]*x,_,.5]},{w:1.2,h:1.2,bump:1.5}),n.bathfloor=ze(e,e,(h,u)=>{let _=ai(h,u,5,5,.002),x=.9+.18*zr(h,u,5,5,1),S=be(h,u,20,4),M=He([104,72,60],He([126,76,60],[152,98,78],S),_);return[M[0]*x,M[1]*x,M[2]*x,_,.3]},{w:1,h:1,bump:1.5}),n.kitchen=ze(e,e*2,(h,u)=>{let _=u*3,x=be(h,u,64,2),S=ai(h,_%1.2/1.2,3,6,.002),M=Math.abs(_-1.02)<.045;if(_<.975){let d=zs(_*.8%1,h,[170,126,84],[192,146,102],5);return[...He([140,110,80],d,S),S,.25]}if(M)return[...h*12%1<.5?[150,104,66]:[206,182,146],.6,.3];if(_<2.1){let d=ai(h,(_-1.06)/1.04%1,3,4,.002),E=.985+.03*Math.sin(_*160+be(h,u,8,2)*8);return[...He([196,184,162],[232*E,222*E,200*E],d),d,.22]}return[238,231,212,x*.15,.8]},{w:1.2,h:3,bump:1.3}),n.bath=ze(e,e*2,(h,u)=>{let _=u*3,x=ai(h,_/1.2%1,4,4,.002),S=Math.abs(_-1.24)<.04;if(_<1.2){let M=be(h,u,16,4);return[...He([150,120,104],He([168,114,92],[192,140,116],M),x),x,.2]}if(S)return[120,70,54,.7,.2];if(_<2.2){let M=ai(h,(_-1.28)/1.2%1,4,4,.002);return[...He([204,196,184],[236,230,218],M),M,.2]}return[238,234,222,.3,.8]},{w:1.2,h:3,bump:1.3}),n.marble=ze(e,e,(h,u)=>{let _=be(h,u,4,5,1),x=Math.abs(be(h,u,3,5,2)-.5+.3*(_-.5)),S=Ni(.012,0,x)*.35;return[...He([240,238,233],[176,174,172],S),.4,.45]},{w:1.6,h:3,bump:.3}),n.wallpaper=ze(e,e,(h,u)=>{let _=He([222,188,160],[228,196,168],be(h,u,30,2));for(let[x,S,M,d]of[[3,.2,.3,.11],[4,.6,.1,.07],[5,.35,.75,.05]]){let E=(h*x+S)%1-.5,P=(u*x+M)%1-.5,b=Math.hypot(E,P)/x;(Math.abs(b-d*.5)<.0025||b<.006)&&(_=[240,214,190])}return[..._,.4,.8]},{w:1.6,h:1.6,bump:.3}),n.wood=ze(t,t,(h,u)=>[...zs(h,u,[92,58,36],[126,84,54]),be(h,u,40,2),.36],{w:.5,h:1,bump:.6});let r=(h,u,_,x,S=0)=>new Ne({color:new se().setRGB(h/255,u/255,_/255,Pe),roughness:x,metalness:S});n.trim=r(228,220,200,.7),n.marbleS=r(232,226,214,.25),n.alu=r(38,36,36,.4,.4),n.ironwork=r(22,22,23,.55,.4),n.blackwood=r(26,23,22,.35),n.iron=ze(t,t,(h,u)=>[...zs(h,u,[62,32,22],[84,46,32]),be(h,u,60,2),.38],{w:.5,h:1,bump:.5}),n.blackmetal=r(30,30,32,.5,.3),n.brass=r(176,140,80,.3,1),n.chrome=r(200,200,200,.2,1),n.white=r(236,234,228,.35),n.glass=new Ne({color:9413544,roughness:.03,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,envMapIntensity:1.6,side:2}),n.frost=new Ne({color:14212312,roughness:.5,transparent:!0,opacity:.72,depthWrite:!1,side:2}),n.silver=r(190,190,190,.3,.9),n.pv=r(16,22,44,.15,.3),n.rust=r(112,66,42,.9),n.pvc=r(206,206,200,.5),n.skirt=r(226,219,204,.35),n.ceramic=r(244,243,238,.12),n.black=r(24,20,19,.18),n.granite=s([34,34,36],.14,.5,90,.02,1),n.plastic=r(214,194,158,.45),n.steel=r(150,152,154,.28,.9),n.stove=r(30,34,32,.35,.5),n.soil=r(70,52,40,.95),n.pot=r(150,92,66,.8),n.wheat=r(190,156,96,.9),n.cush=r(128,30,34,.9),n.cush2=r(214,198,170,.9),n.foam=r(120,104,86,.95),n.skirtR=r(120,26,30,.85),n.drape=r(200,178,142,.9),n.drapeB=r(146,104,78,.85),n.drapeP=r(232,188,160,.9),n.drapeY=r(226,202,140,.9),n.lace=new Ne({color:16052454,roughness:.95,transparent:!0,opacity:.62,depthWrite:!1,side:2});for(let h of["drape","drapeB","drapeP","drapeY","skirtR"])n[h].side=2;n.ceramic.side=2,n.oak=ze(t,t,(h,u)=>[...zs(h,u,[176,124,76],[206,158,106]),be(h,u,40,2),.38],{w:.6,h:1.2,bump:.5}),n.lightwood=ze(t,t,(h,u)=>[...zs(h,u,[196,158,112],[220,188,144]),.5,.5],{w:.8,h:1.6,bump:.2});let a=(h,u,_,x)=>ze(t,t,(S,M)=>{let d=S*2%1-.5,E=M*2%1-.5,P=(Math.floor(S*2)+Math.floor(M*2))%2,b=Math.hypot(d,E*.8),A=Math.atan2(E,d),w=.3+.1*Math.cos(A*6)+.04*Math.cos(A*12),L=be(S,M,20,3),I=Ni(.02,-.02,b-w)-Ni(.02,-.02,b-w*.62)*.8+Ni(.02,-.02,b-.07);P&&(I=Ni(.06,.02,Math.abs(Math.sin(d*9+Math.sin(E*12)*1.2)*.3-E*.5)));let D=He(h,u,Nc(I*.9+(L-.5)*.35)),F=.92+.08*Math.sin(S*900);return[D[0]*F,D[1]*F,D[2]*F,L*.5+I*.2,.9]},{w:_,h:_,bump:x});n.brocade=a([62,40,26],[168,138,92],.7,1),n.velvet=ze(t,t,(h,u)=>{let _=h*4%1-.5,x=u*4%1-.5,S=Math.min(1,Math.hypot(_,x)*2),M=be(h,u,40,2),d=.86+.14*Math.sqrt(S);return[206*d,180*d,140*d,S*1.2+M*.2,.9]},{w:.5,h:.5,bump:5}),n.stripe=ze(t,t,(h,u)=>{let _=h*5%1,x=be(h,u,60,2),S=_<.35?[92,66,48]:_<.5?[196,178,150]:_<.8?[136,104,76]:[210,194,168],M=.92+.12*x;return[S[0]*M,S[1]*M,S[2]*M,x,.95]},{w:.6,h:.6,bump:1}),n.blanketP=a([150,26,70],[236,206,214],1.1,.6),n.blanketF=a([238,214,206],[196,90,104],1.2,.6),n.cloth=a([178,164,126],[206,192,156],.4,.3);let o=(h,u,_,x)=>{let S=document.createElement("canvas");S.width=h,S.height=u;let M=S.getContext("2d");M.fillStyle=_,M.fillRect(0,0,h,u),x(M,h,u);let d=M.getImageData(0,0,h,u);for(let P=0;P<d.data.length;P+=4){let b=.86+.24*Math.random();d.data[P]*=b,d.data[P+1]*=b,d.data[P+2]*=b}M.putImageData(d,0,0);let E=new Ti(S);return E.colorSpace=Pe,E.anisotropy=8,new Ne({map:E,roughness:.98})},l=7,c=()=>(l=l*16807%2147483647)/2147483647,f=(h,u,_,x,S,M,d=6)=>{for(let E=0;E<d;E++){let P=E/d*6.283;h.save(),h.translate(u,_),h.rotate(P),h.beginPath(),h.moveTo(0,0),h.quadraticCurveTo(x*.45,-x*.34,x,0),h.quadraticCurveTo(x*.45,x*.34,0,0),h.fillStyle=S,h.fill(),h.strokeStyle=M,h.lineWidth=x*.04,h.stroke(),h.restore()}h.beginPath(),h.arc(u,_,x*.17,0,7),h.fillStyle=M,h.fill()},g=(h,u,_,x)=>{h.strokeStyle=_,h.lineWidth=x,h.lineCap="round",h.beginPath(),h.moveTo(...u[0]);for(let S=1;S<u.length;S+=2)h.quadraticCurveTo(...u[S],...u[S+1]);h.stroke()},p=(h,u,_,x,S,M)=>{h.save(),h.translate(u,_),h.rotate(S),h.beginPath(),h.ellipse(x*.5,0,x*.5,x*.18,0,0,7),h.fillStyle=M,h.fill(),h.restore()},m=(h,u,_,x,S,M)=>{h.strokeStyle=M,h.lineWidth=S,h.strokeRect(x,x,u-2*x,_-2*x)};n.rugHall=o(512,768,"#3d4526",(h,u,_)=>{m(h,u,_,16,18,"#2b331b"),m(h,u,_,34,7,"#8d6c42");for(let[x,S,M]of[[150,180,62],[360,330,70],[170,500,66],[350,660,56]])f(h,x,S,M,"#b39258","#6e4f2c");g(h,[[90,740],[40,560],[170,500],[330,430],[360,330],[300,220],[150,180],[120,90],[230,60]],"#8a6239",7),g(h,[[440,720],[470,600],[350,660],[260,600],[300,520]],"#8a6239",6);for(let x=0;x<22;x++)p(h,70+c()*370,70+c()*620,46,c()*6,x%2?"#9b8450":"#6c5c33")}),n.rugCorr=o(256,1024,"#39432a",(h,u,_)=>{m(h,u,_,10,12,"#262f1a"),m(h,u,_,24,5,"#8d6c42");for(let x=0;x<6;x++)f(h,x%2?170:86,100+x*164,34,"#9f8a5a","#5d4a2b");for(let x=0;x<26;x++)p(h,50+c()*150,60+c()*900,30,c()*6,"#5f6a40")}),n.rugSalon=o(768,512,"#c9b48f",(h,u,_)=>{m(h,u,_,12,24,"#7b2323");for(let[x,S,M]of[[170,150,60],[390,300,72],[620,170,58],[200,390,52],[600,400,54]])f(h,x,S,M,"#8c2f2a","#5e1d1a",9);g(h,[[60,460],[90,300],[170,150],[300,90],[390,300],[500,440],[620,170],[700,90],[720,60]],"#7c5238",6),g(h,[[80,90],[250,300],[200,390],[420,500],[600,400]],"#7c5238",5);for(let x=0;x<34;x++)p(h,60+c()*640,50+c()*400,38,c()*6,x%3?"#93683f":"#9c3b33")});let y=(h,u,_,x,S,M)=>o(h,u,_,d=>{m(d,h,u,14,26,x),m(d,h,u,40,5,S),m(d,h,u,60,18,M),m(d,h,u,80,4,S);for(let E=0;E<90;E++){let P=E%4,b=E/90*4%1,A=P%2?P===1?h-60:60:60+b*(h-120),w=P%2?60+b*(u-120):P?u-60:60;f(d,A,w,10,S,x,5)}d.save(),d.translate(h/2,u/2);for(let[E,P]of[[.36,x],[.33,S],[.3,M],[.2,S],[.17,x],[.08,S]]){d.beginPath();for(let b=0;b<=64;b++){let A=b/64*6.283,w=1+.1*Math.cos(A*12);d.lineTo(Math.cos(A)*h*E*w,Math.sin(A)*u*E*w)}d.fillStyle=P,d.fill()}d.restore();for(let E=0;E<60;E++)p(d,95+c()*(h-190),95+c()*(u-190),20,c()*6,E%2?S:M)});n.rugWinter=y(768,640,"#8c8176","#5c5148","#c9bfae","#7a6d61"),n.rugParents=y(640,512,"#3e4a3c","#2a3329","#a98f5e","#57432e"),n.rugKitchen=o(512,768,"#3e4a38",(h,u,_)=>{let x=["#56624a","#2a3226","#8a8462","#3e4a38"];for(let S=0;S<7;S++)h.fillStyle=x[S%4],h.fillRect(40+S*18,40+S*26,u-80-S*36,_-80-S*52);for(let S=0;S<9;S++)h.fillStyle=x[(S+2)%4],h.fillRect(190,230+S*34,132,15)}),n.rugPink=o(512,512,"#d9a98a",h=>{for(let u=0;u<60;u++)f(h,c()*512,c()*512,20,"#cf9a7a","#e4bfa4")});let T=(h,u,_)=>{let x=o(h,u,"#efe9dc",_);return x.roughness=.5,x},v=(h,u,_,x)=>{h.fillStyle="#1d3a3c",h.beginPath(),h.arc(u/2,_*.4,u*.3,0,7),h.fill(),h.fillStyle=x===1?"#e0b95e":"#dfe6e2",h.beginPath(),h.arc(u*.56,_*.36,u*.13,0,7),h.fill();for(let S=0;S<16;S++)p(h,u*.5+(c()-.5)*u*.4,_*(.55+c()*.3),u*.22,-1.6+(c()-.5)*1.6,["#35584a","#6c8a6a","#24423c"][S%3])};for(let h of[0,1,2])n["pic"+h]=T(192,256,(u,_,x)=>v(u,_,x,h));return n.picTall=T(160,400,(h,u,_)=>{for(let x=0;x<7;x++)f(h,40+c()*80,50+x*36,26,["#d98a5a","#e6c08a","#c9665a"][x%3],"#7a4a30");for(let x=0;x<14;x++)p(h,80+(c()-.5)*60,180+c()*150,46,-1.6+(c()-.5),"#8a9a6a");h.fillStyle="#a8b2b4",h.fillRect(52,330,56,50)}),n.picSq=T(256,200,(h,u,_)=>{h.fillStyle="#2c3a44",h.fillRect(0,0,u,_),h.strokeStyle="#c9a865",h.lineWidth=5,h.strokeRect(14,14,u-28,_-28);for(let x=0;x<6;x++)h.beginPath(),h.arc(60+x*28,100+Math.sin(x*2)*18,20,.3*x,2.6+.5*x),h.stroke()}),n.goldframe=r(140,112,64,.4,.5),n.mirror=new Ne({color:13620950,roughness:.04,metalness:1}),n.leafy=r(52,92,44,.5),n.leafy.side=2,n.bulb=new Ne({color:16774108,roughness:.4}),n.hive=r(206,202,186,.7),n.hive2=r(120,160,176,.7),n}var Cn=i=>{let t=mn(i);if(i[0].attributes.color){let e=new Float32Array(t.attributes.position.count*3),n=0;for(let s of i)e.set(s.attributes.color.array,n),n+=s.attributes.color.array.length;t.setAttribute("color",new Ce(e,3))}return t},td=11,re=()=>(td=td*16807%2147483647)/2147483647,gn=()=>(re()+re()+re()-1.5)*.9,on=V;function tl(i,t=.9){let e=new Ne({map:i,alphaTest:.3,side:2,roughness:1,vertexColors:!0});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#ifdef USE_ENVMAP
 radiance*=.06;irradiance*=vec3(1.05,1.,.8);
#endif`)},e}function Bc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ti(n);return s.colorSpace=Pe,s.anisotropy=4,s}var Uc=(i,t,e,n,s)=>Bc(256,256,r=>{r.lineCap="round";for(let a=0;a<(s?16:9);a++){let o=-1.57+(re()-.5)*(s?2.6:2.2),l=90+re()*110,c=128+(re()-.5)*30,f=236,g=c+Math.cos(o)*l,p=f+Math.sin(o)*l;r.strokeStyle="#4b3b28",r.lineWidth=s?2.5:2,r.beginPath(),r.moveTo(c,f),r.quadraticCurveTo(c,f-l*.4,g,p),r.stroke();for(let m=0;m<i;m++){let y=.2+.8*re(),T=c+(g-c)*y,v=f+(p-f)*y,h=o+(re()-.5)*(s?1.5:2.4),u=t*(.6+.7*re());r.save(),r.translate(T,v),r.rotate(h),r.fillStyle=n[re()*n.length|0],r.beginPath(),r.ellipse(u/2,0,u/2,e*(.7+.5*re()),0,0,7),r.fill(),r.restore()}}});function Fc(i,t,e,n,s,r,a=.55,o=-1){for(let l=0;l<e;l++){let c;do c=new on(re()*2-1,re()*2-1,re()*2-1);while(c.length()>1||c.length()<a||c.y<o);let f=new on(c.x*n,c.y*s,c.z*n).add(t),g=r*(.7+.6*re()),p=new qe(g,g);p.translate(0,g*.3,0);let m=new je().setFromEuler(new yn((re()-.5)*1.8,re()*6.28,(re()-.5)*1.8));p.applyQuaternion(m),p.translate(f.x,f.y,f.z);let y=new on(c.x,c.y*1.1+.25,c.z).normalize(),T=p.attributes.normal;for(let u=0;u<4;u++)T.setXYZ(u,y.x,y.y,y.z);let v=Math.min(1,Math.max(.28,(.5+c.y*.5)*.75+.35*c.length()-.05)),h=new Float32Array(12);for(let u=0;u<4;u++)h[u*3]=v*(.95+.15*re()),h[u*3+1]=v,h[u*3+2]=v*.82;p.setAttribute("color",new Ce(h,3)),i.push(p)}}function Ui(i,t,e,n,s,r=6,a=.06){let o=e.clone().sub(t),l=o.length(),c=new sn(s,n,l,r,n>.05?4:1,!0),f=c.attributes.position,g=gn()*a*l,p=gn()*a*l;c.translate(0,l/2,0);for(let m=0;m<f.count;m++){let y=f.getY(m)/l,T=Math.sin(y*3.14);f.setX(m,f.getX(m)+g*T),f.setZ(m,f.getZ(m)+p*T)}c.applyQuaternion(new je().setFromUnitVectors(new on(0,1,0),o.clone().normalize())),c.translate(t.x,t.y,t.z),c.computeVertexNormals(),i.push(c)}function ed(i,t,e,n,s,r,a){let o=t.clone().addScaledVector(e,n);if(Ui(i,t,o,s,s*.68,s>.04?8:s>.012?5:3,.1),!r)return;let l=r>2?3:2+(re()>.4?1:0);for(let c=0;c<l;c++){let f=e.clone().add(new on(gn()*1.35,gn()*.8+a,gn()*1.35)).normalize();ed(i,c?t.clone().lerp(o,.55+.45*re()):o,f,n*(.62+.24*re()),s*(c?.5:.66),r-1,a)}}function el(i,t){let e=new Qe;i.add(e);let n=[],s=(T,v,h={})=>{let u=new Oe(T,v);return u.castShadow=h.cast!==!1,u.receiveShadow=h.recv!==!1,e.add(u),u},r=T=>(T.envMap=t,T.envMapRotation.y=Math.PI/2,n.push(T),T),a=r(new Ne({color:7035464,roughness:.95,map:Bc(128,256,(T,v,h)=>{let u=T.createImageData(v,h);for(let _=0;_<v*h;_++){let x=_%v/v,S=(_/v|0)/h,M=be(x,S*.3,16,3),d=110+150*M;u.data.set([d,d*.95,d*.9,255],_*4)}T.putImageData(u,0,0)})}));a.map.wrapS=a.map.wrapT=Jn,a.map.repeat.set(2,3);let o=r(new Ne({color:7694170,roughness:.95})),l=r(tl(Uc(46,34,1.5,["#3f5a2c","#4d6a33","#33491f","#5b7638"],1))),c=r(tl(Uc(34,22,4,["#5d6b45","#73805a","#4a5737","#8a9472"]))),f=r(tl(Uc(40,17,4.2,["#4a5a30","#3b4926","#62703f","#556636"]))),g=(T,v,h=0)=>new on(T,h,-v);{let T=[],v=[];for(let[h,u,_,x]of[[-7.3,3,4.6,1.5],[-9.5,7.8,5.6,2],[-13.5,2.2,6.2,2.3],[1.5,-19,6.6,2.3],[-6,-23,6.8,2.4]]){let S=g(h,u,-.1),M=g(h+gn()*.3,u+gn()*.3,_*.62);Ui(v,S,M,.05+_*.018,.04+_*.011,9,.05);for(let d=0;d<7;d++){let E=d*.9+re();Ui(v,M.clone().add(new on(0,-re()*_*.1,0)),M.clone().add(new on(Math.cos(E)*x*.6,_*.14+re()*.3,Math.sin(E)*x*.6)),.05,.02,5,.1)}Fc(T,M.clone().add(new on(0,_*.16,0)),Math.round(520*x),x,_*.22,.5,.25,-.5)}s(Cn(v),a),s(Cn(T),l)}{let T=[],v=[];for(let[h,u,_]of[[17.5,-2.6,4.2],[19.5,2.5,3.9],[20.5,7.5,4.1],[18.6,12,3.8]]){let x=g(h,u,-.1),S=g(h+gn()*.2,u+gn()*.2,_*.33);Ui(v,x,S,.17,.13,9,.1);for(let M=0;M<5;M++){let d=M*1.26+re()*.5,E=S.clone().add(new on(Math.cos(d)*_*.24,_*(.2+.15*re()),Math.sin(d)*_*.24));Ui(v,S,E,.08,.035,6,.15),Fc(T,E,190,_*.25,_*.21,.42,.2)}}s(Cn(v),a),s(Cn(T),c)}{let T=[];for(let[v,h,u,_]of[[-4.6,10.3,4,4],[-6.3,9.4,3.8,4],[-7.6,12.6,4.5,4],[-3,14,4.2,4],[17.3,4.9,3.6,4],[-12.2,-9.3,5.5,5],[-13,-5.6,5.2,5]])for(let x=0;x<2;x++){let S=new on(gn()*.35,1,gn()*.35).normalize();ed(T,g(v+x*.15,h,-.1),S,u*.3,u*.016,_,.16)}s(Cn(T),o)}{let T=[];for(let[v,h,u,_]of[[13.9,-.7,.8,1.1],[15.3,-.4,.9,1.5],[16.6,-1.2,.9,1.3],[-2.7,3.6,1,.95],[-3.4,2.2,.7,.8],[-5.2,-4.2,.8,.9],[-11.4,-11.6,1,1.2],[8.5,-10.2,.9,1.1],[11,-8.6,.8,.9]])Fc(T,g(v,h,_*.42),360,u,_*.6,.3,.25,-.6);s(Cn(T),f)}{let T=[];for(let v=0;v<60;v++){let h=.1+.24*re()*re(),u=new xr(h,2),_=u.attributes.position,x=re()*9;for(let E=0;E<_.count;E++){let P=_.getX(E)/h,b=_.getY(E)/h,A=_.getZ(E)/h,w=1+.28*Math.sin(P*2.3+x)*Math.sin(b*2.9+x*2)+.16*Math.sin(A*4.1+x*3)*Math.cos(P*3.7);_.setXYZ(E,P*w*h*1.2,b*w*h*.72,A*w*h)}let S=Cn([u]);S.deleteAttribute("normal"),S.computeVertexNormals(),S.rotateY(re()*6);let M=v/60,d=v<36?[7.9+M*13.5,-3.2-M*4.5+gn()*.5]:[-3.6+gn()*2,5.4+gn()*1.8];S.translate(d[0],h*.3,-d[1]),T.push(S)}s(Cn(T),r(new Ne({color:11772548,roughness:1})))}let p=Bc(128,128,T=>{for(let v=0;v<46;v++){let h=64+(re()-.5)*70,u=h+(re()-.5)*44,_=50+re()*70;T.strokeStyle=["#5f7a33","#748c40","#4c662a","#8c9450"][re()*4|0],T.lineWidth=2.4,T.beginPath(),T.moveTo(h,128),T.quadraticCurveTo(h,128-_*.6,u,128-_),T.stroke()}}),m=r(tl(p)),y=[];el.grass=T=>{let v=document.createElement("canvas");v.width=v.height=220;let h=v.getContext("2d",{willReadFrequently:!0});h.drawImage(T,0,0,220,220);let u=h.getImageData(0,0,220,220).data;for(let A=0;A<26e3&&y.length<5200;A++){let w=-20+44*re(),L=-24+44*re(),I=((219-((L+24)/44*219|0))*220+((w+20)/44*219|0))*4;u[I+1]>u[I]+4&&Math.hypot(w-2,L+2)<21.5&&!(w>-2&&w<14.5&&L>-.5&&L<10)&&y.push([w,L])}let _=new qe(.34,.2);_.translate(0,.095,0);let x=_.clone();x.rotateY(1.57);let S=Cn([_,x]),M=S.attributes.normal;for(let A=0;A<M.count;A++)M.setXYZ(A,0,1,0);S.setAttribute("color",new Ce(new Float32Array(M.count*3).fill(1),3));let d=new ar(S,m,y.length),E=new ge,P=new je,b=new se;y.forEach(([A,w],L)=>{let I=.6+re()*.9;E.compose(g(A,w,-.01),P.setFromAxisAngle(new on(0,1,0),re()*6),new on(I,I*(.7+.6*re()),I)),d.setMatrixAt(L,E),d.setColorAt(L,b.setRGB(.75+.4*re(),.8+.3*re(),.6+.3*re()))}),d.receiveShadow=!0,e.add(d)};{let T=[],v=g(5.2,-17.5),h=8,u=M=>.24-.13*M/h,_=[[1,1],[1,-1],[-1,-1],[-1,1]],x=(M,d)=>new on(v.x+_[M%4][0]*u(d),d,v.z+_[M%4][1]*u(d));for(let M=0;M<4;M++){Ui(T,x(M,0),x(M,h),.022,.018,4,0);for(let d=0;d<20;d++)Ui(T,x(M+d%2,d*.4),x(M+1-d%2,d*.4+.4),.01,.01,3,0)}Ui(T,new on(v.x,7,v.z),new on(v.x-1.1,7.5,v.z+.5),.03,.03,6,0),s(Cn(T),r(new Ne({color:12166468,roughness:.6,metalness:.2})));let S=new rn(.16,16,10);S.scale(1.7,.55,.9),S.translate(v.x-1.25,7.5,v.z+.55),s(S,r(new Ne({color:11975356,roughness:.35,metalness:.5})))}{let T=[],v=[];for(let[h,u]of[[6.6,-15.4],[7.35,-15.1]]){let _=g(h,u),x=new nn(.56,.92,.66,1,1,1),S=x.attributes.position;for(let d=0;d<S.count;d++)S.getY(d)<0&&(S.setX(d,S.getX(d)*.8),S.setZ(d,S.getZ(d)*.78));x.computeVertexNormals(),x.translate(_.x,.56,_.z),T.push(x);let M=new sn(.36,.36,.6,20,1,!1,-.95,1.9);M.scale(1,1,.55),M.rotateZ(Math.PI/2),M.rotateX(-Math.PI/2),M.translate(_.x,.98,_.z),T.push(M);for(let d of[-1,1]){let E=new sn(.1,.1,.05,18);E.rotateZ(Math.PI/2),E.translate(_.x+d*.25,.1,_.z+.27),v.push(E)}}s(Cn(T),r(new Ne({color:3107672,roughness:.55}))),s(Cn(v),r(new Ne({color:1842204,roughness:.8})))}return{grp:e,setLight:T=>{for(let v of n)v.envMapIntensity=T}}}function Oc(i){let t=V,e=(u,_,x,S=20)=>new sn(u,_,x,S);function n(u,_,x,S,M=3.3){let d=pn(u),E=d.p(_,x),P=d.a+S*Math.PI/180,b=new ge().makeRotationY(P+Math.PI/2);b.setPosition(E[0],M,-E[1]);let A={m:b,g(w,L,I=0,D=0,F=0,U=0,z=0,B=0){return(U||z||B)&&w.applyMatrix4(new ge().makeRotationFromEuler(new yn(U,z,B))),w.translate(I,D,F),w.applyMatrix4(b),i.add(w,L,"furn"),A},b(w,L,I,D,F=0,U=0,z=0,B=.008){let W=Gn(w,L,I,B,B>.03?3:2);return s(W,w,L,I),A.g(W,D,F,U+L/2,z)},solid(w,L,I,D=0,F=0){let U=Math.min(w,L)/2,z=Math.max(w,L)/2-U,B=w>L?new t(D-z,0,F):new t(D,0,F-z),W=w>L?new t(D+z,0,F):new t(D,0,F+z);return B.applyMatrix4(b),W.applyMatrix4(b),i.solids.push({a:[B.x,-B.z],b:[W.x,-W.z],r:U*.96,z0:M,z1:M+I,furn:1}),A}};return A}function s(u){let _=u.attributes.position,x=u.attributes.normal,S=u.attributes.uv;for(let M=0;M<_.count;M++){let d=Math.abs(x.getX(M)),E=Math.abs(x.getY(M)),P=Math.abs(x.getZ(M));E>=d&&E>=P?S.setXY(M,_.getX(M),_.getZ(M)):d>P?S.setXY(M,_.getZ(M),_.getY(M)):S.setXY(M,_.getX(M),_.getY(M))}}let r=(u,_,x,S,M,d,E)=>{let P=new qe(M,d,10,10);P.rotateX(-Math.PI/2),n(u,_,x,S).g(P,E,0,.014,0);let b=new nn(M+.004,.01,d+.004);n(u,_,x,S).g(b,"foam",0,.007,0)},a=(u,_,x,S=6.3)=>{n(u,_,x,0,S).g(e(.05,.05,.025),"white",0,-.014,0).g(e(.004,.004,.42,6),"white",0,-.23,0).g(e(.02,.02,.05,12),"white",0,-.45,0).g(new rn(.035,14,10),"bulb",0,-.5,0)};function o(u,_,x,S,M,d,E=0,P=.1,b=9){let A=b*6,w=14,L=new qe(1,1,A,w),I=L.attributes.position,D=x-_;for(let F=0;F<I.count;F++){let U=I.getX(F)+.5,z=I.getY(F)+.5,B=U,W=1;if(E){let J=z>.4?(z-.4)/.6:(.4-z)/.4*.35;W=.3+.7*Math.pow(J,1.3),B=E>0?1-(1-U)*W:U*W}I.setXYZ(F,_+B*D,S+z*(M-S),P+Math.sin(U*b*6.283)*.028*(.5+.5*W)+.01*Math.sin(U*23+z*5))}L.computeVertexNormals(),u.g(L,d)}function l(u,_,x,S,M,d,E,P,b={}){let A=n(u,_,x,S),w=M/2+.3;if(b.val){let L=new qe(1,1,48,8),I=L.attributes.position;for(let D=0;D<I.count;D++){let F=I.getX(D)+.5,U=I.getY(D)+.5,z=.26+.2*Math.abs(Math.cos(F*Math.PI))+.03*Math.sin(F*40);I.setXYZ(D,(F-.5)*2*w,d-(1-U)*z,.19+.03*Math.sin(U*16+F*5)*(1-U))}L.computeVertexNormals(),A.g(L,b.val),A.b(2*w,.05,.18,b.val,0,d-.02,.1)}else{A.g(e(.014,.014,2*w+.1,10),b.rod||"black",0,d+.02,.11,0,0,Math.PI/2);for(let L of[-1,1])A.g(new rn(.03,12,8),b.rod||"black",L*(w+.06),d+.02,.11)}o(A,-w,-.02,E,d,P,-1,.11),o(A,.02,w,E,d,P,1,.11),b.lace!==0&&o(A,-M/2-.05,M/2+.05,E+.05,d-.05,"lace",0,.045,14)}let c=(u,_,x,S,M)=>u.b(M?.012:.1,M?.1:.012,.02,"brass",_,x-(M?.05:.006),S+.01,.004);function f(u,_,x,S,M,d,E={}){let P=n(u,_,x,S),b=E.d||.85,A=E.sh||.42,w=E.bh||.85,L=Math.max(1,Math.round(M/.72)),I=E.arm??.16;P.b(M,A-.16,b-.04,E.base||d,0,.05,0,.03);let D=M-2*I;for(let F=0;F<L;F++){let U=-D/2+D*(F+.5)/L;P.b(D/L-.008,.17,b-.2,d,U,A-.13,.08,.05),P.b(D/L-.008,w-A+.08,.2,d,U,A-.04,-b/2+.13,.07)}if(I)for(let F of[-1,1])P.b(I,E.ah||.62,b-.02,d,F*(M/2-I/2),.03,0,.06);return(E.cush||[]).forEach(([F,U,z])=>P.g(Gn(.4,.4,.13,.06,3),U,F,A+.22,-b/2+.34,-.3,z||0,.1)),E.pass||P.solid(M,b,w),P}function g(u,_,x,S,M,d,E){let P=n(u,_,x,S),b=2;P.b(M,.28,b,E,0,.06,0,.02),P.b(M-.04,.2,b-.04,"cush2",0,.32,0,.06),P.b(M+.03,.07,b*.8,d,0,.49,.18,.03),P.b(M+.035,.3,b*.78,d,0,.22,.2,.02);let A=new wi,w=M/2+.03;A.moveTo(-w,0),A.lineTo(-w,.85),A.quadraticCurveTo(-w*.6,.9,-w*.45,1.02),A.quadraticCurveTo(0,1.18,w*.45,1.02),A.quadraticCurveTo(w*.6,.9,w,.85),A.lineTo(w,0);let L=new Zi(A,{depth:.06,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:10});P.g(L,E,0,0,-b/2-.07),P.b(M+.04,.42,.05,E,0,0,b/2+.03,.02);let I=M>1.3?2:1;for(let D=0;D<I;D++)P.b(M/I-.12,.13,.4,"cush2",I>1?(D-.5)*M/2:0,.5,-b/2+.28,.06);return P.solid(M,b+.1,.6),P}function p(u,_,x,S,M,d,E,P,b,A={}){let w=n(u,_,x,S);w.b(M,d-.08,E-.03,P,0,.08,-.015,.006),w.b(M-.04,.08,E-.08,P,0,0,-.02);for(let L=0;L<b;L++){let I=M/b,D=-M/2+I*(L+.5),F=A.drawers&&L>=b/2-1&&L<b/2+1,U=F?.62:.1;if(w.b(I-.006,d-U-.02,.02,P,D,U,E/2-.01,.004),A.panel&&w.b(I-.12,d-U-.18,.012,P,D,U+.08,E/2+.004,.008),c(w,D+(L%2?-1:1)*(I/2-.05),d*.5,E/2,1),F)for(let z=0;z<2;z++)w.b(I-.006,.24,.02,P,D,.1+z*.255,E/2-.01,.004),c(w,D,.24+z*.255,E/2,0)}return A.crown&&w.b(M+.06,.07,E+.05,P,0,d-.01,0,.02),w.solid(M,E,d),w}let m=(u,_,x,S,M,d,E,P,b="steel")=>{let A=n(u,_,x,S);A.b(M,.03,d,P,0,E-.03,0,.006);for(let w of[-1,1])for(let L of[-1,1])A.b(.04,E-.03,.04,b,w*(M/2-.05),0,L*(d/2-.05),.004);return A.solid(M,d,E),A},y=(u,_,x,S,M,d,E="leafy",P="pot")=>{let b=n(u,_,x,0,S);b.g(e(.14,.1,.24,22),P,0,.12,0),b.g(e(.125,.125,.02,20),"soil",0,.235,0);let A=[];for(let w=0;w<d;w++){let L=w*2.4,I=.35+.5*(w*37%17/17),D=M*(.45+.5*(w*53%19/19)),F=new qe(.11,D,2,6),U=F.attributes.position;for(let z=0;z<U.count;z++){let B=U.getY(z)/D+.5,W=Math.sin(Math.min(1,B*1.02)*Math.PI)*.95+.06,K=U.getX(z);U.setXYZ(z,K*W,D*(B-.32*I*B*B)*.95,Math.sin(B*1.5)*I*D*.75-Math.abs(K)*.25)}F.computeVertexNormals(),F.rotateY(L),A.push(F)}return b.g(mn(A),E,0,.23,0),b},T=(u,_,x,S,M,d,E,P,b="goldframe")=>{let A=n(u,_,x,S,M);A.b(d+.04,E+.04,.02,b,0,-E/2-.02,.011,.004),A.g(new qe(d,E,4,4),P,0,0,.0225)},v=(u,_,x,S)=>{let M=n(u,_,x,S);M.b(.38,.36,.18,"ceramic",0,.4,-.2,.03),M.b(.4,.035,.2,"ceramic",0,.755,-.2,.012);let d=new rn(.2,26,14,0,6.3,Math.PI/2,Math.PI/2);d.scale(.95,1.75,1.25),M.g(d,"ceramic",0,.4,.1),M.g(e(.11,.14,.2,20),"ceramic",0,.1,.02);let E=new Ji(.155,.035,10,28);E.scale(1,1.3,.6),M.g(E,"ceramic",0,.415,.1,Math.PI/2),M.g(e(.02,.02,.012,12),"chrome",0,.795,-.2),M.solid(.4,.65,.8)},h=(u,_,x,S,M=1)=>{let d=n(u,_,x,S),E=new rn(.25,28,12,0,6.3,Math.PI/2,Math.PI/2);E.scale(1.12,.62,.85),d.g(E,"ceramic",0,.84,.24);let P=new Ji(.235,.028,10,32);P.scale(1.12,.85,.7),d.g(P,"ceramic",0,.845,.24,Math.PI/2),d.g(e(.07,.1,.7,18),"ceramic",0,.35,.14),d.b(.5,.05,.12,"ceramic",0,.81,.05,.02),d.g(e(.012,.012,.16,10),"chrome",0,.92,.07),d.g(e(.01,.01,.12,10),"chrome",0,.99,.125,Math.PI/2),M&&(d.b(.5,.66,.02,"goldframe",0,1.25,.012,.005),d.g(new qe(.44,.6),"mirror",0,1.58,.0235)),d.solid(.5,.45,.85,0,.2)};{let u=n("W",6.22,2.45,180),_=4.3,x=-_/2,S=8,M=_/S;u.b(_,.1,.5,"black",0,0,.27),u.b(_,.74,.56,"oak",0,.1,.28,.004),u.b(_+.03,.035,.62,"granite",0,.84,.31,.008),u.b(_,.05,.02,"granite",0,.875,.011,.004);for(let b=0;b<S;b++){let A=x+M*(b+.5);if(b===2||b===6)for(let L=0;L<4;L++)u.b(M-.008,.172,.02,"oak",A,.115+L*.18,.57,.004),c(u,A,.21+L*.18,.58);else u.b(M-.008,.71,.02,"oak",A,.115,.57,.004),u.b(M-.13,.56,.012,"oak",A,.19,.583,.008),c(u,A+(b%2?-1:1)*(M/2-.05),.72,.58,1)}let d=7,E=3.75/d;u.b(3.75,.72,.32,"oak",-.27,1.5,.16,.004);for(let b=0;b<d;b++){let A=-2.145+E*(b+.5);u.b(E-.008,.7,.02,"oak",A,1.51,.33,.004),u.b(E-.13,.55,.012,"oak",A,1.585,.343,.008),c(u,A+(b%2?-1:1)*(E/2-.05),1.62,.34,1)}u.b(4.35,.06,.37,"oak",0,2.21,.185,.015);for(let b of[1.5,1.73,1.96])u.b(.5,.02,.3,"oak",1.88,b,.15,.006);u.b(.02,.72,.3,"oak",2.13,1.5,.15,.004);let P=-.55;u.b(.78,.012,.46,"steel",P,.872,.31,.02),u.b(.34,.004,.36,"stove",P-.18,.884,.31,.03),u.b(.34,.004,.36,"stove",P+.19,.884,.31,.03),u.g(e(.014,.014,.26,10),"chrome",P,1,.07),u.g(e(.011,.011,.2,10),"chrome",P,1.13,.16,Math.PI/2),u.b(.58,.02,.5,"stove",1.25,.876,.31,.01);for(let b of[-.14,.14])for(let A of[-.11,.11])u.g(e(.05,.05,.014,16),"steel",1.25+b,.902,.31+A);u.solid(_,.62,.9,0,.31)}{let u=n("W",2.72,5.5,0);u.b(.66,1.72,.64,"white",0,.03,0,.03),u.b(.655,.006,.645,"steel",0,1.2,.001,.002),u.b(.025,.35,.03,"steel",-.28,.75,.335,.008),u.b(.025,.25,.03,"steel",-.28,1.27,.335,.008),u.solid(.66,.66,1.7)}r("W",4.25,2.3,-90,2.3,3.5,"rugKitchen");{let u=n("W",4.1,3.2,-90);u.b(.95,.06,.7,"oak",0,0,0),u.b(.8,.34,.46,"stove",0,.2,0,.02),u.b(.84,.03,.5,"black",0,.54,0,.008),u.b(.5,.2,.01,"glass",0,.27,.235,.003);for(let _ of[-1,1])for(let x of[-1,1])u.b(.04,.15,.04,"stove",_*.34,.05,x*.18);u.g(e(.065,.065,2.44,20),"black",.24,1.78,0),u.g(e(.11,.11,.02,20),"black",.24,2.97,0),u.g(e(.09,.075,.11,20),"steel",-.16,.63,0),u.solid(.95,.7,.6)}f("W",4.15,4.45,-90,1.9,"stripe",{d:.8,arm:.14,base:"foam"});{let u=n("W",2.72,1.75,0);u.b(1.9,.16,.7,"brocade",0,.02,0,.05),u.b(1.9,.4,.16,"brocade",0,.18,-.26,.06);for(let _ of[-.6,0,.6])u.g(Gn(.42,.36,.12,.05,3),"cush2",_,.4,-.13,-.25);u.solid(1.9,.7,.5)}{let u=n("W",3.6,1.55,0);u.g(e(.34,.34,.02,36),"white",0,.34,0),u.g(e(.02,.02,.33,10),"steel",0,.17,0),u.g(e(.17,.2,.02,24),"steel",0,.01,0)}n("W",4.365,.2,90).b(2,.16,.14,"oak",0,2.3,.07,.01),a("W",4.3,3.9);{let u=n("W",.4,5.35,0);for(let _=0;_<5;_++)u.b(1.5,.025,.36,"lightwood",0,.1+_*.45,0);for(let _ of[-1,1])u.b(.03,2,.36,"lightwood",_*.76,0,0);for(let _=0;_<4;_++)for(let x=0;x<6;x++)(_*5+x*3)%4&&u.g(e(.05,.05,.17,14),["white","pot","wheat","steel"][(_+x)%4],-.6+x*.24,.21+_*.45,.02);u.solid(1.5,.4,2)}{let u=n("W",1.75,6.2,-90);u.b(.6,.84,.58,"steel",0,.02,0,.015),u.b(.5,.4,.01,"black",0,.28,.292,.004),u.b(.5,.02,.03,"chrome",0,.72,.3,.008),u.b(.58,.02,.55,"stove",0,.86,0,.006);for(let _ of[-.14,.14])for(let x of[-.12,.12])u.g(e(.06,.06,.016,18),"black",_,.888,x);u.solid(.6,.6,.9)}a("W",1.2,5.3),f("W",11.78,3.62,180,3.6,"velvet",{pass:1,d:.78,sh:.36,bh:.72,arm:0,cush:[[-1.1,"cush",.1],[.1,"cush2",-.1],[1,"cush",.1]]}),f("W",9.1,2.04,90,4.5,"velvet",{d:.78,sh:.36,bh:.72,arm:0,cush:[[-1.5,"cush",.1],[.3,"cush2",0],[1.3,"cush",-.1]]}),n("W",11.78,2.02,90).b(.82,.3,.8,"velvet",0,.04,0,.05).b(.82,.5,.2,"velvet",0,.26,-.28,.07),r("W",9,3.55,-90,3.9,2.1,"rugSalon"),r("W",9,5,-90,2.6,.9,"rugSalon"),m("W",10.5,3.3,0,.5,.8,.42,"white","white").b(.3,.006,.45,"cloth",0,.42,0,.002);for(let u of[0,1]){let _=n("W",8.55+u*.72,5.42,-90);for(let x=0;x<(u?1:3);x++){let S=x*.07;_.b(.44,.025,.42,"plastic",0,.42+S,0,.012);for(let M=0;M<6;M++)_.b(.045,.4,.02,"plastic",-.18+M*.072,.45+S,-.2,.008);_.b(.5,.05,.03,"plastic",0,.84+S,-.2,.014);for(let M of[-1,1])if(_.b(.04,.03,.4,"plastic",M*.24,.62+S,0,.012),_.b(.04,.2,.04,"plastic",M*.24,.43+S,.17,.01),!x)for(let d of[-1,1])_.b(.04,.43,.04,"plastic",M*.2,0,d*.18,.01)}_.solid(.5,.45,.9)}l("W",12.2,3.93,180,1.6,2.62,.72,"drape",{val:"skirtR"}),l("W",9.55,1.63,90,1.7,2.62,.72,"drape",{val:"skirtR"}),l("W",10.3,5.78,-90,1.6,2.62,.75,"drape",{val:"skirtR",lace:0});{let u=n("W",9.2,3.6,0,6.3);u.g(e(.06,.05,.03),"goldframe",0,-.015,0),u.g(e(.006,.006,.35,6),"black",0,-.19,0),u.g(new rn(.055,16,10),"black",0,-.4,0);for(let _=0;_<6;_++){let x=_/6*6.283,S=Math.cos(x)*.26,M=Math.sin(x)*.26,d=new Ji(.13,.009,6,14,Math.PI);u.g(d,"black",S/2,-.42,M/2,Math.PI,-x);let E=new rn(.085,16,8,0,6.3,0,Math.PI/2);u.g(E,"bulb",S,-.33,M,Math.PI)}}f("W",11.75,8,180,3.1,"brocade",{pass:1,d:.86,bh:.84,cush:[[-.9,"cush",.1],[.9,"cush2",-.1]]}),f("W",9.6,6.36,90,2.6,"brocade",{d:.86,bh:.84,cush:[[.8,"cush",.1],[0,"cush2",-.1]]}),m("W",11.72,6.38,90,.62,.62,.5,"lightwood","oak"),m("W",11.78,9.5,-90,.5,.5,.6,"oak","oak"),f("W",9.9,9.36,-90,2.3,"brocade",{d:.86,bh:.84}),m("W",8.35,9.5,-90,.6,.45,.7,"oak","oak");for(let[u,_,x]of[[11.72,6.38,.5],[8.35,9.5,.7]]){let S=n("W",u,_,0,3.3+x);S.g(e(.05,.07,.2,16),"pot",0,.1,0);let M=[];for(let d=0;d<34;d++){let E=d*2.4,P=.05+.13*(d*7%11/11),b=.34+.12*(d*5%7/7),A=e(.002,.002,b,3);A.translate(0,b/2,0);let w=e(.009,.004,.07,5);w.translate(0,b+.03,0);let L=mn([A,w]);L.rotateZ(P*2.2),L.rotateY(E),M.push(L)}S.g(mn(M),"wheat",0,.18,0)}r("W",9.6,7.9,0,2.6,3,"rugWinter");{let u=n("W",9.6,8.3,180);u.b(.62,.05,.62,"oak",0,.01,0),u.b(.9,.004,.9,"steel",0,.018,0,.001),u.g(e(.17,.19,.42,28),"stove",0,.36,0),u.g(e(.21,.21,.03,28),"black",0,.58,0),u.g(e(.12,.15,.08,24),"black",0,.63,0);for(let _=0;_<3;_++){let x=_*2.09;u.g(e(.012,.016,.14,8),"black",Math.cos(x)*.14,.1,Math.sin(x)*.14)}u.g(e(.055,.055,.24,18),"black",-.22,.45,0,0,0,Math.PI/2),u.g(e(.06,.06,2.5,20),"black",-.33,1.72,0),u.g(e(.1,.1,.02,20),"black",-.33,2.96,0),u.solid(.62,.62,.7)}l("W",12.2,7.89,180,1.6,2.55,.05,"drapeB",{rod:"black"}),a("W",9.9,7.2),r("W",6.4,7.75,90,1.55,3.55,"rugHall"),y("B",7.95,3.02,3.3,.75,16),T("W",7.77,7.86,180,3.3+2.42,.44,.36,"picSq");for(let[u,_,x]of[[0,8.66,1.72],[1,8.97,1.56],[2,9.29,1.4]])T("W",7.77,_,180,3.3+x,.25,.36,"pic"+u,"white");{let u=n("W",7.77,7.02,180,3.3+1.55);for(let _=0;_<4;_++){let x=new sn(.1,.1,.012,4);u.g(x,"mirror",-.2+_*.13,_%2?.03:-.03,.008,Math.PI/2)}}T("B",6.2,2.25,0,3.3+1.6,.34,.85,"picTall","goldframe"),n("B",6.75,.95,0).b(.55,.012,.95,"foam",0,.022,0,.004),a("W",6.5,7.7),r("B",7.05,5.65,90,1.1,4.2,"rugCorr");{let u=n("B",8.1,4.25,180);u.b(1.25,.82,.6,"white",0,.03,0,.03),u.b(1.26,.07,.62,"white",0,.85,0,.02),u.b(.14,.02,.02,"steel",0,.84,.32,.006),u.solid(1.25,.62,.9)}p("B",8.13,5.55,180,1.1,2.05,.56,"lightwood",2);{let u=n("B",7.85,7.71,-90);u.b(1,.8,.44,"black",0,0,0,.01);for(let _ of[-1,1])u.b(.47,.6,.02,"black",_*.245,.08,.22,.006),c(u,_*.06,.45,.23,1);u.b(.8,.9,.03,"oak",0,.95,-.2,.008),u.g(new qe(.68,.78),"mirror",0,1.4,-.183),u.solid(1,.44,.85)}{let u=n("B",6.75,7.95,-90);for(let _ of[-1,1])u.b(.42,.5,.03,"wood",_*.215,2.3,.01,.008),u.b(.28,.36,.014,"wood",_*.215,2.37,.03,.01),c(u,_*.04,2.55,.03,1)}a("B",7.1,5),g("B",2.75,3.86,90,1.05,"blanketP","black"),g("B",4.3,3.86,90,1.05,"blanketP","black");{let u=n("B",3.53,3.03,90);u.b(.42,.5,.42,"black",0,0,0,.01);for(let _=0;_<2;_++)u.b(.38,.2,.02,"black",0,.04+_*.23,.21,.005),c(u,0,.14+_*.23,.215);u.solid(.42,.42,.5)}p("B",3.3,6.1,-90,2.9,2.4,.6,"black",6,{panel:1});{let u=n("B",5.88,4.35,180);u.b(.9,1.9,.3,"wood",0,0,0,.006);for(let _=0;_<5;_++){u.b(.82,.3,.012,"black",0,.1+_*.36,.146,.002);for(let x=0;x<13;x++){let S=.18+.07*((x*7+_*3)%5)/5;u.b(.045,S,.18,["cush","pv","wheat","leafy","white","pot"][(x*5+_)%6],-.37+x*.06,.1+_*.36,.1,.003)}}u.solid(.9,.35,1.9)}r("B",3.9,5.15,90,3.6,1.1,"rugPink"),l("B",1.83,4.55,0,1.4,2.55,.05,"drapeY",{rod:"goldframe"}),a("B",3.9,4.7),m("B",3.5,6.95,90,2.7,.72,.76,"lightwood","black"),m("B",2.25,9.2,0,2.2,.7,.75,"black","black");{let u=n("B",3.15,9.2,180);u.b(.48,.07,.46,"black",0,.44,0,.03),u.b(.44,.55,.06,"black",0,.58,-.22,.03),u.g(e(.025,.025,.3,12),"steel",0,.28,0);for(let _=0;_<5;_++){let x=_*1.257;u.b(.04,.03,.28,"black",0,0,0),u.g(new rn(.03,10,8),"black",Math.cos(x)*.25,.03,Math.sin(x)*.25)}u.solid(.5,.5,.9)}for(let u of[8.6,9.75]){let _=n("B",5.6,u,180);for(let x=0;x<5;x++)_.b(1,.03,.38,"white",0,.15+x*.46,0,.003);for(let x of[-1,1])for(let S of[-1,1])_.b(.035,2.1,.035,"white",x*.49,0,S*.18,.002);_.solid(1,.4,2)}{let u=n("B",3.9,8.9,0,6.3);u.b(.34,.05,.34,"white",0,-.05,0,.01),u.b(.3,.01,.3,"bulb",0,-.06,0,.003)}{let u=n("B",6.95,10.85,-90),_=1.7,x=.74,S=.56;u.b(_,S-.04,.05,"bath",0,0,x/2-.02,.004),u.b(_,.05,.09,"ceramic",0,S-.05,x/2-.045,.02),u.b(_,.05,.09,"ceramic",0,S-.05,-x/2+.045,.02);for(let P of[-1,1])u.b(.1,.05,x,"ceramic",P*(_/2-.05),S-.05,0,.02);let M=new rn(1,36,14,0,6.3,Math.PI/2,Math.PI/2);M.scale(_/2-.07,S-.1,x/2-.06);let d=M.index.array;for(let P=0;P<d.length;P+=3){let b=d[P];d[P]=d[P+1],d[P+1]=b}let E=M.attributes.normal;for(let P=0;P<E.count;P++)E.setXYZ(P,-E.getX(P),-E.getY(P),-E.getZ(P));u.g(M,"ceramic",0,S-.02,0),u.solid(_,x,S)}v("B",8.12,10,180),h("B",8.43,9.1,180);{let u=n("B",8.42,10.9,180);u.g(e(.011,.011,1.1,10),"chrome",0,1.5,.05),u.g(e(.07,.05,.03,18),"chrome",0,2.02,.16),u.g(e(.01,.01,.12,8),"chrome",0,2.04,.1,Math.PI/2),u.b(.2,.05,.06,"chrome",0,.95,.04,.015)}for(let u of[8.55,9.25]){let _=n("B",6.24,u,0);_.b(.6,.84,.58,"white",0,.01,0,.02),_.g(e(.17,.17,.012,30),"steel",0,.45,.292,Math.PI/2),_.g(e(.14,.14,.014,30),"stove",0,.45,.294,Math.PI/2),_.b(.62,.012,.6,"cloth",0,.852,0,.004),_.solid(.6,.6,.85)}{let u=n("B",7.1,9.6,0,5.55);u.b(.3,.04,.3,"white",0,-.045,0,.01),u.b(.26,.01,.26,"bulb",0,-.055,0,.003)}{let u=n("B",10.5,6.66,90)}p("B",10.62,6.72,90,1.75,2.15,.6,"black",4,{panel:1,crown:1,drawers:1}),p("B",8.82,8.03,0,.95,1.95,.55,"lightwood",2,{drawers:1}),g("B",9.66,9.45,0,1.6,"blanketF","black");{let u=n("B",8.78,10.62,0);u.b(.5,.55,.42,"black",0,0,0,.01);for(let _=0;_<2;_++)u.b(.46,.22,.02,"black",0,.04+_*.25,.21,.005),c(u,0,.15+_*.25,.215);u.solid(.5,.42,.55)}r("B",10.6,8.7,0,1.9,2.7,"rugParents"),l("B",12.59,9.1,180,1.4,2.55,.05,"drapeP",{rod:"goldframe"}),a("B",10.5,8.6);{let u=n("B",9.12,6.4,90);for(let _ of[-1,1])u.b(.42,.5,.03,"wood",_*.215,2.28,.01,.008),u.b(.28,.36,.014,"wood",_*.215,2.35,.03,.01)}v("W",11.85,10.7,180),h("W",10.9,9.93,90),v("W",2.62,7.3,0),h("W",3.7,6.06,90),a("B",9.9,5.3),a("W",3.4,6.8);for(let u=0;u<4;u++)for(let _=0;_<2;_++){let x=n("B",4.95+u%2*0+Math.floor(u/2)*.56,1.72+u%2*.58,0,6.65+_*.33);x.b(.5,.28,.44,_?"hive2":"hive",0,.02,0,.006),x.b(.53,.03,.47,"steel",0,.3,0,.005),x.b(.3,.02,.01,"black",0,.05,.222,.001)}i.solids.push({a:pn("B").p(5,1.98),b:pn("B").p(5.6,1.98),r:.5,z0:6.65,z1:6.65+1,furn:1}),a("B",5.4,1.2,8.48),i.colors={oak:[192,142,92],black:[28,24,23],brocade:[110,84,56],velvet:[196,170,132],stripe:[140,112,86],cush:[128,30,34],skirt:[226,219,204],ceramic:[244,243,238],white:[236,234,228],drape:[200,178,142],drapeB:[146,104,78],drapeP:[232,188,160],drapeY:[226,202,140],skirtR:[120,26,30],rugHall:[70,70,40],rugCorr:[62,68,44],rugSalon:[185,150,115],rugWinter:[135,124,112],rugKitchen:[66,74,58],rugParents:[74,76,60],rugPink:[217,169,138],blanketP:[170,80,110],blanketF:[226,190,182],lightwood:[208,174,128],plastic:[214,194,158],leafy:[52,92,44],wheat:[190,156,96],granite:[34,34,36],hive:[206,202,186],cush2:[214,198,170],foam:[120,104,86]}}var Fe=i=>document.querySelector(i),kr=matchMedia("(pointer:coarse)").matches,nd=new URLSearchParams(location.search),Gr=i=>new Promise((t,e)=>new yr().load(i,t,void 0,e)),zc=(i,t)=>(Fe("#lt").textContent=i,Fe("#lb").style.width=t+"%",new Promise(e=>setTimeout(e,20))),We;async function l_(){await zc("\u0639\u0645 \u062C\u0647\u0651\u0632 \u0627\u0644\u062E\u0627\u0645\u0627\u062A",8),We=new Jo({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!nd.get("shot")}),We.setPixelRatio(Math.min(devicePixelRatio,2)),We.toneMapping=Ar,We.shadowMap.enabled=!0,We.shadowMap.type=$i,We.shadowMap.autoUpdate=!1,Fe("#view").appendChild(We.domElement);let i=We.domElement,t=new js,e=new hn(62,1,.05,3e3),[n,s,r,a,o]=await Promise.all([Gr("pano.jpg"),Gr("ground.jpg"),Gr("lm_day.webp").catch(()=>null),Gr("lm_lamp.webp").catch(()=>null),fetch("vbake.bin").then(k=>k.ok?k.arrayBuffer():null).catch(()=>null)]),l=ju(kr);await Promise.all(["pic0","pic1","pic2","picTall","picSq","rugHall","rugSalon","brocade"].map(async k=>{try{let nt=await Gr(k+".webp");nt.colorSpace=Pe,nt.anisotropy=8;let et=l[k];k==="brocade"&&(nt.wrapS=nt.wrapT=Jn,nt.repeat.set(1/.62,1/.62)),et.map=nt,et.needsUpdate=!0}catch{}})),await zc("\u0639\u0645 \u0646\u0628\u0646\u064A \u0627\u0644\u0628\u064A\u062A",45);let c=Ju();Oc&&Oc(c),c.ch.pack(26,2048),n.colorSpace=Pe,n.mapping=ji;let f=new Fs(We);t.environment=f.fromEquirectangular(n).texture;let g=new Qo(n,5,260,96);g.position.set(4,4.75,-3),g.rotation.y=Math.PI/2,t.environmentRotation.y=Math.PI/2,g.material.toneMapped=!1,g.material.fog=!1,t.add(g),s.colorSpace=Pe,s.anisotropy=8,s.repeat.set(1/44,1/44),s.offset.set(20/44,24/44),s.wrapS=s.wrapT=wn,l.ground=new Ne({map:s,roughness:.95,transparent:!0,color:14078660});let p=l.render.normalMap,m={uDay:{value:1},uLamp:{value:0},uAmb:{value:new se(0,0,0)},uTint:{value:new se(1,1,1)},lm2:{value:a},uSpec:{value:1}},y=14;if(r)for(let k of[r,a])k.channel=1,k.flipY=!1,k.generateMipmaps=!1,k.minFilter=Ye,k.colorSpace=kn;let T=(k,nt)=>(k.onBeforeCompile=et=>{Object.assign(et.uniforms,m),k.userData.bulb&&(et.fragmentShader=et.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.82,.58)*uLamp*9.;")),nt==="v"&&(et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 litD;attribute vec3 litN;varying vec3 vLD;varying vec3 vLN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLD=litD*litD*`+y+".;vLN=litN*litN*"+y+".;")),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
uniform float uDay,uLamp,uSpec;uniform vec3 uAmb,uTint;`+(nt==="v"?"varying vec3 vLD;varying vec3 vLN;":"uniform sampler2D lm2;")).replace("#include <lights_fragment_maps>",`
#if defined( RE_IndirectDiffuse )
 vec3 eD,eN;
 ${nt==="v"?"eD=vLD;eN=vLN;":"eD=texture2D(lightMap,vLightMapUv).rgb;eN=texture2D(lm2,vLightMapUv).rgb;eD*=eD*"+y+".;eN*=eN*"+y+".;"}
 vec3 bakedE=eD*uDay*uTint+eN*uLamp+uAmb; irradiance+=bakedE;
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
 vec3 envR=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);${k.userData.inn?"envR=vec3(1.,.95,.87)*dot(envR,vec3(.2,.5,.3))*.55;":""}
 radiance+=envR*min(1.,dot(bakedE,vec3(.3))*.55)*uSpec;
#endif`),(k===l.ground||k.userData.ground)&&(et.fragmentShader=et.fragmentShader.replace("#include <opaque_fragment>",`vec2 gp=abs(vMapUv-.5)*2.;diffuseColor.a=smoothstep(.98,.86,max(gp.x,gp.y));
#include <opaque_fragment>`))},k.customProgramCacheKey=()=>nt+(k===l.ground?"g":"")+(k.userData.bulb?"b":"")+(k.userData.inn?"i":""),k);for(let k in l)l[k].shadowSide=Rn;let v={};l.bulb.userData.bulb=1;let h=(k,nt)=>{let et=k+(nt?"#":"");if(!v[et]){let yt=l[k].clone();yt.userData={...l[k].userData,inn:nt},v[et]=T(yt,"v")}return v[et]};if(r)for(let k in l)(!l[k].transparent||k==="ground")&&(l[k].lightMap=r,T(l[k],"l"));let u={ground:new Qe,first:new Qe,roof:new Qe,col:new Qe,furn:new Qe};for(let k in u)t.add(u[k]);let _=c.ch.geometries();for(let k in _){let[nt,et]=k.split("|");if(!l[nt]){console.error("mat",nt);continue}let yt=new Oe(_[k],l[nt]);yt.castShadow=nt!=="ground",yt.receiveShadow=!0,yt.name=k,u[et].add(yt),nt==="ground"&&(yt.renderOrder=-1)}let x=o?new Uint8Array(o):null,S=0,M=(k,nt)=>{let et=k.attributes.position.count,yt,Yt;x&&S+et*6<=x.length?(yt=x.slice(S,S+et*3),Yt=x.slice(S+et*3,S+et*6)):(yt=new Uint8Array(et*3).fill(110),Yt=new Uint8Array(et*3).fill(110)),S+=et*6,nt&&(yt=new Uint8Array(et*3).fill(72),Yt=new Uint8Array(et*3).fill(72)),k.setAttribute("litD",new Ce(yt,3,!0)),k.setAttribute("litN",new Ce(Yt,3,!0))},d={};for(let k of c.parts){let nt=k.geo.index?k.geo:mn([k.geo]);M(nt,l[k.mat].transparent);let et=k.mat+"|"+k.g;(d[et]=d[et]||[]).push(nt)}let E=k=>{let nt=mn(k);for(let et of["litD","litN"]){let yt=new Uint8Array(nt.attributes.position.count*3),Yt=0;for(let he of k)yt.set(he.attributes[et].array,Yt),Yt+=he.attributes[et].array.length;nt.setAttribute(et,new Ce(yt,3,!0))}return nt};for(let k in d){let[nt,et]=k.split("|"),yt=l[nt].transparent,Yt=new Oe(E(d[k]),h(nt,et==="furn"));Yt.castShadow=!yt,Yt.receiveShadow=!yt,yt&&(Yt.renderOrder=2),u[et].add(Yt)}let P=[],b=[];for(let k of c.doors){let nt=new Qe;nt.position.copy(k.hinge),nt.rotation.y=k.ang;let et=$u(k.kind,k.w,k.h);for(let yt in et){let Yt=mn(et[yt]);M(Yt,l[yt].transparent);let he=new Oe(Yt,h(yt));he.castShadow=!l[yt].transparent,he.receiveShadow=he.castShadow,he.userData.door=k,nt.add(he),b.push(he)}u[k.g].add(nt),k.obj=nt,k.t=0,k.open=0,P.push(k),k.center=k.hinge.clone().add(new V(Math.cos(k.ang)*k.w*.5,1,-Math.sin(k.ang)*k.w*.5))}let A=k=>{if(k){for(let nt of P)nt.pair===k&&nt.dir&&(nt.open=nt.open?0:1);for(let nt of c.solids)nt.door===k&&(nt.off=!nt.off)}},w=el(t,t.environment);el.grass(s.image);let L=new Er(16777215,5),I=kr?2048:4096;L.castShadow=!0,L.shadow.mapSize.set(I,I),Object.assign(L.shadow.camera,{left:-15,right:15,top:14,bottom:-14,near:1,far:70}),L.shadow.bias=-4e-4,L.shadow.normalBias=.018,L.shadow.radius=2,t.add(L,L.target),L.target.position.set(8,2,-8);let D=new Tr(16777215,r?0:1.6);t.add(D);let F="day",U=1,z=!0,B=(k,nt)=>new V(Math.cos(nt)*k[0],Math.sin(nt),-Math.cos(nt)*k[1]).normalize();function W(k){F=k;let nt=Math.PI/180;document.querySelectorAll("[data-tod]").forEach(yt=>yt.setAttribute("aria-pressed",yt.dataset.tod===k));let et={day:{d:B([-.973,.23],31*nt),i:5.2,c:[1,.88,.7],day:1,lamp:.3,sky:[1,1,1],tint:[1,1,1],sp:1,env:1},sunset:{d:B([-.55,-.83],9*nt),i:3.4,c:[1,.5,.2],day:.38,lamp:.6,sky:[.78,.5,.4],tint:[1.15,.85,.8],sp:.5,env:1},night:{d:B([.4,-.9],50*nt),i:.05,c:[.5,.65,1],day:.008,lamp:1,sky:[.022,.032,.06],tint:[.6,.8,1.4],sp:.25,env:1}}[k];L.position.copy(L.target.position).addScaledVector(et.d,38),L.intensity=et.i,L.color.setRGB(...et.c),m.uDay.value=et.day,m.uLamp.value=et.lamp,m.uTint.value.setRGB(...et.tint),m.uSpec.value=et.sp,w.setLight({day:.8,sunset:.35,night:.02}[k]),g.material.color.setRGB(...et.sky),We.shadowMap.needsUpdate=!0;for(let yt of["glass"])v[yt]&&(v[yt].envMapIntensity=et.sp*1.5);K()}let K=()=>{let k=z?0:(F==="night"?.25:1.1)*(F==="sunset"?.5:1);m.uAmb.value.setRGB(k,k*1.02,k*1.08)},J=1;try{J=+localStorage.getItem("inv")||1}catch{}let at="orbit",X=!1,Q={t:new V(6.5,3.4,-6),az:-.62,pol:1.34,r:27},lt={p:new V(6.4,3.3,-7.8),yaw:0,pit:0,vz:0};Fe("#b-inv").onclick=()=>{J=-J;try{localStorage.setItem("inv",J)}catch{}};let _t=(k,nt)=>Fe(k).setAttribute("aria-pressed",nt);function ct(k){z=k,u.roof.visible=k,_t("#b-roof",!k),We.shadowMap.needsUpdate=!0,K()}let zt=!1;function _e(k){zt=k,u.first.visible=!k,u.furn.visible=!k,u.roof.visible=!k&&z;for(let nt of u.ground.children)nt.visible=!k||nt.name.startsWith("ground");_t("#b-col",k),We.shadowMap.needsUpdate=!0,k&&at!=="orbit"&&Ut("orbit"),It()}function Ut(k){at=k,_t("#b-out",k==="orbit"),_t("#b-in",k==="walk"),document.body.classList.toggle("walk",k==="walk"),k==="walk"&&(zt&&_e(!1),z||ct(!0)),Fe("#tip").textContent=k==="walk"?kr?"\u062D\u0631\u0651\u0643 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0644\u062A\u0645\u0634\u064A\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0627\u0634\u0629 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D.":"\u0627\u0645\u0634\u0650 \u0628\u0627\u0644\u0623\u0633\u0647\u0645 \u0623\u0648 WASD\u060C \u0648\u0627\u0633\u062D\u0628 \u0627\u0644\u0645\u0627\u0648\u0633 \u0644\u062A\u062A\u0637\u0644\u0651\u0639. \u0627\u0643\u0628\u0633 \u0639\u0627\u0644\u0628\u0627\u0628 \u0644\u064A\u0641\u062A\u062D \u0623\u0648 \u064A\u0633\u0643\u0651\u0631.":"\u0627\u0633\u062D\u0628 \u0644\u062A\u0644\u0641\u0651 \u062D\u0648\u0644 \u0627\u0644\u0628\u064A\u062A\u060C \u0648\u0642\u0631\u0651\u0628 \u0628\u0627\u0644\u0639\u062C\u0644\u0629 \u0623\u0648 \u0628\u0623\u0635\u0628\u0639\u064A\u0646.",It()}let Lt=(k,nt,et,yt)=>{let Yt=ue(k,nt,et);lt.p.copy(Yt);let he=ue(yt[0],yt[1],et);lt.yaw=Math.atan2(-(he.x-Yt.x),-(he.z-Yt.z)),lt.pit=-.04,Ut("walk")},Ot=(k,nt,et)=>si([k,nt,et]),j=[["\u0645\u0646 \u0627\u0644\u0637\u0631\u064A\u0642",()=>Lt(-3,-9,0,[5,2])],["\u062A\u062D\u062A\u060C \u0639\u0646\u062F \u0627\u0644\u062F\u0631\u062C",()=>Lt(...Ot(5.6,2.05,"B"),0,Ot(2,2.05,"B"))],["\u0627\u0644\u0645\u062F\u062E\u0644",()=>Lt(...Ot(5.5,.9,"B"),3.3,Ot(9,1.2,"B"))],["\u0627\u0644\u0643\u0648\u0631\u064A\u062F\u0648\u0631",()=>Lt(6.9,9.1,3.3,[6.2,5.9])],["\u0627\u0644\u0645\u0637\u0628\u062E",()=>Lt(5.7,5.3,3.3,[3.6,.5])],["\u0627\u0644\u0645\u0648\u0646\u0629",()=>Lt(1.8,4.6,3.3,[.6,6.4])],["\u0627\u0644\u0635\u0627\u0644\u0648\u0646",()=>Lt(7.1,5.2,3.3,[11.5,2.2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0634\u062A\u064A",()=>Lt(8.5,8,3.3,[12,7.6])],["\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629",()=>Lt(13.6,10.4,3.3,[14,2])],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0628\u0646\u062A",()=>Lt(...Ot(5.6,5.6,"B"),3.3,Ot(2,4.2,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0635\u0628\u064A",()=>Lt(...Ot(5.4,7,"B"),3.3,Ot(2.4,10.4,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",()=>Lt(...Ot(6.5,8.5,"B"),3.3,Ot(7.3,11,"B"))],["\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0647\u0644",()=>Lt(...Ot(9,7.1,"B"),3.3,Ot(12,9.6,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0623\u0647\u0644",()=>Lt(...Ot(9.3,5.8,"B"),3.3,Ot(10.6,5,"B"))],["\u062D\u0645\u0627\u0645 \u0627\u0644\u0636\u064A\u0648\u0641",()=>Lt(4.3,6.6,3.3,[2.3,7.1])],["\u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0648\u0642",()=>Lt(...Ot(5,.8,"B"),6.65,Ot(5.4,2.6,"B"))],["\u0627\u0644\u0633\u0637\u062D",()=>Lt(5,7.4,6.65,[4,0])]];Fe("#rooms").replaceChildren(...j.map(([k,nt])=>{let et=document.createElement("button");return et.textContent=k,et.onclick=()=>{nt();let yt=k==="\u0627\u0644\u0628\u0631\u0646\u062F\u0629 \u0627\u0644\u0643\u0628\u064A\u0631\u0629"},et}));let mt=Fe("#labels"),ft=[];function It(){mt.replaceChildren(),ft=[];let k=(nt,et,yt)=>{let Yt=document.createElement("div");Yt.className="lab "+(yt||""),Yt.innerHTML=et,mt.append(Yt),ft.push({p:nt,d:Yt})};if(zt)for(let nt of c.cols)k(ue(nt.c[0],nt.c[1],3.15),`<b>${nt.n}</b>`,"s");else if(X)for(let nt of Di.rooms){let et=si(nt.at);k(ue(et[0],et[1],3.3+(at==="walk"?1.5:1)),`<b>${nt.name}</b><span dir="ltr">${nt.size}</span>`)}}let xt=new V;function pt(k,nt){for(let{p:et,d:yt}of ft){xt.copy(et).project(e);let Yt=at==="walk"&&(et.distanceTo(e.position)>6||Math.abs(et.y-e.position.y)>1.6);if(xt.z>1||Yt){yt.style.display="none";continue}yt.style.display="",yt.style.transform=`translate(-50%,-50%) translate(${(xt.x+1)/2*k}px,${(1-xt.y)/2*nt}px)`}}let ot={};addEventListener("keydown",k=>{k.target.tagName!=="INPUT"&&(ot[k.code]=1,k.code==="KeyE"&&vt(),k.code.startsWith("Arrow")&&k.preventDefault())}),addEventListener("keyup",k=>ot[k.code]=0),addEventListener("blur",()=>{for(let k in ot)ot[k]=0});let Et=new Map,Bt=0,Wt=0;i.addEventListener("pointerdown",k=>{i.setPointerCapture(k.pointerId),Et.set(k.pointerId,[k.clientX,k.clientY]),Bt=0,Wt=0}),i.addEventListener("pointermove",k=>{let nt=Et.get(k.pointerId);if(!nt)return;let et=k.clientX-nt[0],yt=k.clientY-nt[1];if(Bt+=Math.abs(et)+Math.abs(yt),Et.set(k.pointerId,[k.clientX,k.clientY]),Et.size===2&&at==="orbit"){let[Yt,he]=[...Et.values()],Zt=Math.hypot(Yt[0]-he[0],Yt[1]-he[1]);Wt&&(Q.r=Math.max(7,Math.min(70,Q.r*Wt/Zt))),Wt=Zt;return}if(at==="orbit")Q.az+=et*.006*J,Q.pol=Math.max(.12,Math.min(1.5,Q.pol-yt*.005));else{let Yt=kr?.0052:.0036;lt.yaw-=et*Yt*J,lt.pit=Math.max(-1.3,Math.min(1.3,lt.pit+yt*Yt))}});let O=k=>{Et.delete(k.pointerId),Wt=0,Bt<7&&k.type==="pointerup"&&ae(k.clientX,k.clientY)};i.addEventListener("pointerup",O),i.addEventListener("pointercancel",O),i.addEventListener("wheel",k=>{k.preventDefault(),at==="orbit"&&(Q.r=Math.max(7,Math.min(70,Q.r*Math.exp(k.deltaY*.001))))},{passive:!1});let te=new wr;function ae(k,nt){let et=i.getBoundingClientRect();te.setFromCamera(new Mt((k-et.left)/et.width*2-1,1-(nt-et.top)/et.height*2),e);let yt=te.intersectObjects(b,!1)[0];yt&&(at==="orbit"||yt.distance<5)&&A(yt.object.userData.door.pair)}let fe=null,vt=()=>fe&&A(fe.pair);Fe("#b-door").onclick=vt;let ve={x:0,y:0,id:null},Xt=Fe("#stick"),Kt=Fe("#stick i");Xt.addEventListener("pointerdown",k=>{Xt.setPointerCapture(k.pointerId),ve.id=k.pointerId,N(k)});let N=k=>{if(ve.id!==k.pointerId)return;let nt=Xt.getBoundingClientRect(),et=nt.width/2,yt=(k.clientX-nt.left-et)/et,Yt=(k.clientY-nt.top-et)/et,he=Math.hypot(yt,Yt);he>1&&(yt/=he,Yt/=he),ve.x=yt,ve.y=Yt,Kt.style.transform=`translate(${yt*et*.55}px,${Yt*et*.55}px)`};Xt.addEventListener("pointermove",N);for(let k of["pointerup","pointercancel"])Xt.addEventListener(k,()=>{ve.id=null,ve.x=ve.y=0,Kt.style.transform=""});let R=(k,nt,et)=>{let yt=!1;for(let Yt=0,he=et.length-1;Yt<et.length;he=Yt++){let Zt=et[Yt],Ie=et[he];Zt[1]>nt!=Ie[1]>nt&&k<(Ie[0]-Zt[0])*(nt-Zt[1])/(Ie[1]-Zt[1])+Zt[0]&&(yt=!yt)}return yt},q=Di.frames.B,ut=Math.cos(q.deg*Math.PI/180),rt=Math.sin(q.deg*Math.PI/180),St=(k,nt)=>{let et=k-q.o[0],yt=nt-q.o[1];return[ut*et+rt*yt,-rt*et+ut*yt]};function Tt(k,nt,et){let yt=et>=-.5?0:-9,[Yt,he]=St(k,nt);for(let Zt of c.ramps)if(he>Zt.y[0]-.08&&he<Zt.y[1]+.08&&Yt>Zt.x0-.02&&Yt<Zt.x1+.02){let Ie=Zt.z0+(Zt.z1-Zt.z0)*(Yt-Zt.x0)/(Zt.x1-Zt.x0);Ie<=et+.45&&Ie>yt&&(yt=Ie)}for(let Zt of c.floors)Zt.z<=et+.45&&Zt.z>yt&&R(k,nt,Zt.p)&&(yt=Zt.z);return yt}let it=.2;function st(k){for(let nt=0;nt<3;nt++)for(let et of c.solids){if(et.off||et.z1<k.y+.42||et.z0>k.y+1.65)continue;let yt=et.a[0],Yt=et.a[1],he=et.b[0]-yt,Zt=et.b[1]-Yt,Ie=k.x,ln=-k.z,In=Math.max(0,Math.min(1,((Ie-yt)*he+(ln-Yt)*Zt)/(he*he+Zt*Zt||1))),Vn=Ie-yt-he*In,Hn=ln-Yt-Zt*In,dn=Math.hypot(Vn,Hn),Fi=et.r+it;if(dn<Fi){let Bi=Fi-dn;dn<1e-5&&(Vn=-Zt,Hn=he,dn=Math.hypot(Vn,Hn)||1),k.x+=Vn/dn*Bi,k.z-=Hn/dn*Bi}}}let bt=(k,nt,et)=>{if(et>3.3-.4&&et<6.3){for(let yt of Di.rooms)if(yt._p=yt._p||yt.poly.map(si),R(k,nt,yt._p))return yt}return null},Ft=(k,nt)=>Fe(k).onclick=nt;Ft("#b-out",()=>Ut("orbit")),Ft("#b-in",()=>Lt(...Ot(5.5,.9,"B"),3.3,Ot(9,1.2,"B"))),Ft("#b-roof",()=>{at==="walk"&&Ut("orbit"),ct(!z),z||(Q.pol=Math.min(Q.pol,.62))}),Ft("#b-col",()=>_e(!zt)),Ft("#b-meas",()=>{X=!X,_t("#b-meas",X),X&&at==="orbit"&&z&&(ct(!1),Q.pol=Math.min(Q.pol,.5)),It()}),document.querySelectorAll("[data-tod]").forEach(k=>k.onclick=()=>W(k.dataset.tod)),Fe("#b-alld").onclick=()=>{let k=P.some(et=>et.open);new Set(P.filter(et=>et.pair&&et.dir&&(k?et.open:!et.open)).map(et=>et.pair)).forEach(A)};let G=()=>{let k=Fe("#view").clientWidth,nt=Fe("#view").clientHeight;We.setSize(k,nt),e.aspect=k/nt,e.updateProjectionMatrix()};new ResizeObserver(G).observe(Fe("#view")),G(),W("day"),Ut("orbit");let tt=0,dt=performance.now(),gt=1.62,wt=1.35,Pt=new V,qt=Math.min(devicePixelRatio,2),ht=0,ne=0,Vt=Math.min(devicePixelRatio,kr?2.6:2);function At(k,nt){let et=k-dt,yt=Math.min(.05,et/1e3);if(dt=k,!nt&&et<250&&(ht+=et,++ne===50)){let Zt=ht/50;ht=ne=0;let Ie=Zt>24?Math.max(1.1,qt*.85):Zt<18?Math.min(Vt,qt*1.1):qt;Math.abs(Ie-qt)>.04&&(Zt>24&&(At.cap=qt*.9),qt=Math.min(Ie,At.cap||9),We.setPixelRatio(qt))}let Yt=!1;for(let Zt of P)if(Math.abs(Zt.t-Zt.open)>.001){Zt.t+=Math.sign(Zt.open-Zt.t)*Math.min(Math.abs(Zt.open-Zt.t),yt*1.9);let Ie=Zt.t*Zt.t*(3-2*Zt.t);Zt.kind==="fold"?Zt.obj.scale.x=1-.82*Ie:Zt.obj.rotation.y=Zt.ang+Zt.dir*Ie*1.62,Yt=!0}Yt&&(We.shadowMap.needsUpdate=!0);let he;if(at==="orbit")Pt.set(Math.sin(Q.az)*Math.sin(Q.pol),Math.cos(Q.pol),Math.cos(Q.az)*Math.sin(Q.pol)),e.position.copy(Q.t).addScaledVector(Pt,Q.r*Math.max(1,1.15/e.aspect)),e.position.y<.6&&(e.position.y=.6),e.lookAt(Q.t),e.fov!==42&&(e.fov=42,e.updateProjectionMatrix()),he=1.35,fe=null;else{let Zt=innerHeight>innerWidth?78:66;e.fov!==Zt&&(e.fov=Zt,e.updateProjectionMatrix());let Ie=(ot.KeyD||ot.ArrowRight?1:0)-(ot.KeyA||ot.ArrowLeft?1:0)+ve.x,ln=(ot.KeyW||ot.ArrowUp?1:0)-(ot.KeyS||ot.ArrowDown?1:0)-ve.y,In=Math.hypot(Ie,ln);In>1&&(Ie/=In,ln/=In);let Vn=(ot.ShiftLeft?5.2:3.5)*yt,Hn=Math.sin(lt.yaw),dn=Math.cos(lt.yaw),Fi=(Ie*dn-ln*Hn)*Vn,Bi=(-Ie*Hn-ln*dn)*Vn,oi=2;for(let gi=0;gi<oi;gi++)lt.p.x+=Fi/oi,lt.p.z+=Bi/oi,st(lt.p);let nl=Tt(lt.p.x,-lt.p.z,lt.p.y),Oi=nl-lt.p.y;lt.p.y+=Math.abs(Oi)<.5?Oi*Math.min(1,yt*12):Math.sign(Oi)*Math.min(Math.abs(Oi),yt*6),tt+=Math.min(1,In)*yt*11,e.position.set(lt.p.x,lt.p.y+gt+Math.sin(tt)*.012,lt.p.z),e.rotation.set(lt.pit,lt.yaw,0,"YXZ");let zi=bt(lt.p.x,-lt.p.z,lt.p.y);Fe("#where").textContent=zi?zi.name:lt.p.y>6.65-.5?"\u0627\u0644\u0633\u0637\u062D":"",he=zi&&!zi.out?F==="day"?3.1:F==="sunset"?2.4:1.5:1.35,fe=null;let Vr=1.7;for(let gi of P)if(gi.pair){let Hr=gi.center.distanceTo(new V(lt.p.x,lt.p.y+1,lt.p.z));Hr<Vr&&(Vr=Hr,fe=gi)}Fe("#b-door").hidden=!fe,fe&&(Fe("#b-door").textContent=fe.open?"\u0633\u0643\u0651\u0631 \u0627\u0644\u0628\u0627\u0628":"\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u0627\u0628")}at==="orbit"&&(Fe("#b-door").hidden=!0),wt+=(he-wt)*(nt?1:Math.min(1,yt*2.5)),We.toneMappingExposure=wt,We.render(t,e),pt(i.clientWidth,i.clientHeight)}await zc("\u062E\u0644\u0635\u0646\u0627",100),window.__h={go:Lt,c:Ot,setMode:Ut,setRoof:ct,setCols:_e,setTime:W,toggle:A,doors:P,orb:Q,pl:lt,tick:At,spots:j,keys:ot,house:c,renderer:We,scene:t,cam:e,ground:Tt,collide:st,ready:!0},nd.get("shot")?At(performance.now(),!0):We.setAnimationLoop(k=>At(k)),document.body.classList.add("ready")}l_().catch(i=>{console.error(i),Fe("#lt").textContent="\u0645\u0627 \u0642\u062F\u0631 \u0627\u0644\u0645\u062A\u0635\u0641\u0651\u062D \u064A\u0641\u062A\u062D \u0627\u0644\u0640 3D. \u062C\u0631\u0651\u0628 Chrome \u0623\u0648 Safari \u0645\u062D\u062F\u0651\u062B. ("+(i&&i.message||i)+")"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
