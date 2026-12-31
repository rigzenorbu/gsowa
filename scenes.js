(()=>{var eh=0,Aa=1,nh=2;var oi=1,ih=2,Oi=3,Xn=0,Ae=1,Rn=2,ai=0,bi=1,Sa=2,wa=3,Ta=4,sh=5;var ci=100,rh=101,oh=102,ah=103,ch=104,hh=200,lh=201,uh=202,dh=203,ya=204,_a=205,fh=206,Eh=207,ph=208,gh=209,Dh=210,mh=211,xh=212,Rh=213,Mh=214,dr=0,fr=1,Er=2,Qi=3,pr=4,gr=5,Dr=6,mr=7,Gr=0,Ah=1,Sh=2,Mn=0,Qa=1,va=2,Pa=3,As=4,Fa=5,Ua=6,Ba=7;var Na=300,Bn=301,Kn=302,Ss=303,ws=304,vi=1e3,un=1001,xr=1002,ae=1003,Hr=1004;var Oa=1005;var Ue=1006,wh=1007;var hi=1008;var Ne=1009,ba=1010,Ia=1011,Ii=1012,Yr=1013,rn=1014,Ve=1015,on=1016,Wr=1017,Xr=1018,li=1020,Ca=35902,La=35899,Va=1021,ka=1022,an=1023,fn=1026,An=1027,Kr=1028,Jr=1029,Jn=1030,qr=1031;var Zr=1033,Ts=33776,ys=33777,_s=33778,Qs=33779,jr=35840,$r=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,oo=37489,vs=37490,ao=37491,co=37808,ho=37809,lo=37810,uo=37811,fo=37812,Eo=37813,po=37814,go=37815,Do=37816,mo=37817,xo=37818,Ro=37819,Mo=37820,Ao=37821,So=36492,wo=36494,To=36495,yo=36283,_o=36284,Ps=36285,Qo=36286;var Zi=2300,Rr=2301,lr=2302,Ea=2303,pa=2400,ga=2401,Da=2402;var Th=3200;var Fs=0,yh=1,Nn="",Pe="srgb",ji="srgb-linear",$i="linear",Kt="srgb";var ur=7680;var _h=519,Qh=512,vh=513,Ph=514,za=515,Fh=516,Uh=517,Ga=518,Ha=519,Bh=35044;var Ya="300 es",We=2e3,Pi=2001;function Bl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Nl={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nl.Float16Array=Float16Array);function Ol(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nh(){let i=ts("canvas");return i.style.display="block",i}var _c={},Fi=null;function Wa(...i){let t="THREE."+i.shift();Fi?Fi("log",t,...i):console.log(t,...i)}function Oh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Oh(i);let t="THREE."+i.shift();if(Fi)Fi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function vt(...i){i=Oh(i);let t="THREE."+i.shift();if(Fi)Fi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function dn(...i){let t=i.join(" ");t in _c||(_c[t]=!0,Ft(...i))}function bh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ih={[dr]:dr,[Er]:Dr,[pr]:pr,[Qi]:gr,[fr]:fr,[Dr]:Er,[mr]:mr,[gr]:Qi},En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,Mr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function bl(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Il(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Cl(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ja=class ja{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ja.prototype.isVector2=!0;var Vt=ja,pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],E=n[s+3],u=r[o+0],g=r[o+1],D=r[o+2],M=r[o+3];if(E!==M||c!==u||h!==g||d!==D){let p=c*u+h*g+d*D+E*M;p<0&&(u=-u,g=-g,D=-D,M=-M,p=-p);let f=1-a;if(p<.9995){let w=Math.acos(p),P=Math.sin(w);f=Math.sin(f*w)/P,a=Math.sin(a*w)/P,c=c*f+u*a,h=h*f+g*a,d=d*f+D*a,E=E*f+M*a}else{c=c*f+u*a,h=h*f+g*a,d=d*f+D*a,E=E*f+M*a;let w=1/Math.sqrt(c*c+h*h+d*d+E*E);c*=w,h*=w,d*=w,E*=w}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=E}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],E=r[o],u=r[o+1],g=r[o+2],D=r[o+3];return t[e]=a*D+d*E+c*g-h*u,t[e+1]=c*D+d*u+h*E-a*g,t[e+2]=h*D+d*g+a*u-c*E,t[e+3]=d*D-a*E-c*u-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),E=a(r/2),u=c(n/2),g=c(s/2),D=c(r/2);switch(o){case"XYZ":this._x=u*d*E+h*g*D,this._y=h*g*E-u*d*D,this._z=h*d*D+u*g*E,this._w=h*d*E-u*g*D;break;case"YXZ":this._x=u*d*E+h*g*D,this._y=h*g*E-u*d*D,this._z=h*d*D-u*g*E,this._w=h*d*E+u*g*D;break;case"ZXY":this._x=u*d*E-h*g*D,this._y=h*g*E+u*d*D,this._z=h*d*D+u*g*E,this._w=h*d*E-u*g*D;break;case"ZYX":this._x=u*d*E-h*g*D,this._y=h*g*E+u*d*D,this._z=h*d*D-u*g*E,this._w=h*d*E+u*g*D;break;case"YZX":this._x=u*d*E+h*g*D,this._y=h*g*E+u*d*D,this._z=h*d*D-u*g*E,this._w=h*d*E-u*g*D;break;case"XZY":this._x=u*d*E-h*g*D,this._y=h*g*E-u*d*D,this._z=h*d*D+u*g*E,this._w=h*d*E+u*g*D;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],d=e[6],E=e[10],u=n+a+E;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-h)*g,this._z=(o-s)*g}else if(n>a&&n>E){let g=2*Math.sqrt(1+n-a-E);this._w=(d-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+h)/g}else if(a>E){let g=2*Math.sqrt(1+a-n-E);this._w=(r-h)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+E-n-a);this._w=(o-s)/g,this._x=(r+h)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),d=Math.sin(h);c=Math.sin(c*h)/d,e=Math.sin(e*h)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$a=class $a{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),E=2*(r*n-o*e);return this.x=e+c*h+o*E-a*d,this.y=n+c*d+a*h-r*E,this.z=s+c*E+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$a.prototype.isVector3=!0;var k=$a,Wo=new k,Qc=new pn,tc=class tc{constructor(t,e,n,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],E=n[7],u=n[2],g=n[5],D=n[8],M=s[0],p=s[3],f=s[6],w=s[1],P=s[4],T=s[7],_=s[2],A=s[5],l=s[8];return r[0]=o*M+a*w+c*_,r[3]=o*p+a*P+c*A,r[6]=o*f+a*T+c*l,r[1]=h*M+d*w+E*_,r[4]=h*p+d*P+E*A,r[7]=h*f+d*T+E*l,r[2]=u*M+g*w+D*_,r[5]=u*p+g*P+D*A,r[8]=u*f+g*T+D*l,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],E=d*o-a*h,u=a*c-d*r,g=h*r-o*c,D=e*E+n*u+s*g;if(D===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/D;return t[0]=E*M,t[1]=(s*h-d*n)*M,t[2]=(a*n-s*o)*M,t[3]=u*M,t[4]=(d*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=g*M,t[7]=(n*c-h*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tc.prototype.isMatrix3=!0;var Ut=tc,Xo=new Ut,vc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ll(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Pn(s.r),s.g=Pn(s.g),s.b=Pn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?$i:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:$i,toXYZ:vc,fromXYZ:Pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:vc,fromXYZ:Pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var Ht=Ll();function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fi,Ar=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=ts("canvas")),fi.width=t.width,fi.height=t.height;let s=fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vl=0,Ui=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vl++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ko(s[o].image)):r.push(Ko(s[o]))}else r=Ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ar.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var kl=0,Jo=new k,Be=class i extends En{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Ue,o=hi,a=an,c=Ne,h=i.DEFAULT_ANISOTROPY,d=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=Us(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Na)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Na;Be.DEFAULT_ANISOTROPY=1;var ec=class ec{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],E=c[8],u=c[1],g=c[5],D=c[9],M=c[2],p=c[6],f=c[10];if(Math.abs(d-u)<.01&&Math.abs(E-M)<.01&&Math.abs(D-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(E+M)<.1&&Math.abs(D+p)<.1&&Math.abs(h+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,T=(g+1)/2,_=(f+1)/2,A=(d+u)/4,l=(E+M)/4,R=(D+p)/4;return P>T&&P>_?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=A/n,r=l/n):T>_?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=R/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=l/r,s=R/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-D)*(p-D)+(E-M)*(E-M)+(u-d)*(u-d));return Math.abs(w)<.001&&(w=1),this.x=(p-D)/w,this.y=(E-M)/w,this.z=(u-d)/w,this.w=Math.acos((h+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ec.prototype.isVector4=!0;var te=ec,Sr=class extends En{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ui(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ce=class extends Sr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},es=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zr=class zr{constructor(t,e,n,s,r,o,a,c,h,d,E,u,g,D,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,d,E,u,g,D,M,p)}set(t,e,n,s,r,o,a,c,h,d,E,u,g,D,M,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=h,f[6]=d,f[10]=E,f[14]=u,f[3]=g,f[7]=D,f[11]=M,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),E=Math.sin(r);if(t.order==="XYZ"){let u=o*d,g=o*E,D=a*d,M=a*E;e[0]=c*d,e[4]=-c*E,e[8]=h,e[1]=g+D*h,e[5]=u-M*h,e[9]=-a*c,e[2]=M-u*h,e[6]=D+g*h,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,g=c*E,D=h*d,M=h*E;e[0]=u+M*a,e[4]=D*a-g,e[8]=o*h,e[1]=o*E,e[5]=o*d,e[9]=-a,e[2]=g*a-D,e[6]=M+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,g=c*E,D=h*d,M=h*E;e[0]=u-M*a,e[4]=-o*E,e[8]=D+g*a,e[1]=g+D*a,e[5]=o*d,e[9]=M-u*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,g=o*E,D=a*d,M=a*E;e[0]=c*d,e[4]=D*h-g,e[8]=u*h+M,e[1]=c*E,e[5]=M*h+u,e[9]=g*h-D,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,g=o*h,D=a*c,M=a*h;e[0]=c*d,e[4]=M-u*E,e[8]=D*E+g,e[1]=E,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=g*E+D,e[10]=u-M*E}else if(t.order==="XZY"){let u=o*c,g=o*h,D=a*c,M=a*h;e[0]=c*d,e[4]=-E,e[8]=h*d,e[1]=u*E+M,e[5]=o*d,e[9]=g*E-D,e[2]=D*E-g,e[6]=a*d,e[10]=M*E+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zl,t,Gl)}lookAt(t,e,n){let s=this.elements;return be.subVectors(t,e),be.lengthSq()===0&&(be.z=1),be.normalize(),bn.crossVectors(n,be),bn.lengthSq()===0&&(Math.abs(n.z)===1?be.x+=1e-4:be.z+=1e-4,be.normalize(),bn.crossVectors(n,be)),bn.normalize(),Cs.crossVectors(be,bn),s[0]=bn.x,s[4]=Cs.x,s[8]=be.x,s[1]=bn.y,s[5]=Cs.y,s[9]=be.y,s[2]=bn.z,s[6]=Cs.z,s[10]=be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],E=n[5],u=n[9],g=n[13],D=n[2],M=n[6],p=n[10],f=n[14],w=n[3],P=n[7],T=n[11],_=n[15],A=s[0],l=s[4],R=s[8],v=s[12],y=s[1],O=s[5],V=s[9],U=s[13],C=s[2],G=s[6],J=s[10],N=s[14],Y=s[3],z=s[7],j=s[11],lt=s[15];return r[0]=o*A+a*y+c*C+h*Y,r[4]=o*l+a*O+c*G+h*z,r[8]=o*R+a*V+c*J+h*j,r[12]=o*v+a*U+c*N+h*lt,r[1]=d*A+E*y+u*C+g*Y,r[5]=d*l+E*O+u*G+g*z,r[9]=d*R+E*V+u*J+g*j,r[13]=d*v+E*U+u*N+g*lt,r[2]=D*A+M*y+p*C+f*Y,r[6]=D*l+M*O+p*G+f*z,r[10]=D*R+M*V+p*J+f*j,r[14]=D*v+M*U+p*N+f*lt,r[3]=w*A+P*y+T*C+_*Y,r[7]=w*l+P*O+T*G+_*z,r[11]=w*R+P*V+T*J+_*j,r[15]=w*v+P*U+T*N+_*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],d=t[2],E=t[6],u=t[10],g=t[14],D=t[3],M=t[7],p=t[11],f=t[15],w=c*g-h*u,P=a*g-h*E,T=a*u-c*E,_=o*g-h*d,A=o*u-c*d,l=o*E-a*d;return e*(M*w-p*P+f*T)-n*(D*w-p*_+f*A)+s*(D*P-M*_+f*l)-r*(D*T-M*A+p*l)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],d=t[10];return e*(o*d-a*h)-n*(r*d-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],E=t[9],u=t[10],g=t[11],D=t[12],M=t[13],p=t[14],f=t[15],w=e*a-n*o,P=e*c-s*o,T=e*h-r*o,_=n*c-s*a,A=n*h-r*a,l=s*h-r*c,R=d*M-E*D,v=d*p-u*D,y=d*f-g*D,O=E*p-u*M,V=E*f-g*M,U=u*f-g*p,C=w*U-P*V+T*O+_*y-A*v+l*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/C;return t[0]=(a*U-c*V+h*O)*G,t[1]=(s*V-n*U-r*O)*G,t[2]=(M*l-p*A+f*_)*G,t[3]=(u*A-E*l-g*_)*G,t[4]=(c*y-o*U-h*v)*G,t[5]=(e*U-s*y+r*v)*G,t[6]=(p*T-D*l-f*P)*G,t[7]=(d*l-u*T+g*P)*G,t[8]=(o*V-a*y+h*R)*G,t[9]=(n*y-e*V-r*R)*G,t[10]=(D*A-M*T+f*w)*G,t[11]=(E*T-d*A-g*w)*G,t[12]=(a*v-o*O-c*R)*G,t[13]=(e*O-n*v+s*R)*G,t[14]=(M*P-D*_-p*w)*G,t[15]=(d*_-E*P+u*w)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,d=o+o,E=a+a,u=r*h,g=r*d,D=r*E,M=o*d,p=o*E,f=a*E,w=c*h,P=c*d,T=c*E,_=n.x,A=n.y,l=n.z;return s[0]=(1-(M+f))*_,s[1]=(g+T)*_,s[2]=(D-P)*_,s[3]=0,s[4]=(g-T)*A,s[5]=(1-(u+f))*A,s[6]=(p+w)*A,s[7]=0,s[8]=(D+P)*l,s[9]=(p-w)*l,s[10]=(1-(u+M))*l,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ei.set(s[0],s[1],s[2]).length(),a=Ei.set(s[4],s[5],s[6]).length(),c=Ei.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ze.copy(this);let h=1/o,d=1/a,E=1/c;return Ze.elements[0]*=h,Ze.elements[1]*=h,Ze.elements[2]*=h,Ze.elements[4]*=d,Ze.elements[5]*=d,Ze.elements[6]*=d,Ze.elements[8]*=E,Ze.elements[9]*=E,Ze.elements[10]*=E,e.setFromRotationMatrix(Ze),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=We,c=!1){let h=this.elements,d=2*r/(e-t),E=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),D,M;if(c)D=r/(o-r),M=o*r/(o-r);else if(a===We)D=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Pi)D=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=E,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=D,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=We,c=!1){let h=this.elements,d=2/(e-t),E=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),D,M;if(c)D=1/(o-r),M=o/(o-r);else if(a===We)D=-2/(o-r),M=-(o+r)/(o-r);else if(a===Pi)D=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=E,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=D,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zr.prototype.isMatrix4=!0;var Zt=zr,Ei=new k,Ze=new Zt,zl=new k(0,0,0),Gl=new k(1,1,1),bn=new k,Cs=new k,be=new k,Fc=new Zt,Uc=new pn,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],E=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-E,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-E,g),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Yt(E,-1,1)),Math.abs(E)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-E,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hl=0,Bc=new k,pi=new pn,Tn=new Zt,Ls=new k,Yi=new k,Yl=new k,Wl=new pn,Nc=new k(1,0,0),Oc=new k(0,1,0),bc=new k(0,0,1),Ic={type:"added"},Xl={type:"removed"},gi={type:"childadded",child:null},qo={type:"childremoved",child:null},Zo=!0,jo=!0,Me=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hl++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new gn,n=new pn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Ut}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Zo,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Nc,t)}rotateY(t){return this.rotateOnAxis(Oc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nc,t)}translateY(t){return this.translateOnAxis(Oc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Yi,Ls,this.up):Tn.lookAt(Ls,Yi,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(Tn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),gi.child=t,this.dispatchEvent(gi),gi.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xl),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),gi.child=t,this.dispatchEvent(gi),gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Yl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Wl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let E=c[h];r(t.shapes,E)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),d=o(t.images),E=o(t.shapes),u=o(t.skeletons),g=o(t.animations),D=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),E.length>0&&(n.shapes=E),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),D.length>0&&(n.nodes=D)}return n.object=s,n;function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=t}};Me.DEFAULT_UP=new k(0,1,0);var nn=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kl={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),f=this._getHandJoint(h,M);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let d=h.joints["index-finger-tip"],E=h.joints["thumb-tip"],u=d.position.distanceTo(E.position),g=.02,D=.005;h.inputState.pinching&&u>g+D?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=g-D&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kl)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},je={h:0,s:0,l:0},ti={h:0,s:0,l:0};function $o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=bl(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$o(o,r,t+1/3),this.g=$o(o,r,t),this.b=$o(o,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Ht.workingToColorSpace(ye.copy(this),t),Math.round(Yt(ye.r*255,0,255))*65536+Math.round(Yt(ye.g*255,0,255))*256+Math.round(Yt(ye.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(ye.copy(this),e);let n=ye.r,s=ye.g,r=ye.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,d=(a+o)/2;if(a===o)c=0,h=0;else{let E=o-a;switch(h=d<=.5?E/(o+a):E/(2-o-a),o){case n:c=(s-r)/E+(s<r?6:0);break;case s:c=(r-n)/E+2;break;case r:c=(n-s)/E+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(ye.copy(this),e),t.r=ye.r,t.g=ye.g,t.b=ye.b,t}getStyle(t=Pe){Ht.workingToColorSpace(ye.copy(this),t);let e=ye.r,n=ye.g,s=ye.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(je),this.setHSL(je.h+t,je.s+e,je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(je),t.getHSL(ti),je.s===0&&(je.h=ti.h),ti.s===0&&(ti.h=je.h);let n=Yo(je.h,ti.h,e),s=Yo(je.s,ti.s,e),r=Yo(je.l,ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ye=new Ot;Ot.NAMES=Ch;var ri=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$e=new k,yn=new k,ta=new k,_n=new k,Di=new k,mi=new k,Cc=new k,ea=new k,na=new k,ia=new k,sa=new te,ra=new te,oa=new te,is=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$e.subVectors(t,e),s.cross($e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$e.subVectors(s,e),yn.subVectors(n,e),ta.subVectors(t,e);let o=$e.dot($e),a=$e.dot(yn),c=$e.dot(ta),h=yn.dot(yn),d=yn.dot(ta),E=o*h-a*a;if(E===0)return r.set(0,0,0),null;let u=1/E,g=(h*c-a*d)*u,D=(o*d-a*c)*u;return r.set(1-g-D,D,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,_n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_n.x),c.addScaledVector(o,_n.y),c.addScaledVector(a,_n.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,n,s){return $e.subVectors(n,e),yn.subVectors(t,e),$e.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),$e.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Di.subVectors(s,n),mi.subVectors(r,n),ea.subVectors(t,n);let c=Di.dot(ea),h=mi.dot(ea);if(c<=0&&h<=0)return e.copy(n);na.subVectors(t,s);let d=Di.dot(na),E=mi.dot(na);if(d>=0&&E<=d)return e.copy(s);let u=c*E-d*h;if(u<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),e.copy(n).addScaledVector(Di,o);ia.subVectors(t,r);let g=Di.dot(ia),D=mi.dot(ia);if(D>=0&&g<=D)return e.copy(r);let M=g*h-c*D;if(M<=0&&h>=0&&D<=0)return a=h/(h-D),e.copy(n).addScaledVector(mi,a);let p=d*D-g*E;if(p<=0&&E-d>=0&&g-D>=0)return Cc.subVectors(r,s),a=(E-d)/(E-d+(g-D)),e.copy(s).addScaledVector(Cc,a);let f=1/(p+M+u);return o=M*f,a=u*f,e.copy(n).addScaledVector(Di,o).addScaledVector(mi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wi),ks.subVectors(this.max,Wi),xi.subVectors(t.a,Wi),Ri.subVectors(t.b,Wi),Mi.subVectors(t.c,Wi),!aa(Jl,xi,Ri,Mi,ks)))return!1;In.subVectors(Ri,xi),Cn.subVectors(Mi,Ri),ei.subVectors(xi,Mi);let e=[0,-In.z,In.y,0,-Cn.z,Cn.y,0,-ei.z,ei.y,In.z,0,-In.x,Cn.z,0,-Cn.x,ei.z,0,-ei.x,-In.y,In.x,0,-Cn.y,Cn.x,0,-ei.y,ei.x,0];return aa(e,xi,Ri,Mi,ks)?(zs.crossVectors(In,Cn),e=[zs.x,zs.y,zs.z],aa(e,xi,Ri,Mi,ks)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new k,new k,new k,new k,new k,new k,new k,new k],tn=new k,Vs=new Dn,xi=new k,Ri=new k,Mi=new k,In=new k,Cn=new k,ei=new k,Wi=new k,ks=new k,zs=new k,ni=new k,Jl=[1,0,0,0,1,0,0,0,1];function aa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ni.fromArray(i,r);let a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),c=t.dot(ni),h=e.dot(ni),d=n.dot(ni);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}var de=new k,Gs=new Vt,ql=0,Fe=class extends En{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ql++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=Ve,this.version=0,this._normalizationScale=t!==void 0?Xa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Il(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cl(t,this.array)}};var ss=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rs=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zl=new Dn,Xi=new k,ca=new k,Vn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);let e=Xi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(ca)),this.expandByPoint(Xi.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jl=0,Ye=new Zt,ha=new Me,Ai=new k,Ie=new Dn,Ki=new Dn,hn=new k,Hs=new k,Ys=new k,sn=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jl++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bl(t)?rs:ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ie.setFromBufferAttribute(r),this.morphTargetsRelative?(Hs.addVectors(this.boundingBox.min,Ie.min),Ys.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(Hs),this.boundingBox.expandByPoint(Ys)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ki.setFromBufferAttribute(a),this.morphTargetsRelative?(Hs.addVectors(Ie.min,Ki.min),Ys.addVectors(Ie.max,Ki.max),Ie.expandByPoint(Hs),Ie.expandByPoint(Ys)):(Ie.expandByPoint(Ki.min),Ie.expandByPoint(Ki.max))}Ie.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)hn.fromBufferAttribute(a,h),c&&(Ai.fromBufferAttribute(t,h),hn.add(Ai)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],h=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new k,c[v]=new k;let d=new k,E=new k,u=new k,g=new Vt,D=new Vt,M=new Vt,p=new k,f=new k;function w(v,y,O){h[v]=h[y]=h[O]=1,d.fromBufferAttribute(n,v),E.fromBufferAttribute(n,y),u.fromBufferAttribute(n,O),g.fromBufferAttribute(r,v),D.fromBufferAttribute(r,y),M.fromBufferAttribute(r,O),E.sub(d),u.sub(d),D.sub(g),M.sub(g);let V=1/(D.x*M.y-M.x*D.y);isFinite(V)&&(p.copy(E).multiplyScalar(M.y).addScaledVector(u,-D.y).multiplyScalar(V),f.copy(u).multiplyScalar(D.x).addScaledVector(E,-M.x).multiplyScalar(V),a[v].add(p),a[y].add(p),a[O].add(p),c[v].add(f),c[y].add(f),c[O].add(f))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let v=0,y=P.length;v<y;++v){let O=P[v],V=O.start,U=O.count;for(let C=V,G=Math.min(t.count,V+U);C<G;C+=3)w(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let T=new k,_=new k,A=new k,l=new k;function R(v){A.fromBufferAttribute(s,v),l.copy(A);let y=a[v];T.copy(y),T.sub(A.multiplyScalar(A.dot(y))).normalize(),T.lengthSq()===0&&(Math.abs(l.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(l,T).normalize()),_.crossVectors(l,y);let V=_.dot(c[v])<0?-1:1;o.setXYZW(v,T.x,T.y,T.z,V)}for(let v=0,y=n.count;v<y;++v)h[v]&&R(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,h=new k,d=new k,E=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){let D=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,D),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),d.subVectors(o,r),E.subVectors(s,r),d.cross(E),a.fromBufferAttribute(n,D),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,p),a.add(d),c.add(d),h.add(d),n.setXYZ(D,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),E.subVectors(s,r),d.cross(E),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,c){let h=a.array,d=a.itemSize,E=a.normalized,u=new h.constructor(c.length*d),g=0,D=0;for(let M=0,p=c.length;M<p;M++){a.isInterleavedBufferAttribute?g=c[M]*a.data.stride+a.offset:g=c[M]*d;for(let f=0;f<d;f++)u[D++]=h[g++]}return new Fe(u,d,E)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let d=0,E=h.length;d<E;d++){let u=h[d],g=t(u,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let E=0,u=h.length;E<u;E++){let g=h[E];d.push(g.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],E=r[h];for(let u=0,g=E.length;u<g;u++)d.push(E[u].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let E=o[h];this.addGroup(E.start,E.count,E.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var la=new k,$l=new k,tu=new Ut,en=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=la.subVectors(n,e).cross($l.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(la),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tu.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eu=0,mn=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=bi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=_a,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new en().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vn=new k,ua=new k,Ws=new k,Xs=new k,Tr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ua.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Xs.copy(this.origin).sub(ua);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ws),a=Xs.dot(this.direction),c=-Xs.dot(Ws),h=Xs.lengthSq(),d=Math.abs(1-o*o),E,u,g,D;if(d>0)if(E=o*c-a,u=o*a-c,D=r*d,E>=0)if(u>=-D)if(u<=D){let M=1/d;E*=M,u*=M,g=E*(E+o*u+2*a)+u*(o*E+u+2*c)+h}else u=r,E=Math.max(0,-(o*u+a)),g=-E*E+u*(u+2*c)+h;else u=-r,E=Math.max(0,-(o*u+a)),g=-E*E+u*(u+2*c)+h;else u<=-D?(E=Math.max(0,-(-o*r+a)),u=E>0?-r:Math.min(Math.max(-r,-c),r),g=-E*E+u*(u+2*c)+h):u<=D?(E=0,u=Math.min(Math.max(-r,-c),r),g=u*(u+2*c)+h):(E=Math.max(0,-(o*r+a)),u=E>0?r:Math.min(Math.max(-r,-c),r),g=-E*E+u*(u+2*c)+h);else u=o>0?-r:r,E=Math.max(0,-(o*u+a)),g=-E*E+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,E),s&&s.copy(ua).addScaledVector(Ws,u),g}intersectSphere(t,e){if(t.radius<0)return null;vn.subVectors(t.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,d=1/this.direction.y,E=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),E>=0?(a=(t.min.z-u.z)*E,c=(t.max.z-u.z)*E):(a=(t.max.z-u.z)*E,c=(t.min.z-u.z)*E),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,h=a.y,d=a.z,E=t.x-o.x,u=t.y-o.y,g=t.z-o.z,D=e.x-o.x,M=e.y-o.y,p=e.z-o.z,f=n.x-o.x,w=n.y-o.y,P=n.z-o.z,T=Math.abs(c),_=Math.abs(h),A=Math.abs(d),l,R,v,y,O,V,U,C,G,J,N,Y;if(T>=_&&T>=A?(v=c,V=E,G=D,Y=f,c>=0?(l=h,R=d,y=u,O=g,U=M,C=p,J=w,N=P):(l=d,R=h,y=g,O=u,U=p,C=M,J=P,N=w)):_>=A?(v=h,V=u,G=M,Y=w,h>=0?(l=d,R=c,y=g,O=E,U=p,C=D,J=P,N=f):(l=c,R=d,y=E,O=g,U=D,C=p,J=f,N=P)):(v=d,V=g,G=p,Y=P,d>=0?(l=c,R=h,y=E,O=u,U=D,C=M,J=f,N=w):(l=h,R=c,y=u,O=E,U=M,C=D,J=w,N=f)),v===0)return null;let z=l/v,j=R/v,lt=1/v,ft=y-z*V,It=O-j*V,q=U-z*G,pt=C-j*G,xt=J-z*Y,Tt=N-j*Y,gt=xt*pt-Tt*q,Nt=ft*Tt-It*xt,le=q*It-pt*ft;if(s){if(gt<0||Nt<0||le<0)return null}else if((gt<0||Nt<0||le<0)&&(gt>0||Nt>0||le>0))return null;let yt=gt+Nt+le;if(yt===0)return null;let Jt=lt*(gt*V+Nt*G+le*Y);return(yt>0?Jt<0:Jt>0)?null:this.at(Jt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yr=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new Zt,ii=new Tr,Ks=new Vn,Vc=new k,Js=new k,qs=new k,Zs=new k,kc=new k,zc=new k,Gc=new k,js=new Vt,$s=new Vt,tr=new Vt,da=new te,er=new te,Hc=new k,nr=new k,jt=class extends Me{constructor(t=new sn,e=new yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){er.setScalar(0);for(let h=0,d=o.length;h<d;h++){let E=c[h];E!==0&&(da.fromBufferAttribute(o[h],e),a?er.addScaledVector(da,E):er.addScaledVector(da.sub(n),E))}n.add(er)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(Ks.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Ks,Vc)===null||ii.origin.distanceToSquared(Vc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,E=r.attributes.normal,u=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let D=0,M=u.length;D<M;D++){let p=u[D],f=o[p.materialIndex],w=Math.max(p.start,g.start),P=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let T=w,_=P;T<_;T+=3){let A=a.getX(T),l=a.getX(T+1),R=a.getX(T+2);s=ir(this,f,t,n,h,d,E,A,l,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let D=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let p=D,f=M;p<f;p+=3){let w=a.getX(p),P=a.getX(p+1),T=a.getX(p+2);s=ir(this,o,t,n,h,d,E,w,P,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let D=0,M=u.length;D<M;D++){let p=u[D],f=o[p.materialIndex],w=Math.max(p.start,g.start),P=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let T=w,_=P;T<_;T+=3){let A=T,l=T+1,R=T+2;s=ir(this,f,t,n,h,d,E,A,l,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let D=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let p=D,f=M;p<f;p+=3){let w=p,P=p+1,T=p+2;s=ir(this,o,t,n,h,d,E,w,P,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function nu(i,t,e,n,s,r,o,a){let c;if(t.side===Ae?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xn,a),c===null)return null;nr.copy(a),nr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(nr);return h<e.near||h>e.far?null:{distance:h,point:nr.clone(),object:i}}function ir(i,t,e,n,s,r,o,a,c,h){i.getVertexAttribute("position",a,Js),i.getVertexAttribute("position",c,qs),i.getVertexAttribute("position",h,Zs);let d=nu(i,t,e,n,Js,qs,Zs,Hc);if(d){let E=new k;is.getBarycoord(Hc,Js,qs,Zs,E),s&&(i.getVertexAttribute("uv",a,js),i.getVertexAttribute("uv",c,$s),i.getVertexAttribute("uv",h,tr),d.uv=new Vt().addScaledVector(js,E.x).addScaledVector($s,E.y).addScaledVector(tr,E.z)),r&&(i.getVertexAttribute("uv1",a,js),i.getVertexAttribute("uv1",c,$s),i.getVertexAttribute("uv1",h,tr),d.uv1=new Vt().addScaledVector(js,E.x).addScaledVector($s,E.y).addScaledVector(tr,E.z)),o&&(i.getVertexAttribute("normal",a,kc),i.getVertexAttribute("normal",c,zc),i.getVertexAttribute("normal",h,Gc),d.normal=new k().addScaledVector(kc,E.x).addScaledVector(zc,E.y).addScaledVector(Gc,E.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new k,materialIndex:0};is.getNormal(Js,qs,Zs,u.normal),d.face=u,d.barycoord=E}return d}var os=class extends Be{constructor(t=null,e=1,n=1,s,r,o,a,c,h=ae,d=ae,E,u){super(null,o,a,c,h,d,s,r,E,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Si=new Zt,Yc=new Zt,sr=[],Wc=new Dn,iu=new Zt,Ji=new jt,qi=new Vn,cs=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),Wc.copy(t.boundingBox).applyMatrix4(Si),this.boundingBox.union(Wc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),qi.copy(t.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Si),Yc.multiplyMatrices(n,Si),Ji.matrixWorld=Yc,Ji.raycast(t,sr);for(let o=0,a=sr.length;o<a;o++){let c=sr[o];c.instanceId=r,c.object=this,e.push(c)}sr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Kr,Ve));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},si=new Vn,su=new Vt(.5,.5),rr=new k,kn=class{constructor(t=new en,e=new en,n=new en,s=new en,r=new en,o=new en){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=We,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],d=r[4],E=r[5],u=r[6],g=r[7],D=r[8],M=r[9],p=r[10],f=r[11],w=r[12],P=r[13],T=r[14],_=r[15];if(s[0].setComponents(h-o,g-d,f-D,_-w).normalize(),s[1].setComponents(h+o,g+d,f+D,_+w).normalize(),s[2].setComponents(h+a,g+E,f+M,_+P).normalize(),s[3].setComponents(h-a,g-E,f-M,_-P).normalize(),n)s[4].setComponents(c,u,p,T).normalize(),s[5].setComponents(h-c,g-u,f-p,_-T).normalize();else if(s[4].setComponents(h-c,g-u,f-p,_-T).normalize(),e===We)s[5].setComponents(h+c,g+u,f+p,_+T).normalize();else if(e===Pi)s[5].setComponents(c,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){si.center.set(0,0,0);let e=su.distanceTo(t.center);return si.radius=.7071067811865476+e,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rr.x=s.normal.x>0?t.max.x:t.min.x,rr.y=s.normal.y>0?t.max.y:t.min.y,rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xc=new Zt,_r=class i{constructor(){this.coordinateSystem=We,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kn),n[s].setFromProjectionMatrix(Xc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hs=class extends Be{constructor(t=[],e=Bn,n,s,r,o,a,c,h,d){super(t,e,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends Be{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Be{constructor(t,e,n=rn,s,r,o,a=ae,c=ae,h,d=fn,E=1){if(d!==fn&&d!==An)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:E};super(u,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ui(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},us=class extends Fn{constructor(t,e=rn,n=Bn,s,r,o=ae,a=ae,c,h=fn){let d={width:t,height:t,depth:1},E=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,c,h),this.image=E,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ds=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],d=[],E=[],u=0,g=0;D("z","y","x",-1,-1,n,e,t,o,r,0),D("z","y","x",1,-1,n,e,-t,o,r,1),D("x","z","y",1,1,t,n,e,s,o,2),D("x","z","y",1,-1,t,n,-e,s,o,3),D("x","y","z",1,-1,t,e,n,s,r,4),D("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(E,2));function D(M,p,f,w,P,T,_,A,l,R,v){let y=T/l,O=_/R,V=T/2,U=_/2,C=A/2,G=l+1,J=R+1,N=0,Y=0,z=new k;for(let j=0;j<J;j++){let lt=j*O-U;for(let ft=0;ft<G;ft++){let It=ft*y-V;z[M]=It*w,z[p]=lt*P,z[f]=C,h.push(z.x,z.y,z.z),z[M]=0,z[p]=0,z[f]=A>0?1:-1,d.push(z.x,z.y,z.z),E.push(ft/l),E.push(1-j/R),N+=1}}for(let j=0;j<R;j++)for(let lt=0;lt<l;lt++){let ft=u+lt+G*j,It=u+lt+G*(j+1),q=u+(lt+1)+G*(j+1),pt=u+(lt+1)+G*j;c.push(ft,It,pt),c.push(It,q,pt),Y+=6}a.addGroup(g,Y,v),g+=Y,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Un=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,E=t/a,u=e/c,g=[],D=[],M=[],p=[];for(let f=0;f<d;f++){let w=f*u-o;for(let P=0;P<h;P++){let T=P*E-r;D.push(T,-w,0),M.push(0,0,1),p.push(P/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let P=w+h*f,T=w+h*(f+1),_=w+1+h*(f+1),A=w+1+h*f;g.push(P,T,A),g.push(T,_,A)}this.setIndex(g),this.setAttribute("position",new Re(D,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fs=class i extends sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,d=[],E=new k,u=new k,g=[],D=[],M=[],p=[];for(let f=0;f<=n;f++){let w=[],P=f/n,T=o+P*a,_=t*Math.cos(T),A=Math.sqrt(t*t-_*_),l=0;f===0&&o===0?l=.5/e:f===n&&c===Math.PI&&(l=-.5/e);for(let R=0;R<=e;R++){let v=R/e,y=s+v*r;E.x=-A*Math.cos(y),E.y=_,E.z=A*Math.sin(y),D.push(E.x,E.y,E.z),u.copy(E).normalize(),M.push(u.x,u.y,u.z),p.push(v+l,1-P),w.push(h++)}d.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let P=d[f][w+1],T=d[f][w],_=d[f+1][w],A=d[f+1][w+1];(f!==0||o>0)&&g.push(P,T,A),(f!==n-1||c<Math.PI)&&g.push(T,_,A)}this.setIndex(g),this.setAttribute("position",new Re(D,3)),this.setAttribute("normal",new Re(M,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Es=class extends mn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kc(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=ui(i[e]);for(let s in n)t[s]=n[s]}return t}function Kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ru(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ka(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Lh={clone:ui,merge:Qe},ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ou,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ui(t.uniforms),this.uniformsGroups=ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qr=class extends xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xe=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ps=class extends mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Gr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vr=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pr=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function or(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fr=class extends Gn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pa,endingEnd:pa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ga:r=t,a=2*e-n;break;case Da:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ga:o=t,c=2*n-e;break;case Da:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=this._offsetPrev,E=this._offsetNext,u=this._weightPrev,g=this._weightNext,D=(n-e)/(s-e),M=D*D,p=M*D,f=-u*p+2*u*M-u*D,w=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*D+1,P=(-1-g)*p+(1.5+g)*M+.5*D,T=g*p-g*M;for(let _=0;_!==a;++_)r[_]=f*o[d+_]+w*o[h+_]+P*o[c+_]+T*o[E+_];return r}},Ur=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=(n-e)/(s-e),E=1-d;for(let u=0;u!==a;++u)r[u]=o[h+u]*E+o[c+u]*d;return r}},Br=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nr=class extends Gn{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,d=this.inTangents,E=this.outTangents;if(!d||!E){let D=(n-e)/(s-e),M=1-D;for(let p=0;p!==a;++p)r[p]=o[h+p]*M+o[c+p]*D;return r}let u=a*2,g=t-1;for(let D=0;D!==a;++D){let M=o[h+D],p=o[c+D],f=g*u+D*2,w=E[f],P=E[f+1],T=t*u+D*2,_=d[T],A=d[T+1],l=hu(n,e,w,_,s);r[D]=Vh(l,M,P,A,p)}return r}};function Vh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hu(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Vh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=cu(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Le=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wi(e,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wi(t.times,Array),values:wi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),or(t.settings)&&(n.settings={inTangents:wi(t.settings.inTangents,Array),outTangents:wi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case lr:e=this.InterpolantFactoryMethodSmooth;break;case Ea:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return lr;case this.InterpolantFactoryMethodBezier:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;or(this.settings)&&(Jc(this.settings.inTangents,t),Jc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;or(this.settings)&&(qc(this.settings.inTangents,t),qc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){vt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){vt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ol(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){vt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],d=t[a+1];if(h!==d&&(a!==1||h!==t[0]))if(s)c=!0;else{let E=a*n,u=E-n,g=E+n;for(let D=0;D!==n;++D){let M=e[E+D];if(M!==e[u+D]||M!==e[g+D]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let E=a*n,u=o*n;for(let g=0;g!==n;++g)e[u+g]=e[E+g]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,or(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Le.prototype.ValueTypeName="";Le.prototype.TimeBufferType=Float32Array;Le.prototype.ValueBufferType=Float32Array;Le.prototype.DefaultInterpolation=Rr;var Hn=class extends Le{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Zi;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="color";var br=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="number";var Ir=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let d=h+a;h!==d;h+=4)pn.slerpFlat(r,0,o,h-a,o,h,c);return r}},gs=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ir(this.times,this.values,this.getValueSize(),t)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends Le{constructor(t,e,n){super(t,e,n)}};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Zi;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends Le{constructor(t,e,n,s){super(t,e,n,s)}};Cr.prototype.ValueTypeName="vector";var Lr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,E){return h.push(d,E),this},this.removeHandler=function(d){let E=h.indexOf(d);return E!==-1&&h.splice(E,2),this},this.getHandler=function(d){for(let E=0,u=h.length;E<u;E+=2){let g=h[E],D=h[E+1];if(g.global&&(g.lastIndex=0),g.test(d))return D}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kh=new Lr,Vr=class{constructor(t){this.manager=t!==void 0?t:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var fa=new Zt,Zc=new k,jc=new k,ms=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fa,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Pi||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ar=new k,cr=new pn,ln=new k,xs=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=We,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ar,cr,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,cr,ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ar,cr,ln),ln.x===1&&ln.y===1&&ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ar,cr,ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ln=new k,$c=new Vt,th=new Vt,_e=class extends xs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,$c,th),e.subVectors(th,$c)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ma=class extends ms{constructor(){super(new _e(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends Ds{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ma}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ms=class extends xs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xa=class extends ms{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wn=class extends Ds{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new xa}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ti=-90,yi=1,Ni=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _e(Ti,yi,t,e);s.layers=this.layers,this.add(s);let r=new _e(Ti,yi,t,e);r.layers=this.layers,this.add(r);let o=new _e(Ti,yi,t,e);o.layers=this.layers,this.add(o);let a=new _e(Ti,yi,t,e);a.layers=this.layers,this.add(a);let c=new _e(Ti,yi,t,e);c.layers=this.layers,this.add(c);let h=new _e(Ti,yi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===We)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,d]=this.children,E=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),D=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(E,u,g),t.xr.enabled=D,n.texture.needsPMREMUpdate=!0}},kr=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ja="\\[\\]\\.:\\/",lu=new RegExp("["+Ja+"]","g"),qa="[^"+Ja+"]",uu="[^"+Ja.replace("\\.","")+"]",du=/((?:WC+[\/:])*)/.source.replace("WC",qa),fu=/(WCOD+)?/.source.replace("WCOD",uu),Eu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qa),pu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qa),gu=new RegExp("^"+du+fu+Eu+pu+"$"),Du=["material","materials","bones","map"],hr=["__proto__","constructor","prototype"],Ra=class{constructor(t,e,n){let s=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lu,"")}static parseTrackName(t){let e=gu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Du.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(hr.includes(n)||hr.includes(e.objectIndex)||hr.includes(s)||hr.includes(r)){vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;vt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ne.Composite=Ra;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new Float32Array(1);var nc=class nc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nc.prototype.isMatrix2=!0;var Ma=nc;function Za(i,t,e,n){let s=mu(n);switch(e){case Va:return i*t;case Kr:return i*t/s.components*s.byteLength;case Jr:return i*t/s.components*s.byteLength;case Jn:return i*t*2/s.components*s.byteLength;case qr:return i*t*2/s.components*s.byteLength;case ka:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case Zr:return i*t*4/s.components*s.byteLength;case Ts:case ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _s:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $r:case eo:return Math.max(i,16)*Math.max(t,8)/4;case jr:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case vs:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case So:case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yo:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ps:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mu(i){switch(i){case Ne:case ba:return{byteLength:1,components:1};case Ii:case Ia:case on:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case rn:case Yr:case Ve:return{byteLength:4,components:1};case Ca:case La:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hl(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ru(i){let t=new WeakMap;function e(c,h){let d=c.array,E=c.usage,u=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,E),c.onUploadCallback();let D;if(d instanceof Float32Array)D=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)D=i.HALF_FLOAT;else if(d instanceof Uint16Array)D=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)D=i.SHORT;else if(d instanceof Uint32Array)D=i.UNSIGNED_INT;else if(d instanceof Int32Array)D=i.INT;else if(d instanceof Int8Array)D=i.BYTE;else if(d instanceof Uint8Array)D=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)D=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:D,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,h,d){let E=h.array,u=h.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,E);else{u.sort(s);let g=0;for(let D=1;D<u.length;D++){let M=u[g],p=u[D];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,u[g]=p)}u.length=g+1;for(let D=0,M=u.length;D<M;D++){let p=u[D];i.bufferSubData(d,p.start*E.BYTES_PER_ELEMENT,E,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function a(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let E=t.get(c);(!E||E.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:o,update:a}}var Mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_u=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vu=`#ifdef USE_BATCHING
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
#endif`,Pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ou=`#ifdef USE_BUMPMAP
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hu=`#define PI 3.141592653589793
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
} // validated`,Yu=`vec3 transformedNormal = objectNormal;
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
#endif`,Wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ud=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dd=`#ifdef USE_ANISOTROPY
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
#endif`,fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,md=`uniform sampler2D dfgLUT;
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
}`,xd=`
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pd=`#if defined( USE_POINTS_UV )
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
#endif`,Fd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,of=`float getShadowMask() {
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
}`,af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ef=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Af=`uniform sampler2D t2D;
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform float backgroundBlurriness;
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_f=`#include <common>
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
}`,Qf=`#if DEPTH_PACKING == 3200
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
}`,vf=`#define DISTANCE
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
}`,Pf=`#define DISTANCE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,bf=`uniform vec3 diffuse;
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
}`,If=`#define LAMBERT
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
}`,Cf=`#define LAMBERT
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
}`,Lf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,kf=`#define NORMAL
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
}`,zf=`#define NORMAL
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
}`,Gf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,Yf=`#define STANDARD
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define TOON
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
}`,Kf=`#define TOON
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
}`,Jf=`uniform float size;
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
}`,qf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,jf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,tE=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Mu,alphahash_pars_fragment:Au,alphamap_fragment:Su,alphamap_pars_fragment:wu,alphatest_fragment:Tu,alphatest_pars_fragment:yu,aomap_fragment:_u,aomap_pars_fragment:Qu,batching_pars_vertex:vu,batching_vertex:Pu,begin_vertex:Fu,beginnormal_vertex:Uu,bsdfs:Bu,iridescence_fragment:Nu,bumpmap_pars_fragment:Ou,clipping_planes_fragment:bu,clipping_planes_pars_fragment:Iu,clipping_planes_pars_vertex:Cu,clipping_planes_vertex:Lu,color_fragment:Vu,color_pars_fragment:ku,color_pars_vertex:zu,color_vertex:Gu,common:Hu,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Wu,displacementmap_vertex:Xu,emissivemap_fragment:Ku,emissivemap_pars_fragment:Ju,colorspace_fragment:qu,colorspace_pars_fragment:Zu,envmap_fragment:ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:td,envmap_pars_vertex:ed,envmap_physical_pars_fragment:dd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:od,gradientmap_pars_fragment:ad,lightmap_pars_fragment:cd,lights_lambert_fragment:hd,lights_lambert_pars_fragment:ld,lights_pars_begin:ud,lights_toon_fragment:fd,lights_toon_pars_fragment:Ed,lights_phong_fragment:pd,lights_phong_pars_fragment:gd,lights_physical_fragment:Dd,lights_physical_pars_fragment:md,lights_fragment_begin:xd,lights_fragment_maps:Rd,lights_fragment_end:Md,lightprobes_pars_fragment:Ad,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:yd,map_fragment:_d,map_pars_fragment:Qd,map_particle_fragment:vd,map_particle_pars_fragment:Pd,metalnessmap_fragment:Fd,metalnessmap_pars_fragment:Ud,morphinstance_vertex:Bd,morphcolor_vertex:Nd,morphnormal_vertex:Od,morphtarget_pars_vertex:bd,morphtarget_vertex:Id,normal_fragment_begin:Cd,normal_fragment_maps:Ld,normal_pars_fragment:Vd,normal_pars_vertex:kd,normal_vertex:zd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:Wd,iridescence_pars_fragment:Xd,opaque_fragment:Kd,packing:Jd,premultiplied_alpha_fragment:qd,project_vertex:Zd,dithering_fragment:jd,dithering_pars_fragment:$d,roughnessmap_fragment:tf,roughnessmap_pars_fragment:ef,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:sf,shadowmap_vertex:rf,shadowmask_pars_fragment:of,skinbase_vertex:af,skinning_pars_vertex:cf,skinning_vertex:hf,skinnormal_vertex:lf,specularmap_fragment:uf,specularmap_pars_fragment:df,tonemapping_fragment:ff,tonemapping_pars_fragment:Ef,transmission_fragment:pf,transmission_pars_fragment:gf,uv_pars_fragment:Df,uv_pars_vertex:mf,uv_vertex:xf,worldpos_vertex:Rf,background_vert:Mf,background_frag:Af,backgroundCube_vert:Sf,backgroundCube_frag:wf,cube_vert:Tf,cube_frag:yf,depth_vert:_f,depth_frag:Qf,distance_vert:vf,distance_frag:Pf,equirect_vert:Ff,equirect_frag:Uf,linedashed_vert:Bf,linedashed_frag:Nf,meshbasic_vert:Of,meshbasic_frag:bf,meshlambert_vert:If,meshlambert_frag:Cf,meshmatcap_vert:Lf,meshmatcap_frag:Vf,meshnormal_vert:kf,meshnormal_frag:zf,meshphong_vert:Gf,meshphong_frag:Hf,meshphysical_vert:Yf,meshphysical_frag:Wf,meshtoon_vert:Xf,meshtoon_frag:Kf,points_vert:Jf,points_frag:qf,shadow_vert:Zf,shadow_frag:jf,sprite_vert:$f,sprite_frag:tE},Os=class extends Ce{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:ai});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=Ue),new Ni(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Uo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ni(1,10,null),this._boxMesh=new jt(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bn||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bo(i,t,e){return new Os(i,{minFilter:hi,generateMipmaps:t,type:on,colorSpace:ji,depthBuffer:e})}function Vi(i,t,e){return new xn({name:i,uniforms:t,vertexShader:Lt.cube_vert,fragmentShader:e,side:Ae,blending:ai,depthTest:!1,depthWrite:!1})}function zh(i){return Vi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gh(i){return Vi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eE=256,Hh=256,nE=512,rc=class{constructor(t){this._cubeMapGenerator=new Uo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(vo(6/r),16),eE),a=Math.min(2*o,Hh),c=2/a,h=2/o,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bo(o,!1,!1),n.texture.minFilter=Ue);let E=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=iE());let u=this._blurMaterial.uniforms;return u.envMap.value=E.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(E.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bn||t.mapping===Kn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vo(s),Hh),nE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function iE(){return Vi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},wn={basic:{uniforms:Qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Qe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Qe([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Qe([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Qe([Et.points,Et.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Qe([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Qe([Et.common,Et.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Qe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Qe([Et.sprite,Et.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Qe([Et.common,Et.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Qe([Et.lights,Et.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};wn.physical={uniforms:Qe([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Po={r:0,b:0,g:0},sE=new Zt,ll=new Ut;ll.set(-1,0,0,0,1,0,0,0,1);function rE(i,t,e,n,s,r){let o=new Ot(0),a=s===!0?0:1,c,h,d=null,E=0,u=null,g=new WeakMap,D=null;function M(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let l=A.mapping;(l===Bn||l===Kn||l===Ss||l===ws)&&_.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(_):A=t.get(A)}return A}function p(_){let A=_.background,l=g.get(_);l===void 0&&(l={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){l.texture.removeEventListener("dispose",l.onTextureDispose),l.texture=null,l.renderTarget.dispose(),l.renderTarget=null}},g.set(_,l));let R=_.backgroundBlurriness;if(l.texture!==A||l.version!==A.pmremVersion||l.blurriness!==R){let v=A.image;if(!(v&&(A.isCubeTexture===!0?v.length===6&&v.includes(void 0)===!1:v.height>0)))return null;D===null&&(D=new rc(i)),l.renderTarget=D.fromTexture(A,R,l.renderTarget),l.texture!==A&&(l.texture!==null&&l.texture.removeEventListener("dispose",l.onTextureDispose),A.addEventListener("dispose",l.onTextureDispose),l.texture=A),l.version=A.pmremVersion,l.blurriness=R}return l.renderTarget.texture}function f(_){let A=!1,l=M(_);l===null?P(o,a):l&&l.isColor&&(P(l,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(_,A){let l=M(A);l&&l.isCubeTexture?(h===void 0&&(h=new jt(new zn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:ui(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,v,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=l,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sE.makeRotationFromEuler(A.backgroundRotation)).transpose(),l.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ll),h.material.toneMapped=Ht.getTransfer(l.colorSpace)!==Kt,(d!==l||E!==l.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=l,E=l.version,u=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):l&&l.isTexture&&(c===void 0&&(c=new jt(new Un(2,2),new xn({name:"BackgroundMaterial",uniforms:ui(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=l,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(l.colorSpace)!==Kt,l.matrixAutoUpdate===!0&&l.updateMatrix(),c.material.uniforms.uvTransform.value.copy(l.matrix),(d!==l||E!==l.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=l,E=l.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function P(_,A){_.getRGB(Po,Ka(i)),e.buffers.color.setClear(Po.r,Po.g,Po.b,A,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,D!==null&&(D.dispose(),D=null)}return{getClearColor:function(){return o},setClearColor:function(_,A=1){o.set(_),a=A,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,P(o,a)},render:f,addToRenderList:w,dispose:T}}function oE(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(O,V,U,C,G){let J=!1,N=E(O,C,U,V);r!==N&&(r=N,h(r.object)),J=g(O,C,U,G),J&&D(O,C,U,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,T(O,V,U,C),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function d(O){return i.deleteVertexArray(O)}function E(O,V,U,C){let G=C.wireframe===!0,J=n[V.id];J===void 0&&(J={},n[V.id]=J);let N=O.isInstancedMesh===!0?O.id:0,Y=J[N];Y===void 0&&(Y={},J[N]=Y);let z=Y[U.id];z===void 0&&(z={},Y[U.id]=z);let j=z[G];return j===void 0&&(j=u(c()),z[G]=j),j}function u(O){let V=[],U=[],C=[];for(let G=0;G<e;G++)V[G]=0,U[G]=0,C[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:C,object:O,attributes:{},index:null}}function g(O,V,U,C){let G=r.attributes,J=V.attributes,N=0,Y=U.getAttributes();for(let z in Y)if(Y[z].location>=0){let lt=G[z],ft=J[z];if(ft===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(ft=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(ft=O.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function D(O,V,U,C){let G={},J=V.attributes,N=0,Y=U.getAttributes();for(let z in Y)if(Y[z].location>=0){let lt=J[z];lt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),G[z]=ft,N++}r.attributes=G,r.attributesNum=N,r.index=C}function M(){let O=r.newAttributes;for(let V=0,U=O.length;V<U;V++)O[V]=0}function p(O){f(O,0)}function f(O,V){let U=r.newAttributes,C=r.enabledAttributes,G=r.attributeDivisors;U[O]=1,C[O]===0&&(i.enableVertexAttribArray(O),C[O]=1),G[O]!==V&&(i.vertexAttribDivisor(O,V),G[O]=V)}function w(){let O=r.newAttributes,V=r.enabledAttributes;for(let U=0,C=V.length;U<C;U++)V[U]!==O[U]&&(i.disableVertexAttribArray(U),V[U]=0)}function P(O,V,U,C,G,J,N){N===!0?i.vertexAttribIPointer(O,V,U,G,J):i.vertexAttribPointer(O,V,U,C,G,J)}function T(O,V,U,C){M();let G=C.attributes,J=U.getAttributes(),N=V.defaultAttributeValues;for(let Y in J){let z=J[Y];if(z.location>=0){let j=G[Y];if(j===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),j!==void 0){let lt=j.normalized,ft=j.itemSize,It=t.get(j);if(It===void 0)continue;let q=It.buffer,pt=It.type,xt=It.bytesPerElement,Tt=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===Yr;if(j.isInterleavedBufferAttribute){let gt=j.data,Nt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,le=j.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let yt=0;yt<z.locationSize;yt++)f(z.location+yt,gt.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let yt=0;yt<z.locationSize;yt++)p(z.location+yt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let yt=0;yt<z.locationSize;yt++)P(z.location+yt,ft/z.locationSize,pt,lt,Nt*xt,(le+ft/z.locationSize*yt)*xt,Tt)}else{if(j.isInstancedBufferAttribute){for(let gt=0;gt<z.locationSize;gt++)f(z.location+gt,j.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let gt=0;gt<z.locationSize;gt++)p(z.location+gt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let gt=0;gt<z.locationSize;gt++)P(z.location+gt,ft/z.locationSize,pt,lt,ft*xt,ft/z.locationSize*gt*xt,Tt)}}else if(N!==void 0){let lt=N[Y];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(z.location,lt);break;case 3:i.vertexAttrib3fv(z.location,lt);break;case 4:i.vertexAttrib4fv(z.location,lt);break;default:i.vertexAttrib1fv(z.location,lt)}}}}w()}function _(){v();for(let O in n){let V=n[O];for(let U in V){let C=V[U];for(let G in C){let J=C[G];for(let N in J)d(J[N].object),delete J[N];delete C[G]}}delete n[O]}}function A(O){if(n[O.id]===void 0)return;let V=n[O.id];for(let U in V){let C=V[U];for(let G in C){let J=C[G];for(let N in J)d(J[N].object),delete J[N];delete C[G]}}delete n[O.id]}function l(O){for(let V in n){let U=n[V];for(let C in U){let G=U[C];if(G[O.id]===void 0)continue;let J=G[O.id];for(let N in J)d(J[N].object),delete J[N];delete G[O.id]}}}function R(O){for(let V in n){let U=n[V],C=O.isInstancedMesh===!0?O.id:0,G=U[C];if(G!==void 0){for(let J in G){let N=G[J];for(let Y in N)d(N[Y].object),delete N[Y];delete G[J]}delete U[C],Object.keys(U).length===0&&delete n[V]}}}function v(){y(),o=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:y,dispose:_,releaseStatesOfGeometry:A,releaseStatesOfObject:R,releaseStatesOfProgram:l,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function aE(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cE(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let l=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(l){return!(l!==an&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(l){let R=l===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(l!==Ne&&l!==Ve&&!R&&n.convert(l)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(l){if(l==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(Ft("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let E=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&E===!1;e.reversedDepthBuffer===!0&&E===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&E===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),D=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:E,maxTextures:g,maxVertexTextures:D,maxTextureSize:M,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:T,maxSamples:_,samples:A}}function hE(i){let t=this,e=null,n=0,s=!1,r=!1,o=new en,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(E,u){let g=E.length!==0||u||n!==0||s;return s=u,n=E.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(E,u){e=d(E,u,0)},this.setState=function(E,u,g){let D=E.clippingPlanes,M=E.clipIntersection,p=E.clipShadows,f=i.get(E);if(!s||D===null||D.length===0||r&&!p)r?d(null):h();else{let w=r?0:n,P=w*4,T=f.clippingState||null;c.value=T,T=d(D,u,P,g);for(let _=0;_!==P;++_)T[_]=e[_];f.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(E,u,g,D){let M=E!==null?E.length:0,p=null;if(M!==0){if(p=c.value,D!==!0||p===null){let f=g+M*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<f)&&(p=new Float32Array(f));for(let P=0,T=g;P!==M;++P,T+=4)o.copy(E[P]).applyMatrix4(w,a),o.normal.toArray(p,T),p[T+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Yh=256,lE=3,uE=20,ul=256,dl=16,dE=3,fE=new k,EE=new Ot,Li=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=fE}=r,c=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let E=c.autoClear,u=c.autoClearColor,g=c.autoClearDepth,D=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(EE));let p=new Ni(n,s,d);return p.position.copy(a),p.update(c,t),c.autoClear=E,c.autoClearColor=u,c.autoClearDepth=g,c.autoClearStencil=D,t.background=M,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yh,vo(t))}_fromTexture(t,e){t.mapping===Bn||t.mapping===Kn?this._setSize(t.image.length===0?Yh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bo(t,!1,!1),n=Math.log2(t)-lE;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pE(),this._integrationMaterial=gE());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dl);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-dE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ul*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=DE());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function pE(){return Vi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ul}u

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
	`)}function gE(){return Vi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dl}},`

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
	`)}function DE(){return Vi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uE}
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
	`)}function mE(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?o(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ss||g===ws)if(t.has(u)){let D=t.get(u).texture;return a(D,u.mapping)}else{let D=u.image;if(D&&D.height>0){let M=new Os(D.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",h),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,D=g===Ss||g===ws,M=g===Bn||g===Kn;if(D||M){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Li(i)),p=D?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return D&&w&&w.height>0||M&&w&&c(w)?(n===null&&(n=new Li(i)),p=D?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function a(u,g){return g===Ss?u.mapping=Bn:g===ws&&(u.mapping=Kn),u}function c(u){let g=0,D=6;for(let M=0;M<D;M++)u[M]!==void 0&&g++;return g===D}function h(u){let g=u.target;g.removeEventListener("dispose",h);let D=t.get(g);D!==void 0&&(t.delete(g),D.dispose())}function d(u){let g=u.target;g.removeEventListener("dispose",d);let D=e.get(g);D!==void 0&&(e.delete(g),D.dispose())}function E(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:E}}function xE(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dn("WebGLRenderer: "+n+" extension not supported."),s}}}function RE(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(D=>delete s[D]);function a(D){c(D.target)}function c(D){D.index!==null&&t.remove(D.index);for(let p in D.attributes)t.remove(D.attributes[p]);D.removeEventListener("dispose",a),delete s[D.id],o.unregister(D);let M=r.get(D);M&&(t.remove(M),r.delete(D)),n.releaseStatesOfGeometry(D),D.isInstancedBufferGeometry===!0&&delete D._maxInstanceCount,e.memory.geometries--}function h(D,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function d(D){let M=D.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function E(D){let M=D.index,p=D.attributes.position,f=0;if(p===void 0)return;let w=M!==null?M.count:p.count-1,P=p.count>=65535?rs:ss,T=new P(Math.ceil(w/3)*6,1),_=T.array;if(M!==null){let l=M.array;f=M.version;for(let R=0,v=0;R<w;R+=3){let y=l[R+0],O=l[R+1],V=l[R+2];_[v++]=y,_[v++]=O,_[v++]=O,_[v++]=V,_[v++]=V,_[v++]=y}}else{f=p.version;for(let l=0,R=0;l<w;l+=3){let v=l+0,y=l+1,O=l+2;_[R++]=v,_[R++]=y,_[R++]=y,_[R++]=O,_[R++]=O,_[R++]=v}}T.version=f;let A=r.get(D);A&&t.remove(A),r.set(D,T)}function u(D){let M=r.get(D);if(M){let p=D.index;p!==null&&M.version<p.version&&E(D)}else E(D);return r.get(D)}function g(){for(let D in s){let M=s[D].deref();M!==void 0&&c(M)}}return{get:h,update:d,getWireframeAttribute:u,dispose:g}}function ME(i,t,e){let n;function s(E){n=E}let r,o;function a(E){r=E.type,o=E.bytesPerElement}function c(E,u){i.drawElements(n,u,r,E*o),e.update(u,n,1)}function h(E,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,E*o,g),e.update(u,n,g))}function d(E,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,E,0,g);let M=0;for(let p=0;p<g;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function AE(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function SE(i,t,e){let n=new WeakMap,s=new te;function r(o,a,c){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,E=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==E){let v=function(){l.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let g=a.morphAttributes.position!==void 0,D=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],P=0;g===!0&&(P=1),D===!0&&(P=2),M===!0&&(P=3);let T=a.attributes.position.count*P,_=1;T>t.maxTextureSize&&(_=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let A=new Float32Array(T*_*4*E),l=new es(A,T,_,E);l.type=Ve,l.needsUpdate=!0;let R=P*4;for(let y=0;y<E;y++){let O=p[y],V=f[y],U=w[y],C=T*_*4*y;for(let G=0;G<O.count;G++){let J=G*R;g===!0&&(s.fromBufferAttribute(O,G),A[C+J+0]=s.x,A[C+J+1]=s.y,A[C+J+2]=s.z,A[C+J+3]=0),D===!0&&(s.fromBufferAttribute(V,G),A[C+J+4]=s.x,A[C+J+5]=s.y,A[C+J+6]=s.z,A[C+J+7]=0),M===!0&&(s.fromBufferAttribute(U,G),A[C+J+8]=s.x,A[C+J+9]=s.y,A[C+J+10]=s.z,A[C+J+11]=U.itemSize===4?s.w:1)}}u={count:E,texture:l,size:new Vt(T,_)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let M=0;M<h.length;M++)g+=h[M];let D=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",D),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wE(i,t,e,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,E=h.geometry,u=t.get(h,E);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return u}function a(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var TE={[Qa]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[Pa]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[Ua]:"AGX_TONE_MAPPING",[Ba]:"NEUTRAL_TONE_MAPPING",[Fa]:"CUSTOM_TONE_MAPPING"};function yE(i,t,e,n,s,r){let o=new Ce(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,h=null,d=new sn;d.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Re([0,2,0,0,2,0],2));let E=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(d,E),g=new Ms(-1,1,1,-1,0,1),D=null,M=null,p=!1,f,w=null,P=[],T=!1,_=performance.now();this.setSize=function(A,l){o.setSize(A,l),a!==null&&a.setSize(A,l),c!==null&&c.setSize(A,l);for(let R=0;R<P.length;R++){let v=P[R];v.setSize&&v.setSize(A,l)}},this.setEffects=function(A){P=A,T=P.length>0&&P[0].isRenderPass===!0;let l=o.width,R=o.height;P.length>0&&a===null&&(a=new Ce(l,R,{type:on,depthBuffer:!1,stencilBuffer:!1}),c=new Ce(l,R,{type:on,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&P.some(y=>y.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&h===null&&(h=new Fn(l,R),r===!0&&(h.format=An,h.type=li)),o.dispose(),o.depthTexture=v?h:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let y=0;y<P.length;y++){let O=P[y];O.setSize&&O.setSize(l,R),v&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(A,l){if(p||A.toneMapping===Mn&&P.length===0)return!1;if(w=l,l!==null){let R=l.width,v=l.height;(o.width!==R||o.height!==v)&&this.setSize(R,v)}return T===!1&&A.setRenderTarget(o),f=A.toneMapping,A.toneMapping=Mn,!0},this.hasRenderPass=function(){return T},this.end=function(A){A.toneMapping=f,p=!0;let l=performance.now(),R=(l-_)/1e3;_=l;let v=o,y=a;for(let O=0;O<P.length;O++){let V=P[O];V.enabled!==!1&&(V.render(A,y,v,R),V.needsSwap!==!1&&(v=y,y=y===a?c:a))}if(D!==A.outputColorSpace||M!==A.toneMapping){D=A.outputColorSpace,M=A.toneMapping,E.defines={},Ht.getTransfer(D)===Kt&&(E.defines.SRGB_TRANSFER="");let O=TE[M];O&&(E.defines[O]=""),E.needsUpdate=!0}E.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(w),A.render(u,g),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),E.dispose()}}var fl=new Be,El=new Fn(1,1),pl=new us(1),gl=new es,Dl=new wr,ml=new hs,Wh=[],Xh=[],Kh=new Float32Array(16),Jh=new Float32Array(9),qh=new Float32Array(4);function ki(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _E(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function QE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),ge(e,t)}}function vE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),ge(e,t)}}function PE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),ge(e,t)}}function FE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),ge(e,n)}}function UE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,n))return;Jh.set(n),i.uniformMatrix3fv(this.addr,!1,Jh),ge(e,n)}}function BE(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),ge(e,n)}}function NE(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function OE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),ge(e,t)}}function bE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),ge(e,t)}}function IE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),ge(e,t)}}function CE(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function LE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),ge(e,t)}}function VE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),ge(e,t)}}function kE(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),ge(e,t)}}function bo(i){return i.version===0&&(i.compareFunction=Ha,i.needsUpdate=!0),i}function zE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bo(El):r=fl,e.setTexture2D(t||r,s)}function GE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dl,s)}function HE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bo(pl):r=ml,e.setTextureCube(t||r,s)}function YE(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gl,s)}function WE(i){switch(i){case 5126:return _E;case 35664:return QE;case 35665:return vE;case 35666:return PE;case 35674:return FE;case 35675:return UE;case 35676:return BE;case 5124:case 35670:return NE;case 35667:case 35671:return OE;case 35668:case 35672:return bE;case 35669:case 35673:return IE;case 5125:return CE;case 36294:return LE;case 36295:return VE;case 36296:return kE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return GE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return YE}}function XE(i,t){i.uniform1fv(this.addr,t)}function KE(i,t){let e=ki(t,this.size,2);i.uniform2fv(this.addr,e)}function JE(i,t){let e=ki(t,this.size,3);i.uniform3fv(this.addr,e)}function qE(i,t){let e=ki(t,this.size,4);i.uniform4fv(this.addr,e)}function ZE(i,t){let e=ki(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jE(i,t){let e=ki(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $E(i,t){let e=ki(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tp(i,t){i.uniform1iv(this.addr,t)}function ep(i,t){i.uniform2iv(this.addr,t)}function np(i,t){i.uniform3iv(this.addr,t)}function ip(i,t){i.uniform4iv(this.addr,t)}function sp(i,t){i.uniform1uiv(this.addr,t)}function rp(i,t){i.uniform2uiv(this.addr,t)}function op(i,t){i.uniform3uiv(this.addr,t)}function ap(i,t){i.uniform4uiv(this.addr,t)}function cp(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=bo(El):o=fl;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function hp(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dl,r[o])}function lp(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=bo(pl):o=ml;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function up(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gl,r[o])}function dp(i){switch(i){case 5126:return XE;case 35664:return KE;case 35665:return JE;case 35666:return qE;case 35674:return ZE;case 35675:return jE;case 35676:return $E;case 5124:case 35670:return tp;case 35667:case 35671:return ep;case 35668:case 35672:return np;case 35669:case 35673:return ip;case 5125:return sp;case 36294:return rp;case 36295:return op;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return up}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=WE(e.type)}},ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dp(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ic=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function fp(i,t,e){let n=i.name,s=n.length;for(ic.lastIndex=0;;){let r=ic.exec(n),o=ic.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Zh(e,h===void 0?new oc(a,i,t):new ac(a,i,t));break}else{let E=e.map[a];E===void 0&&(E=new cc(a),Zh(e,E)),e=E}}}var Ci=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);fp(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function jh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ep=37297,pp=0;function gp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $h=new Ut;function Dp(i){Ht._getMatrix($h,Ht.workingColorSpace,i);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case $i:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gp(i.getShaderSource(t),a)}else return r}function mp(i,t){let e=Dp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xp={[Qa]:"Linear",[va]:"Reinhard",[Pa]:"Cineon",[As]:"ACESFilmic",[Ua]:"AgX",[Ba]:"Neutral",[Fa]:"Custom"};function Rp(i,t){let e=xp[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new k;function Mp(){Ht.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ap(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Sp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ns(i){return i!==""}function el(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tp=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(Tp,yp)}function yp(i,t){let e=Lt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var _p=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function il(i){return i.replace(_p,Qp)}function Qp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var vp={[oi]:"SHADOWMAP_TYPE_PCF",[Oi]:"SHADOWMAP_TYPE_VSM"};function Pp(i){return vp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fp={[Kn]:"ENVMAP_MODE_REFRACTION"};function Up(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bp={[Gr]:"ENVMAP_BLENDING_MULTIPLY",[Ah]:"ENVMAP_BLENDING_MIX",[Sh]:"ENVMAP_BLENDING_ADD"};function Np(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bp[i.combine]||"ENVMAP_BLENDING_NONE"}function Op(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Pp(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Up(e),E=Np(e),u=Ap(e),g=Sp(r),D=s.createProgram(),M,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),p.length>0&&(p+=`
`)):(M=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),p=[sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+E:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?Lt.tonemapping_pars_fragment:"",e.toneMapping!==Mn?Rp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,mp("linearToOutputTexel",e.outputColorSpace),Mp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),o=hc(o),o=el(o,e),o=nl(o,e),a=hc(a),a=el(a,e),a=nl(a,e),o=il(o),a=il(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=f+M+o,P=f+p+a,T=jh(s,s.VERTEX_SHADER,w),_=jh(s,s.FRAGMENT_SHADER,P);s.attachShader(D,T),s.attachShader(D,_),e.index0AttributeName!==void 0?s.bindAttribLocation(D,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(D,0,"position"),s.linkProgram(D);function A(y){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(D)||"",V=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(_)||"",C=O.trim(),G=V.trim(),J=U.trim(),N=!0,Y=!0;if(s.getProgramParameter(D,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,D,T,_);else{let z=tl(s,T,"vertex"),j=tl(s,_,"fragment");vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(D,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+C+`
`+z+`
`+j)}else C!==""?Ft("WebGLProgram: Program Info Log:",C):(G===""||J==="")&&(Y=!1);Y&&(y.diagnostics={runnable:N,programLog:C,vertexShader:{log:G,prefix:M},fragmentShader:{log:J,prefix:p}})}s.deleteShader(T),s.deleteShader(_),l=new Ci(s,D),R=wp(s,D)}let l;this.getUniforms=function(){return l===void 0&&A(this),l};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(D,Ep)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(D),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pp++,this.cacheKey=t,this.usedTimes=1,this.program=D,this.vertexShader=T,this.fragmentShader=_,this}var bp=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=bp++,this.code=t,this.usedTimes=0}};function Ip(i){return i===Jn||i===vs||i===Ps}function Cp(i,t,e,n,s,r){let o=new ns,a=new lc,c=new Set,h=[],d=new Map,E=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(l){return c.add(l),l===0?"uv":`uv${l}`}function D(l,R,v,y,O,V){let U=y.fog,C=O.geometry,G=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?y.environment:null,J=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,N=t.get(l.envMap||G,J),Y=u[l.type],z=n.precision;l.precision!==null&&(z=n.getMaxPrecision(l.precision),z!==l.precision&&Ft("WebGLProgram.getParameters:",l.precision,"not supported, using",z,"instead."));let j=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,lt=j!==void 0?j.length:0,ft=0;C.morphAttributes.position!==void 0&&(ft=1),C.morphAttributes.normal!==void 0&&(ft=2),C.morphAttributes.color!==void 0&&(ft=3);let It,q,pt,xt;if(Y){let dt=wn[Y];It=dt.vertexShader,q=dt.fragmentShader}else{It=l.vertexShader,q=l.fragmentShader;let dt=a.getVertexShaderStage(l),Ct=a.getFragmentShaderStage(l);a.update(l,dt,Ct),pt=dt.id,xt=Ct.id}let Tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Nt=O.isInstancedMesh===!0,le=O.isBatchedMesh===!0,yt=!!l.map,Jt=!!l.matcap,ie=!!N,zt=ie&&N.isPMREMTexture===!0,me=!!l.aoMap,ce=!!l.lightMap,ke=!!l.bumpMap&&l.wireframe===!1,se=!!l.normalMap,Ke=!!l.displacementMap,xe=!!l.emissiveMap,Oe=!!l.metalnessMap,ze=!!l.roughnessMap,Ge=l.anisotropy>0,B=l.clearcoat>0,He=l.diffuseRoughness>0,re=l.dispersion>0,oe=l.retroreflectivity>0,rt=l.iridescence>0,fe=l.sheen>0,_t=l.transmission>0,Bt=Ge&&!!l.anisotropyMap,S=B&&!!l.clearcoatMap,m=B&&!!l.clearcoatNormalMap,b=B&&!!l.clearcoatRoughnessMap,$=He&&!!l.diffuseRoughnessMap,Z=rt&&!!l.iridescenceMap,it=rt&&!!l.iridescenceThicknessMap,ot=fe&&!!l.sheenColorMap,X=fe&&!!l.sheenRoughnessMap,K=!!l.specularMap,st=!!l.specularColorMap,mt=!!l.specularIntensityMap,Q=_t&&!!l.transmissionMap,W=_t&&!!l.thicknessMap,tt=!!l.gradientMap,nt=!!l.alphaMap,ht=l.alphaTest>0,ut=!!l.alphaHash,Qt=!!l.extensions,et=Mn;l.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(et=i.toneMapping);let bt=zt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,St={shaderID:Y,shaderType:l.type,shaderName:l.name,vertexShader:It,fragmentShader:q,defines:l.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:z,batching:le,batchingColor:le&&O._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&O.instanceColor!==null,instancingMorph:Nt&&O.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:yt,matcap:Jt,envMap:ie,envMapMode:ie&&N.mapping,envMapPMREM:zt,envMapMaxLod:zt?bt.length-1:null,envMapSize:zt?bt[0].width:null,aoMap:me,lightMap:ce,bumpMap:ke,normalMap:se,displacementMap:Ke,emissiveMap:xe,normalMapObjectSpace:se&&l.normalMapType===yh,normalMapTangentSpace:se&&l.normalMapType===Fs,packedNormalMap:se&&l.normalMapType===Fs&&Ip(l.normalMap.format),metalnessMap:Oe,roughnessMap:ze,anisotropy:Ge,anisotropyMap:Bt,clearcoat:B,clearcoatMap:S,clearcoatNormalMap:m,clearcoatRoughnessMap:b,diffuseRoughness:He,diffuseRoughnessMap:$,dispersion:re,retroreflection:oe,iridescence:rt,iridescenceMap:Z,iridescenceThicknessMap:it,sheen:fe,sheenColorMap:ot,sheenRoughnessMap:X,specularMap:K,specularColorMap:st,specularIntensityMap:mt,transmission:_t,transmissionMap:Q,thicknessMap:W,gradientMap:tt,opaque:l.transparent===!1&&l.blending===bi&&l.alphaToCoverage===!1,alphaMap:nt,alphaTest:ht,alphaHash:ut,combine:l.combine,mapUv:yt&&g(l.map.channel),aoMapUv:me&&g(l.aoMap.channel),lightMapUv:ce&&g(l.lightMap.channel),bumpMapUv:ke&&g(l.bumpMap.channel),normalMapUv:se&&g(l.normalMap.channel),displacementMapUv:Ke&&g(l.displacementMap.channel),emissiveMapUv:xe&&g(l.emissiveMap.channel),metalnessMapUv:Oe&&g(l.metalnessMap.channel),roughnessMapUv:ze&&g(l.roughnessMap.channel),anisotropyMapUv:Bt&&g(l.anisotropyMap.channel),clearcoatMapUv:S&&g(l.clearcoatMap.channel),clearcoatNormalMapUv:m&&g(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:b&&g(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(l.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&g(l.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(l.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&g(l.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(l.sheenRoughnessMap.channel),specularMapUv:K&&g(l.specularMap.channel),specularColorMapUv:st&&g(l.specularColorMap.channel),specularIntensityMapUv:mt&&g(l.specularIntensityMap.channel),transmissionMapUv:Q&&g(l.transmissionMap.channel),thicknessMapUv:W&&g(l.thicknessMap.channel),alphaMapUv:nt&&g(l.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(se||Ge),vertexNormals:!!C.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(yt||nt),fog:!!U,useFog:l.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||C.attributes.normal===void 0&&se===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:gt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ft,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:l.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:yt&&l.map.isVideoTexture===!0&&Ht.getTransfer(l.map.colorSpace)===Kt,decodeVideoTextureEmissive:xe&&l.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(l.emissiveMap.colorSpace)===Kt,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===Rn,flipSided:l.side===Ae,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Qt&&l.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&l.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function M(l){let R=[];if(l.shaderID?R.push(l.shaderID):(R.push(l.customVertexShaderID),R.push(l.customFragmentShaderID)),l.defines!==void 0)for(let v in l.defines)R.push(v),R.push(l.defines[v]);return l.isRawShaderMaterial===!1&&(p(R,l),f(R,l)),R.push(l.customProgramCacheKey),R.join()}function p(l,R){l.push(R.precision),l.push(R.outputColorSpace),l.push(R.envMapMode),l.push(R.envMapPMREM),l.push(R.envMapMaxLod),l.push(R.envMapSize),l.push(R.mapUv),l.push(R.alphaMapUv),l.push(R.lightMapUv),l.push(R.aoMapUv),l.push(R.bumpMapUv),l.push(R.normalMapUv),l.push(R.displacementMapUv),l.push(R.emissiveMapUv),l.push(R.metalnessMapUv),l.push(R.roughnessMapUv),l.push(R.anisotropyMapUv),l.push(R.clearcoatMapUv),l.push(R.clearcoatNormalMapUv),l.push(R.clearcoatRoughnessMapUv),l.push(R.diffuseRoughnessMapUv),l.push(R.iridescenceMapUv),l.push(R.iridescenceThicknessMapUv),l.push(R.sheenColorMapUv),l.push(R.sheenRoughnessMapUv),l.push(R.specularMapUv),l.push(R.specularColorMapUv),l.push(R.specularIntensityMapUv),l.push(R.transmissionMapUv),l.push(R.thicknessMapUv),l.push(R.combine),l.push(R.fogExp2),l.push(R.sizeAttenuation),l.push(R.morphTargetsCount),l.push(R.numSunLights),l.push(R.numDirLights),l.push(R.numPointLights),l.push(R.numSpotLights),l.push(R.numSpotLightMaps),l.push(R.numHemiLights),l.push(R.numRectAreaLights),l.push(R.numSunLightShadows),l.push(R.numDirLightShadows),l.push(R.numPointLightShadows),l.push(R.numSpotLightShadows),l.push(R.numSpotLightShadowsWithMaps),l.push(R.numLightProbeGrids),l.push(R.shadowMapType),l.push(R.toneMapping),l.push(R.numClippingPlanes),l.push(R.numClipIntersection),l.push(R.depthPacking)}function f(l,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),l.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),l.push(o.mask)}function w(l){let R=u[l.type],v;if(R){let y=wn[R];v=Lh.clone(y.uniforms)}else v=l.uniforms;return v}function P(l,R){let v=d.get(R);return v!==void 0?++v.usedTimes:(v=new Op(i,R,l,s),h.push(v),d.set(R,v)),v}function T(l){if(--l.usedTimes===0){let R=h.indexOf(l);h[R]=h[h.length-1],h.pop(),d.delete(l.cacheKey),l.destroy()}}function _(l){a.remove(l)}function A(){a.dispose()}return{getParameters:D,getProgramCacheKey:M,getUniforms:w,acquireProgram:P,releaseProgram:T,releaseShaderCache:_,programs:h,dispose:A}}function Lp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ol(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function a(u,g,D,M,p,f){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:g,material:D,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:f},i[t]=w):(w.id=u.id,w.object=u,w.geometry=g,w.material=D,w.materialVariant=o(u),w.groupOrder=M,w.renderOrder=u.renderOrder,w.z=p,w.group=f),t++,w}function c(u,g,D,M,p,f,w){w.reversedDepth===!0&&(p=-p);let P=a(u,g,D,M,p,f);D.transmission>0?n.push(P):D.transparent===!0?s.push(P):e.push(P)}function h(u,g,D,M,p,f){let w=a(u,g,D,M,p,f);D.transmission>0?n.unshift(w):D.transparent===!0?s.unshift(w):e.unshift(w)}function d(u,g){e.length>1&&e.sort(u||Vp),n.length>1&&n.sort(g||rl),s.length>1&&s.sort(g||rl)}function E(){for(let u=t,g=i.length;u<g;u++){let D=i[u];if(D.id===null)break;D.id=null,D.object=null,D.geometry=null,D.material=null,D.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:E,sort:d}}function kp(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ol,i.set(n,[o])):s>=r.length?(o=new ol,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Gp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hp=0;function Yp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wp(i){let t=new zp,e=Gp(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Zt,o=new Zt;function a(h){let d=0,E=0,u=0,g=0,D=0,M=0,p=0,f=0,w=0,P=0,T=0,_=0,A=0,l=0,R=0,v=0;h.sort(Yp);for(let O=0,V=h.length;O<V;O++){let U=h[O],C=U.color,G=U.intensity,J=U.distance,N=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Jn?N=U.shadow.map.texture:N=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=C.r*G,E+=C.g*G,u+=C.b*G;else if(U.isSunLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[D]=j,n.sunShadowMap[D]=N;let lt=z.getViewportCount();for(let ft=0;ft<lt;ft++)n.sunShadowMatrix[M+ft]=z.getMatrix(ft),n.sunShadowCascade[M+ft]=z._cascadeData[ft];M+=lt,D++}n.sun[g]=Y,g++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=U.shadow.matrix,_++}n.directional[p]=Y,p++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(C).multiplyScalar(G),Y.distance=J,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[w]=Y;let z=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,z.updateMatrices(U),U.castShadow&&v++),n.spotLightMatrix[w]=z.matrix,U.castShadow){let j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.spotShadow[w]=j,n.spotShadowMap[w]=N,l++}w++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(C).multiplyScalar(G),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[P]=Y,P++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let z=U.shadow,j=e.get(U);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,n.pointShadow[f]=j,n.pointShadowMap[f]=N,n.pointShadowMatrix[f]=U.shadow.matrix,A++}n.point[f]=Y,f++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(G),Y.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[T]=Y,T++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=E,n.ambient[2]=u;let y=n.hash;(y.sunLength!==g||y.directionalLength!==p||y.pointLength!==f||y.spotLength!==w||y.rectAreaLength!==P||y.hemiLength!==T||y.numSunShadows!==D||y.numDirectionalShadows!==_||y.numPointShadows!==A||y.numSpotShadows!==l||y.numSpotMaps!==R)&&(n.sun.length=g,n.directional.length=p,n.spot.length=w,n.rectArea.length=P,n.point.length=f,n.hemi.length=T,n.sunShadow.length=D,n.sunShadowMap.length=D,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=l,n.spotShadowMap.length=l,n.spotLightMatrix.length=l+R-v,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=v,y.sunLength=g,y.directionalLength=p,y.pointLength=f,y.spotLength=w,y.rectAreaLength=P,y.hemiLength=T,y.numSunShadows=D,y.numDirectionalShadows=_,y.numPointShadows=A,y.numSpotShadows=l,y.numSpotMaps=R,n.version=Hp++)}function c(h,d){let E=0,u=0,g=0,D=0,M=0,p=0,f=d.matrixWorldInverse;for(let w=0,P=h.length;w<P;w++){let T=h[w];if(T.isSunLight){let _=n.sun[E];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(f),E++}else if(T.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),u++}else if(T.isSpotLight){let _=n.spot[D];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),D++}else if(T.isRectAreaLight){let _=n.rectArea[M];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(f),o.identity(),r.copy(T.matrixWorld),r.premultiply(f),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),M++}else if(T.isPointLight){let _=n.point[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(f),g++}else if(T.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(f),p++}}}return{setup:a,setupView:c,state:n}}function al(i){let t=new Wp(i),e=[],n=[],s=[];function r(E){d.camera=E,e.length=0,n.length=0,s.length=0}function o(E){E.isLightProbeGrid?s.push(E):e.push(E)}function a(E){n.push(E)}function c(){t.setup(e),s.sort((E,u)=>E.priority-u.priority||E.id-u.id)}function h(E){t.setupView(e,E)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function Xp(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new al(i),t.set(s,[a])):r>=o.length?(a=new al(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jp=`uniform sampler2D shadow_pass;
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
}`,qp=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Zp=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],cl=new Zt,Bs=new k,sc=new k;function jp(i,t,e){let n=new kn,s=new Vt,r=new Vt,o=new te,a=new vr,c=new Pr,h={},d=e.maxTextureSize,E={[Xn]:Ae,[Ae]:Xn,[Rn]:Rn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Kp,fragmentShader:Jp}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let D=new sn;D.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new jt(D,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oi;let f=this.type;this.render=function(A,l,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===ih&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oi);let v=i.getRenderTarget(),y=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ai),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=f!==this.type;U&&l.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(G=>G.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,G=A.length;C<G;C++){let J=A[C],N=J.shadow;if(N===void 0){Ft("WebGLShadowMap:",J,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Y=N.getFrameExtents();s.multiply(Y),r.copy(N.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,N.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,N.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||U===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Oi){if(J.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ce(s.x,s.y,{format:Jn,type:on,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),N.map.texture.name=J.name+".shadowMap",N.map.depthTexture=new Fn(s.x,s.y,Ve),N.map.depthTexture.name=J.name+".shadowMapDepth",N.map.depthTexture.format=fn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ae,N.map.depthTexture.magFilter=ae}else J.isPointLight?(N.map=new Os(s.x),N.map.depthTexture=new us(s.x,rn)):(N.map=new Ce(s.x,s.y),N.map.depthTexture=new Fn(s.x,s.y,rn)),N.map.depthTexture.name=J.name+".shadowMap",N.map.depthTexture.format=fn,this.type===oi?(N.map.depthTexture.compareFunction=z?Ga:za,N.map.depthTexture.minFilter=Ue,N.map.depthTexture.magFilter=Ue):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ae,N.map.depthTexture.magFilter=ae);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();J.isPointLight!==!0&&N.updateMatrices(J,R);let lt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:R.layers;for(let ft=0;ft<j;ft++){let It=N.getCamera(ft);if(J.isPointLight){let q=N.camera,pt=N.matrix,xt=J.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),Bs.setFromMatrixPosition(J.matrixWorld),q.position.copy(Bs),sc.copy(q.position),sc.add(qp[ft]),q.up.copy(Zp[ft]),q.lookAt(sc),q.updateMatrixWorld(),pt.makeTranslation(-Bs.x,-Bs.y,-Bs.z),cl.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(cl,q.coordinateSystem,q.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(N.map),i.clear());let q=N.getViewport(ft);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),V.viewport(o)}n=N.getFrustum(ft),T(l,R,It,J,lt,this.type)}N.isPointLightShadow!==!0&&this.type===Oi&&w(N,R),N.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(v,y,O)};function w(A,l){let R=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ce(s.x,s.y,{format:Jn,type:on}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(l,null,R,u,M,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(l,null,R,g,M,null)}function P(A,l,R,v){let y=null,O=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)y=O;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){let V=y.uuid,U=l.uuid,C=h[V];C===void 0&&(C={},h[V]=C);let G=C[U];G===void 0&&(G=y.clone(),C[U]=G,l.addEventListener("dispose",_)),y=G}if(y.visible=l.visible,y.wireframe=l.wireframe,v===Oi?y.side=l.shadowSide!==null?l.shadowSide:l.side:y.side=l.shadowSide!==null?l.shadowSide:E[l.side],y.alphaMap=l.alphaMap,y.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,y.map=l.map,y.clipShadows=l.clipShadows,y.clippingPlanes=l.clippingPlanes,y.clipIntersection=l.clipIntersection,y.displacementMap=l.displacementMap,y.displacementScale=l.displacementScale,y.displacementBias=l.displacementBias,y.wireframeLinewidth=l.wireframeLinewidth,y.linewidth=l.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=R}return y}function T(A,l,R,v,y,O){if(A.visible===!1)return;if(A.layers.test(y)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===Oi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let C=t.update(A),G=A.material;if(Array.isArray(G)){let J=C.groups;for(let N=0,Y=J.length;N<Y;N++){let z=J[N],j=G[z.materialIndex];if(j&&j.visible){let lt=P(A,j,v,O);A.onBeforeShadow(i,A,l,R,C,lt,z),i.renderBufferDirect(R,null,C,lt,A,z),A.onAfterShadow(i,A,l,R,C,lt,z)}}}else if(G.visible){let J=P(A,G,v,O);A.onBeforeShadow(i,A,l,R,C,J,null),i.renderBufferDirect(R,null,C,J,A,null),A.onAfterShadow(i,A,l,R,C,J,null)}}let U=A.children;for(let C=0,G=U.length;C<G;C++)T(U[C],l,R,v,y,O)}function _(A){A.target.removeEventListener("dispose",_);for(let R in h){let v=h[R],y=A.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}function $p(i,t){function e(){let Q=!1,W=new te,tt=null,nt=new te(0,0,0,0);return{setMask:function(ht){tt!==ht&&!Q&&(i.colorMask(ht,ht,ht,ht),tt=ht)},setLocked:function(ht){Q=ht},setClear:function(ht,ut,Qt,et,bt){bt===!0&&(ht*=et,ut*=et,Qt*=et),W.set(ht,ut,Qt,et),nt.equals(W)===!1&&(i.clearColor(ht,ut,Qt,et),nt.copy(W))},reset:function(){Q=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let Q=!1,W=!1,tt=null,nt=null,ht=null;return{setReversed:function(ut){if(W!==ut){let Qt=t.get("EXT_clip_control");ut?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),W=ut;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return W},setTest:function(ut){ut?gt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ut){tt!==ut&&!Q&&(i.depthMask(ut),tt=ut)},setFunc:function(ut){if(W&&(ut=Ih[ut]),nt!==ut){switch(ut){case dr:i.depthFunc(i.NEVER);break;case fr:i.depthFunc(i.ALWAYS);break;case Er:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case pr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case Dr:i.depthFunc(i.GREATER);break;case mr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ut}},setLocked:function(ut){Q=ut},setClear:function(ut){ht!==ut&&(ht=ut,W&&(ut=1-ut),i.clearDepth(ut))},reset:function(){Q=!1,tt=null,nt=null,ht=null,W=!1}}}function s(){let Q=!1,W=null,tt=null,nt=null,ht=null,ut=null,Qt=null,et=null,bt=null;return{setTest:function(St){Q||(St?gt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(St){W!==St&&!Q&&(i.stencilMask(St),W=St)},setFunc:function(St,dt,Ct){(tt!==St||nt!==dt||ht!==Ct)&&(i.stencilFunc(St,dt,Ct),tt=St,nt=dt,ht=Ct)},setOp:function(St,dt,Ct){(ut!==St||Qt!==dt||et!==Ct)&&(i.stencilOp(St,dt,Ct),ut=St,Qt=dt,et=Ct)},setLocked:function(St){Q=St},setClear:function(St){bt!==St&&(i.clearStencil(St),bt=St)},reset:function(){Q=!1,W=null,tt=null,nt=null,ht=null,ut=null,Qt=null,et=null,bt=null}}}let r=new e,o=new n,a=new s,c={},h=new WeakMap,d={},E={},u={},g=new WeakMap,D=[],M=null,p=!1,f=null,w=null,P=null,T=null,_=null,A=null,l=null,R=new Ot(0,0,0),v=0,y=!1,O=null,V=null,U=null,C=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=Y>=2);let j=null,lt={},ft=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),q=new te().fromArray(ft),pt=new te().fromArray(It);function xt(Q,W,tt,nt){let ht=new Uint8Array(4),ut=i.createTexture();i.bindTexture(Q,ut),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<tt;Qt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(W+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ut}let Tt={};Tt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Qi),se(!1),Ke(Aa),gt(i.CULL_FACE),ce(ai);function gt(Q){d[Q]!==!0&&(i.enable(Q),d[Q]=!0)}function Nt(Q){d[Q]!==!1&&(i.disable(Q),d[Q]=!1)}function le(Q,W){return Q===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===W&&u[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),u[i.DRAW_FRAMEBUFFER]=W,u[i.READ_FRAMEBUFFER]=W,!0):u[Q]===W?!1:(i.bindFramebuffer(Q,W),u[Q]=W,!0)}function yt(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),u[Q]||null}function Jt(Q,W){let tt=D,nt=!1;if(Q){tt=g.get(W),tt===void 0&&(tt=[],g.set(W,tt));let ht=Q.textures;if(tt.length!==ht.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Qt=ht.length;ut<Qt;ut++)tt[ut]=i.COLOR_ATTACHMENT0+ut;tt.length=ht.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ie(Q){return M!==Q?(i.useProgram(Q),M=Q,!0):!1}let zt={[ci]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};zt[ah]=i.MIN,zt[ch]=i.MAX;let me={[hh]:i.ZERO,[lh]:i.ONE,[uh]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[fh]:i.DST_ALPHA,[dh]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[gh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[mh]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[Rh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(Q,W,tt,nt,ht,ut,Qt,et,bt,St){if(Q===ai){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(gt(i.BLEND),p=!0),Q!==sh){if(Q!==f||St!==y){if((w!==ci||_!==ci)&&(i.blendEquation(i.FUNC_ADD),w=ci,_=ci),St)switch(Q){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFunc(i.ONE,i.ONE);break;case wa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ta:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:vt("WebGLState: Invalid blending: ",Q);break}else switch(Q){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wa:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ta:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",Q);break}P=null,T=null,A=null,l=null,R.set(0,0,0),v=0,f=Q,y=St}return}ht=ht||W,ut=ut||tt,Qt=Qt||nt,(W!==w||ht!==_)&&(i.blendEquationSeparate(zt[W],zt[ht]),w=W,_=ht),(tt!==P||nt!==T||ut!==A||Qt!==l)&&(i.blendFuncSeparate(me[tt],me[nt],me[ut],me[Qt]),P=tt,T=nt,A=ut,l=Qt),(et.equals(R)===!1||bt!==v)&&(i.blendColor(et.r,et.g,et.b,bt),R.copy(et),v=bt),f=Q,y=!1}function ke(Q,W){Q.side===Rn?Nt(i.CULL_FACE):gt(i.CULL_FACE);let tt=Q.side===Ae;W&&(tt=!tt),se(tt),Q.blending===bi&&Q.transparent===!1?ce(ai):ce(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let nt=Q.stencilWrite;a.setTest(nt),nt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Oe(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(Q){O!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),O=Q)}function Ke(Q){Q!==eh?(gt(i.CULL_FACE),Q!==V&&(Q===Aa?i.cullFace(i.BACK):Q===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),V=Q}function xe(Q){Q!==U&&(N&&i.lineWidth(Q),U=Q)}function Oe(Q,W,tt){Q?(gt(i.POLYGON_OFFSET_FILL),(C!==W||G!==tt)&&(C=W,G=tt,o.getReversed()&&(W=-W,tt=-tt),i.polygonOffset(W,tt))):Nt(i.POLYGON_OFFSET_FILL)}function ze(Q){Q?gt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Ge(Q){Q===void 0&&(Q=i.TEXTURE0+J-1),j!==Q&&(i.activeTexture(Q),j=Q)}function B(Q,W,tt){tt===void 0&&(j===null?tt=i.TEXTURE0+J-1:tt=j);let nt=lt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},lt[tt]=nt),(nt.type!==Q||nt.texture!==W)&&(j!==tt&&(i.activeTexture(tt),j=tt),i.bindTexture(Q,W||Tt[Q]),nt.type=Q,nt.texture=W)}function He(){let Q=lt[j];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function rt(){try{i.texSubImage2D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function fe(){try{i.texSubImage3D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function S(){try{i.texStorage2D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function m(){try{i.texStorage3D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function b(){try{i.texImage2D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function $(){try{i.texImage3D(...arguments)}catch(Q){vt("WebGLState:",Q)}}function Z(Q){return E[Q]!==void 0?E[Q]:i.getParameter(Q)}function it(Q,W){E[Q]!==W&&(i.pixelStorei(Q,W),E[Q]=W)}function ot(Q){q.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),q.copy(Q))}function X(Q){pt.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),pt.copy(Q))}function K(Q,W){let tt=h.get(W);tt===void 0&&(tt=new WeakMap,h.set(W,tt));let nt=tt.get(Q);nt===void 0&&(nt=i.getUniformBlockIndex(W,Q.name),i.uniformBlockBinding(W,nt,nt),tt.set(Q,nt))}function st(Q,W,tt){let ht=h.get(W).get(Q);c[ht]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,tt),c[ht]=tt)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},E={},j=null,lt={},u={},c={},g=new WeakMap,D=[],M=null,p=!1,f=null,w=null,P=null,T=null,_=null,A=null,l=null,R=new Ot(0,0,0),v=0,y=!1,O=null,V=null,U=null,C=null,G=null,q.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Nt,bindFramebuffer:le,getBoundFramebuffer:yt,drawBuffers:Jt,useProgram:ie,setBlending:ce,setMaterial:ke,setFlipSided:se,setCullFace:Ke,setLineWidth:xe,setPolygonOffset:Oe,setScissorTest:ze,activeTexture:Ge,bindTexture:B,unbindTexture:He,compressedTexImage2D:re,compressedTexImage3D:oe,texImage2D:b,texImage3D:$,pixelStorei:it,getParameter:Z,updateUBOMapping:K,uniformBlockBinding:st,texStorage2D:S,texStorage3D:m,texSubImage2D:rt,texSubImage3D:fe,compressedTexSubImage2D:_t,compressedTexSubImage3D:Bt,scissor:ot,viewport:X,reset:mt}}function tg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Vt,d=new WeakMap,E=new Set,u,g=new WeakMap,D=new Set,M=new FinalizationRegistry(S=>D.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(S,m){return p?new OffscreenCanvas(S,m):ts("canvas")}function w(S,m,b){let $=1,Z=Bt(S);if((Z.width>b||Z.height>b)&&($=b/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let it=Math.floor($*Z.width),ot=Math.floor($*Z.height);u===void 0&&(u=f(it,ot));let X=m?f(it,ot):u;return X.width=it,X.height=ot,X.getContext("2d").drawImage(S,0,0,it,ot),Ft("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+it+"x"+ot+")."),X}else return"data"in S&&Ft("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),S;return S}function P(S){return S.type===Ve&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function T(S){i.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(S,m,b,$,Z,it=!1){if(S!==null){if(i[S]!==void 0)return i[S];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ot;$&&(ot=t.get("EXT_texture_norm16"),ot||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=m;if(m===i.RED&&(b===i.FLOAT&&(X=i.R32F),b===i.HALF_FLOAT&&(X=i.R16F),b===i.UNSIGNED_BYTE&&(X=i.R8),b===i.UNSIGNED_SHORT&&ot&&(X=ot.R16_EXT),b===i.SHORT&&ot&&(X=ot.R16_SNORM_EXT)),m===i.RED_INTEGER&&(b===i.UNSIGNED_BYTE&&(X=i.R8UI),b===i.UNSIGNED_SHORT&&(X=i.R16UI),b===i.UNSIGNED_INT&&(X=i.R32UI),b===i.BYTE&&(X=i.R8I),b===i.SHORT&&(X=i.R16I),b===i.INT&&(X=i.R32I)),m===i.RG&&(b===i.FLOAT&&(X=i.RG32F),b===i.HALF_FLOAT&&(X=i.RG16F),b===i.UNSIGNED_BYTE&&(X=i.RG8),b===i.UNSIGNED_SHORT&&ot&&(X=ot.RG16_EXT),b===i.SHORT&&ot&&(X=ot.RG16_SNORM_EXT)),m===i.RG_INTEGER&&(b===i.UNSIGNED_BYTE&&(X=i.RG8UI),b===i.UNSIGNED_SHORT&&(X=i.RG16UI),b===i.UNSIGNED_INT&&(X=i.RG32UI),b===i.BYTE&&(X=i.RG8I),b===i.SHORT&&(X=i.RG16I),b===i.INT&&(X=i.RG32I)),m===i.RGB_INTEGER&&(b===i.UNSIGNED_BYTE&&(X=i.RGB8UI),b===i.UNSIGNED_SHORT&&(X=i.RGB16UI),b===i.UNSIGNED_INT&&(X=i.RGB32UI),b===i.BYTE&&(X=i.RGB8I),b===i.SHORT&&(X=i.RGB16I),b===i.INT&&(X=i.RGB32I)),m===i.RGBA_INTEGER&&(b===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),b===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),b===i.UNSIGNED_INT&&(X=i.RGBA32UI),b===i.BYTE&&(X=i.RGBA8I),b===i.SHORT&&(X=i.RGBA16I),b===i.INT&&(X=i.RGBA32I)),m===i.RGB&&(b===i.UNSIGNED_SHORT&&ot&&(X=ot.RGB16_EXT),b===i.SHORT&&ot&&(X=ot.RGB16_SNORM_EXT),b===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),b===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),m===i.RGBA){let K=it?$i:Ht.getTransfer(Z);b===i.FLOAT&&(X=i.RGBA32F),b===i.HALF_FLOAT&&(X=i.RGBA16F),b===i.UNSIGNED_BYTE&&(X=K===Kt?i.SRGB8_ALPHA8:i.RGBA8),b===i.UNSIGNED_SHORT&&ot&&(X=ot.RGBA16_EXT),b===i.SHORT&&ot&&(X=ot.RGBA16_SNORM_EXT),b===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),b===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function l(S,m){let b;return S?m===null||m===rn||m===li?b=i.DEPTH24_STENCIL8:m===Ve?b=i.DEPTH32F_STENCIL8:m===Ii&&(b=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===rn||m===li?b=i.DEPTH_COMPONENT24:m===Ve?b=i.DEPTH_COMPONENT32F:m===Ii&&(b=i.DEPTH_COMPONENT16),b}function R(S,m){return P(S)===!0||S.isFramebufferTexture&&S.minFilter!==ae&&S.minFilter!==Ue?Math.log2(Math.max(m.width,m.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?m.mipmaps.length:1}function v(S){let m=new WeakRef(S);n.get(S).__ref=m,D.add(m),M.register(S,m,m)}function y(S){let m=n.get(S).__ref;m!==void 0&&(D.delete(m),M.unregister(m))}function O(S){U(S.target)}function V(S){C(S.target)}function U(S){S.removeEventListener("dispose",O),y(S),J(S),S.isVideoTexture&&d.delete(S),S.isHTMLTexture&&E.delete(S)}function C(S){S.removeEventListener("dispose",V),y(S),Y(S)}function G(){for(let S of D){let m=S.deref();m!==void 0&&(m.isRenderTarget===!0?C(m):U(m))}D.clear(),E.clear()}function J(S){let m=n.get(S);if(m.__webglInit===void 0)return;let b=S.source,$=g.get(b);if($){let Z=$[m.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&N(S),Object.keys($).length===0&&g.delete(b)}n.remove(S)}function N(S){let m=n.get(S);i.deleteTexture(m.__webglTexture);let b=S.source,$=g.get(b);delete $[m.__cacheKey],o.memory.textures--}function Y(S){let m=n.get(S);m.__depthDisposeCallback&&m.__depthDisposeCallback();let b=S.depthTexture;if(b&&b.renderTarget===S&&U(b),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(m.__webglFramebuffer[Z]))for(let it=0;it<m.__webglFramebuffer[Z].length;it++)i.deleteFramebuffer(m.__webglFramebuffer[Z][it]);else i.deleteFramebuffer(m.__webglFramebuffer[Z]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[Z])}else{if(Array.isArray(m.__webglFramebuffer))for(let Z=0;Z<m.__webglFramebuffer.length;Z++)i.deleteFramebuffer(m.__webglFramebuffer[Z]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let Z=0;Z<m.__webglColorRenderbuffer.length;Z++)m.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[Z]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let $=S.textures;for(let Z=0,it=$.length;Z<it;Z++){let ot=n.get($[Z]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove($[Z])}n.remove(S)}let z=0;function j(){z=0}function lt(){return z}function ft(S){z=S}function It(){let S=z;return S>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,S}function q(S){let m=[];return m.push(S.wrapS),m.push(S.wrapT),m.push(S.wrapR||0),m.push(S.magFilter),m.push(S.minFilter),m.push(S.anisotropy),m.push(S.internalFormat),m.push(S.format),m.push(S.type),m.push(S.generateMipmaps),m.push(S.mipmapsAutoUpdate),m.push(S.premultiplyAlpha),m.push(S.flipY),m.push(S.unpackAlignment),m.push(S.colorSpace),m.join()}function pt(S,m){let b=n.get(S);if(S.isVideoTexture&&fe(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&b.__version!==S.version){let $=S.image;if($===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(b,S,m);return}}else S.isExternalTexture&&(b.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,b.__webglTexture,i.TEXTURE0+m)}function xt(S,m){let b=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&b.__version!==S.version){ce(b,S,m);return}else S.isExternalTexture&&(b.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,b.__webglTexture,i.TEXTURE0+m)}function Tt(S,m){let b=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&b.__version!==S.version){ce(b,S,m);return}e.bindTexture(i.TEXTURE_3D,b.__webglTexture,i.TEXTURE0+m)}function gt(S,m){let b=n.get(S);if(S.version>0&&b.__version!==S.version){ke(b,S,m);return}e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+m)}let Nt={[vi]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},le={[ae]:i.NEAREST,[Hr]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[wh]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},yt={[Qh]:i.NEVER,[Ha]:i.ALWAYS,[vh]:i.LESS,[za]:i.LEQUAL,[Ph]:i.EQUAL,[Ga]:i.GEQUAL,[Fh]:i.GREATER,[Uh]:i.NOTEQUAL};function Jt(S,m){let b=m.magFilter,$=m.minFilter;if(m.type===Ve&&m.format!==fn&&m.format!==An&&t.has("OES_texture_float_linear")===!1&&((b!==ae||$!==ae&&$!==Hr)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),b=ae,$=$!==ae&&$!==Ue&&m.mipmaps.length>0?Hr:ae),i.texParameteri(S,i.TEXTURE_WRAP_S,Nt[m.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Nt[m.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Nt[m.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,le[b]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,le[$]),m.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,yt[m.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===ae||m.minFilter!==Oa&&m.minFilter!==hi||m.type===Ve&&t.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function ie(S,m){let b=!1;S.__webglInit===void 0&&(S.__webglInit=!0,m.addEventListener("dispose",O),v(m));let $=m.source,Z=g.get($);Z===void 0&&(Z={},g.set($,Z));let it=q(m);if(it!==S.__cacheKey){Z[it]===void 0&&(Z[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,b=!0),Z[it].usedTimes++;let ot=Z[S.__cacheKey];ot!==void 0&&(Z[S.__cacheKey].usedTimes--,ot.usedTimes===0&&N(m)),S.__cacheKey=it,S.__webglTexture=Z[it].texture}return b}function zt(S,m,b){return Math.floor(Math.floor(S/b)/m)}function me(S,m,b,$){let it=S.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,b,$,m.data);else{it.sort((mt,Q)=>mt.start-Q.start);let ot=0;for(let mt=1;mt<it.length;mt++){let Q=it[ot],W=it[mt],tt=Q.start+Q.count,nt=zt(W.start,m.width,4),ht=zt(Q.start,m.width,4);W.start<=tt+1&&nt===ht&&zt(W.start+W.count-1,m.width,4)===nt?Q.count=Math.max(Q.count,W.start+W.count-Q.start):(++ot,it[ot]=W)}it.length=ot+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let mt=0,Q=it.length;mt<Q;mt++){let W=it[mt],tt=Math.floor(W.start/4),nt=Math.ceil(W.count/4),ht=tt%m.width,ut=Math.floor(tt/m.width),Qt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ht,ut,Qt,et,b,$,m.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function ce(S,m,b){let $=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&($=i.TEXTURE_3D);let Z=ie(S,m),it=m.source;e.bindTexture($,S.__webglTexture,i.TEXTURE0+b);let ot=n.get(it);if(it.version!==ot.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+b),(typeof ImageBitmap<"u"&&m.image instanceof ImageBitmap)===!1){let et=Ht.getPrimaries(Ht.workingColorSpace),bt=m.colorSpace===Nn?null:Ht.getPrimaries(m.colorSpace),St=m.colorSpace===Nn||et===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment);let K=w(m.image,!1,s.maxTextureSize);K=_t(m,K);let st=r.convert(m.format,m.colorSpace),mt=r.convert(m.type),Q=A(m.internalFormat,st,mt,m.normalized,m.colorSpace,m.isVideoTexture);Jt($,m);let W,tt=m.mipmaps,nt=m.isVideoTexture!==!0,ht=ot.__version===void 0||Z===!0,ut=it.dataReady,Qt=R(m,K);if(m.isDepthTexture)Q=l(m.format===An,m.type),ht&&(nt?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,st,mt,null));else if(m.isDataTexture)if(tt.length>0){nt&&ht&&e.texStorage2D(i.TEXTURE_2D,Qt,Q,tt[0].width,tt[0].height);for(let et=0,bt=tt.length;et<bt;et++)W=tt[et],nt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,W.width,W.height,st,mt,W.data):e.texImage2D(i.TEXTURE_2D,et,Q,W.width,W.height,0,st,mt,W.data);m.generateMipmaps=!1}else nt?(ht&&e.texStorage2D(i.TEXTURE_2D,Qt,Q,K.width,K.height),ut&&me(m,K,st,mt)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,st,mt,K.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){nt&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,Q,tt[0].width,tt[0].height,K.depth);for(let et=0,bt=tt.length;et<bt;et++)if(W=tt[et],m.format!==an)if(st!==null)if(nt){if(ut)if(m.layerUpdates.size>0){let St=Za(W.width,W.height,m.format,m.type);for(let dt of m.layerUpdates){let Ct=W.data.subarray(dt*St/W.data.BYTES_PER_ELEMENT,(dt+1)*St/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,dt,W.width,W.height,1,st,Ct)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,W.width,W.height,K.depth,st,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Q,W.width,W.height,K.depth,0,W.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,W.width,W.height,K.depth,st,mt,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Q,W.width,W.height,K.depth,0,st,mt,W.data);m.layerUpdates.size>0&&m.clearLayerUpdates()}else{nt&&ht&&e.texStorage2D(i.TEXTURE_2D,Qt,Q,tt[0].width,tt[0].height);for(let et=0,bt=tt.length;et<bt;et++)W=tt[et],m.format!==an?st!==null?nt?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,W.width,W.height,st,W.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Q,W.width,W.height,0,W.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,W.width,W.height,st,mt,W.data):e.texImage2D(i.TEXTURE_2D,et,Q,W.width,W.height,0,st,mt,W.data)}else if(m.isDataArrayTexture)if(nt){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,Q,K.width,K.height,K.depth),ut)if(m.layerUpdates.size>0){let et=Za(K.width,K.height,m.format,m.type);for(let bt of m.layerUpdates){let St=K.data.subarray(bt*et/K.data.BYTES_PER_ELEMENT,(bt+1)*et/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,K.width,K.height,1,st,mt,St)}m.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,st,mt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,st,mt,K.data);else if(m.isData3DTexture)nt?(ht&&e.texStorage3D(i.TEXTURE_3D,Qt,Q,K.width,K.height,K.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,st,mt,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,st,mt,K.data);else if(m.isFramebufferTexture){if(ht)if(nt)e.texStorage2D(i.TEXTURE_2D,Qt,Q,K.width,K.height);else{let et=K.width,bt=K.height;for(let St=0;St<Qt;St++)e.texImage2D(i.TEXTURE_2D,St,Q,et,bt,0,st,mt,null),et>>=1,bt>>=1}}else if(m.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==et){et.appendChild(K),E.add(m),et.onpaint=Ct=>{let ue=Ct.changedElements;for(let Je of E)ue.includes(Je.image)&&(Je.needsUpdate=!0)},et.requestPaint();return}let bt;try{bt=et.getElementImageDefaultSize(K)}catch(Ct){if(Ct.name!=="InvalidStateError")throw Ct;et.requestPaint();return}let St=Math.ceil(bt.width),dt=Math.ceil(bt.height);if(St===0||dt===0)return;(ht||S.__width!==St||S.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,St,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=St,S.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:St,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ht){let et=Bt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,Q,et.width,et.height)}for(let et=0,bt=tt.length;et<bt;et++)W=tt[et],nt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,mt,W):e.texImage2D(i.TEXTURE_2D,et,Q,st,mt,W);m.generateMipmaps=!1}else if(nt){if(ht){let et=Bt(K);e.texStorage2D(i.TEXTURE_2D,Qt,Q,et.width,et.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,mt,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,st,mt,K);P(m)&&m.mipmapsAutoUpdate===!0&&T($),ot.__version=it.version,m.onUpdate&&m.onUpdate(m)}S.__version=m.version}function ke(S,m,b){if(m.image.length!==6)return;let $=ie(S,m),Z=m.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+b);let it=n.get(Z);if(Z.version!==it.__version||$===!0){e.activeTexture(i.TEXTURE0+b);let ot=Ht.getPrimaries(Ht.workingColorSpace),X=m.colorSpace===Nn?null:Ht.getPrimaries(m.colorSpace),K=m.colorSpace===Nn||ot===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let st=m.isCompressedTexture||m.image[0].isCompressedTexture,mt=m.image[0]&&m.image[0].isDataTexture,Q=[];for(let dt=0;dt<6;dt++)!st&&!mt?Q[dt]=w(m.image[dt],!0,s.maxCubemapSize):Q[dt]=mt?m.image[dt].image:m.image[dt],Q[dt]=_t(m,Q[dt]);let W=Q[0],tt=r.convert(m.format,m.colorSpace),nt=r.convert(m.type),ht=A(m.internalFormat,tt,nt,m.normalized,m.colorSpace),ut=m.isVideoTexture!==!0,Qt=it.__version===void 0||$===!0,et=Z.dataReady,bt=R(m,W);Jt(i.TEXTURE_CUBE_MAP,m);let St;if(m.isDepthTexture){if(ht=l(m.format===An,m.type),Qt)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,W.width,W.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,W.width,W.height,0,tt,nt,null)}else if(st){ut&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ht,W.width,W.height);for(let dt=0;dt<6;dt++){St=Q[dt].mipmaps;for(let Ct=0;Ct<St.length;Ct++){let ue=St[Ct];m.format!==an?tt!==null?ut?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,0,0,ue.width,ue.height,tt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,ht,ue.width,ue.height,0,ue.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,0,0,ue.width,ue.height,tt,nt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct,ht,ue.width,ue.height,0,tt,nt,ue.data)}}}else{if(St=m.mipmaps,ut&&Qt){St.length>0&&bt++;let dt=Bt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(mt){ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Q[dt].width,Q[dt].height,tt,nt,Q[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,Q[dt].width,Q[dt].height,0,tt,nt,Q[dt].data);for(let Ct=0;Ct<St.length;Ct++){let Je=St[Ct].image[dt].image;ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,0,0,Je.width,Je.height,tt,nt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,ht,Je.width,Je.height,0,tt,nt,Je.data)}}else{ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,nt,Q[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,tt,nt,Q[dt]);for(let Ct=0;Ct<St.length;Ct++){let ue=St[Ct];ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,0,0,tt,nt,ue.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct+1,ht,tt,nt,ue.image[dt])}}}P(m)&&m.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),it.__version=Z.version,m.onUpdate&&m.onUpdate(m)}S.__version=m.version}function se(S,m,b,$,Z,it){let ot=r.convert(b.format,b.colorSpace),X=r.convert(b.type),K=A(b.internalFormat,ot,X,b.normalized,b.colorSpace),st=n.get(m),mt=n.get(b);if(mt.__renderTarget=m,!st.__hasExternalTextures){let Q=Math.max(1,m.width>>it),W=Math.max(1,m.height>>it);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,it,K,Q,W,m.depth,0,ot,X,null):e.texImage2D(Z,it,K,Q,W,0,ot,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),rt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,mt.__webglTexture,0,oe(m)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,mt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(S,m,b){if(i.bindRenderbuffer(i.RENDERBUFFER,S),m.depthBuffer){let $=m.depthTexture,Z=$&&$.isDepthTexture?$.type:null,it=l(m.stencilBuffer,Z),ot=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(m),it,m.width,m.height):b?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(m),it,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,it,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,S)}else{let $=m.textures;for(let Z=0;Z<$.length;Z++){let it=$[Z],ot=r.convert(it.format,it.colorSpace),X=r.convert(it.type),K=A(it.internalFormat,ot,X,it.normalized,it.colorSpace);rt(m)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(m),K,m.width,m.height):b?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(m),K,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,K,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(S,m,b){let $=m.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(m.depthTexture);Z.__renderTarget=m;let it=$?m.depthTexture.image[0]:m.depthTexture.image;(!Z.__webglTexture||it.width!==m.width||it.height!==m.height)&&(it.width=m.width,it.height=m.height,m.depthTexture.needsUpdate=!0),$?gt(m.depthTexture,0):pt(m.depthTexture,0);let ot=Z.__webglTexture,X=oe(m),K=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+b:i.TEXTURE_2D,st=m.depthTexture.format===An?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(m.depthTexture.format===fn)rt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,K,ot,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,st,K,ot,0);else if(m.depthTexture.format===An)rt(m)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,K,ot,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,st,K,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(S){let m=n.get(S),b=S.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==S.depthTexture){let $=S.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),$){let Z=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),m.__depthDisposeCallback=Z}m.__boundDepthTexture=$}if(S.depthTexture&&!m.__autoAllocateDepthBuffer)if(b)for(let $=0;$<6;$++)xe(m.__webglFramebuffer[$],S,$);else S.texture.mipmaps.length>0?xe(m.__webglFramebuffer[0],S,0):xe(m.__webglFramebuffer,S,0);else if(b){m.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[$]),m.__webglDepthbuffer[$]===void 0)m.__webglDepthbuffer[$]=i.createRenderbuffer(),Ke(m.__webglDepthbuffer[$],S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=m.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Ke(m.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(S,m,b){let $=n.get(S);m!==void 0&&se($.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),b!==void 0&&Oe(S)}function Ge(S){let m=S.texture,b=n.get(S),$=n.get(m);S.addEventListener("dispose",V),v(S);let Z=S.textures,it=S.isWebGLCubeRenderTarget===!0,ot=Z.length>1;if(ot||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=m.version,o.memory.textures++),it){b.__webglFramebuffer=[];for(let X=0;X<6;X++)if(m.mipmaps.length>0){b.__webglFramebuffer[X]=[];for(let K=0;K<m.mipmaps.length;K++)b.__webglFramebuffer[X][K]=i.createFramebuffer()}else b.__webglFramebuffer[X]=i.createFramebuffer()}else{if(m.mipmaps.length>0){b.__webglFramebuffer=[];for(let X=0;X<m.mipmaps.length;X++)b.__webglFramebuffer[X]=i.createFramebuffer()}else b.__webglFramebuffer=i.createFramebuffer();if(ot)for(let X=0,K=Z.length;X<K;X++){let st=n.get(Z[X]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&rt(S)===!1){b.__webglMultisampledFramebuffer=i.createFramebuffer(),b.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let X=0;X<Z.length;X++){let K=Z[X];b.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,b.__webglColorRenderbuffer[X]);let st=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),Q=A(K.internalFormat,st,mt,K.normalized,K.colorSpace,S.isXRRenderTarget===!0),W=oe(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,b.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(b.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(b.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,m);for(let X=0;X<6;X++)if(m.mipmaps.length>0)for(let K=0;K<m.mipmaps.length;K++)se(b.__webglFramebuffer[X][K],S,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else se(b.__webglFramebuffer[X],S,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);P(m)?T(i.TEXTURE_CUBE_MAP):m.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let X=0,K=Z.length;X<K;X++){let st=Z[X],mt=n.get(st),Q=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Q=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,mt.__webglTexture),Jt(Q,st),se(b.__webglFramebuffer,S,st,i.COLOR_ATTACHMENT0+X,Q,0),P(st)&&T(Q)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(X=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,$.__webglTexture),Jt(X,m),m.mipmaps.length>0)for(let K=0;K<m.mipmaps.length;K++)se(b.__webglFramebuffer[K],S,m,i.COLOR_ATTACHMENT0,X,K);else se(b.__webglFramebuffer,S,m,i.COLOR_ATTACHMENT0,X,0);P(m)?T(X):m.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,m.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Oe(S)}function B(S){let m=S.textures;for(let b=0,$=m.length;b<$;b++){let Z=m[b];if(P(Z)&&Z.mipmapsAutoUpdate===!0){let it=_(S),ot=n.get(Z).__webglTexture;e.bindTexture(it,ot),T(it),e.unbindTexture()}}}let He=[];function re(S){if(S.samples>0){if(rt(S)===!1){let m=S.textures,b=S.width,$=S.height,Z=i.COLOR_BUFFER_BIT,it=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(S),X=m.length>1;if(X)for(let st=0;st<m.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let st=0;st<m.length;st++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let mt=n.get(m[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,b,$,0,0,b,$,Z,i.NEAREST),c===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+st),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&He.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let st=0;st<m.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let mt=n.get(m[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&c){let m=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function oe(S){return Math.min(s.maxSamples,S.samples)}function rt(S){let m=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function fe(S){let m=o.render.frame;d.get(S)!==m&&(d.set(S,m),S.update())}function _t(S,m){let b=S.colorSpace,$=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||b!==ji&&b!==Nn&&(Ht.getTransfer(b)===Kt?($!==an||Z!==Ne)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",b)),m}function Bt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=It,this.resetTextureUnits=j,this.getTextureUnits=lt,this.setTextureUnits=ft,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=Tt,this.setTextureCube=gt,this.rebindTextures=ze,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=rt,this.dispose=G}function eg(i,t){function e(n,s=Nn){let r,o=Ht.getTransfer(s);if(n===Ne)return i.UNSIGNED_BYTE;if(n===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ca)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===La)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ba)return i.BYTE;if(n===Ia)return i.SHORT;if(n===Ii)return i.UNSIGNED_SHORT;if(n===Yr)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===Ve)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Va)return i.ALPHA;if(n===ka)return i.RGB;if(n===an)return i.RGBA;if(n===fn)return i.DEPTH_COMPONENT;if(n===An)return i.DEPTH_STENCIL;if(n===Kr)return i.RED;if(n===Jr)return i.RED_INTEGER;if(n===Jn)return i.RG;if(n===qr)return i.RG_INTEGER;if(n===Zr)return i.RGBA_INTEGER;if(n===Ts||n===ys||n===_s||n===Qs)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===$r||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===oo||n===vs||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vs)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===lo||n===uo||n===fo||n===Eo||n===po||n===go||n===Do||n===mo||n===xo||n===Ro||n===Mo||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===wo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===_o||n===Ps||n===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ps)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends En{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,E=null,u=null,g=null,D=null,M=typeof XRWebGLBinding<"u",p=new dc,f={},w=e.getContextAttributes(),P=null,T=null,_=[],A=[],l=new Vt,R=null,v=null,y=new _e;y.viewport=new te;let O=new _e;O.viewport=new te;let V=[y,O],U=new kr,C=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pt=_[q];return pt===void 0&&(pt=new Bi,_[q]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(q){let pt=_[q];return pt===void 0&&(pt=new Bi,_[q]=pt),pt.getGripSpace()},this.getHand=function(q){let pt=_[q];return pt===void 0&&(pt=new Bi,_[q]=pt),pt.getHandSpace()};function J(q){let pt=A.indexOf(q.inputSource);if(pt===-1)return;let xt=_[pt];xt!==void 0&&(xt.update(q.inputSource,q.frame,h||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<_.length;q++){let pt=A[q];pt!==null&&(A[q]=null,_[q].disconnect(pt))}C=null,G=null,p.reset();for(let q in f)delete f[q];if(t.setRenderTarget(P),g=null,u=null,E=null,s=null,T=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(l.width,l.height,!1),v!==null){let q=v.camera;q.fov=v.fov,q.zoom=v.zoom,q.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return E===null&&M&&(E=new XRWebGLBinding(s,e)),E},this.getFrame=function(){return D},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(l),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Tt=null,gt=null;w.depth&&(gt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=w.stencil?An:fn,Tt=w.stencil?li:rn);let Nt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};E=this.getBinding(),u=E.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Ce(u.textureWidth,u.textureHeight,{format:an,type:Ne,depthTexture:new Fn(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Ce(g.framebufferWidth,g.framebufferHeight,{format:an,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(q){for(let pt=0;pt<q.removed.length;pt++){let xt=q.removed[pt],Tt=A.indexOf(xt);Tt>=0&&(A[Tt]=null,_[Tt].disconnect(xt))}for(let pt=0;pt<q.added.length;pt++){let xt=q.added[pt],Tt=A.indexOf(xt);if(Tt===-1){for(let Nt=0;Nt<_.length;Nt++)if(Nt>=A.length){A.push(xt),Tt=Nt;break}else if(A[Nt]===null){A[Nt]=xt,Tt=Nt;break}if(Tt===-1)break}let gt=_[Tt];gt&&gt.connect(xt)}}function z(q,pt){pt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let pt=q.near,xt=q.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),U.near=O.near=y.near=pt,U.far=O.far=y.far=xt,(C!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,G=U.far),U.layers.mask=q.layers.mask|6,y.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Tt=q.parent,gt=U.cameras;z(U,Tt);for(let Nt=0;Nt<gt.length;Nt++)z(gt[Nt],Tt);U.projectionMatrix.copy(y.projectionMatrix),U.projectionMatrixInverse.copy(y.projectionMatrixInverse),v===null&&q.isPerspectiveCamera&&(v={camera:q,fov:q.fov,zoom:q.zoom}),j(q,U,Tt)};function j(q,pt,xt){xt===null?q.matrix.copy(pt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(pt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pt.projectionMatrix),q.projectionMatrixInverse.copy(pt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(q){return f[q]};let lt=null;function ft(q,pt){if(d=pt.getViewerPose(h||o),D=pt,d!==null){let xt=d.views;g!==null&&(t.setRenderTargetFramebuffer(T,g.framebuffer),t.setRenderTarget(T));let Tt=!1;xt.length!==U.cameras.length&&(U.cameras.length=0,Tt=!0);for(let yt=0;yt<xt.length;yt++){let Jt=xt[yt],ie=null;if(g!==null)ie=g.getViewport(Jt);else{let me=E.getViewSubImage(u,Jt);ie=me.viewport,yt===0&&(t.setRenderTargetTextures(T,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(T))}let zt=V[yt];zt===void 0&&(zt=new _e,zt.layers.enable(yt),zt.viewport=new te,V[yt]=zt),zt.matrix.fromArray(Jt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Jt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ie.x,ie.y,ie.width,ie.height),yt===0&&(U.matrix.copy(zt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Tt===!0&&U.cameras.push(zt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){E=n.getBinding();let yt=E.getDepthInformation(xt[0]);yt&&yt.isValid&&yt.texture&&p.init(yt,s.renderState)}if(gt&&gt.includes("camera-access")&&M){t.state.unbindTexture(),E=n.getBinding();for(let yt=0;yt<xt.length;yt++){let Jt=xt[yt].camera;if(Jt){let ie=f[Jt];ie||(ie=new ds,f[Jt]=ie);let zt=E.getCameraImage(Jt);ie.sourceTexture=zt}}}}for(let xt=0;xt<_.length;xt++){let Tt=A[xt],gt=_[xt];Tt!==null&&gt!==void 0&&gt.update(Tt,pt,h||o)}lt&&lt(q,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),D=null}let It=new hl;It.setAnimationLoop(ft),this.setAnimationLoop=function(q){lt=q},this.dispose=function(){}}},sg=new Zt,xl=new Ut;xl.set(-1,0,0,0,1,0,0,0,1);function rg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Ka(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,w,P,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),E(p,f)):f.isMeshPhongMaterial?(r(p,f),d(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,T)):f.isMeshMatcapMaterial?(r(p,f),D(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),M(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,w,P):f.isSpriteMaterial?h(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ae&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ae&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let w=t.get(f),P=w.envMap,T=w.envMapRotation;P&&(p.envMap.value=P,p.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(T)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xl),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,w,P){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*w,p.scale.value=P*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function d(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function E(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,w){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ae&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function D(p,f){f.matcap&&(p.matcap.value=f.matcap)}function M(p,f){let w=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function og(i,t,e,n){let s={},r={};function o(w,P){let T=P.program;n.uniformBlockBinding(w,T,s[w.id])}function a(w,P){let T=s[w.id];T===void 0&&(D(w),T=c(w),s[w.id]=T,w.addEventListener("dispose",p));let _=P.program;n.updateUBOMapping(w,_);let A=t.render.frame;r[w.id]!==A&&(h(w),r[w.id]=A)}function c(w){let P=i.createBuffer(),T=w.__size,_=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function h(w){let P=s[w.id],T=w.uniforms,_=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let A=0,l=T.length;A<l;A++){let R=T[A];if(Array.isArray(R))for(let v=0,y=R.length;v<y;v++)d(R[v],A,v,_);else d(R,A,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,P,T,_){if(u(w,P,T,_)===!0){let A=w.__offset,l=w.value;if(Array.isArray(l)){let R=0;for(let v=0;v<l.length;v++){let y=l[v],O=M(y,!0);E(y,w.__data,R),R+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else E(l,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,w.__data)}}function E(w,P,T){typeof w=="number"||typeof w=="boolean"?P[T]=w:w.isMatrix3?(P[T]=w.elements[0],P[T+1]=w.elements[1],P[T+2]=w.elements[2],P[T+3]=0,P[T+4]=w.elements[3],P[T+5]=w.elements[4],P[T+6]=w.elements[5],P[T+7]=0,P[T+8]=w.elements[6],P[T+9]=w.elements[7],P[T+10]=w.elements[8],P[T+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-T),T):w.toArray(P,T)}function u(w,P,T,_){let A=w.value,l=P+"_"+T;if(Array.isArray(A)){_[l]===void 0&&(_[l]=[]);let R=_[l],v=!1;for(let y=0;y<A.length;y++)g(A[y],R,y)===!0&&(v=!0);return v}return g(A,_,l)}function g(w,P,T){if(P[T]===void 0)return typeof w=="number"||typeof w=="boolean"?P[T]=w:ArrayBuffer.isView(w)?P[T]=w.slice():P[T]=w.clone(),!0;{let _=P[T];if(typeof w=="number"||typeof w=="boolean"){if(_!==w)return P[T]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(_.equals(w)===!1)return _.copy(w),!0}}return!1}function D(w){let P=w.uniforms,T=0,_=16;for(let l=0,R=P.length;l<R;l++){let v=Array.isArray(P[l])?P[l]:[P[l]];for(let y=0,O=v.length;y<O;y++){let V=v[y],U=Array.isArray(V.value)?V.value:[V.value],C=Array.isArray(P[l])||Array.isArray(V.value),G=T;for(let N=0,Y=U.length;N<Y;N++){let z=U[N],j=M(z,C),lt=T%_,ft=lt%j.boundary,It=lt+ft;T+=ft,It!==0&&_-It<j.storage&&(T+=_-It),N===0&&(G=T),T+=j.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((T-G)/Float32Array.BYTES_PER_ELEMENT),V.__offset=G}}let A=T%_;return A>0&&(T+=_-A),w.__size=T,w.__cache={},this}function M(w,P){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=16,T.storage=48):w.isMatrix4?(T.boundary=16,T.storage=64):w.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(T.boundary=16,T.storage=w.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(w){let P=w.target;P.removeEventListener("dispose",p),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:f}}var ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function cg(){return Sn===null&&(Sn=new os(ag,16,16,Jn,on),Sn.name="DFG_LUT",Sn.minFilter=Ue,Sn.magFilter=Ue,Sn.wrapS=un,Sn.wrapT=un,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var No=class{constructor(t={}){let{canvas:e=Nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ne}=t;this.isWebGLRenderer=!0;let D;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");D=n.getContextAttributes().alpha}else D=o;let M=g,p=new Set([Zr,qr,Jr]),f=new Set([Ne,rn,Ii,li,Wr,Xr]),w=new Uint32Array(4),P=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,A=null,l=[],R=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,O=!1,V=null,U=null,C=null,G=null;this._outputColorSpace=Pe;let J=0,N=0,Y=null,z=-1,j=null,lt=new te,ft=new te,It=null,q=new Ot(0),pt=0,xt=e.width,Tt=e.height,gt=1,Nt=null,le=null,yt=new te(0,0,xt,Tt),Jt=new te(0,0,xt,Tt),ie=!1,zt=new kn,me=new _r,ce=!1,ke=!1,se=new Zt,Ke=new k,xe=new te,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Ge(){return Y===null?gt:1}let B=n;function He(x,F){return e.getContext(x,F)}let re,oe,rt,fe,_t,Bt,S,m,b,$,Z,it,ot,X,K,st,mt,Q,W,tt,nt,ht,ut;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:E};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){let F="webgl2";if(B=He(F,x),B===null)throw He(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(x){throw e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),vt("WebGLRenderer: "+x.message),x}function Qt(){re=new xE(B),re.init(),nt=new eg(B,re),oe=new cE(B,re,t,nt),rt=new $p(B,re),oe.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),U=B.createFramebuffer(),C=B.createFramebuffer(),G=B.createFramebuffer(),fe=new AE(B),_t=new Lp,Bt=new tg(B,re,rt,_t,oe,nt,fe),S=new mE(y),m=new Ru(B),ht=new oE(B,m),b=new RE(B,m,fe,ht),$=new wE(B,b,m,ht,fe),Q=new SE(B,oe,Bt),K=new hE(_t),Z=new Cp(y,S,re,oe,ht,K),it=new rg(y,_t),ot=new kp,X=new Xp(re),mt=new rE(y,S,rt,$,D,c),st=new jp(y,$,oe),ut=new og(B,fe,oe,rt),W=new aE(B,re,fe),tt=new ME(B,re,fe),fe.programs=Z.programs,y.capabilities=oe,y.extensions=re,y.properties=_t,y.renderLists=ot,y.shadowMap=st,y.state=rt,y.info=fe}M!==Ne&&(v=new yE(M,e.width,e.height,a,s,r));let et=new fc(y,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let x=re.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=re.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(x){x===void 0||x===gt||(gt=x,this.setSize(xt,Tt,!1))},this.getSize=function(x){return x.set(xt,Tt)},this.setSize=function(x,F,H=!0){if(et.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=x,Tt=F,e.width=Math.floor(x*gt),e.height=Math.floor(F*gt),H===!0&&(e.style.width=x+"px",e.style.height=F+"px"),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(xt*gt,Tt*gt).floor()},this.setDrawingBufferSize=function(x,F,H){xt=x,Tt=F,gt=H,e.width=Math.floor(x*H),e.height=Math.floor(F*H),v!==null&&v.setSize(e.width,e.height),this.setViewport(0,0,x,F)},this.setEffects=function(x){if(M===Ne){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let F=0;F<x.length;F++)if(x[F].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(lt)},this.getViewport=function(x){return x.copy(yt)},this.setViewport=function(x,F,H,I){x.isVector4?yt.set(x.x,x.y,x.z,x.w):yt.set(x,F,H,I),rt.viewport(lt.copy(yt).multiplyScalar(Ge()).round())},this.getScissor=function(x){return x.copy(Jt)},this.setScissor=function(x,F,H,I){x.isVector4?Jt.set(x.x,x.y,x.z,x.w):Jt.set(x,F,H,I),rt.scissor(ft.copy(Jt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(x){rt.setScissorTest(ie=x)},this.setOpaqueSort=function(x){Nt=x},this.setTransparentSort=function(x){le=x},this.getClearColor=function(x){return x.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,H=!0){let I=0;if(x){let L=!1;if(Y!==null){let at=Y.texture.format;L=p.has(at)}if(L){let at=Y.texture.type,Rt=f.has(at),ct=mt.getClearColor(),Dt=mt.getClearAlpha(),wt=ct.r,Pt=ct.g,Gt=ct.b;Rt?(w[0]=wt,w[1]=Pt,w[2]=Gt,w[3]=Dt,B.clearBufferuiv(B.COLOR,0,w)):(P[0]=wt,P[1]=Pt,P[2]=Gt,P[3]=Dt,B.clearBufferiv(B.COLOR,0,P))}else I|=B.COLOR_BUFFER_BIT}F&&(I|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(I|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&B.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),v!==null&&v.dispose(),mt.dispose(),ot.dispose(),X.dispose(),Bt.dispose(),_t.dispose(),S.dispose(),$.dispose(),b.dispose(),ht.dispose(),ut.dispose(),Z.dispose(),et.dispose(),et.removeEventListener("sessionstart",Dc),et.removeEventListener("sessionend",mc),Zn.stop()};function bt(x){x.preventDefault(),Wa("WebGLRenderer: Context Lost."),O=!0}function St(){Wa("WebGLRenderer: Context Restored."),O=!1;let x=fe.autoReset,F=st.enabled,H=st.autoUpdate,I=st.needsUpdate,L=st.type;Qt(),fe.autoReset=x,st.enabled=F,st.autoUpdate=H,st.needsUpdate=I,st.type=L}function dt(x){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ct(x){let F=x.target;F.removeEventListener("dispose",Ct),ue(F)}function ue(x){Je(x),_t.remove(x)}function Je(x){let F=_t.get(x).programs;F!==void 0&&(F.forEach(function(H){Z.releaseProgram(H)}),(x.isShaderMaterial||x.isNodeMaterial)&&Z.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,H,I,L,at){F===null&&(F=Oe);let Rt=L.isMesh&&L.matrixWorld.determinantAffine()<0,ct=Pl(x,F,H,I,L);rt.setMaterial(I,Rt);let Dt=H.index,wt=1;if(I.wireframe===!0){if(Dt=b.getWireframeAttribute(H),Dt===void 0)return;wt=2}let Pt=H.drawRange,Gt=H.attributes.position,At=Pt.start*wt,kt=(Pt.start+Pt.count)*wt;at!==null&&(At=Math.max(At,at.start*wt),kt=Math.min(kt,(at.start+at.count)*wt)),Dt!==null?(At=Math.max(At,0),kt=Math.min(kt,Dt.count)):Gt!=null&&(At=Math.max(At,0),kt=Math.min(kt,Gt.count));let he=kt-At;if(he<0||he===1/0)return;ht.setup(L,I,ct,H,Dt);let $t,qt=W;if(Dt!==null&&($t=m.get(Dt),qt=tt,qt.setIndex($t)),L.isMesh)I.wireframe===!0?(rt.setLineWidth(I.wireframeLinewidth*Ge()),qt.setMode(B.LINES)):qt.setMode(B.TRIANGLES);else if(L.isLine){let Se=I.linewidth;Se===void 0&&(Se=1),rt.setLineWidth(Se*Ge()),L.isLineSegments?qt.setMode(B.LINES):L.isLineLoop?qt.setMode(B.LINE_LOOP):qt.setMode(B.LINE_STRIP)}else L.isPoints?qt.setMode(B.POINTS):L.isSprite&&qt.setMode(B.TRIANGLES);if(L.isBatchedMesh)if(re.get("WEBGL_multi_draw"))qt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Se=L._multiDrawStarts,Mt=L._multiDrawCounts,ve=L._multiDrawCount,Xt=Dt?m.get(Dt).bytesPerElement:1,jn=_t.get(I).currentProgram.getUniforms();for(let we=0;we<ve;we++)jn.setValue(B,"_gl_DrawID",we),qt.render(Se[we]/Xt,Mt[we])}else if(L.isInstancedMesh)qt.renderInstances(At,he,L.count);else if(H.isInstancedBufferGeometry){let Se=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Mt=Math.min(H.instanceCount,Se);qt.renderInstances(At,he,Mt)}else qt.render(At,he)};function gc(x,F,H,I){V!==null&&x.isNodeMaterial&&V.setObject(I,x),ce===!0&&K.setState(x,H,!1),x.transparent===!0&&x.side===Rn&&x.forceSinglePass===!1?(x.side=Ae,x.needsUpdate=!0,Hi(x,F,I),x.side=Xn,x.needsUpdate=!0,Hi(x,F,I),x.side=Rn):Hi(x,F,I)}this.compile=function(x,F,H=null){H===null&&(H=x),V!==null&&V.renderStart(x,F,H),A=X.get(H),A.init(F),R.push(A),H.traverseVisible(function(L){L.isLight&&L.layers.test(F.layers)&&(A.pushLight(L),L.castShadow&&A.pushShadow(L))}),x!==H&&x.traverseVisible(function(L){L.isLight&&L.layers.test(F.layers)&&(A.pushLight(L),L.castShadow&&A.pushShadow(L))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,ce=K.init(this.clippingPlanes,ke),ce===!0&&K.setGlobalState(this.clippingPlanes,F),V!==null&&st.render(A.state.shadowsArray,H,F);let I=new Set;return x.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let at=L.material;if(at)if(Array.isArray(at))for(let Rt=0;Rt<at.length;Rt++){let ct=at[Rt];gc(ct,H,F,L),I.add(ct)}else gc(at,H,F,L),I.add(at)}),A=R.pop(),V!==null&&V.renderEnd(),I},this.compileAsync=function(x,F,H=null){let I=this.compile(x,F,H);return new Promise(L=>{function at(){if(I.forEach(function(Rt){let Dt=_t.get(Rt).currentProgram;(Dt===void 0||Dt.isReady())&&I.delete(Rt)}),I.size===0){L(x);return}setTimeout(at,10)}re.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let zo=null;function Ql(x){zo&&zo(x)}function Dc(){Zn.stop()}function mc(){Zn.start()}let Zn=new hl;Zn.setAnimationLoop(Ql),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(x){zo=x,et.setAnimationLoop(x),x===null?Zn.stop():Zn.start()},et.addEventListener("sessionstart",Dc),et.addEventListener("sessionend",mc),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(x,F);let H=et.enabled===!0&&et.isPresenting===!0,I=v!==null&&(Y===null||H)&&v.begin(y,Y);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(F),F=et.getCamera()),x.isScene===!0&&x.onBeforeRender(y,x,F,Y),A=X.get(x,R.length),A.init(F),A.state.textureUnits=Bt.getTextureUnits(),R.push(A),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?me.setFromArrayCamera(F):zt.setFromProjectionMatrix(se,We,F.reversedDepth),ke=this.localClippingEnabled,ce=K.init(this.clippingPlanes,ke),_=ot.get(x,l.length),_.init(),l.push(_),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Rt=y.xr.getDepthSensingMesh();Rt!==null&&Go(Rt,F,-1/0,y.sortObjects)}Go(x,F,0,y.sortObjects),_.finish(),V!==null&&V.updateLights(A.state.lightsArray),y.sortObjects===!0&&_.sort(Nt,le),ze=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ze&&mt.addToRenderList(_,x),this.info.autoReset===!0&&this.info.reset(),ce===!0&&K.beginShadows();let L=A.state.shadowsArray;if(st.render(L,x,F),ce===!0&&K.endShadows(),(I&&v.hasRenderPass())===!1){let Rt=_.opaque,ct=_.transmissive;if(A.setupLights(),F.isArrayCamera){let Dt=F.cameras;if(ct.length>0)for(let wt=0,Pt=Dt.length;wt<Pt;wt++){let Gt=Dt[wt];Rc(Rt,ct,x,Gt)}ze&&mt.render(x);for(let wt=0,Pt=Dt.length;wt<Pt;wt++){let Gt=Dt[wt];xc(_,x,Gt,Gt.viewport)}}else ct.length>0&&Rc(Rt,ct,x,F),ze&&mt.render(x),xc(_,x,F)}Y!==null&&N===0&&(Bt.updateMultisampleRenderTarget(Y),Bt.updateRenderTargetMipmap(Y)),I&&v.end(y),x.isScene===!0&&x.onAfterRender(y,x,F),ht.resetDefaultState(),z=-1,j=null,R.pop(),R.length>0?(A=R[R.length-1],Bt.setTextureUnits(A.state.textureUnits),ce===!0&&K.setGlobalState(y.clippingPlanes,A.state.camera)):A=null,l.pop(),l.length>0?_=l[l.length-1]:_=null,V!==null&&V.renderEnd()};function Go(x,F,H,I){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)A.pushLight(x),x.castShadow&&A.pushShadow(x);else if(x.isSprite){let Rt=F.isArrayCamera?me:zt;if(!x.frustumCulled||x.intersectsFrustum(Rt)){I&&xe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(se);let ct=$.update(x),Dt=x.material;Dt.visible&&_.push(x,ct,Dt,H,xe.z,null,F)}}else if(x.isMesh||x.isLine||x.isPoints){let Rt=F.isArrayCamera?me:zt;if(!x.frustumCulled||x.intersectsFrustum(Rt)){let ct=$.update(x),Dt=x.material;if(I&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),xe.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),xe.copy(ct.boundingSphere.center)),xe.applyMatrix4(x.matrixWorld).applyMatrix4(se)),Array.isArray(Dt)){let wt=ct.groups;for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++){let At=wt[Pt],kt=Dt[At.materialIndex];kt&&kt.visible&&_.push(x,ct,kt,H,xe.z,At,F)}}else Dt.visible&&_.push(x,ct,Dt,H,xe.z,null,F)}}}let at=x.children;for(let Rt=0,ct=at.length;Rt<ct;Rt++)Go(at[Rt],F,H,I)}function xc(x,F,H,I){let{opaque:L,transmissive:at,transparent:Rt}=x;A.setupLightsView(H),ce===!0&&K.setGlobalState(y.clippingPlanes,H),I&&rt.viewport(lt.copy(I)),L.length>0&&bs(L,F,H),at.length>0&&bs(at,F,H),Rt.length>0&&bs(Rt,F,H),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Rc(x,F,H,I){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[I.id]===void 0){let At=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[I.id]=new Ce(1,1,{generateMipmaps:!0,type:At?on:Ne,minFilter:hi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let at=A.state.transmissionRenderTarget[I.id],Rt=I.viewport||lt;at.setSize(Rt.z*y.transmissionResolutionScale,Rt.w*y.transmissionResolutionScale);let ct=y.getRenderTarget(),Dt=y.getActiveCubeFace(),wt=y.getActiveMipmapLevel();y.setRenderTarget(at),y.getClearColor(q),pt=y.getClearAlpha(),pt<1&&y.setClearColor(16777215,.5),y.clear(),ze&&mt.render(H);let Pt=y.toneMapping;y.toneMapping=Mn;let Gt=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),A.setupLightsView(I),ce===!0&&K.setGlobalState(y.clippingPlanes,I),bs(x,H,I),Bt.updateMultisampleRenderTarget(at),Bt.updateRenderTargetMipmap(at),re.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let kt=0,he=F.length;kt<he;kt++){let $t=F[kt],{object:qt,geometry:Se,material:Mt,group:ve}=$t;if(Mt.side===Rn&&qt.layers.test(I.layers)){let Xt=Mt.side;Mt.side=Ae,Mt.needsUpdate=!0,Mc(qt,H,I,Se,Mt,ve),Mt.side=Xt,Mt.needsUpdate=!0,At=!0}}At===!0&&(Bt.updateMultisampleRenderTarget(at),Bt.updateRenderTargetMipmap(at))}y.setRenderTarget(ct,Dt,wt),y.setClearColor(q,pt),Gt!==void 0&&(I.viewport=Gt),y.toneMapping=Pt}function bs(x,F,H){let I=F.isScene===!0?F.overrideMaterial:null;for(let L=0,at=x.length;L<at;L++){let Rt=x[L],{object:ct,geometry:Dt,group:wt}=Rt,Pt=Rt.material;Pt.allowOverride===!0&&I!==null&&(Pt=I),ct.layers.test(H.layers)&&Mc(ct,F,H,Dt,Pt,wt)}}function Mc(x,F,H,I,L,at){V!==null&&L.isNodeMaterial&&V.setObject(x,L),x.onBeforeRender(y,F,H,I,L,at),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),L.onBeforeRender(y,F,H,I,x,at),L.transparent===!0&&L.side===Rn&&L.forceSinglePass===!1?(L.side=Ae,L.needsUpdate=!0,y.renderBufferDirect(H,F,I,L,x,at),L.side=Xn,L.needsUpdate=!0,y.renderBufferDirect(H,F,I,L,x,at),L.side=Rn):y.renderBufferDirect(H,F,I,L,x,at),x.onAfterRender(y,F,H,I,L,at)}function Ac(x){let F=0;for(let H of x)H.texture!==null&&F++;return F}function Hi(x,F,H){F.isScene!==!0&&(F=Oe);let I=_t.get(x),L=A.state.lights,at=A.state.shadowsArray,Rt=L.state.version,ct=Z.getParameters(x,L.state,at,F,H,A.state.lightProbeGridArray),Dt=Z.getProgramCacheKey(ct),wt=I.programs;I.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,I.fog=F.fog;let Pt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;I.envMap=S.get(x.envMap||I.environment,Pt),I.envMapRotation=I.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,wt===void 0&&(x.addEventListener("dispose",Ct),wt=new Map,I.programs=wt,I.programVariants=new Map);let Gt=wt.get(Dt);if(Gt!==void 0){if(I.currentProgram===Gt&&I.lightsStateVersion===Rt)return wc(x,ct),Gt}else ct.uniforms=Z.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,H,ct),x.onBeforeCompile(ct,y),Gt=Z.acquireProgram(ct,Dt),wt.set(Dt,Gt),I.uniforms=ct.uniforms;let At=I.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(At.clippingPlanes=K.uniform),wc(x,ct),I.needsLights=Ul(x),I.lightsStateVersion=Rt,I.needsLights&&(At.ambientLightColor.value=L.state.ambient,At.sunLights.value=L.state.sun,At.sunLightShadows.value=L.state.sunShadow,At.directionalLights.value=L.state.directional,At.directionalLightShadows.value=L.state.directionalShadow,At.spotLights.value=L.state.spot,At.spotLightShadows.value=L.state.spotShadow,At.rectAreaLights.value=L.state.rectArea,At.ltc_1.value=L.state.rectAreaLTC1,At.ltc_2.value=L.state.rectAreaLTC2,At.pointLights.value=L.state.point,At.pointLightShadows.value=L.state.pointShadow,At.hemisphereLights.value=L.state.hemi,At.sunShadowMatrix.value=L.state.sunShadowMatrix,At.sunShadowCascade.value=L.state.sunShadowCascade,At.directionalShadowMatrix.value=L.state.directionalShadowMatrix,At.spotLightMatrix.value=L.state.spotLightMatrix,At.spotLightMap.value=L.state.spotLightMap,At.pointShadowMatrix.value=L.state.pointShadowMatrix),I.numLightProbeGrids=Ac(A.state.lightProbeGridArray),I.currentProgram=Gt,I.uniformsList=null,Gt}function vl(x,F,H,I,L){let at=_t.get(x),Rt=at.currentProgram.id+","+I+","+L,ct=at.programVariants.get(Rt);return ct===void 0?(ct=Hi(x,F,H),at.programVariants.set(Rt,ct)):(at.currentProgram=ct,at.uniformsList=null,at.outputColorSpace=I,at.toneMapping=L),ct}function Sc(x){if(x.uniformsList===null){let F=x.currentProgram.getUniforms();x.uniformsList=Ci.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function wc(x,F){let H=_t.get(x);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Pl(x,F,H,I,L){F.isScene!==!0&&(F=Oe),Bt.resetTextureUnits();let at=F.fog,Rt=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?F.environment:null,ct=Y===null?y.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ht.workingColorSpace,Dt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,wt=S.get(I.envMap||Rt,Dt),Pt=I.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Gt=!!H.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),At=!!H.morphAttributes.position,kt=!!H.morphAttributes.normal,he=!!H.morphAttributes.color,$t=Mn;I.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&($t=y.toneMapping);let qt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Se=qt!==void 0?qt.length:0,Mt=_t.get(I),ve=A.state.lights;if(ce===!0&&(ke===!0||x!==j)){let ee=x===j&&I.id===z;K.setState(I,x,ee)}let Xt=!1,jn=!1;I.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==ve.state.version||L.isBatchedMesh&&Mt.batching===!1||!L.isBatchedMesh&&Mt.batching===!0||L.isBatchedMesh&&Mt.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&Mt.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&Mt.instancing===!1||!L.isInstancedMesh&&Mt.instancing===!0||L.isSkinnedMesh&&Mt.skinning===!1||!L.isSkinnedMesh&&Mt.skinning===!0||L.isInstancedMesh&&Mt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Mt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Mt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Mt.instancingMorph===!1&&L.morphTexture!==null||Mt.envMap!==wt||I.fog===!0&&Mt.fog!==at||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==K.numPlanes||Mt.numIntersection!==K.numIntersection)||Mt.vertexAlphas!==Pt||Mt.vertexTangents!==Gt||Mt.morphTargets!==At||Mt.morphNormals!==kt||Mt.morphColors!==he||Mt.morphTargetsCount!==Se||Mt.numLightProbeGrids!==Ac(A.state.lightProbeGridArray)?Xt=!0:(Mt.outputColorSpace!==ct||Mt.toneMapping!==$t)&&(jn=!0):(Xt=!0,Mt.__version=I.version);let we=Mt.currentProgram;(Xt===!0||jn===!0)&&(we=jn===!0?vl(I,F,L,ct,$t):Hi(I,F,L),V&&I.isNodeMaterial&&V.onUpdateProgram(I,we,Mt));let Is=!1,On=!1,$n=!1,Wt=we.getUniforms(),De=Mt.uniforms;if(rt.useProgram(we.program)&&(Is=!0,On=!0,$n=!0),I.id!==z&&(z=I.id,On=!0),Is||j!==x){rt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Wt.setValue(B,"projectionMatrix",x.projectionMatrix),Wt.setValue(B,"viewMatrix",x.matrixWorldInverse);let Ee=Wt.map.cameraPosition;Ee!==void 0&&Ee.setValue(B,Ke.setFromMatrixPosition(x.matrixWorld)),oe.logarithmicDepthBuffer&&Wt.setValue(B,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Wt.setValue(B,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,On=!0,$n=!0)}if(Mt.needsLights&&(ve.state.sunShadowMap.length>0&&Wt.setValue(B,"sunShadowMap",ve.state.sunShadowMap,Bt),ve.state.directionalShadowMap.length>0&&Wt.setValue(B,"directionalShadowMap",ve.state.directionalShadowMap,Bt),ve.state.spotShadowMap.length>0&&Wt.setValue(B,"spotShadowMap",ve.state.spotShadowMap,Bt),ve.state.pointShadowMap.length>0&&Wt.setValue(B,"pointShadowMap",ve.state.pointShadowMap,Bt)),L.isSkinnedMesh){Wt.setOptional(B,L,"bindMatrix"),Wt.setOptional(B,L,"bindMatrixInverse");let ee=L.skeleton;ee&&(ee.boneTexture===null&&ee.computeBoneTexture(),Wt.setValue(B,"boneTexture",ee.boneTexture,Bt))}L.isBatchedMesh&&(Wt.setOptional(B,L,"batchingTexture"),Wt.setValue(B,"batchingTexture",L._matricesTexture,Bt),Wt.setOptional(B,L,"batchingIdTexture"),Wt.setValue(B,"batchingIdTexture",L._indirectTexture,Bt),Wt.setOptional(B,L,"batchingColorTexture"),L._colorsTexture!==null&&Wt.setValue(B,"batchingColorTexture",L._colorsTexture,Bt));let qe=H.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&Q.update(L,H,we),(On||Mt.receiveShadow!==L.receiveShadow)&&(Mt.receiveShadow=L.receiveShadow,Wt.setValue(B,"receiveShadow",L.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&F.environment!==null&&(De.envMapIntensity.value=F.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=cg()),On){if(Wt.setValue(B,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&Fl(De,$n),at&&I.fog===!0&&it.refreshFogUniforms(De,at),it.refreshMaterialUniforms(De,I,gt,Tt,A.state.transmissionRenderTarget[x.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let ee=T,Ee=0;for(let cn of A.state.lightProbeGridArray)cn.texture!==null&&(ee.textures[Ee]=cn.texture,ee.min[Ee]=cn.boundingBox.min,ee.max[Ee]=cn.boundingBox.max,ee.resolution[Ee]=cn.resolution,ee.intensity[Ee]=cn.intensity,Ee++);for(let cn in ee)ee[cn].length=Ee;De.probesSH.value=ee.textures,De.probesMin.value=ee.min,De.probesMax.value=ee.max,De.probesResolution.value=ee.resolution,De.probesIntensity.value=ee.intensity}Ci.upload(B,Sc(Mt),De,Bt)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Ci.upload(B,Sc(Mt),De,Bt),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Wt.setValue(B,"center",L.center),Wt.setValue(B,"modelViewMatrix",L.modelViewMatrix),Wt.setValue(B,"normalMatrix",L.normalMatrix),Wt.setValue(B,"modelMatrix",L.matrixWorld),I.uniformsGroups!==void 0){let ee=I.uniformsGroups;for(let Ee=0,cn=ee.length;Ee<cn;Ee++){let yc=ee[Ee];ut.update(yc,we),ut.bind(yc,we)}}return we}function Fl(x,F){x.ambientLightColor.needsUpdate=F,x.sunLights.needsUpdate=F,x.sunLightShadows.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function Ul(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(x,F,H){let I=_t.get(x);I.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),_t.get(x.texture).__webglTexture=F,_t.get(x.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:H,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,F){let H=_t.get(x);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(x,F=0,H=0){Y=x,J=F,N=H;let I=null,L=!1,at=!1;if(x){let ct=_t.get(x);if(ct.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(B.FRAMEBUFFER,ct.__webglFramebuffer),lt.copy(x.viewport),ft.copy(x.scissor),It=x.scissorTest,rt.viewport(lt),rt.scissor(ft),rt.setScissorTest(It),z=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(x);else if(ct.__hasExternalTextures)Bt.rebindTextures(x,_t.get(x.texture).__webglTexture,_t.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Pt=x.depthTexture;if(ct.__boundDepthTexture!==Pt){if(Pt!==null&&_t.has(Pt)&&(x.width!==Pt.image.width||x.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(x)}}let Dt=x.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(at=!0);let wt=_t.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(wt[F])?I=wt[F][H]:I=wt[F],L=!0):x.samples>0&&Bt.useMultisampledRTT(x)===!1?I=_t.get(x).__webglMultisampledFramebuffer:Array.isArray(wt)?I=wt[H]:I=wt,lt.copy(x.viewport),ft.copy(x.scissor),It=x.scissorTest}else lt.copy(yt).multiplyScalar(gt).round(),ft.copy(Jt).multiplyScalar(gt).round(),It=ie;if(H!==0&&(I=U),rt.bindFramebuffer(B.FRAMEBUFFER,I)&&rt.drawBuffers(x,I),rt.viewport(lt),rt.scissor(ft),rt.setScissorTest(It),L){let ct=_t.get(x.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct.__webglTexture,H)}else if(at){let ct=F;for(let Dt=0;Dt<x.textures.length;Dt++){let wt=_t.get(x.textures[Dt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Dt,wt.__webglTexture,H,ct)}}else if(x!==null&&H!==0){let ct=_t.get(x.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,H)}z=-1};function Tc(x){let F=_t.get(x);return(F.__readFormat!==x.format||F.__readType!==x.type)&&(F.__readFormat=x.format,F.__readType=x.type,F.__formatReadable=oe.textureFormatReadable(x.format),F.__typeReadable=oe.textureTypeReadable(x.type)),F}this.readRenderTargetPixels=function(x,F,H,I,L,at,Rt,ct=0){if(!(x&&x.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=_t.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let wt=rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);rt.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);try{let Pt=x.textures[ct],Gt=Pt.format,At=Pt.type;x.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);let kt=Tc(Pt);if(kt.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-I&&H>=0&&H<=x.height-L&&B.readPixels(F,H,I,L,nt.convert(Gt),nt.convert(At),at)}finally{rt.bindFramebuffer(B.READ_FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(x,F,H,I,L,at,Rt,ct=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=_t.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(F>=0&&F<=x.width-I&&H>=0&&H<=x.height-L){let wt=rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);rt.bindFramebuffer(B.READ_FRAMEBUFFER,Dt);let Pt=x.textures[ct],Gt=Pt.format,At=Pt.type;x.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ct);let kt=Tc(Pt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,he),B.bufferData(B.PIXEL_PACK_BUFFER,at.byteLength,B.STREAM_READ),B.readPixels(F,H,I,L,nt.convert(Gt),nt.convert(At),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(B.READ_FRAMEBUFFER,wt);let $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bh(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,he),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,at),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(he),B.deleteSync($t),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,F=null,H=0){let I=Math.pow(2,-H),L=Math.floor(x.image.width*I),at=Math.floor(x.image.height*I),Rt=F!==null?F.x:0,ct=F!==null?F.y:0;Bt.setTexture2D(x,0),rt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,H,0,0,Rt,ct,L,at),rt.unbindTexture()},this.copyTextureToTexture=function(x,F,H=null,I=null,L=0,at=0){let Rt,ct,Dt,wt,Pt,Gt,At,kt,he,$t=x.isCompressedTexture?x.mipmaps[at]:x.image;if(H!==null)Rt=H.max.x-H.min.x,ct=H.max.y-H.min.y,Dt=H.isBox3?H.max.z-H.min.z:1,wt=H.min.x,Pt=H.min.y,Gt=H.isBox3?H.min.z:0;else{let Wt=Math.pow(2,-L);Rt=Math.floor(x.width*Wt),ct=Math.floor(x.height*Wt),x.isDataArrayTexture?Dt=$t.depth:x.isData3DTexture?Dt=Math.floor($t.depth*Wt):Dt=1,wt=0,Pt=0,Gt=0}I!==null?(At=I.x,kt=I.y,he=I.z):(At=0,kt=0,he=0);let qt=nt.convert(F.format),Se=nt.convert(F.type),Mt;F.isData3DTexture?(Bt.setTexture3D(F,0),Mt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Bt.setTexture2DArray(F,0),Mt=B.TEXTURE_2D_ARRAY):(Bt.setTexture2D(F,0),Mt=B.TEXTURE_2D),rt.activeTexture(B.TEXTURE0),rt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),rt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),rt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let ve=rt.getParameter(B.UNPACK_ROW_LENGTH),Xt=rt.getParameter(B.UNPACK_IMAGE_HEIGHT),jn=rt.getParameter(B.UNPACK_SKIP_PIXELS),we=rt.getParameter(B.UNPACK_SKIP_ROWS),Is=rt.getParameter(B.UNPACK_SKIP_IMAGES);rt.pixelStorei(B.UNPACK_ROW_LENGTH,$t.width),rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$t.height),rt.pixelStorei(B.UNPACK_SKIP_PIXELS,wt),rt.pixelStorei(B.UNPACK_SKIP_ROWS,Pt),rt.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt);let On=x.isDataArrayTexture||x.isData3DTexture,$n=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){let Wt=_t.get(x),De=_t.get(F),qe=_t.get(Wt.__renderTarget),ee=_t.get(De.__renderTarget);rt.bindFramebuffer(B.READ_FRAMEBUFFER,qe.__webglFramebuffer),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let Ee=0;Ee<Dt;Ee++)On&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.get(x).__webglTexture,L,Gt+Ee),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.get(F).__webglTexture,at,he+Ee)),B.blitFramebuffer(wt,Pt,wt+Rt,Pt+ct,At,kt,At+Rt,kt+ct,B.DEPTH_BUFFER_BIT,B.NEAREST);rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(L!==0||x.isRenderTargetTexture||_t.has(x)){let Wt=_t.get(x),De=_t.get(F);rt.bindFramebuffer(B.READ_FRAMEBUFFER,C),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let qe=0;qe<Dt;qe++)On?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.__webglTexture,L,Gt+qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Wt.__webglTexture,L),$n?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.__webglTexture,at,he+qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,at),L!==0?B.blitFramebuffer(wt,Pt,wt+Rt,Pt+ct,At,kt,At+Rt,kt+ct,B.COLOR_BUFFER_BIT,B.NEAREST):$n?B.copyTexSubImage3D(Mt,at,At,kt,he+qe,wt,Pt,Rt,ct):B.copyTexSubImage2D(Mt,at,At,kt,wt,Pt,Rt,ct);rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else $n?x.isDataTexture||x.isData3DTexture?B.texSubImage3D(Mt,at,At,kt,he,Rt,ct,Dt,qt,Se,$t.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Mt,at,At,kt,he,$t.width,$t.height,Dt,qt,$t.data):B.texSubImage3D(Mt,at,At,kt,he,Rt,ct,Dt,qt,Se,$t):x.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,at,At,kt,Rt,ct,qt,Se,$t.data):x.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,at,At,kt,$t.width,$t.height,qt,$t.data):B.texSubImage2D(B.TEXTURE_2D,at,At,kt,Rt,ct,qt,Se,$t);rt.pixelStorei(B.UNPACK_ROW_LENGTH,ve),rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xt),rt.pixelStorei(B.UNPACK_SKIP_PIXELS,jn),rt.pixelStorei(B.UNPACK_SKIP_ROWS,we),rt.pixelStorei(B.UNPACK_SKIP_IMAGES,Is),at===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(x){_t.get(x).__webglFramebuffer===void 0&&Bt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Bt.setTextureCube(x,0):x.isData3DTexture?Bt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Bt.setTexture2DArray(x,0):Bt.setTexture2D(x,0),rt.unbindTexture()},this.resetState=function(){J=0,N=0,Y=null,rt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return We}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var Co=class extends ri{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new zn;t.deleteAttribute("uv");let e=new Xe({side:Ae}),n=new Xe,s=new Rs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new cs(t,n,6),a=new Me;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new jt(t,zi(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new jt(t,zi(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let d=new jt(t,zi(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let E=new jt(t,zi(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);let u=new jt(t,zi(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let g=new jt(t,zi(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zi(i){return new ps({color:0,emissive:16777215,emissiveIntensity:i})}var qn;function hg(){if(qn)return qn;let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,512,512);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<5200;s++){let r=175+n()*70|0;t.fillStyle=`rgba(${r-40},${r-40},${r-52},${.3+n()*.5})`,t.beginPath(),t.arc(n()*512,n()*512,n()*1.7+.2,0,7),t.fill()}return qn=new ls(i),qn.wrapS=qn.wrapT=vi,qn.repeat.set(2,1),qn.colorSpace=Pe,qn}function Rl(i,t,e,n,s="#f3f4ee"){let r=new fs(1,96,64),o=r.attributes.position,a=new k;for(let h=0;h<o.count;h++){a.fromBufferAttribute(o,h);let d=1+.07*Math.sin(a.x*2.1+n)*Math.cos(a.z*2.4+n*1.7)+.035*Math.sin(a.y*3+a.x*3.3+n*2.3);a.multiplyScalar(d),a.y=Math.sign(a.y)*Math.pow(Math.abs(a.y),.86),o.setXYZ(h,a.x*i,a.y*t,a.z*e)}r.computeVertexNormals();let c=new jt(r,new Xe({color:s,roughness:.82,map:hg(),envMapIntensity:.55}));return c.castShadow=c.receiveShadow=!0,c}function Lo(i,{fov:t=28,alpha:e=!0}={}){let n=new No({canvas:i,alpha:e,antialias:!0,powerPreference:"low-power"});n.setPixelRatio(Math.min(devicePixelRatio||1,2)),n.toneMapping=As,n.toneMappingExposure=.82,n.shadowMap.enabled=!0,n.shadowMap.type=oi;let s=new ri,r=new _e(t,1,.1,100),o=new Li(n);s.environment=o.fromScene(new Co,.04).texture;let a=()=>{let c=i.clientWidth,h=i.clientHeight;!c||!h||(n.setSize(c,h,!1),r.aspect=c/h,r.updateProjectionMatrix())};return s.environmentIntensity=.5,{r:n,scene:s,cam:r,fit:a}}function Vo(i,t){let e=!1,n=0,s=o=>{n=0,!(!e||document.hidden)&&(t(o),n=requestAnimationFrame(s))},r=()=>{e&&!n&&!document.hidden&&(n=requestAnimationFrame(s))};new IntersectionObserver(o=>{e=o[o.length-1].isIntersecting,r()}).observe(i),document.addEventListener("visibilitychange",r)}var ko=Math.hypot,lg=i=>Math.max(0,Math.min(1,i)),ug=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Gi=(i,t,e,n,s,r,o,a)=>{let c=n-i,h=s-t,d=r-e,E=c*c+h*h+d*d;return(u,g,D)=>{let M=lg(((u-i)*c+(g-t)*h+(D-e)*d)/E);return ko(u-i-c*M,g-t-h*M,D-e-d*M)-o-(a-o)*M}},di=(i,t,e,n,s,r)=>(o,a,c)=>{let h=(o-i)/n,d=(a-t)/s,E=(c-e)/r,u=ko(h,d,E),g=ko(h/n,d/s,E/r);return g<1e-6?-Math.min(n,s,r):u*(u-1)/g};function dg(i,[t,e,n],[s,r,o],a){let c=(l,R,v)=>{let y=9;for(let[O,V]of i)y=ug(y,O(l,R,v),V);return y},h=Math.ceil((s-t)/a)+1,d=Math.ceil((r-e)/a)+1,E=Math.ceil((o-n)/a)+1,u=(l,R,v)=>l+h*(R+d*v),g=new Float32Array(h*d*E),D=new Int32Array(g.length).fill(-1),M=[],p=[];for(let l=0;l<E;l++)for(let R=0;R<d;R++)for(let v=0;v<h;v++)g[u(v,R,l)]=c(t+v*a,e+R*a,n+l*a);let f=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],w=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let l=0;l<E-1;l++)for(let R=0;R<d-1;R++)for(let v=0;v<h-1;v++){let y=f.map(G=>g[u(v+G[0],R+G[1],l+G[2])]),O=0,V=0,U=0,C=0;for(let[G,J]of w)if(y[G]<0!=y[J]<0){let N=y[G]/(y[G]-y[J]),Y=f[G],z=f[J];V+=Y[0]+(z[0]-Y[0])*N,U+=Y[1]+(z[1]-Y[1])*N,C+=Y[2]+(z[2]-Y[2])*N,O++}O&&(D[u(v,R,l)]=M.length/3,M.push(t+(v+V/O)*a,e+(R+U/O)*a,n+(l+C/O)*a))}let P=(l,R,v,y,O)=>O?p.push(l,v,R,l,y,v):p.push(l,R,v,l,v,y);for(let l=1;l<E-1;l++)for(let R=1;R<d-1;R++)for(let v=1;v<h-1;v++){let y=g[u(v,R,l)]<0;y!==g[u(v+1,R,l)]<0&&P(D[u(v,R-1,l-1)],D[u(v,R,l-1)],D[u(v,R,l)],D[u(v,R-1,l)],!y),y!==g[u(v,R+1,l)]<0&&P(D[u(v-1,R,l-1)],D[u(v-1,R,l)],D[u(v,R,l)],D[u(v,R,l-1)],!y),y!==g[u(v,R,l+1)]<0&&P(D[u(v-1,R-1,l)],D[u(v,R-1,l)],D[u(v,R,l)],D[u(v-1,R,l)],!y)}let T=new Float32Array(M.length),_=a*.6;for(let l=0;l<M.length;l+=3){let[R,v,y]=[M[l],M[l+1],M[l+2]],O=c(R+_,v,y)-c(R-_,v,y),V=c(R,v+_,y)-c(R,v-_,y),U=c(R,v,y+_)-c(R,v,y-_),C=ko(O,V,U)||1;T[l]=O/C,T[l+1]=V/C,T[l+2]=U/C}let A=new sn;return A.setAttribute("position",new Re(M,3)),A.setAttribute("normal",new Fe(T,3)),A.setIndex(p),A}function Ml(i=.034){let t=[[di(0,.36,-.06,.47,.33,.37),.12],[di(0,.78,-.03,.3,.42,.23),.22],[di(0,1.17,-.02,.39,.33,.235),.2],[Gi(-.36,1.36,-.02,.36,1.36,-.02,.125,.125),.16],[Gi(0,1.4,-.02,0,1.68,.02,.115,.1),.12],[di(0,1.93,.04,.205,.265,.23),.05],[di(0,2.2,-.06,.115,.1,.115),.06]];for(let e of[-1,1])t.push([Gi(e*.22,.3,.02,e*.98,.2,.42,.235,.165),.12],[Gi(e*.98,.2,.42,e*-.12,.13+(e>0?.1:0),.74,.16,.095),.07],[di(e*-.26,.14+(e>0?.12:0),.74,.17,.075,.1),.06],[Gi(e*.45,1.34,-.02,e*.63,.86,.02,.12,.092),.09],[Gi(e*.63,.86,.02,e*.8,.47,.42,.09,.064),.05],[di(e*.83,.425,.5,.09,.05,.125),.06]);return dg(t,[-1.3,-.06,-.62],[1.3,2.42,1.02],i)}var fg=[[1.5,.53,1.15,0,.5,.01,1.2],[1.08,.4,.86,.08,1.36,-.05,3.4],[1,.37,.8,-.07,2.09,.06,5.1],[.62,.27,.52,.07,2.69,-.07,7.7],[.35,.19,.31,0,3.12,.05,9.3]],Eg=[[1.62,.44,1.25,0,.42,.01,1.2],[1.34,.27,1.08,.03,1.06,-.02,3.4]],Ec=i=>1-Math.pow(1-i,3),pc=i=>Math.max(0,Math.min(1,i));function Al(i,{still:t=!1,scroll:e=null}={}){let{r:n,scene:s,cam:r,fit:o}=Lo(i),a=new Wn("#ffe6bf",3.5);a.position.set(-6,5.5,2.6),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=6,a.shadow.bias=-6e-4,a.shadow.normalBias=.03,Object.assign(a.shadow.camera,{left:-4,right:4,top:6,bottom:-3}),s.add(a);let c=new Wn("#a9bd86",.7);c.position.set(5,1,2),s.add(c);let h=new jt(new Un(30,30),new Es({opacity:.3}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,h.visible=!!e,s.add(h);let d=new nn;s.add(d);let E=(e?fg:Eg).map(([l,R,v,y,O,V,U])=>{let C=Rl(l,R,v,U);return C.userData={x:y,y:O,tilt:V},d.add(C),C}),u=null;e||(u=new jt(Ml(),new Xe({color:"#efeade",roughness:.7})),u.castShadow=u.receiveShadow=!0,d.add(u)),r.position.set(0,2.5,10.4),r.lookAt(0,1.72,0);let g=0,D=0,M=null,p=0,f=null,w=e?e():1;i.addEventListener("pointerdown",l=>{M=l.clientX}),addEventListener("pointermove",l=>{p=l.clientX/innerWidth-.5,M!==null&&(D+=(l.clientX-M)*.008,M=l.clientX)}),addEventListener("pointerup",()=>{M=null}),addEventListener("pointercancel",()=>{M=null});let P=(l,R)=>E.forEach((v,y)=>{let O=v.userData,U=1-(e?Ec(pc((l-y*.19)/.22)):t?1:Ec(pc((R-.25-y*.26)/.85)));v.position.set(O.x+U*(y%2?.5:-.5),O.y+U*(e?.55+y*.28:5),0),v.rotation.set(0,y*1.3+U*1.2,O.tilt+U*(y%2?.35:-.35)),v.visible=e||t||R>.2+y*.26}),T=l=>{let R=t?1:Ec(pc((l-.9)/1.1)),v=l%10,y=t?0:v<4?.5-Math.cos(v/4*Math.PI)/2:.5+Math.cos((v-4)/6*Math.PI)/2;u.visible=R>0,u.position.y=1.27+(1-R)*2.6,u.scale.set(1.16+y*.012,1.16+y*.016,1.16+y*.022)},_=l=>{f===null&&(f=l);let R=(l-f)/1e3;e&&(w+=(e()-w)*(t?1:.12)),g+=((t?0:p*.5)+D-(u?.42:0)-g)*.06,d.rotation.y=g,P(w,R),u&&T(R),n.render(s,r)},A=()=>{o();let l=r.aspect;r.position.z=Math.max(e?13.5:9.7,(e?9.4:8.4)/Math.min(l,1)),r.lookAt(0,e?2.25:1.98,0),_(performance.now())};new ResizeObserver(A).observe(i),A(),Vo(i,_)}var Sl={Leh:[.6379,.3923,3501],Thiksey:[.7457,.6073,3289],Shey:[.7017,.5763,3243],Hemis:[.7932,.8953,3775],Basgo:[.2278,.274,3236],"Khardung La":[.6641,.1638,5350],"Stok Kangri":[.45,.7494,6019]},wl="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";function _l(i){let t=i.querySelector("canvas"),e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=atob(wl),s=new Uint8Array(n.length);for(let N=0;N<n.length;N++)s[N]=n.charCodeAt(N);let r=new Uint16Array(s.buffer),o=10,a=o*207/260,c=N=>(N-3e3)/3100*1.55,{r:h,scene:d,cam:E,fit:u}=Lo(t,{fov:30}),g=new Un(o,a,259,206);g.rotateX(-Math.PI/2);let D=g.attributes.position,M=new Float32Array(D.count*3),p=new Ot,f=[[3e3,"#56703f"],[3350,"#7f9460"],[3700,"#a9a382"],[4500,"#978c78"],[5100,"#b9b5a9"],[5500,"#f4f6f5"],[6200,"#ffffff"]].map(([N,Y])=>[N,new Ot(Y)]);for(let N=0;N<D.count;N++){let Y=r[N];D.setY(N,c(Y));let z=1;for(;z<f.length-1&&f[z][0]<Y;)z++;p.lerpColors(f[z-1][1],f[z][1],Math.max(0,Math.min(1,(Y-f[z-1][0])/(f[z][0]-f[z-1][0])))),p.toArray(M,N*3)}g.setAttribute("color",new Fe(M,3)),g.computeVertexNormals();let w=new nn;d.add(w);let P=new jt(g,new Xe({vertexColors:!0,roughness:.95,envMapIntensity:.35}));P.castShadow=P.receiveShadow=!0,w.add(P);let T=new Wn("#ffe7c4",4.6);T.position.set(-6,5,3),T.castShadow=!0,T.shadow.mapSize.set(2048,2048),T.shadow.normalBias=.02,Object.assign(T.shadow.camera,{left:-7,right:7,top:6,bottom:-6}),d.add(T);let _=[...i.querySelectorAll("[data-place]")].map(N=>{let[Y,z,j]=Sl[N.dataset.place],lt=new k((Y-.5)*o,c(j),(z-.5)*a),ft=document.createElement("span");ft.className="pin",ft.textContent=N.dataset.place,ft.setAttribute("aria-hidden","true"),i.querySelector(".relief-stage").append(ft);let It={b:N,pos:lt,tag:ft};return N.addEventListener("click",()=>C(It)),It}),A=null,l=-.35,R=-.35,v=new k,y=new k,O=11,V=11,U=null,C=N=>{A=N,_.forEach(Y=>{Y.b.setAttribute("aria-pressed",Y===N),Y.tag.classList.toggle("on",Y===N)}),y.copy(N.pos).multiplyScalar(.55),V=9.6,R=-.35-N.pos.x*.05,i.querySelector(".relief-note").textContent=N.b.dataset.note,e&&J()};t.addEventListener("pointerdown",N=>{U=N.clientX,t.setPointerCapture(N.pointerId)}),t.addEventListener("pointermove",N=>{U!==null&&(R+=(N.clientX-U)*.006,U=N.clientX)}),["pointerup","pointercancel"].forEach(N=>t.addEventListener(N,()=>{U=null}));let G=new k;function J(){let N=e?1:.07;l+=(R-l)*N,v.lerp(y,N),O+=(V-O)*N;let Y=O/Math.min(1,E.aspect/1.5);w.rotation.y=l;let z=v.clone().applyAxisAngle(Me.DEFAULT_UP,l);E.position.set(z.x,z.y+Y*.52,z.z+Y*.84),E.lookAt(z.x,z.y+.2+(11-O)*.55,z.z),h.render(d,E),w.updateMatrixWorld();let j=t.clientWidth,lt=t.clientHeight;_.forEach(ft=>{G.copy(ft.pos).applyMatrix4(w.matrixWorld).project(E),ft.tag.style.transform=`translate(${(G.x+1)/2*j}px,${(1-G.y)/2*lt}px)`,ft.tag.classList.toggle("left",G.x>.55),ft.tag.hidden=Math.abs(G.x)>.96||Math.abs(G.y)>.96})}new ResizeObserver(()=>{u(),J()}).observe(t),u(),J(),Vo(t,J)}window.GSO={cairn:Al,relief:_l};})();
/*! For license information please see scenes.js.LEGAL.txt */
