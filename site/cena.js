(()=>{var Io=0,Sa=1,Uo=2;var Ea=1,_o=2,Kt=3,cn=0,xt=1,Jt=2,fn=0,On=1,ba=2,Ta=3,Ra=4,Po=5,En=100,Fo=101,Lo=102,No=103,Do=104,Bo=200,Oo=201,zo=202,Vo=203,Ts=204,Rs=205,Go=206,ko=207,Wo=208,Ho=209,Xo=210,qo=211,Zo=212,Yo=213,Ko=214,Ks=0,Js=1,Qs=2,zn=3,js=4,$s=5,er=6,tr=7,wa=0,Jo=1,Qo=2,An=0,jo=1,$o=2,el=3,tl=4,nl=5,il=6,sl=7;var Ca=300,Hn=301,Xn=302,nr=303,ir=304,Ki=306,ws=1e3,Sn=1001,di=1002,Dt=1003,rl=1004;var Ji=1005;var Ut=1006,sr=1007;var Qt=1008;var jt=1009,Ia=1010,Ua=1011,Mi=1012,rr=1013,Cn=1014,$t=1015,In=1016,ar=1017,or=1018,Si=1020,_a=35902,Pa=35899,Fa=1021,La=1022,zt=1023,fi=1026,Ei=1027,Na=1028,lr=1029,Da=1030,cr=1031;var hr=1033,Qi=33776,ji=33777,$i=33778,es=33779,ur=35840,dr=35841,fr=35842,Ar=35843,pr=36196,mr=37492,gr=37496,xr=37808,yr=37809,vr=37810,Mr=37811,Sr=37812,Er=37813,br=37814,Tr=37815,Rr=37816,wr=37817,Cr=37818,Ir=37819,Ur=37820,_r=37821,Pr=36492,Fr=36494,Lr=36495,Nr=36283,Dr=36284,Br=36285,Or=36286;var Li=2300,Cs=2301,Es=2302,ma=2400,ga=2401,xa=2402;var al=3200,ol=3201;var ll=0,cl=1,Ht="",Ct="srgb",hn="srgb-linear",Ni="linear",Je="srgb";var Dn=7680;var ya=519,hl=512,ul=513,dl=514,Ba=515,fl=516,Al=517,pl=518,ml=519,va=35044;var Oa="300 es",Wt=2e3,Di=2001;var un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zr=Math.PI/180,Is=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function nc(i,e){return(i%e+e)%e}function Yr(i,e,t){return(1-t)*i+t*e}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],A=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=A,e[t+2]=x,e[t+3]=v;return}if(d!==v||c!==f||l!==A||h!==x){let p=1-o,u=c*f+l*A+h*x+d*v,R=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){let C=Math.sqrt(T),w=Math.atan2(C,u*R);p=Math.sin(p*w)/C,o=Math.sin(o*w)/C}let E=o*R;if(c=c*p+f*E,l=l*p+A*E,h=h*p+x*E,d=d*p+v*E,p===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=C,l*=C,h*=C,d*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],A=r[a+2],x=r[a+3];return e[t]=o*x+h*d+c*A-l*f,e[t+1]=c*x+h*f+l*d-o*A,e[t+2]=l*x+h*A+o*f-c*d,e[t+3]=h*x-o*d-c*f-l*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),A=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*A*x,this._y=l*A*d-f*h*x,this._z=l*h*x+f*A*d,this._w=l*h*d-f*A*x;break;case"YXZ":this._x=f*h*d+l*A*x,this._y=l*A*d-f*h*x,this._z=l*h*x-f*A*d,this._w=l*h*d+f*A*x;break;case"ZXY":this._x=f*h*d-l*A*x,this._y=l*A*d+f*h*x,this._z=l*h*x+f*A*d,this._w=l*h*d-f*A*x;break;case"ZYX":this._x=f*h*d-l*A*x,this._y=l*A*d+f*h*x,this._z=l*h*x-f*A*d,this._w=l*h*d+f*A*x;break;case"YZX":this._x=f*h*d+l*A*x,this._y=l*A*d+f*h*x,this._z=l*h*x-f*A*d,this._w=l*h*d-f*A*x;break;case"XZY":this._x=f*h*d-l*A*x,this._y=l*A*d-f*h*x,this._z=l*h*x+f*A*d,this._w=l*h*d+f*A*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let A=.5/Math.sqrt(f+1);this._w=.25/A,this._x=(h-c)*A,this._y=(r-l)*A,this._z=(a-s)*A}else if(n>o&&n>d){let A=2*Math.sqrt(1+n-o-d);this._w=(h-c)/A,this._x=.25*A,this._y=(s+a)/A,this._z=(r+l)/A}else if(o>d){let A=2*Math.sqrt(1+o-n-d);this._w=(r-l)/A,this._x=(s+a)/A,this._y=.25*A,this._z=(c+h)/A}else{let A=2*Math.sqrt(1+d-n-o);this._w=(a-s)/A,this._x=(r+l)/A,this._y=(c+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let A=1-t;return this._w=A*a+t*this._w,this._x=A*n+t*this._x,this._y=A*s+t*this._y,this._z=A*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kr.copy(this).projectOnVector(e),this.sub(Kr)}reflect(e){return this.sub(Kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kr=new D,uo=new dn,Le=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],A=n[5],x=n[8],v=s[0],p=s[3],u=s[6],R=s[1],T=s[4],E=s[7],C=s[2],w=s[5],_=s[8];return r[0]=a*v+o*R+c*C,r[3]=a*p+o*T+c*w,r[6]=a*u+o*E+c*_,r[1]=l*v+h*R+d*C,r[4]=l*p+h*T+d*w,r[7]=l*u+h*E+d*_,r[2]=f*v+A*R+x*C,r[5]=f*p+A*T+x*w,r[8]=f*u+A*E+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,A=l*r-a*c,x=t*d+n*f+s*A;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=A*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jr.makeScale(e,t)),this}rotate(e){return this.premultiply(Jr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jr=new Le;function za(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ai(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gl(){let i=Ai("canvas");return i.style.display="block",i}var fo={};function pi(i){i in fo||(fo[i]=!0,console.warn(i))}function xl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ao=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),po=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ic(){let i={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=ln(s.r),s.g=ln(s.g),s.b=ln(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ht?Ni:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hn]:{primaries:e,whitePoint:n,transfer:Ni,toXYZ:Ao,fromXYZ:po,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:Ao,fromXYZ:po,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var ke=ic();function ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jn,Us=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jn===void 0&&(jn=Ai("canvas")),jn.width=e.width,jn.height=e.height;let s=jn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=jn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ai("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ln(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ln(t[n]/255)*255):t[n]=ln(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sc=0,mi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qr(s[a].image)):r.push(Qr(s[a]))}else r=Qr(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Us.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rc=0,jr=new D,St=class i extends un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Ut,a=Qt,o=zt,c=jt,l=i.DEFAULT_ANISOTROPY,h=Ht){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=ts(),this.name="",this.source=new mi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ca)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case di:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case di:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Ca;St.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],A=c[5],x=c[9],v=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+A+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,E=(A+1)/2,C=(u+1)/2,w=(h+f)/4,_=(d+v)/4,N=(x+p)/4;return T>E&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=N/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=N/r),this.set(n,s,r,t),this}let R=Math.sqrt((p-x)*(p-x)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(p-x)/R,this.y=(d-v)/R,this.z=(f-h)/R,this.w=Math.acos((l+A+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_s=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new St(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mi(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends _s{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bi=class extends St{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ps=class extends St{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vt):Vt.fromBufferAttribute(r,a),Vt.applyMatrix4(e.matrixWorld),this.expandByPoint(Vt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)),rs.applyMatrix4(e.matrixWorld),this.union(rs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vt),Vt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ui),as.subVectors(this.max,Ui),$n.subVectors(e.a,Ui),ei.subVectors(e.b,Ui),ti.subVectors(e.c,Ui),pn.subVectors(ei,$n),mn.subVectors(ti,ei),Pn.subVectors($n,ti);let t=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-Pn.z,Pn.y,pn.z,0,-pn.x,mn.z,0,-mn.x,Pn.z,0,-Pn.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-Pn.y,Pn.x,0];return!$r(t,$n,ei,ti,as)||(t=[1,0,0,0,1,0,0,0,1],!$r(t,$n,ei,ti,as))?!1:(os.crossVectors(pn,mn),t=[os.x,os.y,os.z],$r(t,$n,ei,ti,as))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nn=[new D,new D,new D,new D,new D,new D,new D,new D],Vt=new D,rs=new bn,$n=new D,ei=new D,ti=new D,pn=new D,mn=new D,Pn=new D,Ui=new D,as=new D,os=new D,Fn=new D;function $r(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fn.fromArray(i,r);let o=s.x*Math.abs(Fn.x)+s.y*Math.abs(Fn.y)+s.z*Math.abs(Fn.z),c=e.dot(Fn),l=t.dot(Fn),h=n.dot(Fn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ac=new bn,_i=new D,ea=new D,gi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ac.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_i.subVectors(e,this.center);let t=_i.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_i,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_i.copy(e.center).add(ea)),this.expandByPoint(_i.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sn=new D,ta=new D,ls=new D,gn=new D,na=new D,cs=new D,ia=new D,Fs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ta.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),gn.copy(this.origin).sub(ta);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=gn.dot(this.direction),c=-gn.dot(ls),l=gn.lengthSq(),h=Math.abs(1-a*a),d,f,A,x;if(h>0)if(d=a*c-o,f=a*o-c,x=r*h,d>=0)if(f>=-x)if(f<=x){let v=1/h;d*=v,f*=v,A=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),A=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),A=-d*d+f*(f+2*c)+l;else f<=-x?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),A=-d*d+f*(f+2*c)+l):f<=x?(d=0,f=Math.min(Math.max(-r,-c),r),A=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),A=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),A=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ta).addScaledVector(ls,f),A}intersectSphere(e,t){sn.subVectors(e.center,this.origin);let n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,n,s,r){na.subVectors(t,e),cs.subVectors(n,e),ia.crossVectors(na,cs);let a=this.direction.dot(ia),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gn.subVectors(this.origin,e);let c=o*this.direction.dot(cs.crossVectors(gn,cs));if(c<0)return null;let l=o*this.direction.dot(na.cross(gn));if(l<0||c+l>a)return null;let h=-o*gn.dot(ia);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,a,o,c,l,h,d,f,A,x,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,f,A,x,v,p)}set(e,t,n,s,r,a,o,c,l,h,d,f,A,x,v,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=A,u[7]=x,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ni.setFromMatrixColumn(e,0).length(),r=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,A=a*d,x=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=A+x*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=x+A*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,A=c*d,x=l*h,v=l*d;t[0]=f+v*o,t[4]=x*o-A,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=A*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,A=c*d,x=l*h,v=l*d;t[0]=f-v*o,t[4]=-a*d,t[8]=x+A*o,t[1]=A+x*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,A=a*d,x=o*h,v=o*d;t[0]=c*h,t[4]=x*l-A,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=A*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,A=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=v-f*d,t[8]=x*d+A,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=A*d+x,t[10]=f-v*d}else if(e.order==="XZY"){let f=a*c,A=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+v,t[5]=a*h,t[9]=A*d-x,t[2]=x*d-A,t[6]=o*h,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oc,e,lc)}lookAt(e,t,n){let s=this.elements;return Rt.subVectors(e,t),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),xn.crossVectors(n,Rt),xn.lengthSq()===0&&(Math.abs(n.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),xn.crossVectors(n,Rt)),xn.normalize(),hs.crossVectors(Rt,xn),s[0]=xn.x,s[4]=hs.x,s[8]=Rt.x,s[1]=xn.y,s[5]=hs.y,s[9]=Rt.y,s[2]=xn.z,s[6]=hs.z,s[10]=Rt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],A=n[13],x=n[2],v=n[6],p=n[10],u=n[14],R=n[3],T=n[7],E=n[11],C=n[15],w=s[0],_=s[4],N=s[8],M=s[12],y=s[1],U=s[5],z=s[9],G=s[13],X=s[2],Z=s[6],H=s[10],j=s[14],V=s[3],re=s[7],de=s[11],xe=s[15];return r[0]=a*w+o*y+c*X+l*V,r[4]=a*_+o*U+c*Z+l*re,r[8]=a*N+o*z+c*H+l*de,r[12]=a*M+o*G+c*j+l*xe,r[1]=h*w+d*y+f*X+A*V,r[5]=h*_+d*U+f*Z+A*re,r[9]=h*N+d*z+f*H+A*de,r[13]=h*M+d*G+f*j+A*xe,r[2]=x*w+v*y+p*X+u*V,r[6]=x*_+v*U+p*Z+u*re,r[10]=x*N+v*z+p*H+u*de,r[14]=x*M+v*G+p*j+u*xe,r[3]=R*w+T*y+E*X+C*V,r[7]=R*_+T*U+E*Z+C*re,r[11]=R*N+T*z+E*H+C*de,r[15]=R*M+T*G+E*j+C*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],A=e[14],x=e[3],v=e[7],p=e[11],u=e[15];return x*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*A-n*c*A)+v*(+t*c*A-t*l*f+r*a*f-s*a*A+s*l*h-r*c*h)+p*(+t*l*d-t*o*A-r*a*d+n*a*A+r*o*h-n*l*h)+u*(-s*o*h-t*c*d+t*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],A=e[11],x=e[12],v=e[13],p=e[14],u=e[15],R=d*p*l-v*f*l+v*c*A-o*p*A-d*c*u+o*f*u,T=x*f*l-h*p*l-x*c*A+a*p*A+h*c*u-a*f*u,E=h*v*l-x*d*l+x*o*A-a*v*A-h*o*u+a*d*u,C=x*d*c-h*v*c-x*o*f+a*v*f+h*o*p-a*d*p,w=t*R+n*T+s*E+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/w;return e[0]=R*_,e[1]=(v*f*r-d*p*r-v*s*A+n*p*A+d*s*u-n*f*u)*_,e[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*u+n*c*u)*_,e[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*A-n*c*A)*_,e[4]=T*_,e[5]=(h*p*r-x*f*r+x*s*A-t*p*A-h*s*u+t*f*u)*_,e[6]=(x*c*r-a*p*r-x*s*l+t*p*l+a*s*u-t*c*u)*_,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*A+t*c*A)*_,e[8]=E*_,e[9]=(x*d*r-h*v*r-x*n*A+t*v*A+h*n*u-t*d*u)*_,e[10]=(a*v*r-x*o*r+x*n*l-t*v*l-a*n*u+t*o*u)*_,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*A-t*o*A)*_,e[12]=C*_,e[13]=(h*v*s-x*d*s+x*n*f-t*v*f-h*n*p+t*d*p)*_,e[14]=(x*o*s-a*v*s-x*n*c+t*v*c+a*n*p-t*o*p)*_,e[15]=(a*d*s-h*o*s+h*n*c-t*d*c-a*n*f+t*o*f)*_,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,A=r*h,x=r*d,v=a*h,p=a*d,u=o*d,R=c*l,T=c*h,E=c*d,C=n.x,w=n.y,_=n.z;return s[0]=(1-(v+u))*C,s[1]=(A+E)*C,s[2]=(x-T)*C,s[3]=0,s[4]=(A-E)*w,s[5]=(1-(f+u))*w,s[6]=(p+R)*w,s[7]=0,s[8]=(x+T)*_,s[9]=(p-R)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ni.set(s[0],s[1],s[2]).length(),a=ni.set(s[4],s[5],s[6]).length(),o=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gt.copy(this);let l=1/r,h=1/a,d=1/o;return Gt.elements[0]*=l,Gt.elements[1]*=l,Gt.elements[2]*=l,Gt.elements[4]*=h,Gt.elements[5]*=h,Gt.elements[6]*=h,Gt.elements[8]*=d,Gt.elements[9]*=d,Gt.elements[10]*=d,t.setFromRotationMatrix(Gt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Wt,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),A=(n+s)/(n-s),x,v;if(c)x=r/(a-r),v=a*r/(a-r);else if(o===Wt)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Di)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=A,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wt,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),A=-(n+s)/(n-s),x,v;if(c)x=1/(a-r),v=a/(a-r);else if(o===Wt)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Di)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=A,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ni=new D,Gt=new ht,oc=new D(0,0,0),lc=new D(1,1,1),xn=new D,hs=new D,Rt=new D,mo=new ht,go=new dn,Yt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],A=s[10];switch(t){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,A),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,A),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,A),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,A));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return go.setFromEuler(this),this.setFromQuaternion(go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var Oi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cc=0,xo=new D,ii=new dn,rn=new ht,us=new D,Pi=new D,hc=new D,uc=new dn,yo=new D(1,0,0),vo=new D(0,1,0),Mo=new D(0,0,1),So={type:"added"},dc={type:"removed"},si={type:"childadded",child:null},sa={type:"childremoved",child:null},Ot=class i extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Yt,n=new dn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Le}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(yo,e)}rotateY(e){return this.rotateOnAxis(vo,e)}rotateZ(e){return this.rotateOnAxis(Mo,e)}translateOnAxis(e,t){return xo.copy(e).applyQuaternion(this.quaternion),this.position.add(xo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yo,e)}translateY(e){return this.translateOnAxis(vo,e)}translateZ(e){return this.translateOnAxis(Mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?us.copy(e):us.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Pi,us,this.up):rn.lookAt(us,Pi,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(rn),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(So),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dc),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(So),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,e,hc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,uc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),A=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),A.length>0&&(n.animations=A),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new D(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=new D,an=new D,ra=new D,on=new D,ri=new D,ai=new D,Eo=new D,aa=new D,oa=new D,la=new D,ca=new ot,ha=new ot,ua=new ot,Mn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kt.subVectors(e,t),s.cross(kt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kt.subVectors(s,t),an.subVectors(n,t),ra.subVectors(e,t);let a=kt.dot(kt),o=kt.dot(an),c=kt.dot(ra),l=an.dot(an),h=an.dot(ra),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,A=(l*c-o*h)*f,x=(a*h-o*c)*f;return r.set(1-A-x,x,A)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(a,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ca.setScalar(0),ha.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ca,r.x),a.addScaledVector(ha,r.y),a.addScaledVector(ua,r.z),a}static isFrontFacing(e,t,n,s){return kt.subVectors(n,t),an.subVectors(e,t),kt.cross(an).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kt.subVectors(this.c,this.b),an.subVectors(this.a,this.b),kt.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ri.subVectors(s,n),ai.subVectors(r,n),aa.subVectors(e,n);let c=ri.dot(aa),l=ai.dot(aa);if(c<=0&&l<=0)return t.copy(n);oa.subVectors(e,s);let h=ri.dot(oa),d=ai.dot(oa);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ri,a);la.subVectors(e,r);let A=ri.dot(la),x=ai.dot(la);if(x>=0&&A<=x)return t.copy(r);let v=A*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(ai,o);let p=h*x-A*d;if(p<=0&&d-h>=0&&A-x>=0)return Eo.subVectors(r,s),o=(d-h)/(d-h+(A-x)),t.copy(s).addScaledVector(Eo,o);let u=1/(p+v+f);return a=v*u,o=f*u,t.copy(n).addScaledVector(ri,a).addScaledVector(ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ke.workingColorSpace){if(e=nc(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=da(a,r,e+1/3),this.g=da(a,r,e),this.b=da(a,r,e-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=yl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ln(e.r),this.g=ln(e.g),this.b=ln(e.b),this}copyLinearToSRGB(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ke.workingToColorSpace(pt.copy(this),e),Math.round(Ve(pt.r*255,0,255))*65536+Math.round(Ve(pt.g*255,0,255))*256+Math.round(Ve(pt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ke.workingColorSpace){ke.workingToColorSpace(pt.copy(this),t);let n=pt.r,s=pt.g,r=pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ke.workingColorSpace){return ke.workingToColorSpace(pt.copy(this),t),e.r=pt.r,e.g=pt.g,e.b=pt.b,e}getStyle(e=Ct){ke.workingToColorSpace(pt.copy(this),e);let t=pt.r,n=pt.g,s=pt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yn),this.setHSL(yn.h+e,yn.s+t,yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yn),e.getHSL(ds);let n=Yr(yn.h,ds.h,t),s=Yr(yn.s,ds.s,t),r=Yr(yn.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pt=new Xe;Xe.NAMES=yl;var fc=0,Vn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fc++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=On,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ts,this.blendDst=Rs,this.blendEquation=En,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dn,this.stencilZFail=Dn,this.stencilZPass=Dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==On&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ts&&(n.blendSrc=this.blendSrc),this.blendDst!==Rs&&(n.blendDst=this.blendDst),this.blendEquation!==En&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Dn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Dn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Dn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zi=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ct=new D,fs=new We,Ac=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ac++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=$t,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix3(e),this.setXY(t,fs.x,fs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==va&&(e.usage=this.usage),e}};var Vi=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gi=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Zt=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},pc=0,Nt=new ht,fa=new Ot,oi=new D,wt=new bn,Fi=new bn,ft=new D,Tn=class i extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pc++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(za(e)?Gi:Vi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nt.makeRotationFromQuaternion(e),this.applyMatrix4(Nt),this}rotateX(e){return Nt.makeRotationX(e),this.applyMatrix4(Nt),this}rotateY(e){return Nt.makeRotationY(e),this.applyMatrix4(Nt),this}rotateZ(e){return Nt.makeRotationZ(e),this.applyMatrix4(Nt),this}translate(e,t,n){return Nt.makeTranslation(e,t,n),this.applyMatrix4(Nt),this}scale(e,t,n){return Nt.makeScale(e,t,n),this.applyMatrix4(Nt),this}lookAt(e){return fa.lookAt(e),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wt.setFromBufferAttribute(r),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,wt.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,wt.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(wt.min),this.boundingBox.expandByPoint(wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(wt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fi.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(wt.min,Fi.min),wt.expandByPoint(ft),ft.addVectors(wt.max,Fi.max),wt.expandByPoint(ft)):(wt.expandByPoint(Fi.min),wt.expandByPoint(Fi.max))}wt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ft));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ft.fromBufferAttribute(o,l),c&&(oi.fromBufferAttribute(e,l),ft.add(oi)),s=Math.max(s,n.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new D,c[N]=new D;let l=new D,h=new D,d=new D,f=new We,A=new We,x=new We,v=new D,p=new D;function u(N,M,y){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,N),A.fromBufferAttribute(r,M),x.fromBufferAttribute(r,y),h.sub(l),d.sub(l),A.sub(f),x.sub(f);let U=1/(A.x*x.y-x.x*A.y);isFinite(U)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(d,-A.y).multiplyScalar(U),p.copy(d).multiplyScalar(A.x).addScaledVector(h,-x.x).multiplyScalar(U),o[N].add(v),o[M].add(v),o[y].add(v),c[N].add(p),c[M].add(p),c[y].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let N=0,M=R.length;N<M;++N){let y=R[N],U=y.start,z=y.count;for(let G=U,X=U+z;G<X;G+=3)u(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let T=new D,E=new D,C=new D,w=new D;function _(N){C.fromBufferAttribute(s,N),w.copy(C);let M=o[N];T.copy(M),T.sub(C.multiplyScalar(C.dot(M))).normalize(),E.crossVectors(w,M);let U=E.dot(c[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,U)}for(let N=0,M=R.length;N<M;++N){let y=R[N],U=y.start,z=y.count;for(let G=U,X=U+z;G<X;G+=3)_(e.getX(G+0)),_(e.getX(G+1)),_(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,A=n.count;f<A;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(e)for(let f=0,A=e.count;f<A;f+=3){let x=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,A=t.count;f<A;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),A=0,x=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?A=c[v]*o.data.stride+o.offset:A=c[v]*h;for(let u=0;u<h;u++)f[x++]=l[A++]}return new It(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],A=e(f,n);c.push(A)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let A=l[d];h.push(A.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,A=d.length;f<A;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=new ht,Ln=new Fs,As=new gi,To=new D,ps=new D,ms=new D,gs=new D,Aa=new D,xs=new D,Ro=new D,ys=new D,Et=class extends Ot{constructor(e=new Tn,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){xs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Aa.fromBufferAttribute(d,e),a?xs.addScaledVector(Aa,h):xs.addScaledVector(Aa.sub(t),h))}t.add(xs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(r),Ln.copy(e.ray).recast(e.near),!(As.containsPoint(Ln.origin)===!1&&(Ln.intersectSphere(As,To)===null||Ln.origin.distanceToSquared(To)>(e.far-e.near)**2))&&(bo.copy(r).invert(),Ln.copy(e.ray).applyMatrix4(bo),!(n.boundingBox!==null&&Ln.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ln)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,A=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let p=f[x],u=a[p.materialIndex],R=Math.max(p.start,A.start),T=Math.min(o.count,Math.min(p.start+p.count,A.start+A.count));for(let E=R,C=T;E<C;E+=3){let w=o.getX(E),_=o.getX(E+1),N=o.getX(E+2);s=vs(this,u,e,n,l,h,d,w,_,N),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,A.start),v=Math.min(o.count,A.start+A.count);for(let p=x,u=v;p<u;p+=3){let R=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);s=vs(this,a,e,n,l,h,d,R,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let p=f[x],u=a[p.materialIndex],R=Math.max(p.start,A.start),T=Math.min(c.count,Math.min(p.start+p.count,A.start+A.count));for(let E=R,C=T;E<C;E+=3){let w=E,_=E+1,N=E+2;s=vs(this,u,e,n,l,h,d,w,_,N),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,A.start),v=Math.min(c.count,A.start+A.count);for(let p=x,u=v;p<u;p+=3){let R=p,T=p+1,E=p+2;s=vs(this,a,e,n,l,h,d,R,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function mc(i,e,t,n,s,r,a,o){let c;if(e.side===xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===cn,o),c===null)return null;ys.copy(o),ys.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ys);return l<t.near||l>t.far?null:{distance:l,point:ys.clone(),object:i}}function vs(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ps),i.getVertexPosition(c,ms),i.getVertexPosition(l,gs);let h=mc(i,e,t,n,ps,ms,gs,Ro);if(h){let d=new D;Mn.getBarycoord(Ro,ps,ms,gs,d),s&&(h.uv=Mn.getInterpolatedAttribute(s,o,c,l,d,new We)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,c,l,d,new We)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};Mn.getNormal(ps,ms,gs,f.normal),h.face=f,h.barycoord=d}return h}var xi=class i extends Tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,A=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function x(v,p,u,R,T,E,C,w,_,N,M){let y=E/_,U=C/N,z=E/2,G=C/2,X=w/2,Z=_+1,H=N+1,j=0,V=0,re=new D;for(let de=0;de<H;de++){let xe=de*U-G;for(let Be=0;Be<Z;Be++){let qe=Be*y-z;re[v]=qe*R,re[p]=xe*T,re[u]=X,l.push(re.x,re.y,re.z),re[v]=0,re[p]=0,re[u]=w>0?1:-1,h.push(re.x,re.y,re.z),d.push(Be/_),d.push(1-de/N),j+=1}}for(let de=0;de<N;de++)for(let xe=0;xe<_;xe++){let Be=f+xe+Z*de,qe=f+xe+Z*(de+1),tt=f+(xe+1)+Z*(de+1),Ge=f+(xe+1)+Z*de;c.push(Be,qe,Ge),c.push(qe,tt,Ge),V+=6}o.addGroup(A,V,M),A+=V,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mt(i){let e={};for(let t=0;t<i.length;t++){let n=qn(i[t]);for(let s in n)e[s]=n[s]}return e}function gc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Va(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ke.workingColorSpace}var vl={clone:qn,merge:mt},xc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xc,this.fragmentShader=yc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qn(e.uniforms),this.uniformsGroups=gc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gn=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vn=new D,wo=new We,Co=new We,Mt=class extends Gn{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vn.x,vn.y).multiplyScalar(-e/vn.z),vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vn.x,vn.y).multiplyScalar(-e/vn.z)}getViewSize(e,t){return this.getViewBounds(e,wo,Co),t.subVectors(Co,wo)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},li=-90,ci=1,Ls=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mt(li,ci,e,t);s.layers=this.layers,this.add(s);let r=new Mt(li,ci,e,t);r.layers=this.layers,this.add(r);let a=new Mt(li,ci,e,t);a.layers=this.layers,this.add(a);let o=new Mt(li,ci,e,t);o.layers=this.layers,this.add(o);let c=new Mt(li,ci,e,t);c.layers=this.layers,this.add(c);let l=new Mt(li,ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Wt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Di)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,A),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ki=class extends St{constructor(e=[],t=Hn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ki(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:qn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xt,blending:fn});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===Qt&&(t.minFilter=Ut),new Ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},vc={type:"move"},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),u=this._getHandJoint(l,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),A=.02,x=.005;l.inputState.pinching&&f>A+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=A-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vc)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Wi=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pa=new D,Mc=new D,Sc=new Le,qt=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pa.subVectors(n,t).cross(Mc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sc.getNormalMatrix(e),s=this.coplanarPoint(pa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nn=new gi,Ec=new We(.5,.5),Ms=new D,Hi=class{constructor(e=new qt,t=new qt,n=new qt,s=new qt,r=new qt,a=new qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],A=r[7],x=r[8],v=r[9],p=r[10],u=r[11],R=r[12],T=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-a,A-h,u-x,C-R).normalize(),s[1].setComponents(l+a,A+h,u+x,C+R).normalize(),s[2].setComponents(l+o,A+d,u+v,C+T).normalize(),s[3].setComponents(l-o,A-d,u-v,C-T).normalize(),n)s[4].setComponents(c,f,p,E).normalize(),s[5].setComponents(l-c,A-f,u-p,C-E).normalize();else if(s[4].setComponents(l-c,A-f,u-p,C-E).normalize(),t===Wt)s[5].setComponents(l+c,A+f,u+p,C+E).normalize();else if(t===Di)s[5].setComponents(c,f,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){Nn.center.set(0,0,0);let t=Ec.distanceTo(e.center);return Nn.radius=.7071067811865476+t,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ms.x=s.normal.x>0?e.max.x:e.min.x,Ms.y=s.normal.y>0?e.max.y:e.min.y,Ms.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ms)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xi=class extends St{constructor(e,t,n=Cn,s,r,a,o=Dt,c=Dt,l,h=fi,d=1){if(h!==fi&&h!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qi=class extends St{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var kn=class i extends Tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,A=[],x=[],v=[],p=[];for(let u=0;u<h;u++){let R=u*f-a;for(let T=0;T<l;T++){let E=T*d-r;x.push(E,-R,0),v.push(0,0,1),p.push(T/o),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let R=0;R<o;R++){let T=R+l*u,E=R+l*(u+1),C=R+1+l*(u+1),w=R+1+l*u;A.push(T,E,w),A.push(E,C,w)}this.setIndex(A),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ds=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=al,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bs=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Os=class extends Wn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ma,endingEnd:ma}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ga:r=e,o=2*t-n;break;case xa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ga:a=e,c=2*n-t;break;case xa:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,A=this._weightNext,x=(n-t)/(s-t),v=x*x,p=v*x,u=-f*p+2*f*v-f*x,R=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*x+1,T=(-1-A)*p+(1.5+A)*v+.5*x,E=A*p-A*v;for(let C=0;C!==o;++C)r[C]=u*a[h+C]+R*a[l+C]+T*a[c+C]+E*a[d+C];return r}},zs=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},Vs=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Os(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Li:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case Es:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Li;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Es}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&bc(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Es,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,f=d-n,A=d+n;for(let x=0;x!==n;++x){let v=t[d+x];if(v!==t[f+x]||v!==t[A+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let A=0;A!==n;++A)t[f+A]=t[d+A]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pt.prototype.ValueTypeName="";Pt.prototype.TimeBufferType=Float32Array;Pt.prototype.ValueBufferType=Float32Array;Pt.prototype.DefaultInterpolation=Cs;var Rn=class extends Pt{constructor(e,t,n){super(e,t,n)}};Rn.prototype.ValueTypeName="bool";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=Li;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends Pt{constructor(e,t,n,s){super(e,t,n,s)}};Gs.prototype.ValueTypeName="color";var ks=class extends Pt{constructor(e,t,n,s){super(e,t,n,s)}};ks.prototype.ValueTypeName="number";var Ws=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zi=class extends Pt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ws(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends Pt{constructor(e,t,n){super(e,t,n)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Li;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Pt{constructor(e,t,n,s){super(e,t,n,s)}};Hs.prototype.ValueTypeName="vector";var bs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Xs=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let A=l[d],x=l[d+1];if(A.global&&(A.lastIndex=0),A.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ml=new Xs,vi=class{constructor(e){this.manager=e!==void 0?e:Ml,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var hi=new WeakMap,qs=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=hi.get(a);d===void 0&&(d=[],hi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ai("img");function c(){h(),t&&t(this);let d=hi.get(this)||[];for(let f=0;f<d.length;f++){let A=d[f];A.onLoad&&A.onLoad(this)}hi.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),bs.remove(`image:${e}`);let f=hi.get(this)||[];for(let A=0;A<f.length;A++){let x=f[A];x.onError&&x.onError(d)}hi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bs.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Yi=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new St,a=new qs(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Zs=class extends Gn{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ys=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ga="\\[\\]\\.:\\/",Tc=new RegExp("["+Ga+"]","g"),ka="[^"+Ga+"]",Rc="[^"+Ga.replace("\\.","")+"]",wc=/((?:WC+[\/:])*)/.source.replace("WC",ka),Cc=/(WCOD+)?/.source.replace("WCOD",Rc),Ic=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ka),Uc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ka),_c=new RegExp("^"+wc+Cc+Ic+Uc+"$"),Pc=["material","materials","bones","map"],Ma=class{constructor(e,t,n){let s=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tc,"")}static parseTrackName(e){let t=_c.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=Ma;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uA=new Float32Array(1);function Wa(i,e,t,n){let s=Fc(n);switch(t){case Fa:return i*e;case Na:return i*e/s.components*s.byteLength;case lr:return i*e/s.components*s.byteLength;case Da:return i*e*2/s.components*s.byteLength;case cr:return i*e*2/s.components*s.byteLength;case La:return i*e*3/s.components*s.byteLength;case zt:return i*e*4/s.components*s.byteLength;case hr:return i*e*4/s.components*s.byteLength;case Qi:case ji:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $i:case es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dr:case Ar:return Math.max(i,16)*Math.max(e,8)/4;case ur:case fr:return Math.max(i,8)*Math.max(e,8)/2;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Er:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case br:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ur:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _r:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pr:case Fr:case Lr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nr:case Dr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Br:case Or:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fc(i){switch(i){case jt:case Ia:return{byteLength:1,components:1};case Mi:case Ua:case In:return{byteLength:2,components:1};case ar:case or:return{byteLength:2,components:4};case Cn:case rr:case $t:return{byteLength:4,components:1};case _a:case Pa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xl(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nc(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let A;if(l instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)A=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?A=i.HALF_FLOAT:A=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)A=i.SHORT;else if(l instanceof Uint32Array)A=i.UNSIGNED_INT;else if(l instanceof Int32Array)A=i.INT;else if(l instanceof Int8Array)A=i.BYTE;else if(l instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:A,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((A,x)=>A.start-x.start);let f=0;for(let A=1;A<d.length;A++){let x=d[f],v=d[A];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,d[f]=v)}d.length=f+1;for(let A=0,x=d.length;A<x;A++){let v=d[A];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Dc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bc=`#ifdef USE_ALPHAHASH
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
#endif`,Oc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kc=`#ifdef USE_AOMAP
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
#endif`,Wc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hc=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kc=`#ifdef USE_IRIDESCENCE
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
#endif`,Jc=`#ifdef USE_BUMPMAP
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
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$c=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,th=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ah=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,oh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dh="gl_FragColor = linearToOutputTexel( gl_FragColor );",fh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ah=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eh=`#ifdef USE_GRADIENTMAP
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
}`,bh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Th=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wh=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Ch=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ih=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Lh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nh=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Dh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xh=`#if defined( USE_POINTS_UV )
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
#endif`,qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qh=`#ifdef USE_MORPHTARGETS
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
#endif`,jh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$h=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,su=`#ifdef USE_NORMALMAP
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
#endif`,ru=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,au=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,uu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,du=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Au=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,vu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Mu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Su=`#ifdef USE_SKINNING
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
#endif`,Eu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bu=`#ifdef USE_SKINNING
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
#endif`,Tu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ru=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iu=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Uu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Du=`uniform sampler2D t2D;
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
}`,Bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ou=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gu=`#include <common>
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
}`,ku=`#if DEPTH_PACKING == 3200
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
}`,Wu=`#define DISTANCE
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
}`,Hu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zu=`uniform float scale;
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
}`,Yu=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Qu=`#define LAMBERT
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
}`,ju=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$u=`#define MATCAP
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
}`,ed=`#define MATCAP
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
}`,td=`#define NORMAL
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
}`,nd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,id=`#define PHONG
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
}`,sd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rd=`#define STANDARD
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
}`,ad=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,od=`#define TOON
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
}`,ld=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cd=`uniform float size;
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
}`,hd=`uniform vec3 diffuse;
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
}`,ud=`#include <common>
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
}`,dd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fd=`uniform float rotation;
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
}`,Ad=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Dc,alphahash_pars_fragment:Bc,alphamap_fragment:Oc,alphamap_pars_fragment:zc,alphatest_fragment:Vc,alphatest_pars_fragment:Gc,aomap_fragment:kc,aomap_pars_fragment:Wc,batching_pars_vertex:Hc,batching_vertex:Xc,begin_vertex:qc,beginnormal_vertex:Zc,bsdfs:Yc,iridescence_fragment:Kc,bumpmap_pars_fragment:Jc,clipping_planes_fragment:Qc,clipping_planes_pars_fragment:jc,clipping_planes_pars_vertex:$c,clipping_planes_vertex:eh,color_fragment:th,color_pars_fragment:nh,color_pars_vertex:ih,color_vertex:sh,common:rh,cube_uv_reflection_fragment:ah,defaultnormal_vertex:oh,displacementmap_pars_vertex:lh,displacementmap_vertex:ch,emissivemap_fragment:hh,emissivemap_pars_fragment:uh,colorspace_fragment:dh,colorspace_pars_fragment:fh,envmap_fragment:Ah,envmap_common_pars_fragment:ph,envmap_pars_fragment:mh,envmap_pars_vertex:gh,envmap_physical_pars_fragment:Ch,envmap_vertex:xh,fog_vertex:yh,fog_pars_vertex:vh,fog_fragment:Mh,fog_pars_fragment:Sh,gradientmap_pars_fragment:Eh,lightmap_pars_fragment:bh,lights_lambert_fragment:Th,lights_lambert_pars_fragment:Rh,lights_pars_begin:wh,lights_toon_fragment:Ih,lights_toon_pars_fragment:Uh,lights_phong_fragment:_h,lights_phong_pars_fragment:Ph,lights_physical_fragment:Fh,lights_physical_pars_fragment:Lh,lights_fragment_begin:Nh,lights_fragment_maps:Dh,lights_fragment_end:Bh,logdepthbuf_fragment:Oh,logdepthbuf_pars_fragment:zh,logdepthbuf_pars_vertex:Vh,logdepthbuf_vertex:Gh,map_fragment:kh,map_pars_fragment:Wh,map_particle_fragment:Hh,map_particle_pars_fragment:Xh,metalnessmap_fragment:qh,metalnessmap_pars_fragment:Zh,morphinstance_vertex:Yh,morphcolor_vertex:Kh,morphnormal_vertex:Jh,morphtarget_pars_vertex:Qh,morphtarget_vertex:jh,normal_fragment_begin:$h,normal_fragment_maps:eu,normal_pars_fragment:tu,normal_pars_vertex:nu,normal_vertex:iu,normalmap_pars_fragment:su,clearcoat_normal_fragment_begin:ru,clearcoat_normal_fragment_maps:au,clearcoat_pars_fragment:ou,iridescence_pars_fragment:lu,opaque_fragment:cu,packing:hu,premultiplied_alpha_fragment:uu,project_vertex:du,dithering_fragment:fu,dithering_pars_fragment:Au,roughnessmap_fragment:pu,roughnessmap_pars_fragment:mu,shadowmap_pars_fragment:gu,shadowmap_pars_vertex:xu,shadowmap_vertex:yu,shadowmask_pars_fragment:vu,skinbase_vertex:Mu,skinning_pars_vertex:Su,skinning_vertex:Eu,skinnormal_vertex:bu,specularmap_fragment:Tu,specularmap_pars_fragment:Ru,tonemapping_fragment:wu,tonemapping_pars_fragment:Cu,transmission_fragment:Iu,transmission_pars_fragment:Uu,uv_pars_fragment:_u,uv_pars_vertex:Pu,uv_vertex:Fu,worldpos_vertex:Lu,background_vert:Nu,background_frag:Du,backgroundCube_vert:Bu,backgroundCube_frag:Ou,cube_vert:zu,cube_frag:Vu,depth_vert:Gu,depth_frag:ku,distanceRGBA_vert:Wu,distanceRGBA_frag:Hu,equirect_vert:Xu,equirect_frag:qu,linedashed_vert:Zu,linedashed_frag:Yu,meshbasic_vert:Ku,meshbasic_frag:Ju,meshlambert_vert:Qu,meshlambert_frag:ju,meshmatcap_vert:$u,meshmatcap_frag:ed,meshnormal_vert:td,meshnormal_frag:nd,meshphong_vert:id,meshphong_frag:sd,meshphysical_vert:rd,meshphysical_frag:ad,meshtoon_vert:od,meshtoon_frag:ld,points_vert:cd,points_frag:hd,shadow_vert:ud,shadow_frag:dd,sprite_vert:fd,sprite_frag:Ad},le={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},en={basic:{uniforms:mt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:mt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:mt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:mt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:mt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:mt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:mt([le.points,le.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:mt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:mt([le.common,le.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:mt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:mt([le.sprite,le.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:mt([le.common,le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:mt([le.lights,le.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};en.physical={uniforms:mt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var zr={r:0,b:0,g:0},Zn=new Yt,pd=new ht;function md(i,e,t,n,s,r,a){let o=new Xe(0),c=r===!0?0:1,l,h,d=null,f=0,A=null;function x(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function v(T){let E=!1,C=x(T);C===null?u(o,c):C&&C.isColor&&(u(C,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,E){let C=x(E);C&&(C.isCubeTexture||C.mapping===Ki)?(h===void 0&&(h=new Et(new xi(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:qn(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,_,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zn.copy(E.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pd.makeRotationFromEuler(Zn)),h.material.toneMapped=ke.getTransfer(C.colorSpace)!==Je,(d!==C||f!==C.version||A!==i.toneMapping)&&(h.material.needsUpdate=!0,d=C,f=C.version,A=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Et(new kn(2,2),new _t({name:"BackgroundMaterial",uniforms:qn(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ke.getTransfer(C.colorSpace)!==Je,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,d=C,f=C.version,A=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function u(T,E){T.getRGB(zr,Va(i)),n.buffers.color.setClear(zr.r,zr.g,zr.b,E,a)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),c=E,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,u(o,c)},render:v,addToRenderList:p,dispose:R}}function gd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,U,z,G,X){let Z=!1,H=d(G,z,U);r!==H&&(r=H,l(r.object)),Z=A(y,G,z,X),Z&&x(y,G,z,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(y,U,z,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,U,z){let G=z.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let Z=X[U.id];Z===void 0&&(Z={},X[U.id]=Z);let H=Z[G];return H===void 0&&(H=f(c()),Z[G]=H),H}function f(y){let U=[],z=[],G=[];for(let X=0;X<t;X++)U[X]=0,z[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:G,object:y,attributes:{},index:null}}function A(y,U,z,G){let X=r.attributes,Z=U.attributes,H=0,j=z.getAttributes();for(let V in j)if(j[V].location>=0){let de=X[V],xe=Z[V];if(xe===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),de===void 0||de.attribute!==xe||xe&&de.data!==xe.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function x(y,U,z,G){let X={},Z=U.attributes,H=0,j=z.getAttributes();for(let V in j)if(j[V].location>=0){let de=Z[V];de===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));let xe={};xe.attribute=de,de&&de.data&&(xe.data=de.data),X[V]=xe,H++}r.attributes=X,r.attributesNum=H,r.index=G}function v(){let y=r.newAttributes;for(let U=0,z=y.length;U<z;U++)y[U]=0}function p(y){u(y,0)}function u(y,U){let z=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;z[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),X[y]!==U&&(i.vertexAttribDivisor(y,U),X[y]=U)}function R(){let y=r.newAttributes,U=r.enabledAttributes;for(let z=0,G=U.length;z<G;z++)U[z]!==y[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function T(y,U,z,G,X,Z,H){H===!0?i.vertexAttribIPointer(y,U,z,X,Z):i.vertexAttribPointer(y,U,z,G,X,Z)}function E(y,U,z,G){v();let X=G.attributes,Z=z.getAttributes(),H=U.defaultAttributeValues;for(let j in Z){let V=Z[j];if(V.location>=0){let re=X[j];if(re===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(re=y.instanceColor)),re!==void 0){let de=re.normalized,xe=re.itemSize,Be=e.get(re);if(Be===void 0)continue;let qe=Be.buffer,tt=Be.type,Ge=Be.bytesPerElement,q=tt===i.INT||tt===i.UNSIGNED_INT||re.gpuType===rr;if(re.isInterleavedBufferAttribute){let K=re.data,fe=K.stride,Ie=re.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<V.locationSize;ve++)u(V.location+ve,K.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<V.locationSize;ve++)p(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let ve=0;ve<V.locationSize;ve++)T(V.location+ve,xe/V.locationSize,tt,de,fe*Ge,(Ie+xe/V.locationSize*ve)*Ge,q)}else{if(re.isInstancedBufferAttribute){for(let K=0;K<V.locationSize;K++)u(V.location+K,re.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let K=0;K<V.locationSize;K++)p(V.location+K);i.bindBuffer(i.ARRAY_BUFFER,qe);for(let K=0;K<V.locationSize;K++)T(V.location+K,xe/V.locationSize,tt,de,xe*Ge,xe/V.locationSize*K*Ge,q)}}else if(H!==void 0){let de=H[j];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(V.location,de);break;case 3:i.vertexAttrib3fv(V.location,de);break;case 4:i.vertexAttrib4fv(V.location,de);break;default:i.vertexAttrib1fv(V.location,de)}}}}R()}function C(){N();for(let y in n){let U=n[y];for(let z in U){let G=U[z];for(let X in G)h(G[X].object),delete G[X];delete U[z]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let U=n[y.id];for(let z in U){let G=U[z];for(let X in G)h(G[X].object),delete G[X];delete U[z]}delete n[y.id]}function _(y){for(let U in n){let z=n[U];if(z[y.id]===void 0)continue;let G=z[y.id];for(let X in G)h(G[X].object),delete G[X];delete z[y.id]}}function N(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:R}}function xd(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let A=0;for(let x=0;x<d;x++)A+=h[x];t.update(A,n,1)}function c(l,h,d,f){if(d===0)return;let A=e.get("WEBGL_multi_draw");if(A===null)for(let x=0;x<l.length;x++)a(l[x],h[x],f[x]);else{A.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let x=0;for(let v=0;v<d;v++)x+=h[v]*f[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==zt&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let N=_===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jt&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==$t&&!N)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:A,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:R,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:C,maxSamples:w}}function vd(i){let e=this,t=null,n=0,s=!1,r=!1,a=new qt,o=new Le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let A=d.length!==0||f||n!==0||s;return s=f,n=d.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,A){let x=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let R=r?0:n,T=R*4,E=u.clippingState||null;c.value=E,E=h(x,f,T,A);for(let C=0;C!==T;++C)E[C]=t[C];u.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,A,x){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,x!==!0||p===null){let u=A+v*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(p===null||p.length<u)&&(p=new Float32Array(u));for(let T=0,E=A;T!==v;++T,E+=4)a.copy(d[T]).applyMatrix4(R,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Md(i){let e=new WeakMap;function t(a,o){return o===nr?a.mapping=Hn:o===ir&&(a.mapping=Xn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===nr||o===ir)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ns(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ti=4,Sl=[.125,.215,.35,.446,.526,.582],Jn=20,Ha=new Zs,El=new Xe,Xa=null,qa=0,Za=0,Ya=!1,Kn=(1+Math.sqrt(5))/2,bi=1/Kn,bl=[new D(-Kn,bi,0),new D(Kn,bi,0),new D(-bi,0,Kn),new D(bi,0,Kn),new D(0,Kn,-bi),new D(0,Kn,bi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Sd=new D,kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Sd}=r;Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,qa,Za),this._renderer.xr.enabled=Ya,e.scissorTest=!1,Vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hn||e.mapping===Xn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:In,format:zt,colorSpace:hn,depthBuffer:!1},s=Tl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ed(r)),this._blurMaterial=bd(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,Ha)}_sceneToCubeUV(e,t,n,s,r){let c=new Mt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,A=d.toneMapping;d.getClearColor(El),d.toneMapping=An,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new zi({name:"PMREM.Background",side:xt,depthWrite:!1,depthTest:!1}),p=new Et(new xi,v),u=!1,R=e.background;R?R.isColor&&(v.color.copy(R),e.background=null,u=!0):(v.color.copy(El),u=!0);for(let T=0;T<6;T++){let E=T%3;E===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):E===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let C=this._cubeSize;Vr(s,E*C,T>2?C:0,C,C),d.setRenderTarget(s),u&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=A,d.autoClear=f,e.background=R}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hn||e.mapping===Xn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Vr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ha)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bl[(s-r-1)%bl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Et(this._lodPlanes[s],l),f=l.uniforms,A=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*A):2*Math.PI/(2*Jn-1),v=r/x,p=isFinite(r)?1+Math.floor(h*v):Jn;p>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Jn}`);let u=[],R=0;for(let _=0;_<Jn;++_){let N=_/v,M=Math.exp(-N*N/2);u.push(M),_===0?R+=M:_<p&&(R+=2*M)}for(let _=0;_<u.length;_++)u[_]=u[_]/R;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=x,f.mipInt.value=T-n;let E=this._sizeLods[s],C=3*E*(s>T-Ti?s-T+Ti:0),w=4*(this._cubeSize-E);Vr(t,C,w,3*E,2*E),c.setRenderTarget(t),c.render(d,Ha)}};function Ed(i){let e=[],t=[],n=[],s=i,r=i-Ti+1+Sl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ti?c=Sl[a-i+Ti-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],A=6,x=6,v=3,p=2,u=1,R=new Float32Array(v*x*A),T=new Float32Array(p*x*A),E=new Float32Array(u*x*A);for(let w=0;w<A;w++){let _=w%3*2/3-1,N=w>2?0:-1,M=[_,N,0,_+2/3,N,0,_+2/3,N+1,0,_,N,0,_+2/3,N+1,0,_,N+1,0];R.set(M,v*x*w),T.set(f,p*x*w);let y=[w,w,w,w,w,w];E.set(y,u*x*w)}let C=new Tn;C.setAttribute("position",new It(R,v)),C.setAttribute("uv",new It(T,p)),C.setAttribute("faceIndex",new It(E,u)),e.push(C),s>Ti&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tl(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=Ki,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bd(i,e,t){let n=new Float32Array(Jn),s=new D(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Rl(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function wl(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function so(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Td(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===nr||c===ir,h=c===Hn||c===Xn;if(l||h){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new kr(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let A=o.image;return l&&A&&A.height>0||h&&A&&s(A)?(t===null&&(t=new kr(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Rd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wd(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",a),delete s[f.id];let A=r.get(f);A&&(e.remove(A),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let A in f)e.update(f[A],i.ARRAY_BUFFER)}function l(d){let f=[],A=d.index,x=d.attributes.position,v=0;if(A!==null){let R=A.array;v=A.version;for(let T=0,E=R.length;T<E;T+=3){let C=R[T+0],w=R[T+1],_=R[T+2];f.push(C,w,w,_,_,C)}}else if(x!==void 0){let R=x.array;v=x.version;for(let T=0,E=R.length/3-1;T<E;T+=3){let C=T+0,w=T+1,_=T+2;f.push(C,w,w,_,_,C)}}else return;let p=new(za(f)?Gi:Vi)(f,1);p.version=v;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let A=d.index;A!==null&&f.version<A.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Cd(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,A){i.drawElements(n,A,r,f*a),t.update(A,n,1)}function l(f,A,x){x!==0&&(i.drawElementsInstanced(n,A,r,f*a,x),t.update(A,n,x))}function h(f,A,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,f,0,x);let p=0;for(let u=0;u<x;u++)p+=A[u];t.update(p,n,1)}function d(f,A,x,v){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)l(f[u]/a,A[u],v[u]);else{p.multiDrawElementsInstancedWEBGL(n,A,0,r,f,0,v,0,x);let u=0;for(let R=0;R<x;R++)u+=A[R]*v[R];t.update(u,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Id(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ud(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let M=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let A=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],T=0;A===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let E=o.attributes.position.count*T,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let w=new Float32Array(E*C*4*d),_=new Bi(w,E,C,d);_.type=$t,_.needsUpdate=!0;let N=T*4;for(let y=0;y<d;y++){let U=p[y],z=u[y],G=R[y],X=E*C*4*y;for(let Z=0;Z<U.count;Z++){let H=Z*N;A===!0&&(s.fromBufferAttribute(U,Z),w[X+H+0]=s.x,w[X+H+1]=s.y,w[X+H+2]=s.z,w[X+H+3]=0),x===!0&&(s.fromBufferAttribute(z,Z),w[X+H+4]=s.x,w[X+H+5]=s.y,w[X+H+6]=s.z,w[X+H+7]=0),v===!0&&(s.fromBufferAttribute(G,Z),w[X+H+8]=s.x,w[X+H+9]=s.y,w[X+H+10]=s.z,w[X+H+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new We(E,C)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let A=0;for(let v=0;v<l.length;v++)A+=l[v];let x=o.morphTargetsRelative?1:1-A;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _d(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ql=new St,Cl=new Xi(1,1),Zl=new Bi,Yl=new Ps,Kl=new ki,Il=[],Ul=[],_l=new Float32Array(16),Pl=new Float32Array(9),Fl=new Float32Array(4);function wi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Il[s];if(r===void 0&&(r=new Float32Array(s),Il[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hr(i,e){let t=Ul[e];t===void 0&&(t=new Int32Array(e),Ul[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2fv(this.addr,e),dt(t,e)}}function Ld(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;i.uniform3fv(this.addr,e),dt(t,e)}}function Nd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4fv(this.addr,e),dt(t,e)}}function Dd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Fl.set(n),i.uniformMatrix2fv(this.addr,!1,Fl),dt(t,n)}}function Bd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;Pl.set(n),i.uniformMatrix3fv(this.addr,!1,Pl),dt(t,n)}}function Od(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,n))return;_l.set(n),i.uniformMatrix4fv(this.addr,!1,_l),dt(t,n)}}function zd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2iv(this.addr,e),dt(t,e)}}function Gd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3iv(this.addr,e),dt(t,e)}}function kd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4iv(this.addr,e),dt(t,e)}}function Wd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;i.uniform2uiv(this.addr,e),dt(t,e)}}function Xd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;i.uniform3uiv(this.addr,e),dt(t,e)}}function qd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;i.uniform4uiv(this.addr,e),dt(t,e)}}function Zd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cl.compareFunction=Ba,r=Cl):r=ql,t.setTexture2D(e||r,s)}function Yd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yl,s)}function Kd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kl,s)}function Jd(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zl,s)}function Qd(i){switch(i){case 5126:return Pd;case 35664:return Fd;case 35665:return Ld;case 35666:return Nd;case 35674:return Dd;case 35675:return Bd;case 35676:return Od;case 5124:case 35670:return zd;case 35667:case 35671:return Vd;case 35668:case 35672:return Gd;case 35669:case 35673:return kd;case 5125:return Wd;case 36294:return Hd;case 36295:return Xd;case 36296:return qd;case 35678:case 36198:case 36298:case 36306:case 35682:return Zd;case 35679:case 36299:case 36307:return Yd;case 35680:case 36300:case 36308:case 36293:return Kd;case 36289:case 36303:case 36311:case 36292:return Jd}}function jd(i,e){i.uniform1fv(this.addr,e)}function $d(i,e){let t=wi(e,this.size,2);i.uniform2fv(this.addr,t)}function ef(i,e){let t=wi(e,this.size,3);i.uniform3fv(this.addr,t)}function tf(i,e){let t=wi(e,this.size,4);i.uniform4fv(this.addr,t)}function nf(i,e){let t=wi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sf(i,e){let t=wi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rf(i,e){let t=wi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function af(i,e){i.uniform1iv(this.addr,e)}function of(i,e){i.uniform2iv(this.addr,e)}function lf(i,e){i.uniform3iv(this.addr,e)}function cf(i,e){i.uniform4iv(this.addr,e)}function hf(i,e){i.uniform1uiv(this.addr,e)}function uf(i,e){i.uniform2uiv(this.addr,e)}function df(i,e){i.uniform3uiv(this.addr,e)}function ff(i,e){i.uniform4uiv(this.addr,e)}function Af(i,e,t){let n=this.cache,s=e.length,r=Hr(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ql,r[a])}function pf(i,e,t){let n=this.cache,s=e.length,r=Hr(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yl,r[a])}function mf(i,e,t){let n=this.cache,s=e.length,r=Hr(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Kl,r[a])}function gf(i,e,t){let n=this.cache,s=e.length,r=Hr(t,s);ut(n,r)||(i.uniform1iv(this.addr,r),dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zl,r[a])}function xf(i){switch(i){case 5126:return jd;case 35664:return $d;case 35665:return ef;case 35666:return tf;case 35674:return nf;case 35675:return sf;case 35676:return rf;case 5124:case 35670:return af;case 35667:case 35671:return of;case 35668:case 35672:return lf;case 35669:case 35673:return cf;case 5125:return hf;case 36294:return uf;case 36295:return df;case 36296:return ff;case 35678:case 36198:case 36298:case 36306:case 35682:return Af;case 35679:case 36299:case 36307:return pf;case 35680:case 36300:case 36308:case 36293:return mf;case 36289:case 36303:case 36311:case 36292:return gf}}var Ja=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qd(t.type)}},Qa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xf(t.type)}},ja=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ka=/(\w+)(\])?(\[|\.)?/g;function Ll(i,e){i.seq.push(e),i.map[e.id]=e}function yf(i,e,t){let n=i.name,s=n.length;for(Ka.lastIndex=0;;){let r=Ka.exec(n),a=Ka.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ll(t,l===void 0?new Ja(o,i,e):new Qa(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ja(o),Ll(t,d)),t=d}}}var Ri=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);yf(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vf=37297,Mf=0;function Sf(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Dl=new Le;function Ef(i){ke._getMatrix(Dl,ke.workingColorSpace,i);let e=`mat3( ${Dl.elements.map(t=>t.toFixed(4))} )`;switch(ke.getTransfer(i)){case Ni:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sf(i.getShaderSource(e),o)}else return r}function bf(i,e){let t=Ef(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tf(i,e){let t;switch(e){case jo:t="Linear";break;case $o:t="Reinhard";break;case el:t="Cineon";break;case tl:t="ACESFilmic";break;case il:t="AgX";break;case sl:t="Neutral";break;case nl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gr=new D;function Rf(){ke.getLuminanceCoefficients(Gr);let i=Gr.x.toFixed(4),e=Gr.y.toFixed(4),t=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ns).join(`
`)}function Cf(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function If(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ns(i){return i!==""}function Ol(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uf=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(i){return i.replace(Uf,Pf)}var _f=new Map;function Pf(i,e){let t=De[e];if(t===void 0){let n=_f.get(e);if(n!==void 0)t=De[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $a(t)}var Ff=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(i){return i.replace(Ff,Lf)}function Lf(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gl(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nf(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ea?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_o?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kt&&(e="SHADOWMAP_TYPE_VSM"),e}function Df(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hn:case Xn:e="ENVMAP_TYPE_CUBE";break;case Ki:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bf(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xn&&(e="ENVMAP_MODE_REFRACTION"),e}function Of(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wa:e="ENVMAP_BLENDING_MULTIPLY";break;case Jo:e="ENVMAP_BLENDING_MIX";break;case Qo:e="ENVMAP_BLENDING_ADD";break}return e}function zf(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vf(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Nf(t),l=Df(t),h=Bf(t),d=Of(t),f=zf(t),A=wf(t),x=Cf(r),v=s.createProgram(),p,u,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ns).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ns).join(`
`),u.length>0&&(u+=`
`)):(p=[Gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ns).join(`
`),u=[Gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?De.tonemapping_pars_fragment:"",t.toneMapping!==An?Tf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,bf("linearToOutputTexel",t.outputColorSpace),Rf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ns).join(`
`)),a=$a(a),a=Ol(a,t),a=zl(a,t),o=$a(o),o=Ol(o,t),o=zl(o,t),a=Vl(a),o=Vl(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,p=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===Oa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let T=R+p+a,E=R+u+o,C=Nl(s,s.VERTEX_SHADER,T),w=Nl(s,s.FRAGMENT_SHADER,E);s.attachShader(v,C),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(U){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(C)||"",X=s.getShaderInfoLog(w)||"",Z=z.trim(),H=G.trim(),j=X.trim(),V=!0,re=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,w);else{let de=Bl(s,C,"vertex"),xe=Bl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+de+`
`+xe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(H===""||j==="")&&(re=!1);re&&(U.diagnostics={runnable:V,programLog:Z,vertexShader:{log:H,prefix:p},fragmentShader:{log:j,prefix:u}})}s.deleteShader(C),s.deleteShader(w),N=new Ri(s,v),M=If(s,v)}let N;this.getUniforms=function(){return N===void 0&&_(this),N};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,vf)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}var Gf=0,eo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new to(e),t.set(e,n)),n}},to=class{constructor(e){this.id=Gf++,this.code=e,this.usedTimes=0}};function kf(i,e,t,n,s,r,a){let o=new Oi,c=new eo,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,A=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,y,U,z,G){let X=z.fog,Z=G.geometry,H=M.isMeshStandardMaterial?z.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),V=j&&j.mapping===Ki?j.image.height:null,re=x[M.type];M.precision!==null&&(A=s.getMaxPrecision(M.precision),A!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",A,"instead."));let de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xe=de!==void 0?de.length:0,Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let qe,tt,Ge,q;if(re){let Ke=en[re];qe=Ke.vertexShader,tt=Ke.fragmentShader}else qe=M.vertexShader,tt=M.fragmentShader,c.update(M),Ge=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);let K=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ie=G.isInstancedMesh===!0,ve=G.isBatchedMesh===!0,Oe=!!M.map,lt=!!M.matcap,b=!!j,Qe=!!M.aoMap,Pe=!!M.lightMap,J=!!M.bumpMap,ie=!!M.normalMap,Te=!!M.displacementMap,oe=!!M.emissiveMap,Me=!!M.metalnessMap,Ze=!!M.roughnessMap,Ye=M.anisotropy>0,S=M.clearcoat>0,m=M.dispersion>0,L=M.iridescence>0,W=M.sheen>0,Q=M.transmission>0,k=Ye&&!!M.anisotropyMap,be=S&&!!M.clearcoatMap,se=S&&!!M.clearcoatNormalMap,ye=S&&!!M.clearcoatRoughnessMap,Se=L&&!!M.iridescenceMap,te=L&&!!M.iridescenceThicknessMap,ue=W&&!!M.sheenColorMap,Ue=W&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,ce=!!M.specularColorMap,Ne=!!M.specularIntensityMap,I=Q&&!!M.transmissionMap,ne=Q&&!!M.thicknessMap,ae=!!M.gradientMap,pe=!!M.alphaMap,$=M.alphaTest>0,Y=!!M.alphaHash,ge=!!M.extensions,Fe=An;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let et={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:qe,fragmentShader:tt,defines:M.defines,customVertexShaderID:Ge,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:A,batching:ve,batchingColor:ve&&G._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&G.instanceColor!==null,instancingMorph:Ie&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:hn,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:lt,envMap:b,envMapMode:b&&j.mapping,envMapCubeUVHeight:V,aoMap:Qe,lightMap:Pe,bumpMap:J,normalMap:ie,displacementMap:f&&Te,emissiveMap:oe,normalMapObjectSpace:ie&&M.normalMapType===cl,normalMapTangentSpace:ie&&M.normalMapType===ll,metalnessMap:Me,roughnessMap:Ze,anisotropy:Ye,anisotropyMap:k,clearcoat:S,clearcoatMap:be,clearcoatNormalMap:se,clearcoatRoughnessMap:ye,dispersion:m,iridescence:L,iridescenceMap:Se,iridescenceThicknessMap:te,sheen:W,sheenColorMap:ue,sheenRoughnessMap:Ue,specularMap:Ee,specularColorMap:ce,specularIntensityMap:Ne,transmission:Q,transmissionMap:I,thicknessMap:ne,gradientMap:ae,opaque:M.transparent===!1&&M.blending===On&&M.alphaToCoverage===!1,alphaMap:pe,alphaTest:$,alphaHash:Y,combine:M.combine,mapUv:Oe&&v(M.map.channel),aoMapUv:Qe&&v(M.aoMap.channel),lightMapUv:Pe&&v(M.lightMap.channel),bumpMapUv:J&&v(M.bumpMap.channel),normalMapUv:ie&&v(M.normalMap.channel),displacementMapUv:Te&&v(M.displacementMap.channel),emissiveMapUv:oe&&v(M.emissiveMap.channel),metalnessMapUv:Me&&v(M.metalnessMap.channel),roughnessMapUv:Ze&&v(M.roughnessMap.channel),anisotropyMapUv:k&&v(M.anisotropyMap.channel),clearcoatMapUv:be&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(M.sheenRoughnessMap.channel),specularMapUv:Ee&&v(M.specularMap.channel),specularColorMapUv:ce&&v(M.specularColorMap.channel),specularIntensityMapUv:Ne&&v(M.specularIntensityMap.channel),transmissionMapUv:I&&v(M.transmissionMap.channel),thicknessMapUv:ne&&v(M.thicknessMap.channel),alphaMapUv:pe&&v(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ie||Ye),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Oe||pe),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&ke.getTransfer(M.map.colorSpace)===Je,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&ke.getTransfer(M.emissiveMap.colorSpace)===Je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===xt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&M.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function u(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)y.push(U),y.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(R(y,M),T(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function R(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function T(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function E(M){let y=x[M.type],U;if(y){let z=en[y];U=vl.clone(z.uniforms)}else U=M.uniforms;return U}function C(M,y){let U;for(let z=0,G=h.length;z<G;z++){let X=h[z];if(X.cacheKey===y){U=X,++U.usedTimes;break}}return U===void 0&&(U=new Vf(i,y,M,r),h.push(U)),U}function w(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function _(M){c.remove(M)}function N(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:E,acquireProgram:C,releaseProgram:w,releaseShaderCache:_,programs:h,dispose:N}}function Wf(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wl(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,A,x,v,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:A,groupOrder:x,renderOrder:d.renderOrder,z:v,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=A,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=v,u.group=p),e++,u}function o(d,f,A,x,v,p){let u=a(d,f,A,x,v,p);A.transmission>0?n.push(u):A.transparent===!0?s.push(u):t.push(u)}function c(d,f,A,x,v,p){let u=a(d,f,A,x,v,p);A.transmission>0?n.unshift(u):A.transparent===!0?s.unshift(u):t.unshift(u)}function l(d,f){t.length>1&&t.sort(d||Hf),n.length>1&&n.sort(f||kl),s.length>1&&s.sort(f||kl)}function h(){for(let d=e,f=i.length;d<f;d++){let A=i[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Xf(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wl,i.set(n,[a])):s>=r.length?(a=new Wl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Xe};break;case"SpotLight":t={position:new D,direction:new D,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Zf(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yf=0;function Kf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jf(i){let e=new qf,t=Zf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new ht,a=new ht;function o(l){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let A=0,x=0,v=0,p=0,u=0,R=0,T=0,E=0,C=0,w=0,_=0;l.sort(Kf);for(let M=0,y=l.length;M<y;M++){let U=l[M],z=U.color,G=U.intensity,X=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=z.r*G,d+=z.g*G,f+=z.b*G;else if(U.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(U.sh.coefficients[H],G);_++}else if(U.isDirectionalLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,V=t.get(U);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[A]=V,n.directionalShadowMap[A]=Z,n.directionalShadowMatrix[A]=U.shadow.matrix,R++}n.directional[A]=H,A++}else if(U.isSpotLight){let H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(z).multiplyScalar(G),H.distance=X,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[v]=H;let j=U.shadow;if(U.map&&(n.spotLightMap[C]=U.map,C++,j.updateMatrices(U),U.castShadow&&w++),n.spotLightMatrix[v]=j.matrix,U.castShadow){let V=t.get(U);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=Z,E++}v++}else if(U.isRectAreaLight){let H=e.get(U);H.color.copy(z).multiplyScalar(G),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=H,p++}else if(U.isPointLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let j=U.shadow,V=t.get(U);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=U.shadow.matrix,T++}n.point[x]=H,x++}else if(U.isHemisphereLight){let H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(G),H.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[u]=H,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==A||N.pointLength!==x||N.spotLength!==v||N.rectAreaLength!==p||N.hemiLength!==u||N.numDirectionalShadows!==R||N.numPointShadows!==T||N.numSpotShadows!==E||N.numSpotMaps!==C||N.numLightProbes!==_)&&(n.directional.length=A,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=_,N.directionalLength=A,N.pointLength=x,N.spotLength=v,N.rectAreaLength=p,N.hemiLength=u,N.numDirectionalShadows=R,N.numPointShadows=T,N.numSpotShadows=E,N.numSpotMaps=C,N.numLightProbes=_,n.version=Yf++)}function c(l,h){let d=0,f=0,A=0,x=0,v=0,p=h.matrixWorldInverse;for(let u=0,R=l.length;u<R;u++){let T=l[u];if(T.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(T.isSpotLight){let E=n.spot[A];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),A++}else if(T.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let E=n.hemi[v];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function Hl(i){let e=new Jf(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Qf(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hl(i),e.set(s,[o])):r>=a.length?(o=new Hl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$f=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eA(i,e,t){let n=new Hi,s=new We,r=new We,a=new ot,o=new Ds({depthPacking:ol}),c=new Bs,l={},h=t.maxTextureSize,d={[cn]:xt,[xt]:cn,[Jt]:Jt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:jf,fragmentShader:$f}),A=f.clone();A.defines.HORIZONTAL_PASS=1;let x=new Tn;x.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let u=this.type;this.render=function(w,_,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(fn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=u!==Kt&&this.type===Kt,X=u===Kt&&this.type!==Kt;for(let Z=0,H=w.length;Z<H;Z++){let j=w[Z],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let re=V.getFrameExtents();if(s.multiply(re),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,V.mapSize.y=r.y)),V.map===null||G===!0||X===!0){let xe=this.type!==Kt?{minFilter:Dt,magFilter:Dt}:{};V.map!==null&&V.map.dispose(),V.map=new Bt(s.x,s.y,xe),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let de=V.getViewportCount();for(let xe=0;xe<de;xe++){let Be=V.getViewport(xe);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),z.viewport(a),V.updateMatrices(j,xe),n=V.getFrustum(),E(_,N,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Kt&&R(V,N),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,y,U)};function R(w,_){let N=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,A.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,A.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Bt(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,N,f,v,null),A.uniforms.shadow_pass.value=w.mapPass.texture,A.uniforms.resolution.value=w.mapSize,A.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,N,A,v,null)}function T(w,_,N,M){let y=null,U=N.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)y=U;else if(y=N.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=y.uuid,G=_.uuid,X=l[z];X===void 0&&(X={},l[z]=X);let Z=X[G];Z===void 0&&(Z=y.clone(),X[G]=Z,_.addEventListener("dispose",C)),y=Z}if(y.visible=_.visible,y.wireframe=_.wireframe,M===Kt?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:d[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=N}return y}function E(w,_,N,M,y){if(w.visible===!1)return;if(w.layers.test(_.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Kt)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,w.matrixWorld);let G=e.update(w),X=w.material;if(Array.isArray(X)){let Z=G.groups;for(let H=0,j=Z.length;H<j;H++){let V=Z[H],re=X[V.materialIndex];if(re&&re.visible){let de=T(w,re,M,y);w.onBeforeShadow(i,w,_,N,G,de,V),i.renderBufferDirect(N,null,G,de,w,V),w.onAfterShadow(i,w,_,N,G,de,V)}}}else if(X.visible){let Z=T(w,X,M,y);w.onBeforeShadow(i,w,_,N,G,Z,null),i.renderBufferDirect(N,null,G,Z,w,null),w.onAfterShadow(i,w,_,N,G,Z,null)}}let z=w.children;for(let G=0,X=z.length;G<X;G++)E(z[G],_,N,M,y)}function C(w){w.target.removeEventListener("dispose",C);for(let N in l){let M=l[N],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var tA={[Ks]:Js,[Qs]:er,[js]:tr,[zn]:$s,[Js]:Ks,[er]:Qs,[tr]:js,[$s]:zn};function nA(i,e){function t(){let I=!1,ne=new ot,ae=null,pe=new ot(0,0,0,0);return{setMask:function($){ae!==$&&!I&&(i.colorMask($,$,$,$),ae=$)},setLocked:function($){I=$},setClear:function($,Y,ge,Fe,et){et===!0&&($*=Fe,Y*=Fe,ge*=Fe),ne.set($,Y,ge,Fe),pe.equals(ne)===!1&&(i.clearColor($,Y,ge,Fe),pe.copy(ne))},reset:function(){I=!1,ae=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,ne=!1,ae=null,pe=null,$=null;return{setReversed:function(Y){if(ne!==Y){let ge=e.get("EXT_clip_control");Y?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=Y;let Fe=$;$=null,this.setClear(Fe)}},getReversed:function(){return ne},setTest:function(Y){Y?K(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Y){ae!==Y&&!I&&(i.depthMask(Y),ae=Y)},setFunc:function(Y){if(ne&&(Y=tA[Y]),pe!==Y){switch(Y){case Ks:i.depthFunc(i.NEVER);break;case Js:i.depthFunc(i.ALWAYS);break;case Qs:i.depthFunc(i.LESS);break;case zn:i.depthFunc(i.LEQUAL);break;case js:i.depthFunc(i.EQUAL);break;case $s:i.depthFunc(i.GEQUAL);break;case er:i.depthFunc(i.GREATER);break;case tr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Y}},setLocked:function(Y){I=Y},setClear:function(Y){$!==Y&&(ne&&(Y=1-Y),i.clearDepth(Y),$=Y)},reset:function(){I=!1,ae=null,pe=null,$=null,ne=!1}}}function s(){let I=!1,ne=null,ae=null,pe=null,$=null,Y=null,ge=null,Fe=null,et=null;return{setTest:function(Ke){I||(Ke?K(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Ke){ne!==Ke&&!I&&(i.stencilMask(Ke),ne=Ke)},setFunc:function(Ke,tn,Xt){(ae!==Ke||pe!==tn||$!==Xt)&&(i.stencilFunc(Ke,tn,Xt),ae=Ke,pe=tn,$=Xt)},setOp:function(Ke,tn,Xt){(Y!==Ke||ge!==tn||Fe!==Xt)&&(i.stencilOp(Ke,tn,Xt),Y=Ke,ge=tn,Fe=Xt)},setLocked:function(Ke){I=Ke},setClear:function(Ke){et!==Ke&&(i.clearStencil(Ke),et=Ke)},reset:function(){I=!1,ne=null,ae=null,pe=null,$=null,Y=null,ge=null,Fe=null,et=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,A=[],x=null,v=!1,p=null,u=null,R=null,T=null,E=null,C=null,w=null,_=new Xe(0,0,0),N=0,M=!1,y=null,U=null,z=null,G=null,X=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let re=null,de={},xe=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),qe=new ot().fromArray(xe),tt=new ot().fromArray(Be);function Ge(I,ne,ae,pe){let $=new Uint8Array(4),Y=i.createTexture();i.bindTexture(I,Y),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<ae;ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(ne+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return Y}let q={};q[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(zn),J(!1),ie(Sa),K(i.CULL_FACE),Qe(fn);function K(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function fe(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ie(I,ne){return d[I]!==ne?(i.bindFramebuffer(I,ne),d[I]=ne,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ve(I,ne){let ae=A,pe=!1;if(I){ae=f.get(ne),ae===void 0&&(ae=[],f.set(ne,ae));let $=I.textures;if(ae.length!==$.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,ge=$.length;Y<ge;Y++)ae[Y]=i.COLOR_ATTACHMENT0+Y;ae.length=$.length,pe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ae)}function Oe(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let lt={[En]:i.FUNC_ADD,[Fo]:i.FUNC_SUBTRACT,[Lo]:i.FUNC_REVERSE_SUBTRACT};lt[No]=i.MIN,lt[Do]=i.MAX;let b={[Bo]:i.ZERO,[Oo]:i.ONE,[zo]:i.SRC_COLOR,[Ts]:i.SRC_ALPHA,[Xo]:i.SRC_ALPHA_SATURATE,[Wo]:i.DST_COLOR,[Go]:i.DST_ALPHA,[Vo]:i.ONE_MINUS_SRC_COLOR,[Rs]:i.ONE_MINUS_SRC_ALPHA,[Ho]:i.ONE_MINUS_DST_COLOR,[ko]:i.ONE_MINUS_DST_ALPHA,[qo]:i.CONSTANT_COLOR,[Zo]:i.ONE_MINUS_CONSTANT_COLOR,[Yo]:i.CONSTANT_ALPHA,[Ko]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(I,ne,ae,pe,$,Y,ge,Fe,et,Ke){if(I===fn){v===!0&&(fe(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),I!==Po){if(I!==p||Ke!==M){if((u!==En||E!==En)&&(i.blendEquation(i.FUNC_ADD),u=En,E=En),Ke)switch(I){case On:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.ONE,i.ONE);break;case Ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ra:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ta:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ra:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}R=null,T=null,C=null,w=null,_.set(0,0,0),N=0,p=I,M=Ke}return}$=$||ne,Y=Y||ae,ge=ge||pe,(ne!==u||$!==E)&&(i.blendEquationSeparate(lt[ne],lt[$]),u=ne,E=$),(ae!==R||pe!==T||Y!==C||ge!==w)&&(i.blendFuncSeparate(b[ae],b[pe],b[Y],b[ge]),R=ae,T=pe,C=Y,w=ge),(Fe.equals(_)===!1||et!==N)&&(i.blendColor(Fe.r,Fe.g,Fe.b,et),_.copy(Fe),N=et),p=I,M=!1}function Pe(I,ne){I.side===Jt?fe(i.CULL_FACE):K(i.CULL_FACE);let ae=I.side===xt;ne&&(ae=!ae),J(ae),I.blending===On&&I.transparent===!1?Qe(fn):Qe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function ie(I){I!==Io?(K(i.CULL_FACE),I!==U&&(I===Sa?i.cullFace(i.BACK):I===Uo?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),U=I}function Te(I){I!==z&&(H&&i.lineWidth(I),z=I)}function oe(I,ne,ae){I?(K(i.POLYGON_OFFSET_FILL),(G!==ne||X!==ae)&&(i.polygonOffset(ne,ae),G=ne,X=ae)):fe(i.POLYGON_OFFSET_FILL)}function Me(I){I?K(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ze(I){I===void 0&&(I=i.TEXTURE0+Z-1),re!==I&&(i.activeTexture(I),re=I)}function Ye(I,ne,ae){ae===void 0&&(re===null?ae=i.TEXTURE0+Z-1:ae=re);let pe=de[ae];pe===void 0&&(pe={type:void 0,texture:void 0},de[ae]=pe),(pe.type!==I||pe.texture!==ne)&&(re!==ae&&(i.activeTexture(ae),re=ae),i.bindTexture(I,ne||q[I]),pe.type=I,pe.texture=ne)}function S(){let I=de[re];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(I){qe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),qe.copy(I))}function Ue(I){tt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),tt.copy(I))}function Ee(I,ne){let ae=l.get(ne);ae===void 0&&(ae=new WeakMap,l.set(ne,ae));let pe=ae.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(ne,I.name),ae.set(I,pe))}function ce(I,ne){let pe=l.get(ne).get(I);c.get(ne)!==pe&&(i.uniformBlockBinding(ne,pe,I.__bindingPointIndex),c.set(ne,pe))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,de={},d={},f=new WeakMap,A=[],x=null,v=!1,p=null,u=null,R=null,T=null,E=null,C=null,w=null,_=new Xe(0,0,0),N=0,M=!1,y=null,U=null,z=null,G=null,X=null,qe.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:fe,bindFramebuffer:Ie,drawBuffers:ve,useProgram:Oe,setBlending:Qe,setMaterial:Pe,setFlipSided:J,setCullFace:ie,setLineWidth:Te,setPolygonOffset:oe,setScissorTest:Me,activeTexture:Ze,bindTexture:Ye,unbindTexture:S,compressedTexImage2D:m,compressedTexImage3D:L,texImage2D:Se,texImage3D:te,updateUBOMapping:Ee,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:ye,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:k,compressedTexSubImage3D:be,scissor:ue,viewport:Ue,reset:Ne}}function iA(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,d,f=new WeakMap,A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,m){return A?new OffscreenCanvas(S,m):Ai("canvas")}function v(S,m,L){let W=1,Q=Ye(S);if((Q.width>L||Q.height>L)&&(W=L/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let k=Math.floor(W*Q.width),be=Math.floor(W*Q.height);d===void 0&&(d=x(k,be));let se=m?x(k,be):d;return se.width=k,se.height=be,se.getContext("2d").drawImage(S,0,0,k,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+k+"x"+be+")."),se}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function p(S){return S.generateMipmaps}function u(S){i.generateMipmap(S)}function R(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,m,L,W,Q=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let k=m;if(m===i.RED&&(L===i.FLOAT&&(k=i.R32F),L===i.HALF_FLOAT&&(k=i.R16F),L===i.UNSIGNED_BYTE&&(k=i.R8)),m===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(k=i.R8UI),L===i.UNSIGNED_SHORT&&(k=i.R16UI),L===i.UNSIGNED_INT&&(k=i.R32UI),L===i.BYTE&&(k=i.R8I),L===i.SHORT&&(k=i.R16I),L===i.INT&&(k=i.R32I)),m===i.RG&&(L===i.FLOAT&&(k=i.RG32F),L===i.HALF_FLOAT&&(k=i.RG16F),L===i.UNSIGNED_BYTE&&(k=i.RG8)),m===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(k=i.RG8UI),L===i.UNSIGNED_SHORT&&(k=i.RG16UI),L===i.UNSIGNED_INT&&(k=i.RG32UI),L===i.BYTE&&(k=i.RG8I),L===i.SHORT&&(k=i.RG16I),L===i.INT&&(k=i.RG32I)),m===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(k=i.RGB8UI),L===i.UNSIGNED_SHORT&&(k=i.RGB16UI),L===i.UNSIGNED_INT&&(k=i.RGB32UI),L===i.BYTE&&(k=i.RGB8I),L===i.SHORT&&(k=i.RGB16I),L===i.INT&&(k=i.RGB32I)),m===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),L===i.UNSIGNED_INT&&(k=i.RGBA32UI),L===i.BYTE&&(k=i.RGBA8I),L===i.SHORT&&(k=i.RGBA16I),L===i.INT&&(k=i.RGBA32I)),m===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),m===i.RGBA){let be=Q?Ni:ke.getTransfer(W);L===i.FLOAT&&(k=i.RGBA32F),L===i.HALF_FLOAT&&(k=i.RGBA16F),L===i.UNSIGNED_BYTE&&(k=be===Je?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function E(S,m){let L;return S?m===null||m===Cn||m===Si?L=i.DEPTH24_STENCIL8:m===$t?L=i.DEPTH32F_STENCIL8:m===Mi&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Cn||m===Si?L=i.DEPTH_COMPONENT24:m===$t?L=i.DEPTH_COMPONENT32F:m===Mi&&(L=i.DEPTH_COMPONENT16),L}function C(S,m){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Dt&&S.minFilter!==Ut?Math.log2(Math.max(m.width,m.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?m.mipmaps.length:1}function w(S){let m=S.target;m.removeEventListener("dispose",w),N(m),m.isVideoTexture&&h.delete(m)}function _(S){let m=S.target;m.removeEventListener("dispose",_),y(m)}function N(S){let m=n.get(S);if(m.__webglInit===void 0)return;let L=S.source,W=f.get(L);if(W){let Q=W[m.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(S),Object.keys(W).length===0&&f.delete(L)}n.remove(S)}function M(S){let m=n.get(S);i.deleteTexture(m.__webglTexture);let L=S.source,W=f.get(L);delete W[m.__cacheKey],a.memory.textures--}function y(S){let m=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(m.__webglFramebuffer[W]))for(let Q=0;Q<m.__webglFramebuffer[W].length;Q++)i.deleteFramebuffer(m.__webglFramebuffer[W][Q]);else i.deleteFramebuffer(m.__webglFramebuffer[W]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[W])}else{if(Array.isArray(m.__webglFramebuffer))for(let W=0;W<m.__webglFramebuffer.length;W++)i.deleteFramebuffer(m.__webglFramebuffer[W]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let W=0;W<m.__webglColorRenderbuffer.length;W++)m.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[W]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let L=S.textures;for(let W=0,Q=L.length;W<Q;W++){let k=n.get(L[W]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(L[W])}n.remove(S)}let U=0;function z(){U=0}function G(){let S=U;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),U+=1,S}function X(S){let m=[];return m.push(S.wrapS),m.push(S.wrapT),m.push(S.wrapR||0),m.push(S.magFilter),m.push(S.minFilter),m.push(S.anisotropy),m.push(S.internalFormat),m.push(S.format),m.push(S.type),m.push(S.generateMipmaps),m.push(S.premultiplyAlpha),m.push(S.flipY),m.push(S.unpackAlignment),m.push(S.colorSpace),m.join()}function Z(S,m){let L=n.get(S);if(S.isVideoTexture&&Me(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&L.__version!==S.version){let W=S.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(L,S,m);return}}else S.isExternalTexture&&(L.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+m)}function H(S,m){let L=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){q(L,S,m);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+m)}function j(S,m){let L=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){q(L,S,m);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+m)}function V(S,m){let L=n.get(S);if(S.version>0&&L.__version!==S.version){K(L,S,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+m)}let re={[ws]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[di]:i.MIRRORED_REPEAT},de={[Dt]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[Ji]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[sr]:i.LINEAR_MIPMAP_NEAREST,[Qt]:i.LINEAR_MIPMAP_LINEAR},xe={[hl]:i.NEVER,[ml]:i.ALWAYS,[ul]:i.LESS,[Ba]:i.LEQUAL,[dl]:i.EQUAL,[pl]:i.GEQUAL,[fl]:i.GREATER,[Al]:i.NOTEQUAL};function Be(S,m){if(m.type===$t&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===Ut||m.magFilter===sr||m.magFilter===Ji||m.magFilter===Qt||m.minFilter===Ut||m.minFilter===sr||m.minFilter===Ji||m.minFilter===Qt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,re[m.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,re[m.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,re[m.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,de[m.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,de[m.minFilter]),m.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,xe[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Dt||m.minFilter!==Ji&&m.minFilter!==Qt||m.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function qe(S,m){let L=!1;S.__webglInit===void 0&&(S.__webglInit=!0,m.addEventListener("dispose",w));let W=m.source,Q=f.get(W);Q===void 0&&(Q={},f.set(W,Q));let k=X(m);if(k!==S.__cacheKey){Q[k]===void 0&&(Q[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),Q[k].usedTimes++;let be=Q[S.__cacheKey];be!==void 0&&(Q[S.__cacheKey].usedTimes--,be.usedTimes===0&&M(m)),S.__cacheKey=k,S.__webglTexture=Q[k].texture}return L}function tt(S,m,L){return Math.floor(Math.floor(S/L)/m)}function Ge(S,m,L,W){let k=S.updateRanges;if(k.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,L,W,m.data);else{k.sort((te,ue)=>te.start-ue.start);let be=0;for(let te=1;te<k.length;te++){let ue=k[be],Ue=k[te],Ee=ue.start+ue.count,ce=tt(Ue.start,m.width,4),Ne=tt(ue.start,m.width,4);Ue.start<=Ee+1&&ce===Ne&&tt(Ue.start+Ue.count-1,m.width,4)===ce?ue.count=Math.max(ue.count,Ue.start+Ue.count-ue.start):(++be,k[be]=Ue)}k.length=be+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let te=0,ue=k.length;te<ue;te++){let Ue=k[te],Ee=Math.floor(Ue.start/4),ce=Math.ceil(Ue.count/4),Ne=Ee%m.width,I=Math.floor(Ee/m.width),ne=ce,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Ne,I,ne,ae,L,W,m.data)}S.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function q(S,m,L){let W=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(W=i.TEXTURE_3D);let Q=qe(S,m),k=m.source;t.bindTexture(W,S.__webglTexture,i.TEXTURE0+L);let be=n.get(k);if(k.version!==be.__version||Q===!0){t.activeTexture(i.TEXTURE0+L);let se=ke.getPrimaries(ke.workingColorSpace),ye=m.colorSpace===Ht?null:ke.getPrimaries(m.colorSpace),Se=m.colorSpace===Ht||se===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let te=v(m.image,!1,s.maxTextureSize);te=Ze(m,te);let ue=r.convert(m.format,m.colorSpace),Ue=r.convert(m.type),Ee=T(m.internalFormat,ue,Ue,m.colorSpace,m.isVideoTexture);Be(W,m);let ce,Ne=m.mipmaps,I=m.isVideoTexture!==!0,ne=be.__version===void 0||Q===!0,ae=k.dataReady,pe=C(m,te);if(m.isDepthTexture)Ee=E(m.format===Ei,m.type),ne&&(I?t.texStorage2D(i.TEXTURE_2D,1,Ee,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ee,te.width,te.height,0,ue,Ue,null));else if(m.isDataTexture)if(Ne.length>0){I&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,Ee,Ne[0].width,Ne[0].height);for(let $=0,Y=Ne.length;$<Y;$++)ce=Ne[$],I?ae&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ce.width,ce.height,ue,Ue,ce.data):t.texImage2D(i.TEXTURE_2D,$,Ee,ce.width,ce.height,0,ue,Ue,ce.data);m.generateMipmaps=!1}else I?(ne&&t.texStorage2D(i.TEXTURE_2D,pe,Ee,te.width,te.height),ae&&Ge(m,te,ue,Ue)):t.texImage2D(i.TEXTURE_2D,0,Ee,te.width,te.height,0,ue,Ue,te.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){I&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ee,Ne[0].width,Ne[0].height,te.depth);for(let $=0,Y=Ne.length;$<Y;$++)if(ce=Ne[$],m.format!==zt)if(ue!==null)if(I){if(ae)if(m.layerUpdates.size>0){let ge=Wa(ce.width,ce.height,m.format,m.type);for(let Fe of m.layerUpdates){let et=ce.data.subarray(Fe*ge/ce.data.BYTES_PER_ELEMENT,(Fe+1)*ge/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Fe,ce.width,ce.height,1,ue,et)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,ue,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ee,ce.width,ce.height,te.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ce.width,ce.height,te.depth,ue,Ue,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Ee,ce.width,ce.height,te.depth,0,ue,Ue,ce.data)}else{I&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,Ee,Ne[0].width,Ne[0].height);for(let $=0,Y=Ne.length;$<Y;$++)ce=Ne[$],m.format!==zt?ue!==null?I?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ae&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ce.width,ce.height,ue,Ue,ce.data):t.texImage2D(i.TEXTURE_2D,$,Ee,ce.width,ce.height,0,ue,Ue,ce.data)}else if(m.isDataArrayTexture)if(I){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Ee,te.width,te.height,te.depth),ae)if(m.layerUpdates.size>0){let $=Wa(te.width,te.height,m.format,m.type);for(let Y of m.layerUpdates){let ge=te.data.subarray(Y*$/te.data.BYTES_PER_ELEMENT,(Y+1)*$/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,ue,Ue,ge)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ue,Ue,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,te.width,te.height,te.depth,0,ue,Ue,te.data);else if(m.isData3DTexture)I?(ne&&t.texStorage3D(i.TEXTURE_3D,pe,Ee,te.width,te.height,te.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ue,Ue,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,te.width,te.height,te.depth,0,ue,Ue,te.data);else if(m.isFramebufferTexture){if(ne)if(I)t.texStorage2D(i.TEXTURE_2D,pe,Ee,te.width,te.height);else{let $=te.width,Y=te.height;for(let ge=0;ge<pe;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ee,$,Y,0,ue,Ue,null),$>>=1,Y>>=1}}else if(Ne.length>0){if(I&&ne){let $=Ye(Ne[0]);t.texStorage2D(i.TEXTURE_2D,pe,Ee,$.width,$.height)}for(let $=0,Y=Ne.length;$<Y;$++)ce=Ne[$],I?ae&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ue,Ue,ce):t.texImage2D(i.TEXTURE_2D,$,Ee,ue,Ue,ce);m.generateMipmaps=!1}else if(I){if(ne){let $=Ye(te);t.texStorage2D(i.TEXTURE_2D,pe,Ee,$.width,$.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ue,te)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ue,Ue,te);p(m)&&u(W),be.__version=k.version,m.onUpdate&&m.onUpdate(m)}S.__version=m.version}function K(S,m,L){if(m.image.length!==6)return;let W=qe(S,m),Q=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+L);let k=n.get(Q);if(Q.version!==k.__version||W===!0){t.activeTexture(i.TEXTURE0+L);let be=ke.getPrimaries(ke.workingColorSpace),se=m.colorSpace===Ht?null:ke.getPrimaries(m.colorSpace),ye=m.colorSpace===Ht||be===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=m.isCompressedTexture||m.image[0].isCompressedTexture,te=m.image[0]&&m.image[0].isDataTexture,ue=[];for(let Y=0;Y<6;Y++)!Se&&!te?ue[Y]=v(m.image[Y],!0,s.maxCubemapSize):ue[Y]=te?m.image[Y].image:m.image[Y],ue[Y]=Ze(m,ue[Y]);let Ue=ue[0],Ee=r.convert(m.format,m.colorSpace),ce=r.convert(m.type),Ne=T(m.internalFormat,Ee,ce,m.colorSpace),I=m.isVideoTexture!==!0,ne=k.__version===void 0||W===!0,ae=Q.dataReady,pe=C(m,Ue);Be(i.TEXTURE_CUBE_MAP,m);let $;if(Se){I&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ne,Ue.width,Ue.height);for(let Y=0;Y<6;Y++){$=ue[Y].mipmaps;for(let ge=0;ge<$.length;ge++){let Fe=$[ge];m.format!==zt?Ee!==null?I?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,0,0,Fe.width,Fe.height,Ee,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,Ne,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,0,0,Fe.width,Fe.height,Ee,ce,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge,Ne,Fe.width,Fe.height,0,Ee,ce,Fe.data)}}}else{if($=m.mipmaps,I&&ne){$.length>0&&pe++;let Y=Ye(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Ne,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ue[Y].width,ue[Y].height,Ee,ce,ue[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ne,ue[Y].width,ue[Y].height,0,Ee,ce,ue[Y].data);for(let ge=0;ge<$.length;ge++){let et=$[ge].image[Y].image;I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,0,0,et.width,et.height,Ee,ce,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,Ne,et.width,et.height,0,Ee,ce,et.data)}}else{I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ee,ce,ue[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ne,Ee,ce,ue[Y]);for(let ge=0;ge<$.length;ge++){let Fe=$[ge];I?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,0,0,Ee,ce,Fe.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ge+1,Ne,Ee,ce,Fe.image[Y])}}}p(m)&&u(i.TEXTURE_CUBE_MAP),k.__version=Q.version,m.onUpdate&&m.onUpdate(m)}S.__version=m.version}function fe(S,m,L,W,Q,k){let be=r.convert(L.format,L.colorSpace),se=r.convert(L.type),ye=T(L.internalFormat,be,se,L.colorSpace),Se=n.get(m),te=n.get(L);if(te.__renderTarget=m,!Se.__hasExternalTextures){let ue=Math.max(1,m.width>>k),Ue=Math.max(1,m.height>>k);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,k,ye,ue,Ue,m.depth,0,be,se,null):t.texImage2D(Q,k,ye,ue,Ue,0,be,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),oe(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Q,te.__webglTexture,0,Te(m)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Q,te.__webglTexture,k),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(S,m,L){if(i.bindRenderbuffer(i.RENDERBUFFER,S),m.depthBuffer){let W=m.depthTexture,Q=W&&W.isDepthTexture?W.type:null,k=E(m.stencilBuffer,Q),be=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=Te(m);oe(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,k,m.width,m.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,k,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,k,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,S)}else{let W=m.textures;for(let Q=0;Q<W.length;Q++){let k=W[Q],be=r.convert(k.format,k.colorSpace),se=r.convert(k.type),ye=T(k.internalFormat,be,se,k.colorSpace),Se=Te(m);L&&oe(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ye,m.width,m.height):oe(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ye,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,ye,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(S,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(m.depthTexture);W.__renderTarget=m,(!W.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),Z(m.depthTexture,0);let Q=W.__webglTexture,k=Te(m);if(m.depthTexture.format===fi)oe(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(m.depthTexture.format===Ei)oe(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Oe(S){let m=n.get(S),L=S.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==S.depthTexture){let W=S.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),W){let Q=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),m.__depthDisposeCallback=Q}m.__boundDepthTexture=W}if(S.depthTexture&&!m.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let W=S.texture.mipmaps;W&&W.length>0?ve(m.__webglFramebuffer[0],S):ve(m.__webglFramebuffer,S)}else if(L){m.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[W]),m.__webglDepthbuffer[W]===void 0)m.__webglDepthbuffer[W]=i.createRenderbuffer(),Ie(m.__webglDepthbuffer[W],S,!1);else{let Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=m.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,k)}}else{let W=S.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),Ie(m.__webglDepthbuffer,S,!1);else{let Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,k)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(S,m,L){let W=n.get(S);m!==void 0&&fe(W.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Oe(S)}function b(S){let m=S.texture,L=n.get(S),W=n.get(m);S.addEventListener("dispose",_);let Q=S.textures,k=S.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=m.version,a.memory.textures++),k){L.__webglFramebuffer=[];for(let se=0;se<6;se++)if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer[se]=[];for(let ye=0;ye<m.mipmaps.length;ye++)L.__webglFramebuffer[se][ye]=i.createFramebuffer()}else L.__webglFramebuffer[se]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer=[];for(let se=0;se<m.mipmaps.length;se++)L.__webglFramebuffer[se]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(be)for(let se=0,ye=Q.length;se<ye;se++){let Se=n.get(Q[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&oe(S)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let se=0;se<Q.length;se++){let ye=Q[se];L.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[se]);let Se=r.convert(ye.format,ye.colorSpace),te=r.convert(ye.type),ue=T(ye.internalFormat,Se,te,ye.colorSpace,S.isXRRenderTarget===!0),Ue=Te(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ue,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,L.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(L.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Be(i.TEXTURE_CUBE_MAP,m);for(let se=0;se<6;se++)if(m.mipmaps&&m.mipmaps.length>0)for(let ye=0;ye<m.mipmaps.length;ye++)fe(L.__webglFramebuffer[se][ye],S,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ye);else fe(L.__webglFramebuffer[se],S,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(m)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let se=0,ye=Q.length;se<ye;se++){let Se=Q[se],te=n.get(Se),ue=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ue=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,te.__webglTexture),Be(ue,Se),fe(L.__webglFramebuffer,S,Se,i.COLOR_ATTACHMENT0+se,ue,0),p(Se)&&u(ue)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(se=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,W.__webglTexture),Be(se,m),m.mipmaps&&m.mipmaps.length>0)for(let ye=0;ye<m.mipmaps.length;ye++)fe(L.__webglFramebuffer[ye],S,m,i.COLOR_ATTACHMENT0,se,ye);else fe(L.__webglFramebuffer,S,m,i.COLOR_ATTACHMENT0,se,0);p(m)&&u(se),t.unbindTexture()}S.depthBuffer&&Oe(S)}function Qe(S){let m=S.textures;for(let L=0,W=m.length;L<W;L++){let Q=m[L];if(p(Q)){let k=R(S),be=n.get(Q).__webglTexture;t.bindTexture(k,be),u(k),t.unbindTexture()}}}let Pe=[],J=[];function ie(S){if(S.samples>0){if(oe(S)===!1){let m=S.textures,L=S.width,W=S.height,Q=i.COLOR_BUFFER_BIT,k=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(S),se=m.length>1;if(se)for(let Se=0;Se<m.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let ye=S.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<m.length;Se++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let te=n.get(m[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,L,W,0,0,L,W,Q,i.NEAREST),c===!0&&(Pe.length=0,J.length=0,Pe.push(i.COLOR_ATTACHMENT0+Se),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Pe.push(k),J.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<m.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let te=n.get(m[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let m=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function Te(S){return Math.min(s.maxSamples,S.samples)}function oe(S){let m=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Me(S){let m=a.render.frame;h.get(S)!==m&&(h.set(S,m),S.update())}function Ze(S,m){let L=S.colorSpace,W=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||L!==hn&&L!==Ht&&(ke.getTransfer(L)===Je?(W!==zt||Q!==jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),m}function Ye(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=z,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=lt,this.setupRenderTarget=b,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=oe}function sA(i,e){function t(n,s=Ht){let r,a=ke.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===ar)return i.UNSIGNED_SHORT_4_4_4_4;if(n===or)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_a)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ia)return i.BYTE;if(n===Ua)return i.SHORT;if(n===Mi)return i.UNSIGNED_SHORT;if(n===rr)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===$t)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Fa)return i.ALPHA;if(n===La)return i.RGB;if(n===zt)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===lr)return i.RED_INTEGER;if(n===Da)return i.RG;if(n===cr)return i.RG_INTEGER;if(n===hr)return i.RGBA_INTEGER;if(n===Qi||n===ji||n===$i||n===es)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ji)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$i)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ji)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$i)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===es)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ur||n===dr||n===fr||n===Ar)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ar)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pr||n===mr||n===gr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pr||n===mr)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xr||n===yr||n===vr||n===Mr||n===Sr||n===Er||n===br||n===Tr||n===Rr||n===wr||n===Cr||n===Ir||n===Ur||n===_r)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Er)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===br)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ir)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ur)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_r)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pr||n===Fr||n===Lr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pr)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nr||n===Dr||n===Br||n===Or)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Or)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aA=`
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

}`,no=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:rA,fragmentShader:aA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},io=class extends un{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,A=null,x=null,v=typeof XRWebGLBinding<"u",p=new no,u={},R=t.getContextAttributes(),T=null,E=null,C=[],w=[],_=new We,N=null,M=new Mt;M.viewport=new ot;let y=new Mt;y.viewport=new ot;let U=[M,y],z=new Ys,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=C[q];return K===void 0&&(K=new yi,C[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=C[q];return K===void 0&&(K=new yi,C[q]=K),K.getGripSpace()},this.getHand=function(q){let K=C[q];return K===void 0&&(K=new yi,C[q]=K),K.getHandSpace()};function Z(q){let K=w.indexOf(q.inputSource);if(K===-1)return;let fe=C[K];fe!==void 0&&(fe.update(q.inputSource,q.frame,l||a),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let q=0;q<C.length;q++){let K=w[q];K!==null&&(w[q]=null,C[q].disconnect(K))}G=null,X=null,p.reset();for(let q in u)delete u[q];e.setRenderTarget(T),A=null,f=null,d=null,s=null,E=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:A},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),R.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ie=null,ve=null;R.depth&&(ve=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=R.stencil?Ei:fi,Ie=R.stencil?Si:Cn);let Oe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Bt(f.textureWidth,f.textureHeight,{format:zt,type:jt,depthTexture:new Xi(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),E=new Bt(A.framebufferWidth,A.framebufferHeight,{format:zt,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(q){for(let K=0;K<q.removed.length;K++){let fe=q.removed[K],Ie=w.indexOf(fe);Ie>=0&&(w[Ie]=null,C[Ie].disconnect(fe))}for(let K=0;K<q.added.length;K++){let fe=q.added[K],Ie=w.indexOf(fe);if(Ie===-1){for(let Oe=0;Oe<C.length;Oe++)if(Oe>=w.length){w.push(fe),Ie=Oe;break}else if(w[Oe]===null){w[Oe]=fe,Ie=Oe;break}if(Ie===-1)break}let ve=C[Ie];ve&&ve.connect(fe)}}let V=new D,re=new D;function de(q,K,fe){V.setFromMatrixPosition(K.matrixWorld),re.setFromMatrixPosition(fe.matrixWorld);let Ie=V.distanceTo(re),ve=K.projectionMatrix.elements,Oe=fe.projectionMatrix.elements,lt=ve[14]/(ve[10]-1),b=ve[14]/(ve[10]+1),Qe=(ve[9]+1)/ve[5],Pe=(ve[9]-1)/ve[5],J=(ve[8]-1)/ve[0],ie=(Oe[8]+1)/Oe[0],Te=lt*J,oe=lt*ie,Me=Ie/(-J+ie),Ze=Me*-J;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ze),q.translateZ(Me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ve[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ye=lt+Me,S=b+Me,m=Te-Ze,L=oe+(Ie-Ze),W=Qe*b/S*Ye,Q=Pe*b/S*Ye;q.projectionMatrix.makePerspective(m,L,W,Q,Ye,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function xe(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,fe=q.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(fe=p.depthFar)),z.near=y.near=M.near=K,z.far=y.far=M.far=fe,(G!==z.near||X!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),G=z.near,X=z.far),z.layers.mask=q.layers.mask|6,M.layers.mask=z.layers.mask&3,y.layers.mask=z.layers.mask&5;let Ie=q.parent,ve=z.cameras;xe(z,Ie);for(let Oe=0;Oe<ve.length;Oe++)xe(ve[Oe],Ie);ve.length===2?de(z,M,y):z.projectionMatrix.copy(M.projectionMatrix),Be(q,z,Ie)};function Be(q,K,fe){fe===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Is*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&A===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(q){return u[q]};let qe=null;function tt(q,K){if(h=K.getViewerPose(l||a),x=K,h!==null){let fe=h.views;A!==null&&(e.setRenderTargetFramebuffer(E,A.framebuffer),e.setRenderTarget(E));let Ie=!1;fe.length!==z.cameras.length&&(z.cameras.length=0,Ie=!0);for(let b=0;b<fe.length;b++){let Qe=fe[b],Pe=null;if(A!==null)Pe=A.getViewport(Qe);else{let ie=d.getViewSubImage(f,Qe);Pe=ie.viewport,b===0&&(e.setRenderTargetTextures(E,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(E))}let J=U[b];J===void 0&&(J=new Mt,J.layers.enable(b),J.viewport=new ot,U[b]=J),J.matrix.fromArray(Qe.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Qe.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),b===0&&(z.matrix.copy(J.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ie===!0&&z.cameras.push(J)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let b=d.getDepthInformation(fe[0]);b&&b.isValid&&b.texture&&p.init(b,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let b=0;b<fe.length;b++){let Qe=fe[b].camera;if(Qe){let Pe=u[Qe];Pe||(Pe=new qi,u[Qe]=Pe);let J=d.getCameraImage(Qe);Pe.sourceTexture=J}}}}for(let fe=0;fe<C.length;fe++){let Ie=w[fe],ve=C[fe];Ie!==null&&ve!==void 0&&ve.update(Ie,K,l||a)}qe&&qe(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Ge=new Xl;Ge.setAnimationLoop(tt),this.setAnimationLoop=function(q){qe=q},this.dispose=function(){}}},Yn=new Yt,oA=new ht;function lA(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Va(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,R,T,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&A(p,u,E)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),v(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?c(p,u,R,T):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===xt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===xt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let R=e.get(u),T=R.envMap,E=R.envMapRotation;T&&(p.envMap.value=T,Yn.copy(E),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),p.envMapRotation.value.setFromMatrix4(oA.makeRotationFromEuler(Yn)),p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,R,T){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*R,p.scale.value=T*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function A(p,u,R){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){let R=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cA(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,T){let E=T.program;n.uniformBlockBinding(R,E)}function l(R,T){let E=s[R.id];E===void 0&&(x(R),E=h(R),s[R.id]=E,R.addEventListener("dispose",p));let C=T.program;n.updateUBOMapping(R,C);let w=e.render.frame;r[R.id]!==w&&(f(R),r[R.id]=w)}function h(R){let T=d();R.__bindingPointIndex=T;let E=i.createBuffer(),C=R.__size,w=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function d(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){let T=s[R.id],E=R.uniforms,C=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=E.length;w<_;w++){let N=Array.isArray(E[w])?E[w]:[E[w]];for(let M=0,y=N.length;M<y;M++){let U=N[M];if(A(U,w,M,C)===!0){let z=U.__offset,G=Array.isArray(U.value)?U.value:[U.value],X=0;for(let Z=0;Z<G.length;Z++){let H=G[Z],j=v(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,z+X,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,X),X+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(R,T,E,C){let w=R.value,_=T+"_"+E;if(C[_]===void 0)return typeof w=="number"||typeof w=="boolean"?C[_]=w:C[_]=w.clone(),!0;{let N=C[_];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return C[_]=w,!0}else if(N.equals(w)===!1)return N.copy(w),!0}return!1}function x(R){let T=R.uniforms,E=0,C=16;for(let _=0,N=T.length;_<N;_++){let M=Array.isArray(T[_])?T[_]:[T[_]];for(let y=0,U=M.length;y<U;y++){let z=M[y],G=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Z=G.length;X<Z;X++){let H=G[X],j=v(H),V=E%C,re=V%j.boundary,de=V+re;E+=re,de!==0&&C-de<j.storage&&(E+=C-de),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=j.storage}}}let w=E%C;return w>0&&(E+=C-w),R.__size=E,R.__cache={},this}function v(R){let T={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(T.boundary=4,T.storage=4):R.isVector2?(T.boundary=8,T.storage=8):R.isVector3||R.isColor?(T.boundary=16,T.storage=12):R.isVector4?(T.boundary=16,T.storage=16):R.isMatrix3?(T.boundary=48,T.storage=48):R.isMatrix4?(T.boundary=64,T.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),T}function p(R){let T=R.target;T.removeEventListener("dispose",p);let E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Wr=class{constructor(e={}){let{canvas:t=gl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let x=new Uint32Array(4),v=new Int32Array(4),p=null,u=null,R=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1;this._outputColorSpace=Ct;let w=0,_=0,N=null,M=-1,y=null,U=new ot,z=new ot,G=null,X=new Xe(0),Z=0,H=t.width,j=t.height,V=1,re=null,de=null,xe=new ot(0,0,H,j),Be=new ot(0,0,H,j),qe=!1,tt=new Hi,Ge=!1,q=!1,K=new ht,fe=new D,Ie=new ot,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function lt(){return N===null?V:1}let b=n;function Qe(g,P){return t.getContext(g,P)}try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",$,!1),b===null){let P="webgl2";if(b=Qe(P,g),b===null)throw Qe(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Pe,J,ie,Te,oe,Me,Ze,Ye,S,m,L,W,Q,k,be,se,ye,Se,te,ue,Ue,Ee,ce,Ne;function I(){Pe=new Rd(b),Pe.init(),Ee=new sA(b,Pe),J=new yd(b,Pe,e,Ee),ie=new nA(b,Pe),J.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),Te=new Id(b),oe=new Wf,Me=new iA(b,Pe,ie,oe,J,Ee,Te),Ze=new Md(E),Ye=new Td(E),S=new Nc(b),ce=new gd(b,S),m=new wd(b,S,Te,ce),L=new _d(b,m,S,Te),te=new Ud(b,J,Me),se=new vd(oe),W=new kf(E,Ze,Ye,Pe,J,ce,se),Q=new lA(E,oe),k=new Xf,be=new Qf(Pe),Se=new md(E,Ze,Ye,ie,L,A,c),ye=new eA(E,L,J),Ne=new cA(b,Te,J,ie),ue=new xd(b,Pe,Te),Ue=new Cd(b,Pe,Te),Te.programs=W.programs,E.capabilities=J,E.extensions=Pe,E.properties=oe,E.renderLists=k,E.shadowMap=ye,E.state=ie,E.info=Te}I();let ne=new io(E,b);this.xr=ne,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let g=Pe.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=Pe.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(g){g!==void 0&&(V=g,this.setSize(H,j,!1))},this.getSize=function(g){return g.set(H,j)},this.setSize=function(g,P,B=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=g,j=P,t.width=Math.floor(g*V),t.height=Math.floor(P*V),B===!0&&(t.style.width=g+"px",t.style.height=P+"px"),this.setViewport(0,0,g,P)},this.getDrawingBufferSize=function(g){return g.set(H*V,j*V).floor()},this.setDrawingBufferSize=function(g,P,B){H=g,j=P,V=B,t.width=Math.floor(g*B),t.height=Math.floor(P*B),this.setViewport(0,0,g,P)},this.getCurrentViewport=function(g){return g.copy(U)},this.getViewport=function(g){return g.copy(xe)},this.setViewport=function(g,P,B,O){g.isVector4?xe.set(g.x,g.y,g.z,g.w):xe.set(g,P,B,O),ie.viewport(U.copy(xe).multiplyScalar(V).round())},this.getScissor=function(g){return g.copy(Be)},this.setScissor=function(g,P,B,O){g.isVector4?Be.set(g.x,g.y,g.z,g.w):Be.set(g,P,B,O),ie.scissor(z.copy(Be).multiplyScalar(V).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(g){ie.setScissorTest(qe=g)},this.setOpaqueSort=function(g){re=g},this.setTransparentSort=function(g){de=g},this.getClearColor=function(g){return g.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(g=!0,P=!0,B=!0){let O=0;if(g){let F=!1;if(N!==null){let ee=N.texture.format;F=ee===hr||ee===cr||ee===lr}if(F){let ee=N.texture.type,he=ee===jt||ee===Cn||ee===Mi||ee===Si||ee===ar||ee===or,me=Se.getClearColor(),Ae=Se.getClearAlpha(),Ce=me.r,_e=me.g,Re=me.b;he?(x[0]=Ce,x[1]=_e,x[2]=Re,x[3]=Ae,b.clearBufferuiv(b.COLOR,0,x)):(v[0]=Ce,v[1]=_e,v[2]=Re,v[3]=Ae,b.clearBufferiv(b.COLOR,0,v))}else O|=b.COLOR_BUFFER_BIT}P&&(O|=b.DEPTH_BUFFER_BIT),B&&(O|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",$,!1),Se.dispose(),k.dispose(),be.dispose(),oe.dispose(),Ze.dispose(),Ye.dispose(),L.dispose(),ce.dispose(),Ne.dispose(),W.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Xt),ne.removeEventListener("sessionend",ro),Un.stop()};function ae(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let g=Te.autoReset,P=ye.enabled,B=ye.autoUpdate,O=ye.needsUpdate,F=ye.type;I(),Te.autoReset=g,ye.enabled=P,ye.autoUpdate=B,ye.needsUpdate=O,ye.type=F}function $(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Y(g){let P=g.target;P.removeEventListener("dispose",Y),ge(P)}function ge(g){Fe(g),oe.remove(g)}function Fe(g){let P=oe.get(g).programs;P!==void 0&&(P.forEach(function(B){W.releaseProgram(B)}),g.isShaderMaterial&&W.releaseShaderCache(g))}this.renderBufferDirect=function(g,P,B,O,F,ee){P===null&&(P=ve);let he=F.isMesh&&F.matrixWorld.determinant()<0,me=Jl(g,P,B,O,F);ie.setMaterial(O,he);let Ae=B.index,Ce=1;if(O.wireframe===!0){if(Ae=m.getWireframeAttribute(B),Ae===void 0)return;Ce=2}let _e=B.drawRange,Re=B.attributes.position,ze=_e.start*Ce,je=(_e.start+_e.count)*Ce;ee!==null&&(ze=Math.max(ze,ee.start*Ce),je=Math.min(je,(ee.start+ee.count)*Ce)),Ae!==null?(ze=Math.max(ze,0),je=Math.min(je,Ae.count)):Re!=null&&(ze=Math.max(ze,0),je=Math.min(je,Re.count));let at=je-ze;if(at<0||at===1/0)return;ce.setup(F,O,me,B,Ae);let nt,$e=ue;if(Ae!==null&&(nt=S.get(Ae),$e=Ue,$e.setIndex(nt)),F.isMesh)O.wireframe===!0?(ie.setLineWidth(O.wireframeLinewidth*lt()),$e.setMode(b.LINES)):$e.setMode(b.TRIANGLES);else if(F.isLine){let we=O.linewidth;we===void 0&&(we=1),ie.setLineWidth(we*lt()),F.isLineSegments?$e.setMode(b.LINES):F.isLineLoop?$e.setMode(b.LINE_LOOP):$e.setMode(b.LINE_STRIP)}else F.isPoints?$e.setMode(b.POINTS):F.isSprite&&$e.setMode(b.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)pi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))$e.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let we=F._multiDrawStarts,st=F._multiDrawCounts,He=F._multiDrawCount,bt=Ae?S.get(Ae).bytesPerElement:1,Qn=oe.get(O).currentProgram.getUniforms();for(let Tt=0;Tt<He;Tt++)Qn.setValue(b,"_gl_DrawID",Tt),$e.render(we[Tt]/bt,st[Tt])}else if(F.isInstancedMesh)$e.renderInstances(ze,at,F.count);else if(B.isInstancedBufferGeometry){let we=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,st=Math.min(B.instanceCount,we);$e.renderInstances(ze,at,st)}else $e.render(ze,at)};function et(g,P,B){g.transparent===!0&&g.side===Jt&&g.forceSinglePass===!1?(g.side=xt,g.needsUpdate=!0,ss(g,P,B),g.side=cn,g.needsUpdate=!0,ss(g,P,B),g.side=Jt):ss(g,P,B)}this.compile=function(g,P,B=null){B===null&&(B=g),u=be.get(B),u.init(P),T.push(u),B.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),g!==B&&g.traverseVisible(function(F){F.isLight&&F.layers.test(P.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let O=new Set;return g.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let me=ee[he];et(me,B,F),O.add(me)}else et(ee,B,F),O.add(ee)}),u=T.pop(),O},this.compileAsync=function(g,P,B=null){let O=this.compile(g,P,B);return new Promise(F=>{function ee(){if(O.forEach(function(he){oe.get(he).currentProgram.isReady()&&O.delete(he)}),O.size===0){F(g);return}setTimeout(ee,10)}Pe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ke=null;function tn(g){Ke&&Ke(g)}function Xt(){Un.stop()}function ro(){Un.start()}let Un=new Xl;Un.setAnimationLoop(tn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(g){Ke=g,ne.setAnimationLoop(g),g===null?Un.stop():Un.start()},ne.addEventListener("sessionstart",Xt),ne.addEventListener("sessionend",ro),this.render=function(g,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(P),P=ne.getCamera()),g.isScene===!0&&g.onBeforeRender(E,g,P,N),u=be.get(g,T.length),u.init(P),T.push(u),K.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),tt.setFromProjectionMatrix(K,Wt,P.reversedDepth),q=this.localClippingEnabled,Ge=se.init(this.clippingPlanes,q),p=k.get(g,R.length),p.init(),R.push(p),ne.enabled===!0&&ne.isPresenting===!0){let ee=E.xr.getDepthSensingMesh();ee!==null&&Xr(ee,P,-1/0,E.sortObjects)}Xr(g,P,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(re,de),Oe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Oe&&Se.addToRenderList(p,g),this.info.render.frame++,Ge===!0&&se.beginShadows();let B=u.state.shadowsArray;ye.render(B,g,P),Ge===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=p.opaque,F=p.transmissive;if(u.setupLights(),P.isArrayCamera){let ee=P.cameras;if(F.length>0)for(let he=0,me=ee.length;he<me;he++){let Ae=ee[he];oo(O,F,g,Ae)}Oe&&Se.render(g);for(let he=0,me=ee.length;he<me;he++){let Ae=ee[he];ao(p,g,Ae,Ae.viewport)}}else F.length>0&&oo(O,F,g,P),Oe&&Se.render(g),ao(p,g,P);N!==null&&_===0&&(Me.updateMultisampleRenderTarget(N),Me.updateRenderTargetMipmap(N)),g.isScene===!0&&g.onAfterRender(E,g,P),ce.resetDefaultState(),M=-1,y=null,T.pop(),T.length>0?(u=T[T.length-1],Ge===!0&&se.setGlobalState(E.clippingPlanes,u.state.camera)):u=null,R.pop(),R.length>0?p=R[R.length-1]:p=null};function Xr(g,P,B,O){if(g.visible===!1)return;if(g.layers.test(P.layers)){if(g.isGroup)B=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(P);else if(g.isLight)u.pushLight(g),g.castShadow&&u.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||tt.intersectsSprite(g)){O&&Ie.setFromMatrixPosition(g.matrixWorld).applyMatrix4(K);let he=L.update(g),me=g.material;me.visible&&p.push(g,he,me,B,Ie.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||tt.intersectsObject(g))){let he=L.update(g),me=g.material;if(O&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Ie.copy(g.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ie.copy(he.boundingSphere.center)),Ie.applyMatrix4(g.matrixWorld).applyMatrix4(K)),Array.isArray(me)){let Ae=he.groups;for(let Ce=0,_e=Ae.length;Ce<_e;Ce++){let Re=Ae[Ce],ze=me[Re.materialIndex];ze&&ze.visible&&p.push(g,he,ze,B,Ie.z,Re)}}else me.visible&&p.push(g,he,me,B,Ie.z,null)}}let ee=g.children;for(let he=0,me=ee.length;he<me;he++)Xr(ee[he],P,B,O)}function ao(g,P,B,O){let F=g.opaque,ee=g.transmissive,he=g.transparent;u.setupLightsView(B),Ge===!0&&se.setGlobalState(E.clippingPlanes,B),O&&ie.viewport(U.copy(O)),F.length>0&&is(F,P,B),ee.length>0&&is(ee,P,B),he.length>0&&is(he,P,B),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function oo(g,P,B,O){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[O.id]===void 0&&(u.state.transmissionRenderTarget[O.id]=new Bt(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?In:jt,minFilter:Qt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let ee=u.state.transmissionRenderTarget[O.id],he=O.viewport||U;ee.setSize(he.z*E.transmissionResolutionScale,he.w*E.transmissionResolutionScale);let me=E.getRenderTarget(),Ae=E.getActiveCubeFace(),Ce=E.getActiveMipmapLevel();E.setRenderTarget(ee),E.getClearColor(X),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),Oe&&Se.render(B);let _e=E.toneMapping;E.toneMapping=An;let Re=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),u.setupLightsView(O),Ge===!0&&se.setGlobalState(E.clippingPlanes,O),is(g,B,O),Me.updateMultisampleRenderTarget(ee),Me.updateRenderTargetMipmap(ee),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let je=0,at=P.length;je<at;je++){let nt=P[je],$e=nt.object,we=nt.geometry,st=nt.material,He=nt.group;if(st.side===Jt&&$e.layers.test(O.layers)){let bt=st.side;st.side=xt,st.needsUpdate=!0,lo($e,B,O,we,st,He),st.side=bt,st.needsUpdate=!0,ze=!0}}ze===!0&&(Me.updateMultisampleRenderTarget(ee),Me.updateRenderTargetMipmap(ee))}E.setRenderTarget(me,Ae,Ce),E.setClearColor(X,Z),Re!==void 0&&(O.viewport=Re),E.toneMapping=_e}function is(g,P,B){let O=P.isScene===!0?P.overrideMaterial:null;for(let F=0,ee=g.length;F<ee;F++){let he=g[F],me=he.object,Ae=he.geometry,Ce=he.group,_e=he.material;_e.allowOverride===!0&&O!==null&&(_e=O),me.layers.test(B.layers)&&lo(me,P,B,Ae,_e,Ce)}}function lo(g,P,B,O,F,ee){g.onBeforeRender(E,P,B,O,F,ee),g.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),F.onBeforeRender(E,P,B,O,g,ee),F.transparent===!0&&F.side===Jt&&F.forceSinglePass===!1?(F.side=xt,F.needsUpdate=!0,E.renderBufferDirect(B,P,O,F,g,ee),F.side=cn,F.needsUpdate=!0,E.renderBufferDirect(B,P,O,F,g,ee),F.side=Jt):E.renderBufferDirect(B,P,O,F,g,ee),g.onAfterRender(E,P,B,O,F,ee)}function ss(g,P,B){P.isScene!==!0&&(P=ve);let O=oe.get(g),F=u.state.lights,ee=u.state.shadowsArray,he=F.state.version,me=W.getParameters(g,F.state,ee,P,B),Ae=W.getProgramCacheKey(me),Ce=O.programs;O.environment=g.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(g.isMeshStandardMaterial?Ye:Ze).get(g.envMap||O.environment),O.envMapRotation=O.environment!==null&&g.envMap===null?P.environmentRotation:g.envMapRotation,Ce===void 0&&(g.addEventListener("dispose",Y),Ce=new Map,O.programs=Ce);let _e=Ce.get(Ae);if(_e!==void 0){if(O.currentProgram===_e&&O.lightsStateVersion===he)return ho(g,me),_e}else me.uniforms=W.getUniforms(g),g.onBeforeCompile(me,E),_e=W.acquireProgram(me,Ae),Ce.set(Ae,_e),O.uniforms=me.uniforms;let Re=O.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Re.clippingPlanes=se.uniform),ho(g,me),O.needsLights=jl(g),O.lightsStateVersion=he,O.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.directionalShadowMap.value=F.state.directionalShadowMap,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotShadowMap.value=F.state.spotShadowMap,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMap.value=F.state.pointShadowMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),O.currentProgram=_e,O.uniformsList=null,_e}function co(g){if(g.uniformsList===null){let P=g.currentProgram.getUniforms();g.uniformsList=Ri.seqWithValue(P.seq,g.uniforms)}return g.uniformsList}function ho(g,P){let B=oe.get(g);B.outputColorSpace=P.outputColorSpace,B.batching=P.batching,B.batchingColor=P.batchingColor,B.instancing=P.instancing,B.instancingColor=P.instancingColor,B.instancingMorph=P.instancingMorph,B.skinning=P.skinning,B.morphTargets=P.morphTargets,B.morphNormals=P.morphNormals,B.morphColors=P.morphColors,B.morphTargetsCount=P.morphTargetsCount,B.numClippingPlanes=P.numClippingPlanes,B.numIntersection=P.numClipIntersection,B.vertexAlphas=P.vertexAlphas,B.vertexTangents=P.vertexTangents,B.toneMapping=P.toneMapping}function Jl(g,P,B,O,F){P.isScene!==!0&&(P=ve),Me.resetTextureUnits();let ee=P.fog,he=O.isMeshStandardMaterial?P.environment:null,me=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:hn,Ae=(O.isMeshStandardMaterial?Ye:Ze).get(O.envMap||he),Ce=O.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,_e=!!B.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Re=!!B.morphAttributes.position,ze=!!B.morphAttributes.normal,je=!!B.morphAttributes.color,at=An;O.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(at=E.toneMapping);let nt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$e=nt!==void 0?nt.length:0,we=oe.get(O),st=u.state.lights;if(Ge===!0&&(q===!0||g!==y)){let gt=g===y&&O.id===M;se.setState(O,g,gt)}let He=!1;O.version===we.__version?(we.needsLights&&we.lightsStateVersion!==st.state.version||we.outputColorSpace!==me||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==Ae||O.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==se.numPlanes||we.numIntersection!==se.numIntersection)||we.vertexAlphas!==Ce||we.vertexTangents!==_e||we.morphTargets!==Re||we.morphNormals!==ze||we.morphColors!==je||we.toneMapping!==at||we.morphTargetsCount!==$e)&&(He=!0):(He=!0,we.__version=O.version);let bt=we.currentProgram;He===!0&&(bt=ss(O,P,F));let Qn=!1,Tt=!1,Ci=!1,rt=bt.getUniforms(),Ft=we.uniforms;if(ie.useProgram(bt.program)&&(Qn=!0,Tt=!0,Ci=!0),O.id!==M&&(M=O.id,Tt=!0),Qn||y!==g){ie.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),rt.setValue(b,"projectionMatrix",g.projectionMatrix),rt.setValue(b,"viewMatrix",g.matrixWorldInverse);let yt=rt.map.cameraPosition;yt!==void 0&&yt.setValue(b,fe.setFromMatrixPosition(g.matrixWorld)),J.logarithmicDepthBuffer&&rt.setValue(b,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&rt.setValue(b,"isOrthographic",g.isOrthographicCamera===!0),y!==g&&(y=g,Tt=!0,Ci=!0)}if(F.isSkinnedMesh){rt.setOptional(b,F,"bindMatrix"),rt.setOptional(b,F,"bindMatrixInverse");let gt=F.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),rt.setValue(b,"boneTexture",gt.boneTexture,Me))}F.isBatchedMesh&&(rt.setOptional(b,F,"batchingTexture"),rt.setValue(b,"batchingTexture",F._matricesTexture,Me),rt.setOptional(b,F,"batchingIdTexture"),rt.setValue(b,"batchingIdTexture",F._indirectTexture,Me),rt.setOptional(b,F,"batchingColorTexture"),F._colorsTexture!==null&&rt.setValue(b,"batchingColorTexture",F._colorsTexture,Me));let Lt=B.morphAttributes;if((Lt.position!==void 0||Lt.normal!==void 0||Lt.color!==void 0)&&te.update(F,B,bt),(Tt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,rt.setValue(b,"receiveShadow",F.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Ft.envMap.value=Ae,Ft.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&P.environment!==null&&(Ft.envMapIntensity.value=P.environmentIntensity),Tt&&(rt.setValue(b,"toneMappingExposure",E.toneMappingExposure),we.needsLights&&Ql(Ft,Ci),ee&&O.fog===!0&&Q.refreshFogUniforms(Ft,ee),Q.refreshMaterialUniforms(Ft,O,V,j,u.state.transmissionRenderTarget[g.id]),Ri.upload(b,co(we),Ft,Me)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ri.upload(b,co(we),Ft,Me),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&rt.setValue(b,"center",F.center),rt.setValue(b,"modelViewMatrix",F.modelViewMatrix),rt.setValue(b,"normalMatrix",F.normalMatrix),rt.setValue(b,"modelMatrix",F.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let gt=O.uniformsGroups;for(let yt=0,qr=gt.length;yt<qr;yt++){let _n=gt[yt];Ne.update(_n,bt),Ne.bind(_n,bt)}}return bt}function Ql(g,P){g.ambientLightColor.needsUpdate=P,g.lightProbe.needsUpdate=P,g.directionalLights.needsUpdate=P,g.directionalLightShadows.needsUpdate=P,g.pointLights.needsUpdate=P,g.pointLightShadows.needsUpdate=P,g.spotLights.needsUpdate=P,g.spotLightShadows.needsUpdate=P,g.rectAreaLights.needsUpdate=P,g.hemisphereLights.needsUpdate=P}function jl(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(g,P,B){let O=oe.get(g);O.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),oe.get(g.texture).__webglTexture=P,oe.get(g.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:B,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,P){let B=oe.get(g);B.__webglFramebuffer=P,B.__useDefaultFramebuffer=P===void 0};let $l=b.createFramebuffer();this.setRenderTarget=function(g,P=0,B=0){N=g,w=P,_=B;let O=!0,F=null,ee=!1,he=!1;if(g){let Ae=oe.get(g);if(Ae.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(b.FRAMEBUFFER,null),O=!1;else if(Ae.__webglFramebuffer===void 0)Me.setupRenderTarget(g);else if(Ae.__hasExternalTextures)Me.rebindTextures(g,oe.get(g.texture).__webglTexture,oe.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Re=g.depthTexture;if(Ae.__boundDepthTexture!==Re){if(Re!==null&&oe.has(Re)&&(g.width!==Re.image.width||g.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(g)}}let Ce=g.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(he=!0);let _e=oe.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(_e[P])?F=_e[P][B]:F=_e[P],ee=!0):g.samples>0&&Me.useMultisampledRTT(g)===!1?F=oe.get(g).__webglMultisampledFramebuffer:Array.isArray(_e)?F=_e[B]:F=_e,U.copy(g.viewport),z.copy(g.scissor),G=g.scissorTest}else U.copy(xe).multiplyScalar(V).floor(),z.copy(Be).multiplyScalar(V).floor(),G=qe;if(B!==0&&(F=$l),ie.bindFramebuffer(b.FRAMEBUFFER,F)&&O&&ie.drawBuffers(g,F),ie.viewport(U),ie.scissor(z),ie.setScissorTest(G),ee){let Ae=oe.get(g.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+P,Ae.__webglTexture,B)}else if(he){let Ae=P;for(let Ce=0;Ce<g.textures.length;Ce++){let _e=oe.get(g.textures[Ce]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Ce,_e.__webglTexture,B,Ae)}}else if(g!==null&&B!==0){let Ae=oe.get(g.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ae.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(g,P,B,O,F,ee,he,me=0){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=oe.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&he!==void 0&&(Ae=Ae[he]),Ae){ie.bindFramebuffer(b.FRAMEBUFFER,Ae);try{let Ce=g.textures[me],_e=Ce.format,Re=Ce.type;if(!J.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=g.width-O&&B>=0&&B<=g.height-F&&(g.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+me),b.readPixels(P,B,O,F,Ee.convert(_e),Ee.convert(Re),ee))}finally{let Ce=N!==null?oe.get(N).__webglFramebuffer:null;ie.bindFramebuffer(b.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(g,P,B,O,F,ee,he,me=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=oe.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&he!==void 0&&(Ae=Ae[he]),Ae)if(P>=0&&P<=g.width-O&&B>=0&&B<=g.height-F){ie.bindFramebuffer(b.FRAMEBUFFER,Ae);let Ce=g.textures[me],_e=Ce.format,Re=Ce.type;if(!J.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,ze),b.bufferData(b.PIXEL_PACK_BUFFER,ee.byteLength,b.STREAM_READ),g.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+me),b.readPixels(P,B,O,F,Ee.convert(_e),Ee.convert(Re),0);let je=N!==null?oe.get(N).__webglFramebuffer:null;ie.bindFramebuffer(b.FRAMEBUFFER,je);let at=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await xl(b,at,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,ze),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,ee),b.deleteBuffer(ze),b.deleteSync(at),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,P=null,B=0){let O=Math.pow(2,-B),F=Math.floor(g.image.width*O),ee=Math.floor(g.image.height*O),he=P!==null?P.x:0,me=P!==null?P.y:0;Me.setTexture2D(g,0),b.copyTexSubImage2D(b.TEXTURE_2D,B,0,0,he,me,F,ee),ie.unbindTexture()};let ec=b.createFramebuffer(),tc=b.createFramebuffer();this.copyTextureToTexture=function(g,P,B=null,O=null,F=0,ee=null){ee===null&&(F!==0?(pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let he,me,Ae,Ce,_e,Re,ze,je,at,nt=g.isCompressedTexture?g.mipmaps[ee]:g.image;if(B!==null)he=B.max.x-B.min.x,me=B.max.y-B.min.y,Ae=B.isBox3?B.max.z-B.min.z:1,Ce=B.min.x,_e=B.min.y,Re=B.isBox3?B.min.z:0;else{let Lt=Math.pow(2,-F);he=Math.floor(nt.width*Lt),me=Math.floor(nt.height*Lt),g.isDataArrayTexture?Ae=nt.depth:g.isData3DTexture?Ae=Math.floor(nt.depth*Lt):Ae=1,Ce=0,_e=0,Re=0}O!==null?(ze=O.x,je=O.y,at=O.z):(ze=0,je=0,at=0);let $e=Ee.convert(P.format),we=Ee.convert(P.type),st;P.isData3DTexture?(Me.setTexture3D(P,0),st=b.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Me.setTexture2DArray(P,0),st=b.TEXTURE_2D_ARRAY):(Me.setTexture2D(P,0),st=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,P.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,P.unpackAlignment);let He=b.getParameter(b.UNPACK_ROW_LENGTH),bt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Qn=b.getParameter(b.UNPACK_SKIP_PIXELS),Tt=b.getParameter(b.UNPACK_SKIP_ROWS),Ci=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,nt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,nt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Ce),b.pixelStorei(b.UNPACK_SKIP_ROWS,_e),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Re);let rt=g.isDataArrayTexture||g.isData3DTexture,Ft=P.isDataArrayTexture||P.isData3DTexture;if(g.isDepthTexture){let Lt=oe.get(g),gt=oe.get(P),yt=oe.get(Lt.__renderTarget),qr=oe.get(gt.__renderTarget);ie.bindFramebuffer(b.READ_FRAMEBUFFER,yt.__webglFramebuffer),ie.bindFramebuffer(b.DRAW_FRAMEBUFFER,qr.__webglFramebuffer);for(let _n=0;_n<Ae;_n++)rt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,oe.get(g).__webglTexture,F,Re+_n),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,oe.get(P).__webglTexture,ee,at+_n)),b.blitFramebuffer(Ce,_e,he,me,ze,je,he,me,b.DEPTH_BUFFER_BIT,b.NEAREST);ie.bindFramebuffer(b.READ_FRAMEBUFFER,null),ie.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(F!==0||g.isRenderTargetTexture||oe.has(g)){let Lt=oe.get(g),gt=oe.get(P);ie.bindFramebuffer(b.READ_FRAMEBUFFER,ec),ie.bindFramebuffer(b.DRAW_FRAMEBUFFER,tc);for(let yt=0;yt<Ae;yt++)rt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Lt.__webglTexture,F,Re+yt):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Lt.__webglTexture,F),Ft?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,gt.__webglTexture,ee,at+yt):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,gt.__webglTexture,ee),F!==0?b.blitFramebuffer(Ce,_e,he,me,ze,je,he,me,b.COLOR_BUFFER_BIT,b.NEAREST):Ft?b.copyTexSubImage3D(st,ee,ze,je,at+yt,Ce,_e,he,me):b.copyTexSubImage2D(st,ee,ze,je,Ce,_e,he,me);ie.bindFramebuffer(b.READ_FRAMEBUFFER,null),ie.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Ft?g.isDataTexture||g.isData3DTexture?b.texSubImage3D(st,ee,ze,je,at,he,me,Ae,$e,we,nt.data):P.isCompressedArrayTexture?b.compressedTexSubImage3D(st,ee,ze,je,at,he,me,Ae,$e,nt.data):b.texSubImage3D(st,ee,ze,je,at,he,me,Ae,$e,we,nt):g.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,ee,ze,je,he,me,$e,we,nt.data):g.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,ee,ze,je,nt.width,nt.height,$e,nt.data):b.texSubImage2D(b.TEXTURE_2D,ee,ze,je,he,me,$e,we,nt);b.pixelStorei(b.UNPACK_ROW_LENGTH,He),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,bt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Qn),b.pixelStorei(b.UNPACK_SKIP_ROWS,Tt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ci),ee===0&&P.generateMipmaps&&b.generateMipmap(st),ie.unbindTexture()},this.initRenderTarget=function(g){oe.get(g).__webglFramebuffer===void 0&&Me.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Me.setTextureCube(g,0):g.isData3DTexture?Me.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Me.setTexture2DArray(g,0):Me.setTexture2D(g,0),ie.unbindTexture()},this.resetState=function(){w=0,_=0,N=null,ie.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=ke._getUnpackColorSpace()}};(async()=>{let i={"fundo.png":"data:image/jpeg;base64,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","xicara_rgba.png":"data:image/webp;base64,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6Ws/OYhouB03b09TgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaLgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaLgXi8bg1I613+P1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/zm3CHfWPjRKe+sfGiU99Y+NEp76x8aJT31j40SnvrHxolNLpB7/rhFff9cIr7/rhFff9cIr7/rhFff9cIr7/rhFff9cIr7/rhFff9a0RSie/kO+sfGiU99Y+NEp76x8aJT31j40SnvrHxolPfWODly7g1I613+P1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/1wivv+uEV9+86QfATgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaLgdN6Ws/OYhouB03paz85iGi4HTelrPzmIOQIMF1IhjGGMM0x24/8NLwYwzTHbj/w0vBjDNMduP/DS8GMM0x24/8NLwYwzTHbeNiasfGiU99Y+NEp76x8aJT31j40SnvrHxolPfWPjRKe+kWnnAonv5DvrHxolPfWPjRKe+sfGiU99Y+NEp76x8aJT3n+oO+sfGiU99Y+NEp76x8aJT31j40SnvrHxolPfWPjRKeogUTCuEV9/1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/1wV5krVj40SnvrHxolPfWPjRKe+sfGiU99Y+NEp76x8aJT3n+vIiLgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaLgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaCOXc5iGi4HTelrPzmIaLgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaLgdN6Ws/OYhouB03paz85eOyVa7/H64RX3/XCK+/64RX3/XCK+/64RX3/XCK+/64RX3/XCK+/64RX2lDJ+uEV9/1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/1wivv+uEV9/1wiQDq4MEO+sfGiU99Y+NEp76x8aJT31j40SnvrHxolPfWPiuT1OB03paz85iGi4HTelrPzmIaLgdN6Ws/OYhouB03paz85iGi4HTelrPzmIaLgdN6Ws/OYhouBbzYJba8CjyiBNVNlECaqbKIE1U2UQJqpsogTVTZRAmqmyiBNVNlECaqbKIE1U2UQJqpsogTVTZRAmqmyiBNVNlECaqbKIE1U2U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","prof.png":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAjEAAAK9CAAAAADwdmKLAAAACXBIWXMAAAAAAAAAAQCEeRdzAAAQAElEQVR4nOy9+a88y3Uf1tXTd/tub+N73ESKNCiJkSjKWhMnUCI7CRzHP8QIYOSvjIMggOAgcQIEEmRbkiUKpiiSzxJJcXv78l3u996Z6QpqP6fq1Nbb9My99d73zkx3dVV11afO+ZxTGztvdOD4TzKwbIzKJ9lsGQ5OrSQSmyzXipTyUdmMzcE74pr3lTUcJzFt8xUFXZCpUmNTRaoJUyWYT2d0TokEmEUMJVi4/Sv+sSmab/J2mC8UFJXXvM1ybz5rTl06Z4CjAzc1WzytglisOUBgh02qI8UJungfFgh8VbKXDZQxKcCwkxcxUwc24u5MYVCmXTFg1tULxoTp3oSvMKW5Q4CYlWqiSWv0IA3Np8p0OltpUJHiMoan0l+8R6y1C/K1Fmy2t0raStEwdTUtXO0n2cpLhWGIOfJOWVaGKWMtrN/mVEtRxCT5jOcEXiAsn+NJ9hUvsAFlXYdWWhozaxQyk4YZC9VFRAtftMcXts3xy5ljQ14BYhhfc81Mhpkpm4cfSVNP9FIxrUQgh518NR1JYAVx5mufxW2lkWEqKTPlhAe+YJGKI842o6MCMXPakTW25TSYKUpmWshwtjrIDHi8W5jFTBGmwszqILN8GFAihRg4DYbHwMPW8/ars5r4Yhg+uJCRiOHHV718AqdQCe6m9Z7yqfTS0kIUhG4wXpZ/u+kLMOHETL6oCbOEhI/k4TFfxuNcZnVaeBnILJoWX1wvVZe6O0QNjbSWlqUz5QXjs2iBMWGO3DoeCpmYnlqdkJl3ncVBIMMnFTLjEqLvkDJGKqacsbQOi2UNZVgxZGYQex0ZPwKZVYa5PFUrSO3QBSIf7poxkBlanjXN2p12iSEfLfMm1ktTr9OT1jV8gCPIrHWe+Ioh02Qxs+xgwbi5AoyWMXEpcySaaXW64MiKW1WgTvSIBGSWC1P3haWePgJETBqArUTa1RncrMUDNsWgQSp5tkoyzue3sKMjkQorPKmXVt5zRlTfxEzmhNx4xLNaxpCSpITKDCwO+diq7ORTKcrCu4FAyLDVV85wy3ZpIbM6tTTxuNJETsp1+Pxnynlax+7ikKlIJ42YIntpQkf94SBzyoFPSmS6+XedKyxJ6vLodNdmLvG1CZnyQCHG7Ve1fBgPmWFQn5zJ8JE0frWmaYgYfuy6YF2lWYMrZczYUnBjmh2H1sR+B/bPlZlLzWqBH1t3Per1RonUSSY/DijA1JDhK23xscGbHzMVeck32cwVOgAza/PEcrZKZHa6bs1fVxD1MaQ4I2E3URWcah9fg1bSthE5G6a03oN4sw7zLJnM4BQ5O/2x64b4Uf/e4zXbgSBzp9USLzWWIj5fPr5AK+hik0OG3wuZCGL4iMmBfEWIWgFqx4RVct9ulfU+nX+rjrqvTcjwNSDeK0R8XAn9Li/5NPb5dFU1cRvzVfkqpwylxYmPK3mX1uYSLQ5rLdexmo3F666zmGHTugAP1JenFTKcnV6nSJ/6t2rj8xBJNUsrzPVJyJq9HdKln9KHN8HjQ5NaK7wOmA1OvWo3kHspc9S1sKL5MRM9vA4ps2ATcbZUeSZUgHXzY5KJJg9kqk2sMMZBcMCXVXKL0Z2yRLojl5EzlHxtQubwOaGH171n+KEkw3JJHV2R+ERz8E4KMguqS74ck5lqXmR3/N3rTpR9PRXU3aWqPtb34Gsqd9HY9QFXz6zUocZXx6PnVaXg2S5PYzie/nLSBLK4YHyisldOPlogr9yzWRlzaCq8UiFz52BunxU7QLMStBysrk+4kY8qmHbo5hQvhxem8yXGp7PVJ0pkAiFTMteji8fjs/f1Q8xjPQD5PZFxTcVnzflKbH0E5mQCX8wdu8gAVBdL6E4DZlpXLGenxOYMj/EJ8OkC5lCTzmNhYXfF6OzgmkiwjPZ0AXPnAx8JmXWPXa9OJJ9CGFmbEDFOsNyLmEnrnh8N4gtKOq+MOZ6qWn3gi82LyISiNZGn1fwT8kO+nJBZTeUfBY9Z8c6Tdy/MjJjRk8PrYy6b1pENX68MMcdxfNd94GwliGGzQmbhPjZxdnwtEuKu8JgTd/tOFxYoz3TrrsXNe7107CEPuYllzD1kTj5MhhiNzXvIHIf6WhGPmQ0yU/pkTqf9jhcxrgnupcxphxlsJQSZyVx4S4epS8ZX+6aVoXDnxFW89ZqOF5wyrKowq/fHHFdt3YchiMm3MVRL967TUwsTyZg1TZdfNCu+ugXYp66VasOy653XFPhKnAszI+Zgq+Luw1xhFsTcJZcMP6nFSJMjZg2vltpa4KQXYPNFZvpmEzg2HrMgcNfQPVYYpkEMW3jnpFXN++UrKssCoTvS6hyf7pqmVfGFp/qOSWl2rbReyCyeBZ+dY0wRcpnMz2NG73Iz8XPTJXA39dJRMt872E7rETKTIOZATTe7ubrszmUlYSpLYkSB55cx81hLKwt8ZDsdUR3Mjpg5q2JF9czZ6QiZdApHayupxMcBcjq1dErgbw5uK80rZtbiy+ML7dZx8MH77uj7z6gNRycUMnwl0F3R6cXDw9FODz/KwOd1QZ/AqX9jFNPS78PXYy0NzfCIPXiL1Pb61BJnh83jJBAzIqxRaK47THze9dEPER1/KeYu7iIyZs3DzHMNlB6QyMxrw991rXSXhcywUImYearkoJOrV9PMnB1FgbuTmY8/l+6rKRxfC/qa+caWFvHH3M/kPiG8dSf0YisoGD98Ee6EVpoqrFkCLjkYOesbBYg56uWMs1RVVaKcnTqRORF/zH1YLHSnBZjDd3F+8BLM/CKr4DHslBqMr2Akfc5aWAVi7sPEYVHmex/uQ1JQdVOYSodXBaPKMvFgJB8+47Awp4POxJlFxhy1hT4+8BV1oOnD8c8MXyDc1UUonN0JHrOuSj+90K1Bn0zbyDNAZlImw9ezaGlIPt0S5V17t19R+fi6BrmIOSRDELOe+r0Py4NqDh5TrdruIXhEoatr6xNt2xWppdXXzenZSuuHFGfHQ2TC0J1gHz18aTg7oVf08uqm3x6eH+FS/amntfGDv9GEAb/MSWqltbcXn1stladRv+3N9P4YfoxteGKBTZwebL5u6iSPdBRyRRucTRAmLyxIcCmtNLvjfNb0pi4BPzpryUbjUyNmJSKmvtYPD7KqsPwGRUbVLcZ8j6xFTvAFJnqvbh31OafiPVQRTi3oCupOUinNAoC6FPmixG3BMAgx1PvKa/w0K+m0A2dV5y1OJ2P4ys4TnX4Wz5RCZvSTh+mAnPmIGdPquUeXNikPrZeS4Xgl7pKjBEvXUm1+x9uKC+6ptOy40gRLdSbLb/7A5839UC+3npHIObYlm3rEmR9yadmyKawEMWlUHIFW4DVFXNFYQDpUlaUOMTO/5cGPvllTM641rEcrHQf55evB1IEst6URs/rZeFMGflJvczdkzJEKGb5iqC2OmKWFzEET5Au7EwaHisKsTsacFmQOFuYrZLd4eVZe4esoHl9FKYoQc/jhxENXVj5/zk7iRQeGA2ilXE2tf9Ivn3Zxx3GFQ/CYpSFTGQqy55OUcCwvnrKeytMKEHN4tXRas5BYc2LhILbSwkLmTs564HO9xOqs6zkGmNY6XYsfi7vm8IhZzB6ZJbWqJFfb8kPLuU4Zc+CaXkUr86UIeGUIEbMW6jupZppDyDSV609PJBxIxiw+XX6OdQB83qlyCy8aLI2/Wq00tZg5ta5+sNCtu/6FhmSnbTCtBuSF2R1KxlTUxiHmchYWj693Ldps+a5aK52+RuFsRdO7ylLrjn9W/qKJnHQoqiECMWsxr1e1yuAYUchnKVyVjGFHUlUrW3bJj3Ew4Lh5zFRS5uiahy/rkil6gELMGtXS0prpSKYzcHaHZMyAlx1dPwfSS5ydkJA5Gq10nGrlBF/puBBz99pnfRXUHVfrLdfipzH7m7PJn7hjMuboAmdry/HYELNGIXPIUi82ZZqZjQ5rEHMnl6PevcCJZpGXmMRMR3lfaIfMSbTvofy+xx0YAEYHBU7RU/fhqMIUcEZJdOq3+AdQQ8md5M/jCasTMnz1VQkKyNDurCwFmdW/1l2lvgsHhs5Xkm/FFxxbWrdH5jgKxWefdeU938XSU8Q48tR9WE2YvmXS/IMlrOu1DmGzO+XM5QcuRJB9mT9mDVW3mjo8ljINLFt2lABrH/wsjycy/w4qc4UVt+0aQtYm1ta1s61Di+m+iu/sMnJGXLNaiZQ1pwiW1SkQvqYCsZgjxgqViD/mPpxSf+FsJGAYQA3yx/By4JxMbR4+sGY1IQkY9ZU6IX31smZVYnx8mTKPLvi2NGBY3h9TApmDttq4zI9kmcCUoexNSgDTNB21e8JykDmdRjn+wErwopmvNqJ5HWQOqIDvgTZvVSQAI2SMvsqrucx9ux1i+uRcwTOl/WvmgmC+5LvcQ2Y1gS+NtRjnVX+j40r3kLlbgYXfSGKTGIlcNWRWL+OPrSpCwNB4UYih8uQn3HTHWOalXpkSMPhZWsbwpar/7rXdOgMrFDAxxPD199j1yQm+uhJNApiiGVWVowTHB5mDlJiz1Q4jVACGUYipHlaK8KAj7nMnIDYGvArLaiTxu5unOPzk9kc+8sDy90LAkPPxQsTwCVpv7aPfpxX4uL5TB5h59nZYPWCOTD7xBYqbA4z91SVa2yx2uyPtcryBsxFRWAlgwI+4jLHQwfMh3ITPyjLfh1WGWsDo2Q5Zp6+b2iDiZgYQFlJK9yidLFQAppzHcASZiVBxL5nWtL4kAhgMHj3P1+VokJBTPAkxs3ree3yBsyV0kn85/J6QMTxRbC4kTPQV7i5eOFtz3vQsKPCXXjsQqKfI/Jh8sxcB455prDtEyEoMMMiDV9W2KbQsKWLuAVkRWNGogPebws74seuJnrwPB+ocPm5oWRN68CZaTFIb/y4ZS5ytOPHcsLX70RFZDh5ZupcwxwQ3SHtzw9akzzff5tkFFuWlvQ8rCSwiYOJhivkxJxsW0pmcHRQrBIPJjhJMs8hxeaTdKRo0R13EAVMoY/iIUt1LpuMKGiwRy2iKcSUZ7jv1eo2h+twTgEmEyWZUHWTXmcFtdGRzw6cPbPDt7s7U0YoDZ0svDEMEhrifeLYSMfFiH4bHDK3GeyQProKZz3Bbq5CZp1z8oG87JndWnnAKMdLc5oKhzFYTo+t4rZCcIazkVTvOIiWRS470l9nW840Pc2awkjaaPox5ry5GQPjdqLtFA2fHmTxKOKaVfBzdQ6a6ateUesQ9VzWgVD9r8w6qpaUCP6J3iO04dNQvdfdeR4b4KyVGAKrDsZ2QfqcDXwPMR+9RNXKUYIJKGJbEPIKVszU2eUzEREvDJpEx6m1j78yikFlFxziRwAfV5ZQ6aTKtxAa/5okBiq/9ddig3V3IWZvVycz/4ErSP/KiMvKHnKPLYsXy3fwgwjQyZsy08EMxmZkaj6/NJZMaonaQCWSPd8X9nAQx00/2uQ9ThQhgWLBnRwgnfMX8jO4GUl+0D3BfGAAAEABJREFUYxMyMwV+KNpGppydBANkSXhwEgEa6gy3uxKOB2aDCx21khAOKEkSyxCfEwkfIy9HLeuDh6Ns/bkDMe+OvtMkMeJFXkbG3CkDexWBpS6MctBMiJjVn0i6FFL5cO/UAQBTG6oQs2JhcJS28lxEJoxSBZh0FhPKmBF7iKwXiccoZFjyCquKPQ9iCupg/mo6diGzkEYab6bMdC7B0gkMS2OZaY4Th5zFmgbMgBy8n9OsohXX+an11bkCn7UqMoAZn/dKPHgHEjKzpcrX75M5csScXODsVBDipzERYlbBZOYJ6y0ZClQpx1MaItzLmJVAhk+Sy7Rm0cyIObzL9yA+3AEPjSzngYXeamTMjIu7E5myo5uxNSawmRAzSFhk6ydfgSus4iWLxtnEMdmCMiaFmahL5qTp85CUOTvCvhEGtlatdDDNVBaOqpFnDfXnEsxad+ttmAFo5uywamlomH8kcsrXXC9k1ly0OcNh5uCdRghnTuceYDOB75DglYiZS3oOeW7lPZmvYlpzLCxRtCEyZuWNOnfgbIXTKZZrkmrr+rTI79y+Oc6OvidS1vXKCrrOipu2hHz17zgV89WPz7y4eDCIl2oIfnBD+HCQ69YmYVbvy1vd7K2R6ddm2tUNKcnUj2j0/9iWva6ifjLzfOFPVnW+yhrFDF9f8ThboqBEejPVRa11zYbvFTO3l/0EAl/HGyeFTFcnYpiKk106cCyBLdC8nJ0UuroqwLTwRyVmVq1jBgW+7uLN9BpdDYXREkZmMwAzS7TJGv1//EBO4jCxgWIR/dSIyaXEglnHaliuHDPsBIdxTkRA1RVFIYYVmddEwgsQmkqb6V7ITBESQqZs7JqFT1r5UiZolqCYBwic3Y28QV5dEzuRq0wxmTuzypq1e4CzgariSLUfAoNVzpyOWjnHPeUUgMVe5gutV1rDDIMV5LbAio7sg8jna4ISO2DUUQ8OsMMta1tXy8wpZA4RaoRMR0JAW0Lqiv5Cp1BoLrEFNVNFS0zQZnzqdh+VIH54wqTcz8goARswAnn4ZbQHCbyoWeYQKBMuoqL6ow8ZHaUraPfSgs0MmRVJ8am5wTTpTV0Y/5LCTJfVM85XMxwyK23riQJna53sVcNPSuKKC5RWAq6WyjCvlDnw0N+KMhwTRkImci4BaUAdD2QWD3zgGMhBXDLjILOKXeaXT2fywNk6XUr0PM1Y9y+BDDuyNZGHM0xmyZIfyoKK+CpK6O/EiLmbBvbkYQCSajVc8WRS/1IxYlaiD45YL3G2qtccOv94Ga201mY+eOBs7qfjcQaansfFfCfufewkhQwfNZyS1UsTI+ZkpoyfjsLkbFrIlCJm2Ohe9Y4r92FRR/IQyJh5voMlA/mgnidh0LLS3rfikcEpQyqLAVxm6r0dYFoGL2sVMyst1jJuvMS9dM5i1mZBpsXD17lrJ81yOJsSBOMsoSlzQdGW9vmeNjXmk3neJi1FMo/C8e1gRlUwtxeFBN0ujIcinS5m+JTtP52QmaJYJg0rY1hCPdXnZ6jv3cPMlC23jMVQOolGX4RrCWKQSREnKp5LkIjk7pwkanh1Iy8Ci1q9lIhHriUoLwj8oVIi0mP0M6cpaXhSIk8vZOYBXGTQSbRZAfMtJTHpuDgKP+G55HzCNhw2qaZmsmZ1eRBiRrcgqzSZThMylWGV/s14ofL74I1xxaTj8xOFDJ/AyTo0/vzB00rDW1C8WeXbsdkgs756no+WLv2u9JpIeCHxMOCug4t9ivyXTyhkDoX+aLYjfb4aYOzkxlsWDZxNUMzhL1P35NhRglGVDhZ5TxxWA4Ypxv4yLzPWMorEjaWRQ8wEWaeemOUQ08MHPqFPZu65MpUeoilHIu+pzGwm0fhOMl0vmwwxbBQP4icmZJpp56RMLbSKQiTZqRAztNAn6ZCZ3F464HhBEHK7gZQVY+FOfwxCppl4CGncOw96mM5yChmzRntpkYnVk07iX2K9CRGqHw0Qw6tLM0m1n6J24pMCclFYJMJ4GRMpTe0MmCrf71GopSZRzCFCZpaXrk+zm7MQVYLjEEJmbuTxaSETbd8lraXRiPETrR428T4Ln2LHIYb4pJAZ+lKTVkU3bW6Dy3aCNGYO4E7dDwYk13llGNdyy/XrdYiQMQUdZi9Nu1xwSFrdyANp0KPs6ATHgRexzuWow1GmNdunZL6LAmZ1M42qC3L4Ag4qQJf1aA+G6NoNpVVChk8hZApFzLCG7fItl8JMcabRROabI7OewMv3tpwiFKY6MPOuaOR0SPrc+z71Fg+HF+qHOocjEiXhSq25novToXdK9PTaBueUy4UtKWRWMLRUuDA1e60qlD0/OBeNmJL2Gvoq/EjlwqEgM22olDxVPCa5u4OKMOT+4RjKyvDJCyGzhGN3hByqsq4rIGNxkp9uM1QhTQOIBWHFp4LMQmWmc4GIGdBygceYRVIyfsKo2dDcgcDXJfSGhanHroPpNe5DW1y04TWLeb26FuJlTHdUuad6ZzYJYsJXKTNI/Oir3Uxx7sCnMY4O1xW8vR2mD1HJMcUuMkdHZJpSyExXpirXTVGMbt7pzuBvMspMYXVqqZldvE6SesrrN1rGDMLQqpTS0rDiBSJl3jKxMS6cA53ItdT28+vy+y6vhUgne1UKweVu1kUW4G/kLjsxpTMVZOpejUUqsh4wed7THbiRDjc3e8FCFISRkDGhciJEyV3/WreWuSLNXQp8rA9m4FLVWrwkx67nCIRbLpTHM+9StU4hwwfPaUgGVg+A+E1az01wsujoyh6BlxWokwPpJXSzjMOkkvPvxVNMnl48bs74fZhRL9FwSKIokTq+RQ0Wg+9dgZ1z3LBZp1pqRhWKbmI2BC85tARXupI5l4Orc9DWIncj8KkGIBkhYYqUzBC4xHeZn6Wl+fSQmSzB5cHMB5NfNg1e6mmyzIxGTMWWIMU1LdMwCd1Lm0mcMgReivRRWrakn1jQH8NBHaxPPa1SyBBBP4SqkZXDxbvAvEIUuPBIxEzmHyEXFMRKNlc4InnGs0ImkCoE7YVxExewcCpx99b4Yyau9TW24TqFDKeaPUCJLznCR2I/C918QOsdZOx64bY5ZiHT+FdYirnAr3AiTloA1ZHUWsRk3wjdgw/ytaNhnUKmwd7dADBR5EQIYz3p9e4faH7MfRgcIk1Oq5qkBZ3RZZGcuxk7YPwo2vswUT1TgCnDS5EVTt3q5lMcfMX0cSWBV6qlaPQsYGrlSTwmKWMo6PBltkS8D0WhhKzOAxiImIEdMQKlyFK3+zDJeNNQ5UX+rAvFZ9FW5nKMAFm/8uJsvlKWptvRQixocBZ8VK5CckkeoF3Wj4Xp04k7XNiohPOnF8M8oCugkCcfo7BZceDssEmDUQJWcOC152xMZE7m1aw9HEAU8SKXaLRgZa2c/FkZYqME1BmzGi9Opw6DADvEstTVqqXC4Mp/8DfpfL1DLnN1HmeHmIS+oe/MJmQOXonLFn621y3bESl3hpvGCBik0CkMaH65eQw7nrUc94EIhsfgQU8QmBj8goNaLmYRZrxI9+02buLdIOAXP1QSkeIxFjJKpGjEsGSs9Yf1LingU5SsouSphfIFrJtivmqRolZBrRthxwk16wlHAtrTCF1sHJwJcAmdJABDT4uRYuaArVWX9XqZDPdKNveKi1FCRvEY0mEooWJ0kheHR2wq8/Q8AmiBJj8MrPg4L2w2TPpSXXSkXP8HzOmZihAPK5UKHP5YyvbLAGW5quoik3KUTS0RQ5dmNo10WJhkezAnfo8ucrncOLxu7SKAsZiRLAa7UdRi7FTRl3EHVxr6ZSG9o0JT/8yQXIsTXAQ/eKax7/N1HEbRGEODcTGn5ynxV68aOZmgYIkzgpt1hLEATfcJVjYzHA1OKwNJExia2so/JTWYjxQp4bBaSZ/4MyqsBC+crcm6trjBAKIDS6GhTC2RNlr2UibpqAQc4/pcGC6sNGLZO41FmX2eacR4eCksb4a7W5cwL3o4LspyV1OTtwYGKJoL0mLNogG2/wxZE3qJ0dY1Aoz+weP8VoiY5CxPEjKEqzCeQfA7Cj5/9KoMpUXzJLNRWTN5mCTJqGBhE9lKvoTJWpm5COmBpxy/In9FCa4BeJD3sQS23PP5qEn2a+fgIcduoVpynt9Y0fJ7bbJxtJhHxM1YyCysaNhimbPRxj5kvkRnJn7b4YG26XOGNpu4OxCTd8K9Hs3efWNAozeNPIioYhVXx+YAN8csfFkwrkT78ogeYLtxcU/OsGT/Ar1fI+BXflwYRa7Q0AWsD64LDLT26kNRGhMDRvFTOdBs65WLILaea3higQAnfb7YbUc0HRD9sF1kTF5pEBFp14gmT36qFPR8Db4id840HsqBwdsfQoTWwsXJC/HuAi978S8CG2JGlRsiQLjBcUTLiDji05MIlZqIhlVc+wQICQqmSjeg6Q+Bl2YJwHiptS1rIVqA0FBfz3nDeyFv+F582NktMo6SMQiCdrw61c4KjrpxMiXM/C5grrWuonH6aMnACq5MnaUQMGouC8wQdkrWCBmkFFXD+75venmHc8a6DU5NY8kixiRHdOak0xdkH/sRE0chCWHV+40oMJcj5yDiJbrRnR+i202xAetU1Cw5A5iwL0IYtXJiHRdQEehp+r5hXRsUGMgX93UKyyH3skXP4Ts1RUpvMTvs5Xj0cN3pwvRo1uOGtHwBf+Q8S4EaIUh0GQDzxWUkEsOoKWysGAHJVfGyPR6x9aqs+cicy1T2aECG1Nck6xvG9qKWHUKiCNg0rZZ0JGJ8cxvfseanGCaYyMAemMjkY0qyqhZEK5skSnWuAVOF4sHxEvshr0ttxGjEKAPVKzDYm0HR3ioWE7T1vARPE5nqx4bmx4c9OeiptFlalkBAVcHO3NZD43FjFiAm4FehHjH+3nrzNVzHFX3feEtX19Bi4oLVxqadlOTKfc+SnSB7QHuBYPAFC2FKiT8AMUUSsmiUmApUVSTyPK6xRFYdueYJf5SnHZAGeNwUwrOW7Hd0PRQygVaicI9y0j4yXvuypFApGb+JarapoTZUJ7GiSDGpUg2ZMA1Wm5QWMsgwRkIlFC/2Os18qQJJrDh6oJhCrnlQ6oS3rxh6YSgb9ylMHTdJXZFY2c0RxC2jiuqVtQGIL1eg7MJE1v3t2mJzR8FTMV4m/Dmslwsn1VWXvOkR6Z22EJhdM6mN3kgcebK5mS4QcrbG94eDrqVRECFSDL5GrtXmiqkLKVh8rSSRZpvLBmpqixAy0JXqoAE3+sDgjBaT/KYKLqz2TJsNAUzUCUpdrHU3jez28eco3jsKjEjU+4CJ48Xc11opXwTh+ONidAHihTM3sFTP/rzv9pqdrxAP00mYWLGz9KrxVNksRYlfGrm3RmAmlQFGaqXE9NlAv3vaQmY0tPHC/uhEVo1rMJNLOpl0dTsMJ59jIBqVHWyL4qJk9I9d3FzwmB8io7wlgNHMN1x1jxiGyUTSFwfw5uMAABAASURBVDcnRnp8nS4qn38fqqSw/jOQSU4W5dN7d4DQY6AUqgfZc9DUtBM/WTlBifPe90uoNYQ1hSOQl3qHIr1hY4ZkiegVAixoJBL0dlkL9iXNzsMwWY6jUXom/zqU4lepAhdzEAaKn1EU0RAr3jT9Xl06Oz87O5MzTSSkNpeXl5dXl+edQI3AkrjY77c329vt7YsXO1d4zvlut9vtt2oOwWZTXnzUCKxKx+bj5apE3u/kPIh4DKyFVKGtSNKT3agU8j1boxaPkcHno9Kh0vjlEwBGihMzFPfG6w82rGnaBw8fPLjatGI2W5i0lMC2rOpRLakFjm6vr29urrci5RfvfyQEEGtFLC13YvwlQxmjN1AtK3FXWAFBjkLGqJ/23VBO8FGnlvQXOP7kPZMsDwRLoAB1R4prE145oEPtNFsOGDEZjbFN1zbdZz7/pGOMbR49vtTzjYIZsZLJGGFkoWqQomYV8aZtu8snZjSQ337ytG+aZz9+Z9fw/S1vxAy5SBFxZVW8EbwpSo0SoZognl7Eg0eTYWFGu/lOFi++ho6l4cSLehDydQQz0dcyC+hqAg3soFQgCCDwXuqMiydXG371xc9fNe3ZeSenp/ViUhro9JDauDcAF4CwYVxMGxBtpjRS07DNm281jO+/vuW8+eDb183Ns5d907TEXlAJfVQjMqWTpBka0jtAR36aS26lB1GogMWDru480qZqPZqlzHaVFCtl+onCRi4E13stJRhvzj7z2sNNw1757KvCZ6W8C7xX38D0Enq8zHg9xBiQQ5H+UKhxz0laxC6umqZ55R80/NN3Pto1/MOfvlQzDJiY0uSUPz31uhYwbUG0gAsXneEGOYt+CIrXmE6KU333YeUMEd8Ks9xbJesqmgT5jOCzbSdk7pPPvvmQ8bNHjy5aIVCUDBe8hAVkQgAb9XwwBsc9aeOEJgM4c6+g5RZ77Q0Bs2cf3jb9z9++ZrttL/2sNovwbNHylzRFml7GEAWwSJEvbjx3fqMk+Ie6b+uQ1p4mMxZLyNlv+qMeMoGBxnd9wx690vFXfvGtrmGbszNhvfT9fidbR85bBG3F3NNe0zlTwWDGumjk6gvVvZ1gBogHGJJW1YPHjDdf/a2e//x71/17LzaSPsA6oy2GSEVk7tc8GUOM7Q7U9AYNF/FVKOVYHog24++BxIPBLWnhWcCkAwkZABihZThvLr78Rss+98VLPbDLOd9q+m3WaHiDvQ2AinNoBXxG82CFHtXRjIzWiiaB953wfZw3zatfZ7ff//DT79+0apFRSIDJRIaDJJNAR0KC+g2GCvGOv15wjpSAFntkJVFWwX2TmHA3kwKWGJ6y0fe86a6aB7/0WXb+2mPW9HtJYvRaLLVWAm4gqSRfA9xSruEIX5xTT8qiMsIGD936fAJ3MiY0FWv42Tc3z3/j5m/+rrnZb9RmHEhMZgHj63xYkOm0UmQ3DyBidPbJsoavkxOmIQ+Cr+axyOB+WCIfMwrm+13Tvvak+YVfOWeXZ4zvt7rZ1bR5+c/s6mb2kITgYKi7ALd5UA61dsP858RKROX6NaIQxXe78682v7h99hcfP3uv6c5IzeS/YyLYk+CqQMNyPIaCjPLC5FyyOsSjpKVC9VwBKjosNCaggmDyN7+6OfvKWzJSvzUyROGl5Za5yN+A7jL3D1LeWD9Xs0JMvma4QIGIVCWxbi8ub5uLy8dfaH72dv/Dn7RMeBCjNVRSdfk4scJ0cTVE56OXPMWVUbxQ+EJcwOS9vQS/8YUeuaqS7/uzB2e/9JXm8Zubfq+d/YDUSpRIuAC5gigMAxeM4gxJmWNb6C3lMjE9GkUOVCXemQkVxZovfLl599Mf/ccXt2ftYDDI3NlgHpN4JAIlLGOKy1kSM7ktQwCKjGQLYvFt+9aDL3yzOz9n+90WUVdl8UptpJedO1kCZ6sx4KlGA3mpFwScyyxMtYQY3QYaVExOpHrYft+88daXf/c733n3+lw6arIVUtS7iaC1JzBkWLF1jeteW9dEFsk0slc8zw+YuFWxxZifgS0p73l//ptvfu01sRZUWEJGlwO8aNbiZA78bZHC5CesA49lWgcCFDhGqlgqLBED/w/eEfBrpXf1t75vH/7e73z77//mhV0CDaGWrxilGSu04jB/jC6PWtZWpoViaUQvayEvaxX2wqxOcl2CzqvftVdX//CLn7vY7g3pcbpGchW96stRXYcY+wNxXmAoedlhTuz8M1oZqanN4H8fNsiS8fWe+tb37Ld+/Te/+xcvmzMQo2DXhGhA5oXuZGwKxLilYwkaEj5UkXg2sfrAtw++9Opvv3Le7W4AGZGDV7IPyMFYuwkKhItSU5bDMGn0S3+03ArFp59WKiAQWYedHaO0BpTBifuAXyFfD3K5ab/0xd/4dz94/8LJF7qayYYiT5vwsaJ93VnERH1kjlLGFHUeGZEYhFnmz/cjCuhdJtNmvO8vf/1rv7zZN3thFJmrds8TLWHcfk2AuXieO9ZIO0o+C/bA0LOEfDmAfhrUSDywhsvRSDmApd0jFijWb2P+SHRRVGnXvvU/vfPH39meJT1XsZ4d+CQgbUnd7Gr7MsV7YfqUiZJPlMJnoZMOxVK9wlIi4aZ78Mvf/OLZraQuRuvJZteOF9XYakYcIVggLZaQsYoLsBhSQwX1oJtffZVsUJXU11Y+bOwzXqWyZt9/7l/86h9+koIMzcqJRdKmEtUVnSX+U66VsAsvY1tnGreUxEq3CUgeUPbMk0ph6EbaPv6l//LJ2e4WkwuFEzUzyIgboJIc91X2k4GYETowKeLDrwQnge1YnD7uzGx2oJtRTnBmnLdG6lhKI2ZYO55m3oUJOfON1//o2/voJD5WPt3BMSeHGfUH46aL0knawI2suCZpZ6r0fiLeL6489uH7FKavvu/Z1//Rl3m/81vWqHEzzgjHAwxopMSyWFHKqNGN6yEEoocqpq0cNF1YiRwNb6B+uJgLASSOlU2gnV1efPv5/+Xf/n+f0B0/LExKEjq70shq/cfhRlwIskoaJIb60vfTi0Z81RjNVHYufyI1/Vw67B7801++ujX7nhumyn2CKyWMvmrA4gSN/s+yncaT54DJxF4VXZNxDUB0P9b9WQAFDPMqISPFi7lhlRv4t+//qzf+94/UcBOoHJrV6TqM9T8t/TRosJgx/7p8QwCjD/ve6xgQKiUtYAxguJiUAt+iJPh8k++++k++vLvVg4eIsgBRgjSR5TFKkkB6wjJqiEULEnpCYRe2FSlmQSha4w1ra8SID7lqOZRot1/v/9VzMW5gEBWpsIhm91WoFn56YzgHI/2vqxIxHmqo2/EA7AX6KZt3L8aR6RRLUcr49nf+8eOtNEqseDBSwyodLWP0D/VPuPKg4gJtw9QfPEsWfESaCopk4KB0t5zowGa2q2+z1jkQZfLC7hvP/5UtVLR/QVCT/jtwv4cb8Jis1ZyFjgYKj/HeuPVd1pYJCAAJ0yulhNwzZZJGl7Npdr/7P3RbO7vStr5Gjqd5oJJShMXz19EChYG/8EqubGCijNvrR1phTi071GjNpeaAahPSsmj18O4//+jfnOfzNV+EyPIn/ADjTO2fYBCiN5gyY/ohj3FPe9/kW9A36uhFKiddWdIz6+BbYSiJIKJvv/IHZzsx+1GrIlU5kNpaEaMpijONwKYHPm9h1KJh0BapMvlld0gAqoRZPaTm6ikCbNWCGwsHvUCE/+K7P76IzNQPA9ep4I6A5IVZOYJBJH52lGihcMEj1+NFNDItWXb8RY3U7eV+1ZUYxBW5f/jfvioojL5iGYzPeAG3NRcdWKDKQcJKBJ8Alw0GK9YLjScwOQ3vLWbWnKr/bfUrr5JdBKT/37/1D39ujzayJSGJsPIZxmS9SVYTXoxBKZiRjMkAxn3BkocK/pNpveky7jWJGSqz9Bvu/+AfAMD4jhYtbpwQASMD7ovrgwFFYME7JVbERmYTWXZj0II0loOpuqirXQpBGcWOPqjX2P3mv3//LJEbLpBWS+aNXfXbb1aq6RFh5awWeUvElFqyIGk6Qvy6x+BRBCfhejFpJewBBYPXuFH7N77mDhOzxhGcVecuAoGCwRJoJIp5gvaFxYiUDogTaAU64BgvMOjk6qZy75lbNo7pBrx58uR9w8mTqkndlMzWXsG4MK8EBkNhu3dxnRQKEm+ULBKSMArfBsiXfr+PH7wRJEe1jm7E3Tff3HuIQWONFjqUaAFg8f403kcobGrouVtg7gClVt0YU9aC1MWxusqVTHWE9is/tITMiSuqgoSIEZBB1N6aHaYcCjKIQppxpVgLU5rHqaRKreE/Y0oKrnO+k3OzqZSthIwFr6XYw04jxrjm8NARHqIGnjmEGyBlSN3UBFomLBQuMqx/myzs7dbUNs51ty2n86dBRWWOJG+6r/yRpR0OZATbtpBxy/QMsyWMDeM10j2ZM25HCXwRQwFGepDsQL3eFo+oKowPO+fMvKRoCDU10soBkdZ2BwQgFWK1719j/aNXRYWoX3pRgAFMMGOKFi2BH8aXIyxZkOxNTF781zOeV8OTjbVrsGDEtVx2p7RK+3iz9/RmABoAWAEZPe+TVGJKlBmXtJpvqi465ouQErOK9ARne3gTsNLsMkanENU3vdgBpmGM3VZsjKAv7nYZAylxz6MX+1fe6gUoDctT8iWQMXCaVIgbW/0QIYzIj5YvGR+ZvoDllT8AA/ZFsSOCzhMr1URr233T9q1dDm6pqwMEFpGiAfs2YeG5WXoGMLIdYz5fispYui7yMvObrfQxVQ6fRGP2frWpERN9vIYkY5RCGjit7OKBnoQpEWN24odjAW7CgidlAG4ASqAAb4q+x0UgFNq4J1k8Om2kFIY7yMr41OwamVZZ4GL/iZ7Z5dxqmjBUaijIytdcxr6k0QFmoMub2qlmE3B7IheUMCRejLiQgJHHNQWSCI1rG63o21V+9Vok+6PVtkjlkHHKVx8Jo+wAMQffiBggZWgC46SOBxyXAQNuE6IM6QL7s0WM6jRCxr0y4m5Oxpi1K3LLmbaVW83JFm5bIWMcZKUCCCaz2neUzzm42Oy1etBzcyHILfMtxIsCrmhYMGkMClDYLyxWfMDAZO1ceJkwIdBg/RUHOTYkRYzcYkxIGrV5h5llBwcA/G9QHTm5AnURi/Fd61NLF9cqB19Nm5uw7cxgOyDHdsY8a9p2I0WoXIHFWKeWBJt+qHe11MOwXgUpRMmWNKBxst8oGgsZpHiAdQ2v05xBlsgABrOOYE+pjLRyo8El+r4MNS7O7vZKbfikjiuTg+FGxliE+LLFQxDwbSCUMFcZWPqUAtum7LobqD1w0/pmVF/Uu+PqSKzdSA4otppRCqNtm1aNIMJKE68upJFffiVnTCxoXbspmk5ImV3a4Iwq2MQkXnRyJgb26xgk2sKCZOjUtN/IVXNctmWDr+nY7fWrcvd+gRfxv1p9YskLhAZmvuqSqkSHHpcJQ3NmwuzEAAAQAElEQVSaCMI7rNg6K1mDbs6D86yJQUgsJjYbIV/0vD0105w1bS+H6jXn5ftd3zSXTy7P2u31ixf7puk66JzC1QZaHpvY6pLbHh7zmNCqAcnqWcxwfwuICl9hEugz4tSl5hb2peCVCUEzse2Noonm2FUJT7PfJQANoZpCsKg+qAHTgmzaTDnC3gCuU6QNg9KpJX3V3mgFXjgQB3LEX9Sm8uWyfi965Fd/5YI3Dx8/ON/cPn/2bM/2332752IzGgsaWEL/lMSIWJfMFzdWQGdBJzOunJCmEPPPyTRRik3T6xmqpjVj8igVsBCQf/a3yl2k163p/7kYtVLT2WjEQBVkdRYagGEkh0FqgLifKHXwwmrXM6jj7eCAccBszgTfhQRHzLXqWSsgzIWf4urJ+W9/hT9+bcOZPFRW+DEaxn/rE/bDP7n+5OZSETwoZ+SbBpOfEHi1BPC0EtVkkG6nYuP6Sik5Q5KFrEPtPYmEEUPXO+0+MDFk9bRCB/dSPflcF7Bdb04MmlnFEAlGhVAyrbiMSoWbziP9+7C8ejmD1U/ysuIjnVRHeu8n+M6CCLd7vt184fWv/lp3tmn6Wy/rR0/YF37v+Z/8/O0Xlxt1HC06qpqAi2Ux7uU6vG9otNGM+edGUQk+61dMPEUj5AcygCbR0UW17l5iLWglTSuW20j3gFKkdt4MFi74H6bAke0YNc8oew1v9z80Uk2Kbal3Nu1GbOqgfK/WiJGfjPH9/uU52/I3fu3VX3iz2Tdi0ySf4e13DWuf/PP+O3/75y/4mVsBqnWfmtEFXgsNLAEewyMON/tS4VNRWBEVRsfVhUFVMkjE2ATg39sXekW8pC+63a16ksiXssZO6SSFCzaVzMgdZzRGnAczhxouGBCsSswVVWKGpWid1DYbIRbUbCvzH3h5zi73z7qrz/zG11/rtttEJfXNvvnG13/nL7/1aXNuXVaQL+mZW7BEqF2UVsJLHYxytPWF2auR9zzWZdzlDArMHGxng1UHRleL3ujDm4gAvHjyHt8blwQ1Xo3oL1JIzOXt7x+Z2jleZaq7shEvrW+dgPFGdVnoD2FJq8FCuxOhS1B9vP6rP/nsF3/9cSM271NQi54X+JJ99p/+3r//q2cX0vXg3sw0NU7f85p0yverkYJ6utpd0ltcZsoHHG7Jto7etLtdaJoUXzVbqZNkanIYQwPbTB9yMYF5KUc8xCRRg3mLfQMa8xdsqMogSnx1lSinlSdOG6mXd3LKsl49b0pwEwgqveeTZ9YIN96jf/b0tYvd3mNeIBJQ282OvfY/fuNPvs3P4Cs7bDiXTMgtLGLsPHYFHmUl+MM6lCTQqPQKRccL7rNxEiYWmPBE6P3nzPQgjBowB0IPw+sdn43HzDatqQSk9hrL1clXihWLsqYDrWSFnmanqj/b4Wy71SnovfLj6sF+i5JNtQff7b701pf+7EOxAa0BhgUinutgiwu0krfzhpM31Ngm5UiIFwx/pmbijRIxfrjdm5EHNUXREzIWNFriKGCIRwRspLvKsVHjdrGw4ZBlx0sSLRzNdTQGpL+RycMOnIfe2teYvtiOJl9U+na99ILXhnW0+Udf+9c/EkzWUINGbWSuESq/GjS5TDvhPnfqxj4LJV9AT+Dys5I6QhLU9QDPS1MQjDTP5New57eXaoBerhtT/webBGHOq+iNWY0jx2qEA8fIa7MIo0E0JlbC/FsENSfGicR4ohpzNywUrjID8a21YrpicGSnX58hyJv+9jP/85/+6U4YTVarOB2Ep246NdjJ7Ybt4Jbqk0pfqhu4ClzBimwbyrzGHhhzEbhPQnGKXPMlof3w+srkLetfAsexB5MY4fzVXzZocZbCjhOUYfCLli2qYxvKJS2Zpx3esYnAmQ7qHoEMrddDPkzABBXs9uK//uy/vtUzyl0KdhJOqCUsYlSBFV6kXJYTdbSXCNkbXmELgh8NESoqsj2gNlbt4Y6FXmg/evGGPZlEiZcgMkQuPWgNPDEmBS7+k/IHvwHx1VMIiAYJWQK8QP7rOc8eGFrCWAFiXs9v89Ogf3nXe/6rmz+8OfPliJmUEeUxWg9J+1P50cXAl91PgHipPFhSi22DF8Bazv2KYCKbO3spOgKYaghxan95m8F5jBeZNWILCPnJyIJQS0WN7sGyCxFTGxNKFSsXYSVi8RbAA22dQoT4xDR+8yvNH97g9ZR6fCXCY8HMcNmPWmFGihOA9I5NZO5hoMuD2x9c95lRIPrsb+gy8zNJ2SlmYqkyk/SENEjonI4iaoVEDVEEBv7SfDYVwmQdOYC/gYgBNgpan5rvwdEND25++fb/3J4ZymoncivQ2h4NmC+Wp+pko15OH3Xz/c1zo20b+6ghSbjP0uAKAFOSMWRQGjIOJPq9wGY/Wvkm3QMx4CYvBwsgCDkPbrpiI9D4skVHs+pIS9MgPYRi3P1c2P7qJ3+0R5MpzO5ZYHKxC3aer4F3y5pe0zF5AU0VQpKyLCRjO8BIPxv5fEhASnIVx1uZqRlqEbNrKl8jgSzcCuewrOgDhaRoyQAs9TbwOANnHhmiayJFnVmw1+g+QtZn/1vv/M2Z2pnPPmnNtGDRj7+3AxfzD+RqTSgbtayxipcuI6sWMlZ4ZR6FQ1ARxuyl8EzYm24qqx6NsTTGosaynFDC5ArF0redrYNT9eP4RjMwnd3/VtJE0BF1rbofhr6Fr9Vf/MEH71yY5USgpQm8yF3mUUp93zMxlXon3AOKrcX6W17YZGPYVkpE9Nsxl6lK96e/btYHW6eXw4SZaYKysHoJVStkzSpl/4ufc/q3QlEkBIABl7n/D9IJs3QsNNmcXoJ+Ha9Uuzf+u//1dgOklRnBAt3UeJblhCydso4uRyb2OzFvVE4+tkzCGr3wlMNsKFBiEQsAJlJDKWX7/nx/ppc+2A0KffXjCRmcQNgb8S/mFbCifF5p/W+ezHE8BosevRgA8xeSM1vUgF3KfL/Ml7/5b8WsLOvVgetpPfBq5ktx2r4XPqXNmdqDR12RG7sMYDN0cEsiC+QVLJp9zIvkLtwoj5sqrtvMQKUQqnIkZJLjMYzIejheYMrgw9NJkDbAj5Ano1iY/Vs/j10qCfnp77/3dicHRwA67GInJO00j4FIYnjiwE4bNGI/f7FsUUtB4732H6kKcBVtUSjGqRLc8q/a3MnSfvPXcwL7o29I0IAYvPRdy17NM39owmK5r2W+mLj4ozY4EUshnEoyf+277K9+/0c3SipjdAamkhqHotudeQ/wnZEwDnmEhKsI8Dk+KlIQ+r01DK3uQfMcgVoCl9AMjGTgg3kxLwGM/kwsK9VKiagU0EqsFdNU1WK4jZh5CDcDsG3HWbP94u/+P+KMdrwPGd4fSV2zB1ZG3lqdEaK0xt7sOKCnaEREPEwgnGzsUg6upAIudjaw/fUj4/IFw3TWcPLjQ0upUMjwdImBEozH8b+hCz7zNQLGW8zhLwQCgNmwF89u3n336c3t/uK1X3jr1VfE9BlVP07cqqboN7/xH99T9hKsE6INOzteSTsaxOgY2DbGbo/mRDyPmwXqVggZzaT15I9KMCSDHbO8/dmbRjPpPgHHasCUGShmckKGRyBDxualMKHYibsARUw0SWiJWM3VNu/86Md//0zLoR/8RfOVX/uVV+UMGt0ucF022771m/+39OM5CedeF+YvrWu6t7iahkPe2t2u5ZXbcCKShoUZThd+i8khP3ZNaG9+9E1H+tRuuOqOrYaAveSFjA6EE6y4lLAP+1+wEUIpLHPgpNFHyuNkJaj+o1but0//8jvv8dax0Obtt3/h9/8ztjeuXLvdswxs+5vf+vk5KqCuKSSS5Ur9xEgwHFrSkyDszBkzeyPdqtEIVQZzfehf6irVaEAGtqeWckLG10sm+Mb6dIDBh+iAnygmED+YG/GGt/vv/rt3pYfBiBzWnPMf/W8/+W/O5SmqZsjAFbx/9M135JpKHcB0PDQ7Ry2QS8gYs+e2TgRoGihhqMft0F+MyABhk5YzJcFrM7YXe7OaG1iRuA6GhpY88UN6SHmMyhTtbJ7ivL6ZQ4IhmaylO8Jp8tGffvuGCdcJ2hbxYvv/fvAvLre6bfBQGue//ifPNF+As8+MAWFSUR68SBcxc9MMYdQTqpyE8agvT2/ztmRonz99zXUSHbAfD/IQmpsQeolH2W8eM5SAiagkn8pC3guGlezGCRBrgvL+4I//vt0gU1lXy8W3bv/56zs9lQVDZv/Kb/8b42whYapyUFEMtMBtfclzmWgZhelLkvtGhVAYuZr+Ek1k3r/95P034GkY7uAQ1PxpIYNTJSHTFGOGFDAkYCIiBtWOwYpm90CQiBm/f/lH1+bgLOx+a9jld5/+s6/stMnrfJZyeOlL52pXfiARQnFiRglU6uiW/AUAY1SS1U0GLdF6Mgtn6Jvh5UrFlKJP7NknbW/eWM/Cc0sKzP5NpUImwX45LEUcM7i5I18oWykQMYQ4MhcVc9u8/LM/26kdx930CRfp/Kf/x7/8nOIyWMqw21/82ncudcXG96nUiHGvitvXbKKNAjxUrEDj2O7YlKRMPoyXfBUFLjbu1A4Z+VuuQ8Tz8bBx7QsZBBn7QGPdAYRmopWwV+qYgPEAExMxODU4rqQA0z7/42/zTbDLrbObz9/9v/7lWa+3kIeQ6Z+8Dl0i7rWRUQVHCahvkv7aJQ+gh3pIyOvwQICReQa4GhREXdzIrSeNdJDTUEFRwu1qMQB8wkOoJE5CxquQEOMRyutDBHIQf7IUHhVAPpSGvfzjb4sZ22DpJD5QhTVn3//jf2zGeUAlsOb2G3/9TC7shqvd9CvatwxOsvBEDPqFFqRgZZew0ZUsCuQDzsjMo8fRkoBhyevtx7eXqBRAgviAAbrKH420MikFmSb21omrZbaSP80JnZ7pbS+n7rbf+g6sazUSDbWSmJr757/0JXFwpj+7rP/Sw0/F1g3KSwvFpXGbi13mEyRE/bXLZ4DBbJASJ0HhDYK2uGtQ3hBEmphPGfltBCNr33txBfqWVTeYWlFKiRA0xh5vPMggsZUPWbwggwdHxs/a6ZpwGpT4efY3/8FuQINXw4G8Np/8h8+6XWrAoGwvz/VyewHAV22KZAxevKuJC7UfVfikHyIMxf6idFQixAGjMdN+9FKsEtS9yi5EUWXxvVcxHx7BfDliMQAzFcZ1Ei+Ix1q4EAfG62cAZnjTvvun240cMfDW14NvrOHn3/6tL4rVFt6sId5+6admxNZfFmlDTsbAjb01ZiN7xJJJAPEIC08+mua1PiOPldksxGfijAO3STVhBVn1g4QM1ksUZBooZqDNkChYIDKoLxHmC55FyLF7KnN3ef/nH6qV9F59wmUsYorczZ99XjWEVkDajtx87U/tViB0c7A+PJHLaxnX+fUKOBengHIQ/I/FsopPq/IUIIurUPCXX9sz7FVXIu0fixbPC5OATIPFjO+T8QsYs5RSRMZTTZy6S6j4yAAAEABJREFUZ4QPiMQ33/3BxqxsJWvTStq//eB1YS45J6x8KfaK3HYcN0bKH0M3FNAX2OtfpD5czJReMluY8zReINUOU7IRlS79uJfzPVT64cxvQIURJAgJQ0OmiaqkqLBE4oL8jDJfdNIEnJHr4vLNh38ld5qHp9/YKoJ5s80nf/nfixlEVmfol2Nqo3q84QiuN+rUP9id0XeeRUpKsahCUWnojYipwSXLvxNZA9FidVLD9h/IcTU93UHtNGfnuTrt49lEhZBpPMyU8BgKL6SAIZmv+4GsJb1qSRVg+60Pu141ulb+praNnjH2Nts/VTtfmEUWpnLUpv/OWgrfISVjtDOmmGokwOTEEvLlgAf1mYRg7rKLlW6LADDKOdh/tBN73rkigMk4OMHE5HD0PU1jMqBJMplS5otwpWxrR3d4+8O/OxNSopVr53UPsAIDC53uw/dfUxstocG27qHYbdFZS8SL0CeLqqcCGRPTG/ngPxcYy2Z7N9D2oBj5/gviy23C20YcN+kSd6snMPONCJmgnGU0hkeKStsttGLCzJd8GN/WyOHts7/qxST+Vq4W1MsMxCp6vVEtqqzuZ++8oWZtI25w9spHEChUcxOIwRzTV0tlCptIFRSDum37emBe2Y8olYOlFac7iAMeGGu2Rm67A/NIPkIppRIaw2wZ4Ct5zeAXGgi9EuZrRQx6zEobCxfx968/6aRUUcMj6jQjtb0b2P9BFFaUrt/qRel2GwfOmn5zaaZYmpnRdoTGlA0jxmtMf61+dBFxrHqSD0fi+FmaoM5GgbN1lAoyu5OxbtOJTePk0RX7pu3aG0T2LGcJl5gESqmpY75NduVjeNkXITTzhT+w49ZBQP9tf/CfxMbQcqcc4+XlQkPxvtHbAuopwRIim+ud2rgTOWVYJ07ckRWtZ3NbUWq2vQOICbkF/iUSzRCZUqUVKCV77LM/OK9PLWk3Umyg/VzFTutsc7bZqK1YJH1Rw/2c8x3vN8/f1OmoxpanX9vl6s5OQpKmylhqwKN1zDdrKhEAslcg9VUMRvjunn5rp5Y1utnj6iisvuWtfPGNOIGLN/zmVsR4sRWbeLgdP1RFbLqNPPZDM59wEyPeRedVEhXgHDLRYIUXec8RYO+S2ZxA/VIio2s38pQ3iZhzgQxfBPrVbiuYN92+4R9LdW67T+CHgZ5eQsLA73ljqalgvmnqi4lMwHwdIZZTYWwCP3gh99UyaJFFEU2vFpTIjfW0t+/8Wu5jIA7Xca+m3oudnZ/3+71asYJ6sN3jNxi7ts1BvDUkMgng6Dql7qBuZniiObiuaS/Pxb7Y8t00GXGnPVo02fyxPLc3FWXZ8P3LPThrwu0GYFvbVJXjJYj5hp4+DrQXYSxFmS8vozKYyNjvBNbsfCpjXXP27IeC7attIo3G7jeNnCfjiqWUU3vd980Zni8kq4I33dVZ0/es2930vN/3ciNJ91I8YSsBsoCu+vw1CpyIN04rXVHP5+d6//fzK3H0ixACZg8SuAldHytK+E0XyfSX/e25qtpwKqCvFr0D7tLDBAwn4c8zR2UKKyFKfZFMgbLESwQm4Djx2y82WrTIypUnd9gNOtDWQZxv2A0XC+rNfpKuuHt21fGmfdju9z3f73a7m704U1pySCW9WjO5zwtkR6Hmb8flSXjLitqzhx1j7OrKHuJGVQZ2+lcEw9fb66eP0TJiz6bxN/kNJYz5pFUWB7AoNgEI7hsFTEOpJTzZRYuNfvP+T/WZtHo3YHv0tTV0dN0o6sv2ouXRaL2sjP32csObtmNsI0VXz/t+v7vdqXMe97d938F5vgUBHM+NrsYfsNy+kfrm6tFZ03Tn4pAcvAIUv9n4wJpm99L0VaDKVJEcNqK7OyAxQk0Pb7xpavlAUV/SMLKXaBHjNJI5hfrmey/E3i1ujxzrKtVVILW/7Yhi03C5TxB+U872+wtzhJ1s65azdnN+JQ5xEADa7fe8iy1y1Z+oe4FCUPH911WHjIkfm/NNy84fnasj1dR+noHnJxKCO0XmmHxq16tzNzXtDyw0mKjGQ2S2A4zSULZShvf65Q5UEymL7Q3T6QCK3CUB1x+9u5EDxXLTS41fdZKBhoquE1PuDTP7wACOI4/N7pQ607tn6igtEyMunJ9x3htbKaxu+Nt1ADejKgxqgxlVBNWb2bk6yKe7PFNzdYw+RL7kZD0PlTvisadbvJJYBzdbEaklCA0IlTLzuonyXnOL/MWTtpIPLCCSzaQ7KW9+9D2xG52ynb2ticNaET2YMcF84aub95Lt5E4c1QeQynmgaulcYpQAqj8FADs8YXkk88be9YnnrH10JUrVnHXyTEt0OlacwyZK4F8rETSbp7cXcCxSLaX1VZCdHQJrjtRL8BtlXttyhUy4gsoQ8RHXtfsMWQmz++H3dhsD15ip5u5J/52QMdamcInv4e5n5t2kha7gKPwWXn3AoDOxs8LNp70pH5V4PDtTZys+fNCpL2pLNPlS9qB3Ogf8K9FPiSfBogYqiK0MtBvdjlwDj1WE0TZpvdQE5nWV65vASwgYz1ZyzBc9rLvq9vs/3ItZMQr9IEk76wVUmhJBghkDWeGk7ZaLDm4m8YEdwM1oE9On/qHKc1oPX4D6y7wIa84eiwNOLy+11rERtB8puu1HhCtGukkkZJZ98xev2EEXvNYLz41JTdpE3zkFmVLeG6MyJbYSfMrJdPlyu7/9Ye/8ToYxgFXT6IuJyR88gOe6mqvPYE0Bx6/zWrGojPG6v1WuaqMJ8Rh7+HjDmvaytQPD8IFcHRL7Sw9gLEkXNOPvflZKazCiZAIABCFzIuymiUGmTDQWU193hzStzbQY9e/vf2hOk/Ne3hRZ/vLoAOtfeaRW5+BnPpBHvToOoairVuoqvpFNgUTBa95EYeWhpheSS1+9Il1ukm2Z6XN+7mSl5ZBZH5xuwFdFV+lf9nqoxXQX9S6EWooLGeyQ4Qgy2MFTPkoQBYynk9IaTtb7O3/Xo91adOd2cw4Rum0BN5d6fiZIjjX81pdwcFmBSiSzlsA+ztrmsRgJf3BpKksl4Sot1GLFaEjiiOcu05pJqrf9c7lc3zSwHJBTtN11h9AhQyy81pdtIG2lWFGCVi+zlRCz0T/NydFa6XP26X+6pbbJJxwj6Ca/eBMfT68rQE0QMJHcJxiwleolJDEa42ryAHvwUEiW8zPrX+HRNSOgZHmzHaz2j8aJk2Zsf+HM9F5at++/7raQ8eqQwkUgdpCQgbhyvDcoX86MK7SVEK+BvNftB80b/rPndidUV2RlE6JdwDEbZfzqAdVPP701zYgUEzoDR3rwsFCQxs+5PKh0c3l+Jnf1lXWlKDTMHRUluBAQKyJWlP7Gg4VrNLahz2ynNvFSe7Pio9x8v4pHY3wwRSHTFNNeXHr4nbSVQhED7SclZNjTdwOlYN8o7J76i3DOfX7T69N6gLRkP7u2OkfY3saXAjY+1HttaiUsHDUCLA/P2/bqQu0Y7sqZbEjYeq6y81UZF5wlz3imZBiz7fdq4Ey9szqdAK/dim236QkZELgHmQyBwc82FcY1FjHI3jak4PlztI2YL63hBaQOLp/ojRIgWW3YznFlf6aSFeqdFB1MjD2J4eQnl4xtzj3rJ1kdsAl0z0ZELJJMoe6hAkCk0bS+LrBS7vnzV2WHtEwVHEwQrlAqEzJNaCoVgqbCWEL0E9y3W4PIIerdB07mGxDFvGtQk/SfFa5NfB4Sb9jLa5MQrk09TUbLGPZIiJmrR0L7iJNPJFjEbuGxLEMmGrQ+FIB0KBBX8QiAnMkCxTNpX77UJkHAbcE3z/USuZmGTJMzsD12EwFMoJMw77WQ0fOXBWKsZxYVK6wUIGP45WN11DimGJt335fOCKf60NP6V/flxwJurnzm7FxTiqAHJ4qSvEc1bPhotPmJpwCXjxKiW322rD75D7Q43G4zRoFDk4gjyFCWJVWSgAznAIMVleW95pa5/lLu0AAKGbHhcLFY/+orch0c7tOcb/UUNFLCmAS6t9TeX0C+oy/609PkQ7QKEoHRx2tYZFQpubB5580H0DZRM+dZQi1RayfhF47kGkV7fWETFi1mXYeoCHiv20BUfPvxVjaxLRLNuHRwXOHiLW1aA5c8b9rrHzrAgHJ5033ldiHx/TbTeROhKF70+UoCCSEYgczNXp1e7W1rBpLSowThZdq61iFjKvEh1jUticC6NsdF9Znuz6Wj34oAX2aGGxuqHvHksZz7aOSLeYHtc3BwGXjeKD6VjbCm9J5pMNSKEFIYZh6ibteImDIK8fSRHYd0J7kFaiklZNATDWUqsUmsa/fXM4wcarRs0dfad5/pqQKgjCgQB9Uxxjefs9cR0fyxGp+y3gs7woQGn4VrbmhDgcKSv2I34ttZ1ZWD3O7Ci9K//1k13cIs2FJNHOHAOJRa1005ZmhrCfzEOslnPHA9W8Pbp/bcYVug6OIGt3S9/+wjPUaMm37/gfY9uGCWHII0WacWPI8OcaNO3wWl8Ch6JF4yN4w52Rsi+53s9MCukTNOxKJpmwF3SVjXOtRa1zlryY8TbDcE+YXI8PopmDAAOb3dpQrmZwFz8YY2lMxRoOrG5qfXwOUK5nQjmsjolfpDIBQ565hIkCTTldn6Rx1E9VLbP3/F+HzRoUoqUEDJWtec1AJp6zprLeHfhIgxd6yoYS8+dIhRJ+05T5grn7+bRvflR8Ldq9dxuLT5B7fnQc0SW3EYn+9IzGTjJ/CRWZFdln+MarKbj16V0w4txRVXwSY7UbWUEJnc2he+IIq8QwIvAYnxo8AdHZTMMZLnxozD4BVY/uQHiCLG+y+8rgCjUWNESPfBO2jDcDOeFJSe3g2kuunqEQMuoI4xLWTEggpdzVCHIBYDoBRb5BZx4TUU+Qnfo8S8jrtj1BdfKfGGbc2YkrZ10XlJRNWokj94VWFFChhAc/Y/vxWkCFxxxBdV6BSIKYldoIOG096YRBBeh+7ps8cGM3b3cH3TUzMJIROHTMOqTGs/AsQGdIxZW8lnP+5Ugv4ZOJ8qKJivotRnf/mVSzHEqKxrkG77wU/EXCrNMKGUwSHCYwqsaYpUZR6J/U5VfjyYKYeR5rGdg728FbO+wD5MDi+kPx17dWOmEnfKrBLqUfOapMJW6Fik2D2GXvTCarGaw/2NkirGN59/qAGj6se9xY/E7DuLLV19Sa2EvT1Z+4kNBwwbwp1z6Rp6Eob2+WtirQ2mHp5DxptVRcicuAuvqcIML5A5hDsG0F6llHjDfrqV3hhCqEQLxD/zmjaTvD3+N+9/hDcjc2LGbzAnY9ADxVWQioj1X/bBUVrJ71UA8++/dalkhfX6aovRF+PU97ipxGHk0tIHpo/79OSMvYc5sVNK+y0YUpISU8+tcjNj/NT2r35BxtGAca44tvuxZDEgAEdMjvlmXp2U4fkQ8rF82smQtmzAZNK2ublU5+BBiwI8ZeoZc9981hxFyoImw24C6+GNMLMAABAASURBVNrz+JqTlMx2Du27nyrbGnQVq5gYWaD+1S+b8+4x7W3Yu+/LyZi4LHg7QnNRzIup1cTjhFHcd8JGyJj4T8bfeyIHr9U6LdQtLWZoPRQzlXQIGFD8DSi4YBFDX/JEDLSuX+xFIzttqzO3xCMoy/7Jl8/0HAcNGCtiXn4fbezsIALAwshT/+rabGBkrHyHJeeeyhomDd9JuBiAOGe6d0aBe4Dc4IFy4TUBZsg3SeEl0EkOHFDEuJvqkz3/QLvvfHspJuz2r3zpTJneRsC4TvzjW2komTIB+uKDz7OuKzt5TfQYjfG2gCwPJnfYpuFdEdr+5QN1Ud+D8teJmGCLB9rmLuCYeRBH7SLkdfGiwT2Gmub2unUDLqYDxLe2ZBIwam6EJr0WNJsPf6I2fcKcFkpkmxCwrtnECikcaYeXSbE2WDfGZI3uKzcfPbQbDwVWMcYFlkQFLrxmkEoPABPQXvoMCydn9h+6HWLsQF246afpVrx/5UtiI06piNwEX/Vn+6NtZCNwLY4RDociJh89AgVX0uoUqz14Js3tXpoIctmoNQAItUQLGe8W9yBTTP7dA8FXrJNIEWNPx1Ff9x9hiYAEAnp5EXr2mc91yoaCdrX+/Lv3PDsJFc/QFvndnkU7SMaMiYzlnyleeZJ2eVaEIqCUNk+fP9FjS7ZXIm0WWeZmPkggcQCZqsogPHjhS1AiBh4fyj7dq6kx5o3QrCcRYIn23ZufURHCIetm8/7PtZ0ErQWUiCMzYu9oTAdqwjAaE39qkAfPtCt44bDP97e2/aGYQGrJPRohvu4Lh4/rG6X1QTlkPO4LDmVzEY2VZGTMh1t5PF9IPdxP+3h//gUxE1yb1Zj08u7Z22aDyUArOPIC3lIjZh7AsDEAKkkZkXtzLZzd3H705FwvvwbmNVBLAAkUk3FfOOI+IctMvg7hc3SfoU7CIsbGkqJmu7VTdGG2gF25+uAXv/BQ7RQOnXamsl789QtHYrwdJpEYNb8VYuJNm1DSWS3iLxNxX1yquM7L8ENkrFS5SwNG4C2/3Z2BvRzMTls6PnTJEAooRXw5bV4X2dcJwJAiBpyQw9tPxAmgWCGik4wgy3rzVbk4SQlxT5Cz3XefgY3tCDB4lgpnXXqpawoUee8dlbZXKERgM2VJl063ItX9WfP0Sm976+sV7F8JhEzWVuJkDRU4ifAXQlnZs0IhLdbHtu2f92IVIpK1tLLoN2+9ZvzA4QRdvvnpp2rebvQFkNjS1nWuZw9UHIVaaYw+RN2UQI+Nvn9ud2/ydjkhd9ykPcDoGwd9u/4VfGvIwYaytrF1LZTr84/s1IQU8ea8ee3VB3ofRYAXK2s374p9o70yuRiolOYSibDYk/5rl1cVrYUGgTGtk+RP1NTibru/fmgWt1szER1OoCNrvBBbVdkvTcBi6mylmHFN6SQgYtzZJZz1P9/l8lZxL15/tZW73cEZDi5s3n27VxvohcnQ7jRoXdeHvHhgdVquMFuKmUGdRGyz294+f6RWLSFo6PPKQiGjoyCd5HLhMBGTUWn5o8Y15jUopruklNLzF8g5QKXNxCqtx587l6MjgPXCsPng7V5voGeljkuALDewrqNhOKLmspVA93JfPIngoiqZsnn25MoeMANqO/DgOiEDo3heGU6ypUA3DrOVrJQBPAYtouXs452ZToYVNC7N2ZuPxUHGxgsTCJHNR9/fb7DJmSi4vZdBTPpuRhxTh5178asBg2mI+rQmgnaDm7IpvaPi3dxema2HjFoCu/N4Pjx8ZI5J2cqlJm8s+a1HvQj6jHtjrC/Gno708iUyOUmk9t1rr5yJ402AlYRD99H3dptoK5CsRl4s1EqRxUC5JieMn/gDJSUBAsR8A6oEb3KnB1rU/fbFQ7OTjL3v4iZGBiI0hud4J6+nvsgbY00lABrt9n32QinXwPlseRznr3zm3E6VCTivJL0ffW+7iZeVReVMKY+pNnwjGaeu54tCmHW4h9kIaNhfzE579oY6S8a9ugEN4DFmYbaTMIXMtxlGfZGgwczXaStsN/Fm90LRMSjzYEXwnl29/rB1CwmpLcQ3H39fDj9mVWkQp4r50nFTmcbXItEPZGgAgXxCk2vNA8SRgMHLc0lkkCC3sEBGU8JYamAreSZZkf+RcLykTSXzYY565M32mVr/Kfe5C/VSzy7eeND1VuwSeOFN++HbSsJU0YIarZQKAX7Dm4UEJsOpQuEJrRUsZyDbkbqpf/pENwjAmFkoCVVT1FgKHXgcN0Ml9Q2Zr8djfOKro2/30lL2tsPRafD+0aNXwMasjjjAqmIf/K3hMDn9GbzSBIihE87crUdMqfsH27wWPWx7I60lTMeBkAn0kkmMhEyTpb7oxXiGyHg8JjzEwm7L2vQfWzjAEugTRi5ef3DmDpah8CLe4J0fqYMM/FuJgHjMiHm+YWDDIRPM8HCB5JeE4yXmV+PNZvv8SrYEViXBamxPLxGQaYKOna0+XkN8oZEERIw56O/22uxKANZcaeJ2/trDM3FQn6UwlAJotz95l2s/TImIUQHxmCXw4t+iIg4ZMYgzYub9aF/cCibjhrlthfOcfe27Y5h9XCdfRQighgEfvlpCAHLnELBPd/qQUGcaKtXbXz58pbOHJDo55JWsvXn7k401ZCqkBZ9cK6nAhmuleFFIUkkaTpSy0AMrNzfy2EjdJ50t7g4EN3QmC5nGKQKXSQlseDmPAT+VPlLEt791g5BmcoLY7ZJ1r10JD68nWIIStS/+7tPOHcVX2PygrqNn0Y4JBSTF/PIlARngIR08pZJIQmolyrMH4mxEjy07AhnODaecvg3SScQUmcj7ZxQTVkkB8bVvzV6+FJPvbCFkAXp+3j25FP4mTFzCcrDmox+/gDNcigw8MPBk1hIsIWjsNb9V7PU4BeJkMkZSW40cJIBnZ970ekM8kBbYV4bSS/hf4zCT9ODlqUGK+GL/ixE6Rsa8NBvB2+JzfnH1xMzUTYkXsaziJ+/I002smzxS58g+wEp3xKzNZADpYQFgrlH4rwjKpyu/qeneoWcNtqWM3j99wxchWsDgs9JreQyvK3wRjzFCBlyQYX/txIMqC3v04PzCHQCQ8Haw5vnPP5Rn6hUIl6ABlfZDezsMBw3xpOdBI0AS6KXYO4jznNzXxm8tPSnabLQTaiZHda93HdjlwSxT0t43IGASkGmgaoKFj9RD+C6FPCY4UknJmK3beow1Pe+6Bw82G33omqvOoCCiBdrbj362k4uckmWluDB0pbs5eI4STiFxsBr1YE8nX2AqgYJ7isrIHH2AKmH7cjHn4VVrLWmYoENGM9YS0KeJ0evY63mqCuOFtJSsnAG+GcVo9HmKV+fnD9VpjFhTEE3esObjn72QXc+JYLqOo4pKPgVOCwzAOYGiwhjBQoQUm4XBHUbRBhoJDjF6EoxvxfA+pr4OM/ZazFqCmgnm4Ze7msZ4ppHTSugsUW0riXOExRDBg4fN+Zkx/kDt4XY0ObHbn32yQ9vw5iobJgHjJq3rAZjBj/gYISGDGjBpKDmLwX7RMgFKFmfHuAObVS7t80dXemmkydo6fcmxSAgZYM4ynWooyIbTGAwYTyfZJ/rNw6fN2abpHndsI8YcfbkdITHts58+Y5tgwYwLoC/4wfU++Z65meHjQuyMn5jgK2NjiOtqwCBean9oDWK3EuTbS3nIEjKvMlrJwcWJmVAnjeUxgONCL69HY3jTvnHRX8mptqEyIvBi8njvvZsNUtW06e0lB5Ox1Zk875p+vCqwArWUzsIXsNof51SSUUVGT4Fr5qrlHsIlozGgE9fLT6EHz0JKQ6aJct8GS5cEp4ywGChgIGDcJb2qTUfmzUZsNgu0TVhTfv6M7957v9ECphDZfhKguEU+39ocYCVayMBDVRB+SlN3JN+pILU1E4SNMYBkFBlBw0V+7m6ktQQMKQMKN+nBqSbSXGo84zpQSbxaLwG3naeVDH6MiFGoSVDAsCjtzdP3b432HicAFtBKcCZWi4RMdNua6ICA717VmggLGDXzLsozWP/8gT37z1gdvrUEKS5tLjUjHDKEXgp5b2hap5KMahPJPZ7+/Fqvn/RmX0XTiRa8TCvlC5q+i6g8DRL0i0wVkWOnlqCAAR94+2y0Dqy9vX6oIoJpUT6RgTMeSHOpGeiQQQ1FumNC49puZmalDNzVO1ahtnS7dz/Zq4kNrszFPMBLS4XxMibqPAxoWEIXZXuocYaYzUj1J4QSbEw3wddLob++FBodTSrRpxVAt6+FEm0uNUkiE7wNLx0l8I1rPaLkVJL2JHkSl0SLMCS21x8+Za2LX7myStNFnIM7e7QqJS/R5D3QalAXhQtF4sHUj3e8NngXsy8iMrDdyJxFQ3v9SLtkzMPIng7dvoS51GSITIbJ+KyXAAypk5BySgkXnW67ffrpcy6n2vlzelDkXMtjMhDZnXVwCLKHxMI3+z1jOtBjqoQesoAQMNUg2QsPNmkAngSNHNnyzy/cYYbaywCAE5kf3tBEpnGgKarAuFqiaQzcaMjQ3uxGcNpA6J9+oKeQ2+4F+BuVRO4FVEWmbaVqFBGruL0pW8CNF+De12OakWAFbJwwNoqFoSEw2FpCooA1/HYvzq1z94KBJQoyceuauaKk6swXOyGLyfJe+emdYhPLifUvPn6+Rxv7mlfON2oMhur65NY1ETcQJZANe/HRT7Tno1rYZ/xWlg65ZoQOPI/9giZu++vHgLbggSUrnxyRccPbjkw1mMj4cnuQcQ2FDOK98quGTX72uQbTi0+e9u5kFALeueDrWfe7ADGj1ZUur2njQBB6Ysm68IE1yDbnYmaqRAzn+23fox7vpAxMy22iba+IFF4+ELpdUxkwsBQZKUgQmaZSKWE4RbUS+GP8vTJKFosav3z36cfb1m68ZCV0IA5NhXuJWGnkvF9uRIoPmbWJtGKi9BgYTmFBsa5wQRMad/XscqMWdcl0G37Jb/ac930AGK2WzGUnZwCcbl8+8ufIgmNHa4hM45nXiantyrcMfxJ4QYBBOkkfcJ2pcYWL2xcf31o/mME01E/+ekVKydkN1mVkuFhw6DxfrD1Ixu1HgXaS3fLdv0MEzq4uzMkKqrEYbx5wzvst32/dVYccIFkc6zESh/W3+42uAyNkEh6ZQCtxjHgPNKqYqGndzjUuGvqGhQwylYxOstG8w+twRYnb26dPb7A4QVt9UM/b/QyijALemGpmON3uUMz4k1DJEvrqU167uvTuyLZkvO2aft/vtspvbv84muGtKtE32huxWAc+gYiMjBtx4jUIM1ApJagMaSC5r0lTyegkYFhHMcMb1t98fHMTdFWoZaKdE2AqEjRiNWKyRnltcKTV1zEIW3Ge7LjBxaXRpuoSFP2bDT+76m93O7gU2SgRN4CA5vty/vIcz8a3Ljz1x9JerJWgCmwQ+41Idi+QOHLSg7at9Qa+SCXR2yZwxl98+mIPZ9GDrIITqkka4KDZAAAQAElEQVTLzmGL6LpymMetJZgaMTBLmqVQBdPXYKflG+E/gb4Eq3uUC2bTtF2/3Ym1pRCIaHDJ0yAvr86dzjJqx/yBM319rcQc2aYIJdWTqdYNSYzHfK1SspTXMB06yNK8ePqsZ2qrazT87p+ShKhMyEfNVBL0hGQC6hLUSpOjJpY0nSeXexOLqoKx2aVaIAwbCzEnIRfai/Pd9U6JCsticJ62bYU+uz5Dp5T5phKAjNZZxqZqAsxEjIBo65IkxjAgPMPXUF4lbqJ1Kyn37tPr7VbsaceI5fl45YCFupEUgannvw5SC6N2HKoLMeGi32DTsnPhwN/t+j2sDHgYnfqr6lba2u7WWfvy1p2saqsFmTi2dbdbcVAvYjKeCy+6zq1B0A1UaDJESEzIYgwDtiwmmQxrbp893feipqL5kiDwv0ciYRuvlPmWVkcyXlyesYv2TMvJzcV+1+96856dHEgLHpGqyw5ki69n3ctr0HRApgCdpq/st2dwSA/Z1nb1EgGZxue9SH/G6ioQD9h4Qqa1XXTiJlL5hjXy44jw/OXzLWvEYVsRSVTUxoju0Y9LU3u6VbRhQnFa631vz87siKjgVl3T93y7la+/yWgy4Nm5aq5d62lsIHLqHnx5IZZHQuaL51D5k32t/mrI4Wv8qim3ScqydhLG7SdvpAyJM5Hx/sWz273cYhUQtmSAxcO9MLG0ltv7k6+79gLL6ibenp/LF3aL6FnTNbw7uxHaqbXbqROSSc/yNpcvtzvUVcCUX6hBxLrTrRxcAszXyBcnYDBeCPu68dRSrr0SlrWnlOzeH2C8mtJj7f7lp7d2OCCesWUrupRY3YBiR1NycnVuxGQwwzi7MPJFERNNx3jTnrU3O65X8BEJGWYH9nbeXMh9bg0SHG6sgrIXr8+FF89KD7xJa8zryy0AbepIwJB6KaaTPLwEgIHyhXyE8ebp9QtxEGYYsLcEMVdQBLRXrV+zYanV9fkRQ5bBXthcnqNCyWNw9N3N5Y3d6TiuYdVqLwWb85u9BYUhMag6LIb6lw8N5yFn4YFpVoTXt0HEN+yqMR8bK1JKGjA6Ht5m3kKL8f3LZ1tzbImXr95+FOhomDUsagCmSF27WlwGMbFC8fNL8Mp6b0z9Epw17QXvnecOPwsqwPXxzWZv1blTcVYxAZnTyMVuWssAF15oX3sihgNjCVNF0idm72kLD8Yk8IJor935jsBLc7t9thXOKJ6niUoPJRoa1kt4wzMEl0IMabvxiyssK0WzmTFX0Vabs9tw/phRR/YpsyZWtjrWFZCimmTUDCx5eKSyjOySWhoyMRdeQ9VnXL74X0IhQw0QeIAxGur65c22nOuWBMkJyMS8i920PpdoeUIVz3hzeYkkuWxwK1Blq3V7LnevSCVttJkDjKcg0ElEdmB7uzsDw0ZAnviQibnwGjAbw8+VDr5OIpUSGiBwy64dXlh/K8wjvaBksqDhF03U9JhpdwOJikiKtrKLS3RJNrrcf8mZvazdyVOqU68SpgwLA8wChyaZ3kvFuBFgzNhCAJnAhddAzYfeniinJ3eAeIF4QYCxt1E03rDd9vpaOR3cq+GO1wwNYB1/GGST8SkRE7gl0ukyfnHlPe1MadWdFYUTm3gRPCRSBj3P08saV6OKxXrj+CVmVPmOX2CJNx6HKVVLFUrJfBilBGO8FPQlsgLF/EJXEsUhKtJKTaijnHXuW9duFkpxiBU8X7rzKze2AySM0UnO4u3F6BrlOvNLwpudGI4k2g+RHtvQO+P4hW47ZF0jvEAXXuMRX5VuWgwCc4UWMnAqla+UxCXW7HcvbmQPqmikdERTfs96sppc3pSDk4xmvtWiZphsEuW5BGtqgYQxMsbNgO7FEq0EZgA72IbXsdIAXYjx/V47foGppG56kLGaqQlmx0BAmlm4ga7SLwL/EkoJyRhobeuk2e7mxZ43wEMFxqetOh3YGuEl8IMfyFbChbiwm5xb4mr229K8V34Xf/d8o40aV3rTKpZCii8vd2ZprUnbBk/ZS7XE9VEOwFTCQ5IaSFDEMEh8sYQBWXm6ILCTIPMFNjNQSubQWX1X6iMxeqT7lC6fmxgSHidb1RxpsKGaOxBimvNzWw7dA1vJV4BuFC2yl9vT9k0rZwQ5huP6dwOq1NUoDsHCRS15hZABRMaJF/2liTCZhvL4ptwxGEG+oWTxAiQMVkryaMib3m1oZuarANOzvO5NMRAhAQO2iTeYZ5QgoFo4C1Xn/updpvwwpgtLESPrTbVM7yY3wG6OAeN2ofQKQ8FFZrEVwovY2MyTOHCkoPEljMf407w3SXzN8gEnXaw3ht9cb9VcpwxE6Pl5dFSUiO2/sXIbfjM5YrLWnewerbUOtU6SHEZ3G6Dh7bQpsRuTG6hGDaf+7G+3+GAzykfiTdYymzzFBgm8+eGOTJFqKdvNKZ2ESIwdH7DkV0fav7xWexK4Vo6JtNr2LEsAyCPjk5giFBtaTGgZA1pZEZb/oz6o5LJ27Kmdsu3+KW47X/lnd9uDmYVkQTyXvvy+b4GQgWIaQyZc5dYQprUpO6EUw19RQwkNQ6qr22sxJh+3UUY2H/F4ggNq7TDG76MTRXOFc7JRunZt0Kux5A2r2OUXuTqGNawV65Wkpur7vunN5vsmr34vnBTJqvP0mP6x1+uggmmb8BKeudmQxNcrUKKawGfMUHJ7f4i7u2v1cukwrv1Y+U23y/zwLB2VLBXQYIdIYCRZY8j8Yp04tMEuGzGP8n63Q2n1+96cBxLNEPcaKxackKHn+Uam4TUeaPKvDWm6+whlDASMOodguy88QW8MaEqflbbSaJWE7Mp4auguaF4LGCVETP1JsFjPo8WUwHa72Wx7I47E2kg7XBTPF000cKn1uzNrWgb+GLBYMhy8bkK1lBWtvtYlea8FjFiMtRcvF65Ritby8MYsfZLaDaSIbvuUMp+pk0ANk+OLhnCEjwk/lRhqC8xH3XJte7a73dtuGRt1Re3p5JiVC+JLL88IB466cNKm8clE3YiFBM5jvqFOcoCR7GW7E3M9UI/BtRkNKR2ZeDCrGTxbiRqQSQeil6FCIksiSFoRD00/QBxBbRW9iBVEPNVunvfGXWHSCYpAsF/mf92roQk4ZTNQSBG1xAn5QpWZcOdRMsYOJ4mf+5vbzNr2wmaqEUdpraruYuu6bosz2rWK249QVGqirWKqbl0NhJU0jCLB2N4tu3gRNpJNheW0k3Ori7GCxtdKhg6HEx4aNOPBMyRyAponZIwlMlLK3N6WnFU6HaNIpghfcow/JgHSWMvZ1Zhm2gupkRyxCXOwtcjUKjUw0RfpMB570CLFxON2dByihcILaygqo6VstnkDChOzrYWU2W2jqnZazITPpwSzRcxY4xqnkZCmRv+0fK/WIUFHnO5qUsBg8uHycBRCzqRTX6ncKMEG7DDIpNW8E613YlqJHL3mUPUa9Rw0NNS4ad6ruIwAzA12DyXC+JYDxCQkEIEMdR68ETl7VCYkNZBVGy2075DV7KrOmNMBY4WtpLx6pWV2Pm700wQ9gSCQM0UihgdWQ0wx+XAJeK919PY7OcWjNORiEo4H71JcqPs9LxiJrMZN1qLGN13T9PsNEry2ruW4clAaQ0/hGHbKpkaF8DDsWJY+scCIl5hWCifIMPR2WWOJMJMAXvC0mIbz3a7K6TGE7lDNEnsaoavk7JOU6ZpGS+SuSrDnnTSgnaTRWgksNPfLY85Gks9Dfw0oEZ1bJOgWh2IlEDGUz5eHliLBpigrKWpbO967Q/N8htBXa63mPSW5E7qwPVg2EhmJkngy1uewccO3mw0eShJVpkacKDEJ0CICHGuJlEU+AdUaljh2zBKMROobAYUhl143tIjhNTIm4L2NAkzdbs0xVVHTvOm45nXnme3A8iJH9tp9rxwvJoasvKI3EMpergN22zmEDzi7CiQLyBP0A9NbhmPWyykRA/g+WYammPdqzOxFV4gR+kiYqBVTCoPNtPokDpeQS4ia38lRSFP7otLsPJlo3WulZLY3NvHD4AsTx5sNT3JeADhOQBpKoYhhIMWwlJHSR3wxYIBAAiY70OfttddMFMiEIrM2x2YaU4ehhrJ1LPutGDdxnY8r3x7BPaDzS3yI6Q2x7HwqgaHl81aVP1BJvqHk1vM3CbUUr0FkDkbwYjDT78ygR6ZBqk0WCstljY5iTbNHVYzkEte9TRZMLPdNHEodms0QU/KHcHH5tNYHhwdW7dEFhpjCgsGv+2tHqtCETihcKJevpZv+BfQz1EkQMEIlmQlAVSETPe0jqwkEj6lLIW5YhoWELeq6KcxaNMvOzhD3KAKs473YkMrP2VN8hCL0qLRuGeXCs1MwAEaAueS0UoOoTNgteE4pAbvaY7373joM2KSASd6HN2N91X4fzXxjYEkIF0AcfQIgV0Rvz+wW8H6ipn53epJRdPQ0tpEXxT4UadDyxq6MjNlJzCVTNm3T00nAjwB4r1RIYkvrnPmHX6co2MXFiRjx5MAbypm1c6wlINxqweIP9Ond72/cllUwBWOLci7NiTLSG8nRyBDHajQEkJzxINM4MQOHN2JaqFIn9ZLSJd4pGnKMJ1Yu57bJ29Z2TGaGmeEUHcVsw2s+bKKKrzsu5znBRC1exJQ7tefHgEA8Zniv+e7kTNy0ZqjYccUMi5/mvUi85NJDEQr8NlFNUz5XwYlUN2uzKK+QW/glIUuHlE9AfIl33zebcC8d3Rl7u8JgsNADSsTO8VM56GuQ+qJ/TeDxRXopwWhCGeP+7+V0dze6nhv8qIJWEFDqVNP48ZEGNjPDC/N10YgHjImDwIRT5ikMwlt9v9GLarF80csLykpLFiEMDjkGN4oJ2y0lEJFpsDsmMMjIEoBPwGO8ve4c4615v4K4vn1BJGKwT/MJOBjT2YWYI9WTThmLGc25XIUBlW/5QnBPhb0YUbaYAWMvdSXNxA/QZNfrGgkSdd5xrBoivcj7ClSS0kbwpHNXiPQ7xW/b2o5sYhalWsktE1HDBT7fIUIOPseIreyN6LEbmDuLhRQwpq2gYWPWrFeVkYYLJaMc4TU9zbSr2jPAMmWOJAxWuQnmi8wkjX+9uoRVvVY+khNVxPvGhyZJqql/Qi0W+HwDD4l312kKE4N80OXpnnQD1eG5CpGKAMqfeLF0KJFGaOQJViieH6Y1Dw9NrFAtpV/CqVef4A2T8iXPxORNcaqoewc+Xx+EpATyHwq6mlsTa6+AnFtT9Vb+Y4D79NqtdbRphvoWCTcyirlN3fAh60MHCjgOLnklxSIWvZNjL5rB4L2Ice500QdGrDUU6ERMXqF1PQ7pCjuuK6pLWjvZnA3XNJ46cB81vZFPtO6KFCH5AriJ0un5hAB8s/j3BQUh9DHVdepJVQRdgoJGKG+nitX7kTDVzHAq5bDhVO1axW8Vkj/aZtAB0eOHQCVOuKGjaUV7ydrdWJ5wtRIbTS5Hb6BioS/WRvL2Ixol1WFG0AAAEABJREFUYMrZ3KRtLJhvrfkRC5Laqi/gGiRiYNaH2ipLfYUsTalG9SN1xN3AIrJsXQIA+ODRwSMwbgOKxg88zghLpGUqVLTYWBkTriVIIr40UUfSESe0J6J6cAATQKBU8cGD4eaKOawO4hN+Y+BxUxqDHLn7INlIcDH9s+BGVRQcna6vIlHh201j98HTycDnHA+xVBpgMsLbYc9DfFeX2itbYTkjhh/129UqqF9CaTZNIXA9pevdqbk+Jub4ZPxKU4jBzLVCQ+pEfYtBfffkr1RJxu/h5Eowfh3DF5l1LJCvYM5QzEkotGQuh4qmUt6NVUfTAaYoeKZC6I+p03mwH3kuUODihznrq3JVQGAnhW48vTqEQGQRx6GVkM/OQ5nmpQGz5flca8pUdqc+lv/QUDXu44WwlXQb1ZfFT8jtcKhdL14TE0pGDeQQscg8aDFSVGYcG3Ua66xLPMup1KoBXHqrOKanKSYIGGiqx5H+mILiY33u34GEVWETjMc6x50n86DaIkEWKQEEFqux5Ei26yUof5S0AOOHQAybDzuBq0n96AbKumgHR0OPMF/bFYVHxigntFwJRwOKC1tc+mu8tclymdThUBZWnMGU4dCK5OYn5agbZeOMZ8PJ5+0p2JhpxnIK2ayr8OlOL7YjAXj0Gjvk1OgSqVwQ0sI5uZ7lEg4KJEqWtLI8IkeDAvtSGppYBdHpDLM3xoMuXidRvY4MkDaR0uh11zQboOdWoDUCarjASRjYDj5tDrP02WsqKl2VgUygXsMSqIg7htF5Vtdi6QMhWUxHS3Wn0C1pOm1YuaDjx0cJki9BkAgiBrZNDETgVWNsI+Zj/DjmV0gtC/3evnCFG2yEchoerBE8HLQBw+fojQnUTjF1mPNWeOlhjLhaVdfC8ocjo7ZF7K3cuBJY9FMkakGhI4VyRffR4xXe3CMMpSIBTGSP0BNcwzu2gM3uYU7M3R/BLwdI9lQcz1ohovpqNRLNu0Q1eX4kktA22RB47zS5cUoI8RRPFowy1WAUf9FFWcO6F/blNldXwxRHMEBWC/XwWmSAAxaQDOXGHbRap9wz3BUkbCmEIJ/CQJUUNgIlUWEgBJlvGDap3wB9VBaBaGO+gwjllnUR20hhpVd1GvAYK2hzYri0WK2S666nwgy5msAHEEaIL6F9yGhtELN4qNVRJYTU8ZcggsMDr5bujARNqIUKqVg+VvRdfS0fRs8dIUZmM511TffssEWDgYp0dLJ0SaVkXXVh6eBPKpu8fGNkv4x7NqKhZKlQPKEK4lNmcabzgC7XaebgRU1Nj77k8BJXaLCl8FMBkqg+ECZMqZGwBsOOyfx76mIV9x1Z54XzdmmnR4XFaZ9wx97yNsZ8S18B1mjQ/Xz6Yj25sSITLZbg3TXWrf807XkLGZO2uMPx9SZvd4wK5b2/NKUU+MPg0R0QdeSszWitaQ2FRYNGFv7p30aXyE4PGDy+UdhuiU20goQLilRvXhcVs4DOypyj8YyVoT9C4V2WOZi/L6/Ps1I/bFUzhuAbSO4ZQgwQeKGLWzHvNBoVupE9HwwY0GcwIRdYnbVacrUwRDc/w0oJwSdPYcAgjGw2mwZn01vX5PoxWi6ACKWWA90qFTwiv9EBUv6EhcHDS7ErA0I2kfTyoCAeoC9QuWaMpKgMhnttTvC+tGbIqxtS+0R5dEP50cpFTLRLTlUBicCm2NDOj1JeboqNUQHOkZKCRT7Bpt7VLJJAXt0k8RIXCanno8VMn9tFPEEkzeLVnZF1KaU0vPLLWJEelqlMEogmo3gnmBme6uEF7rXkCpAiY6BcI6XvkZ43XqdCWWlZJnoyVRQkhqHRUV5pYHWVWX5uEQP0XVnprWMUAdK7n6WzZQs3klfLLSSqRETyyMCbwTKgA1v0sdLR/5ABF2ul+DxdaydgNUmtdgvgQrLkKrxk3rxYWKH9C8ir4DZPp1U3zD+SQ8a7ABsLGM9VyqtnVJXfA9v3BA1RRyTcw8OeK1fdVmbyCXJt5o1f9Fyq7GXv5TlbVW7iyJrc6r14oJQ8SACyU3MByrkQQmU71LvLsZLW8CA/X2RJDxJs1WEW9mMWvNvv4FYh78A6SYWuVVO1acOPTicWQd5pAyTh5nZ8ybiEGTGhxUuAVRrKlU0QT4kEDHPfB8/D88aGhtOl3IPVZJeqFNjN1bFY5t+YIlL7OsSnsQdSKJFJhFpPF6LEhJ4ww9Gjg/OE32cDzNC48TQQjxmcZERruMEB3DWJ5SQlGoZFJnz7Eq3+NZaziFZhkpcEOO0WbemDZlRVjOa5lMUfSoz4jQeVj+7XsM2jCx5o1zbcjgxdzhWfj0cSq05nvkaPP41noNUWFyoBsHeUPxLJql8hsvaoaF18jA5EaHhBMiU1E8cAkc9kywUSYS6FlPIBjHkv34NXKaZjVW0mO3hJicuUQkr51cgF4SQ5GqaR/ERQPl7ZQZhqN6SwwOWWahYzMtaAJ1OUP8JjhqgmIiXEb+CiSVoh8VK/mpGG3rJteiZkbctGekFQJYx+PDa6Xpp7eXEzGhg5uas0aXJzydGzNqPcx2fDWiz4G0xkmDeAHhGKypqPBLFYE/jgMiWilj+fEzG+0PdcTsX4wflQM6rKy5xQA4Fc0zLSY69xy9m9I8tvtzdYIaVUElqATBWQNePCSMTktkMHrrFwZ57Ys4FXzE7xZeWnFwd5JSLYWJFnSZESxtd7d7uXyOwHEDe1MsFv9nh1BBvrsGaOkN4CxY9aKj+RUImzGG8CkumvHD5UOWszERssoWJVqivN/ryTmax4QQTG0prqhiT6XlFUFUaQ30Qxx+o1KsBOSekktTN6gopapu8dfTXC1FAHoUFxQHzzH/RvhBsuUCIgYtPX+uGC9o6pPzo2Hylm4g9XKaaodoFGaXyzQWfBUiqYOH9h5DmRfq/OGEbIG5SzLL20sR+JKkpt+wXo9O+jC2NNhKEhaTzFFROeoZyiusGIDRA2vkoiV7hVibo87/XEvlKN+e4ZW5IWe3KC8WRiSw5yndIkWqmitO2YHDgxo8DbbTCEZEAw3RYp3rhSJFv9XFg9ceJLMxmsSYO7IFl/dJ5NPTBEHWqUfkGqr7NmnjBBuuF+Qoj40laDueKl4Y6sa8tOFvWlVqaopJmUouc5iQ+ZLaGlBhGKkjJ6JulCWsgPA7O1AoW+lVF1/kEAAGqjz7sukMxJvORzS62k9VXHiJAQzrgUI4XbWLY1OjtS29v43qPACo36fGuDJw78KVXpJats6ClskKiRKadKSva7zBqH+P7QdSHzwIDmSGJ5xGobK4qUc8xshScRM1EvDY/3DgHkRyxNsOjpUn8MLauGPLRoiAx+RoaX8JpIHMKTq2jPmFmzYvOVsx3MkaBjQ2ppkieHUr53eId+22WarnS2fVUYW/SYJZ19gZjfxqO2kSTARH/hwfOFQPVb6We9k7TIMoZCIK6xYnsWj9FxpSErBHkzIseZIO8hBDkGsL1cssgwFESYxyTwFwmuIT3Vp296PDvlnvST9AgEuEud75ZPd2K48CkynFlQRkg72pedbEH3kJM/CDDDmS/L1zjLzKTyHkrWIr07hEu3REOgXhfPKQdr1kwTliJGVVYeZCz4urkw9f4x5L5k4BKLlBB5kUKiXMKAa94kQZ3jY0kDBjoHl2SCh52b1l6AfabEpjA1DyPHdjXLd1jaax4iIimMCswWauHBMK9dNkTm9MR+DpBtS9J4IJTDIhIbyBHdGfd0NboQkzH5N6EwGreWhtZWZK+i5FSnwWHYhGk2NLflNJNmCbLGef2rIuRUaaV0Ngnz2nsw4SnIJhn2hglrnVCo8wQmkx9f8jT18y9A2hucsRcmRQ/u1fGYZAHpRUv5B1P5zddmZOADlNLa7SWHDLRvm99r0SkfKI4XpmK+QBo4pkWcWqKu1ye6TMgtKeFTZbNkcHTRt6pjATYlnwUxkX1gQgyp68SEjzIaHVyeXAalwczZqhFD98/QNQpsPjexgWpBy7RgPU+AmOS07HBb6Lx1pOMBqzD6/OSKIglBNoWQmU/AxIwYTqkiTytlfFWaAYlbaiRy+GugjVfQBhKR5Wa4weMOPRAPvU25w25QyJB7NkEO45NIJzxE8PLU9Bg83USPRBI5gyM4kasedzS6x4ej2OZyW6R3op4PGkf2sVjBCkNwJJNv4rFmijAT7GxhvU5FztDPzhZTLwtkixsloCKLaJr1MNWttRCTEil/tEjkhJCMgyy8zAeTjEGtkjyTe2nCWh1CO4MljKVqt4kduyZ0M1ZukGb7X0GWSJZEjKSyEB1HjyGJDHM0L58ikblwB1otOrgRAw81Uy82p6mbZG6MNxmDkVPxI2fCRgoWXk/M0/THg4YPI3hOqwEp5MICVAjbDPRJl4D+xpUSdXcSW4mmMym1H7sT9f5XbyVWtMSUKoGXSOLn/MOUxYHqQggcvmBBphJhlYYnVZoLkvkOKKE97r60mqpUCn5APpSykUiCM7D1kvXBE88VJl9doEGJekqHEiz4fpCQhZm/s1nnzudqxpw1G2YeXTqbyg4qLqzSIslKyBZYVuUhZSyxIQlGE89eTlDMwoyIeSOAnXpKKTgkSEXCZzmI9Url1UBhkS4pMc00/yzOCsYDYrO8tNkt8WI5UxkTvxJiZypJUiu+QfA5C0VpcLeP1y00lcR6JT7hC0R6YV4lpccAE+q1mTpgDk8Nug8uQKRyMosjhmWnIhopkqI0mPSED+MUpp2DF9vSt4AmZEllPlr43ARKpPr0o9qQZOgTvIAVJjyCHSL4vBmhS2ulaczIuLzyvUp1ySb2FUlx0eH1Paq4lWHcaGqifP7IUQw7IechjjuzTUutoh0ToiKkpFoKRh+C0s7Totl2qArpMo4AdkG2nB7/w7d5iVYyEie6+mQY8qOKYMywL+zxS8+x8oRyI38vS2xHZuHgoKxkIl/zm3L1cXlqBbgelTEFb0PzwOFNGnsYoY0o10g+Wm0ZsmYVobCFWLjA3EkW7EpwUsjct54311PTWind+nV20XzSIbMrw3TJmlDxJrOhqyhh7OT1fGiggwZqCTws+6uCjXSjitNyYsGdjV0RouLAH/KmxQl5NakGxBQKD5sTHSwbqxo+3qKeJLBBrxAyGp/zGPvbMGJIfNWJXKkSVYug+MkzyZkEwVVEg1O4DdOZZnA1nggrFjMHhYtHZi04oGCBYsdXSpr+gg/ZhHlbqXoshWx0VNaSzLCxBPbXyoacsvTSATdC9+BITcpqo/KpU6a2aosMLCXqzY0Kcdal1ozAslXUHRJ1RFJhTBgjmVHML1heuNQDlLjCu4OW1wqVA2WRsiSuqVTqVK5FYgD/DE+DmejBSHnR7uebKwWr8qUUkkY2iV6qC3QjDHyQjS4Mm/sZ1/zxdvGqFw8hWFNJ8UMrY9StXNXlJNEUFhMpomLpFYVsDac8yZkS84FZlkSjtWKRP4R60O4bz/U2y+VVCci+4zEGhsl8S746P/EAAAIBSURBVIkwNOjzKYSCh8/mt489Tumc8AcvTm9IrOHPESO0aAtoLWi8WqRvxYIGXDdJgU1sX56QFCD8TWTj84RRrsFoLtTdSO8sSaM4TG9DxasQ20TacI4t+rAoo7yi6prTSlTINpKxvehyI/nlMZ10PniP9DHbOQB1VisOUI8syZLX67+pAkWq7S1gT7P0+1iUqe01MbrUzbR1nW/ZMF7EdkvWVdhKYZeH2Kysd1tNzSRHYPJ0PiUXFwjQF+MkDfcHFiE3Bl3E48tyDo+WMf9/bde2BCEIQrXp/z953Ql1ALmppQ9NS0Iqigd0LZkbejahA7VuM40deE+DeZr3dMxCO7XhiFeGSEokwE4nOk4sE60LGdvM1WYhYOQZM4CfBKT7msPehOTaZzmbCAE+iJEKClvmO2VoVoVa8Eyfl4+Ak5fKy/r2wpN2R/MiMS8NxHBVARd0GW+VwC4FS9P2hECwQLrod6FtcsWpP8w0tqDFl9P5lPdziuGG+/EaPqGQAq3niIpr/nbO/LNKcB07ik0GGQ36jiyvMS0AOtlhyIYQ14F68bUn0IyRodLJVUzbTzglrotT9haPk8Clv4DfwHpmRTI5lfvXpyV2lviKTi0XWp2DkMN7hYLlV77qO0kzuVU9rcGlHFJ9MECuGrRbGeWoTeV/5Wr4AjtNc8bbYglsZvgD2fqTn3wvgbwAAAAASUVORK5CYII=","prof_fundo.png":"data:image/png;base64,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"},e=document.getElementById("cena"),t=1080,n=1920,s=(J,ie=0,Te=1)=>Math.min(Te,Math.max(ie,J)),r=(J,ie,Te)=>J+(ie-J)*Te,a=J=>J*J*(3-2*J),o=J=>J*J*J*(J*(J*6-15)+10),c=(J,ie,Te,oe=a)=>oe(s((J-ie)/Te)),l=J=>1-(1-J)**4,h=new Wr({canvas:e,preserveDrawingBuffer:!0,antialias:!1});h.setSize(t,n,!1),h.outputColorSpace=hn,h.autoClear=!1;let d=new Yi,f=(J,ie=!0)=>new Promise((Te,oe)=>d.load(i[J],Me=>{Me.colorSpace=Ht,Me.flipY=!1,Me.wrapS=di,Me.generateMipmaps=ie,Me.minFilter=ie?Qt:Ut,Te(Me)},void 0,oe)),[A,x,v,p]=await Promise.all(["fundo.png","xicara_rgba.png","prof.png","prof_fundo.png"].map(J=>f(J))),u="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",R={t:{value:0},cx:{value:new We},z:{value:1},cam:{value:new D},luz:{value:0},foco:{value:.64},ab:{value:0},fu:{value:A},xi:{value:x},pr:{value:v},pf:{value:p},l1:{value:null},l2:{value:null},vs2:{value:new We(788.6,1402)},tr:{value:0},so:{value:0},be:{value:null},bk:{value:0},vap:{value:1}},T=`precision highp float;varying vec2 u;uniform float t;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}`,E=T+`uniform vec2 cx,vs2;uniform vec3 cam;uniform float z,luz,foco,ab,tr,so,bk,vap;uniform sampler2D fu,xi,pr,pf,l1,l2,be;
const vec2 F=vec2(1122.,1402.);
vec2 par(vec2 p,float d){float k=d-.45;return cx+(p-cx)/(1.+cam.z*k)-cam.xy*k;}
// frente de luz que entra pela janela
float frente(vec2 q){float s=(q.x+(1402.-q.y)*.28)/1500.;float n=(fbm(q*.004)-.5)*.16;return smoothstep(0.,.34,luz*1.5-s+n);}
// desenho da janela projetado
float jan(vec2 q){vec2 g=vec2(q.x+q.y*.42-t*16.,q.y-q.x*.16);vec2 a=abs(fract(g/vec2(330.,300.))-.5);float s=.045+.02*n2(q*.01);float v=smoothstep(.47,.47-s*1.7,a.x)*smoothstep(.47,.47-s*1.7,a.y);float folha=smoothstep(.32,.62,fbm(q*.0075+vec2(t*.10,t*.05)));return v*mix(.45,1.,folha);}
float raio(vec2 q){vec2 o=vec2(-260.,-60.);vec2 d=q-o;float a=atan(d.y,d.x);float r=length(d);float n=fbm(vec2(a*9.,t*.12))*.75+fbm(vec2(a*26.+4.,t*.2))*.35;return smoothstep(.42,.9,n)*exp(-r*.00085)*smoothstep(-.1,.25,a)*smoothstep(1.5,.9,a);}
vec3 noite(vec3 c,vec2 q){float y=dot(c,vec3(.25,.6,.15));vec3 n=mix(vec3(y),c,.35)*vec3(.30,.42,.72)*.16;float lamp=smoothstep(840.,980.,q.x)*smoothstep(740.,640.,q.y)*smoothstep(.10,.42,c.r-c.b*.9);n+=c*lamp*1.15;n*=mix(1.9,1.,smoothstep(100.,210.,q.x));return n;}
vec3 ilum(vec3 c,vec2 q,float par){float f=frente(q),j=jan(q);vec3 dia=c*mix(vec3(.62,.60,.62),vec3(1.62,1.34,1.02),j*par+(1.-par)*.55);float borda=f*(1.-f)*4.;return mix(noite(c,q),dia,f)+c*vec3(1.5,.75,.28)*borda*.55;}
vec2 dsk(int i,float n){float a=float(i)*2.39996,r=sqrt((float(i)+.5)/n);return vec2(cos(a),sin(a))*r;}
float ns(vec2 p){return n2(p)*.68+n2(p*2.03+9.1)*.24+n2(p*4.1+3.3)*.08;}
float fio(vec2 p,float k){float a=abs(ns(p)-.5)*2.;return exp(-a*a*k);}
float vapor(vec2 q){float y=(850.-q.y)/540.;if(y<0.||y>1.3)return 0.;float s=t*.30;float bal=(sin(y*2.6-s*2.6)*62.+sin(y*5.3-s*3.9+1.)*24.)*y;float X=(q.x-662.-bal)/(118.+190.*y);
vec2 p=vec2(X,y*1.15-s);vec2 w=vec2(ns(p*1.1+vec2(1.7,s*.4)),ns(p*1.1+vec2(6.2,-s*.2)))-.5;vec2 w2=vec2(ns(p*1.7+w*2.6+11.),ns(p*1.7+w*2.6+23.))-.5;p+=w*1.5+w2*.75;
float fino=mix(26.,7.,smoothstep(0.,.9,y));float a=fio(p*vec2(1.15,.55),fino)*.75+fio(p*vec2(1.9,.8)+5.,fino*1.3)*.45;a*=.25+1.5*smoothstep(.32,.72,ns(p*1.3+31.));a+=.34*smoothstep(.35,.8,ns(p*.9+17.));
return a*exp(-X*X*2.1)*smoothstep(-.01,.13,y)*pow(smoothstep(1.28,.18,y),1.25);}
float po(vec2 q,float g,float seed,float r){vec2 v=q+vec2(t*9.*r,-t*14.*r)+vec2(sin(t*.6+q.y*.01),0.)*9.;vec2 i=floor(v/g),f=fract(v/g)-.5;float h=h1(i+seed);vec2 c=(vec2(h1(i+seed+3.),h1(i+seed+9.))-.5)*.6;float d=length(f-c)*g;float R=r*(3.+h*9.);return step(.62,h)*(smoothstep(R,R*.72,d))*(.4+.6*sin(t*(1.+h*2.)+h*40.)*.5+.3);}
void main(){vec2 p=cx+(vec2(u.x,1.-u.y)-.5)*vs2/z;
 vec2 q=p;for(int i=0;i<4;i++)q=par(p,texture2D(pf,q/F).r);float d=texture2D(pf,q/F).r;
 float coc=abs(d-foco)*ab+smoothstep(20.,-140.,q.x)*17.;vec3 c=vec3(0.);float lod=log2(1.+coc*.22);for(int i=0;i<18;i++){vec2 k=q+dsk(i,18.)*coc;c+=lin(texture2D(fu,k/F,lod).rgb);}c/=18.;
 float wall=smoothstep(900.,780.,q.y)*smoothstep(150.,230.,q.x);
 c=ilum(c,q,mix(.55,1.,wall));
 // letreiro na parede
 vec2 qt=par(p,.02);float lt=1.3+coc*.02;float a1=texture2D(l1,qt/F,-.5).r,a2=texture2D(l2,qt/F,-.5).r;float vs=smoothstep(0.,.12,tr*1.25-(qt.x-300.)/900.+(fbm(qt*.01)-.5)*.10);float a=mix(a1,a2,vs)*so;float fr=frente(qt);
 float grao=.90+.10*fbm(qt*.35);vec3 tinta=vec3(1.,.90,.74)*mix(.52,1.34,jan(qt))*grao;c=mix(c,mix(c*1.25,tinta,fr),a*.97);
 // x\xEDcara
 vec2 r=par(p,.64);float dc=texture2D(pr,r/F,2.).r;float mk=texture2D(xi,r/F).a;r=par(p,.64+clamp(dc-.66,-.16,.03)*.55*mk);
 float cc=abs(.64-foco)*ab;vec4 x=vec4(0.);for(int i=0;i<8;i++){vec2 k=r+dsk(i,8.)*(cc+.35);vec4 s=texture2D(xi,k/F,-.35);x+=vec4(lin(s.rgb)*s.a,s.a);}x/=8.;
 float som=exp(-pow((q.x-690.)/250.,2.)-pow((q.y-1222.)/26.,2.));c*=1.-.35*som*frente(q);
 x*=step(0.,r.x);vec3 xc=ilum(x.rgb/max(x.a,.001),r,.45);float bri=smoothstep(520.,430.,r.x)*smoothstep(840.,960.,r.y);xc+=vec3(1.,.62,.28)*bri*frente(r)*.10;c=mix(c,xc,x.a);
 // vapor iluminado por tr\xE1s
 float v=vapor(par(p,.55))*vap;float lv=mix(.10,1.,frente(par(p,.5)));c+=mix(vec3(.35,.48,.75),vec3(1.,.86,.68),lv)*v*mix(.09,.40,lv)*(.7+.6*raio(p));
 float ra=raio(p+cam.xy*.2)*smoothstep(.1,.9,luz);c+=vec3(1.,.70,.38)*ra*.34;
 float pp=po(p+cam.xy*.5,120.,1.,.35)+po(p+cam.xy*1.4,230.,7.,.75)*.5+po(p+cam.xy*3.,430.,13.,1.9)*.20;c+=vec3(1.,.78,.48)*pp*(.08+ra*1.3)*smoothstep(.0,.6,luz)*.8;
 gl_FragColor=vec4(c,1.);}`,C=new Et(new kn(2,2)),w=new Wi,_=new Gn;C.frustumCulled=!1,w.add(C);let N=(J,ie,Te={})=>new Bt(J,ie,{type:In,depthBuffer:!1,...Te}),M=(J,ie,Te={})=>new _t({vertexShader:u,fragmentShader:J,uniforms:ie,depthTest:!1,depthWrite:!1,...Te}),y,U,z,G,X,Z=()=>{[y,U,z,G,X].forEach(J=>J&&J.dispose()),y=N(t,n),U=N(t>>2,n>>2),z=N(t>>2,n>>2),G=N(t/12|0,n/12|0),X=N(t/12|0,n/12|0)};Z();let H=M(E,R),j={i:{value:null},d:{value:new We},li:{value:0}},V=M("precision highp float;varying vec2 u;uniform sampler2D i;uniform vec2 d;uniform float li;void main(){vec3 c=vec3(0.);float w=0.;for(int k=-10;k<=10;k++){float g=exp(-float(k*k)/36.);vec3 s=texture2D(i,u+d*float(k)).rgb;if(li>0.)s=min(max(s-li,0.),vec3(3.));c+=s*g;w+=g;}gl_FragColor=vec4(c/w,1.);}",j),re={i:{value:y.texture},b:{value:U.texture},c:{value:G.texture},t:R.t,fade:{value:1},vi:{value:1}},de=M(T+"uniform sampler2D i,b,c;uniform float fade,vi;vec3 tom(vec3 x){return mix(x,1.-exp(-(x-.6)*1.6)*.4,step(.6,x));}void main(){vec2 q=u-.5;vec2 ca=q*dot(q,q)*.006;vec3 k=vec3(texture2D(i,u+ca).r,texture2D(i,u).g,texture2D(i,u-ca).b);k+=texture2D(b,u).rgb*.42+texture2D(c,u).rgb*.50;k*=mix(1.,smoothstep(1.05,.25,length(q*vec2(.95,.82))),.55*vi);k=tom(k*fade);k=pow(max(k,0.),vec3(1./2.2));k=mix(k,k*k*(3.-2.*k),.18);float g=h1(gl_FragCoord.xy+fract(t*7.13)*431.)-.5;k+=g*.035*(1.-k.g*.6);gl_FragColor=vec4(k,1.);}",re),xe=(J,ie)=>{C.material=J,h.setRenderTarget(ie),h.render(w,_)},Be=matchMedia("(prefers-reduced-motion: reduce)").matches,qe=document.querySelector(".hero"),tt=0,Ge=0,q=0,K=0,fe=0,Ie=!0,ve=performance.now(),Oe=1,lt=()=>{let J=e.clientWidth,ie=e.clientHeight,Te=Math.min(devicePixelRatio||1,J>900?1:1.5)*Oe;t=Math.max(2,Math.round(J*Te)),n=Math.max(2,Math.round(ie*Te)),h.setSize(t,n,!1),Z()};new ResizeObserver(lt).observe(e),lt(),addEventListener("pointermove",J=>{Ge=J.clientX/innerWidth-.5,q=J.clientY/innerHeight-.5},{passive:!0}),new IntersectionObserver(([J])=>Ie=J.isIntersecting).observe(qe);let b=(J,ie,Te,oe,Me,Ze)=>{j.i.value=J.texture,j.d.value.set(1.1/oe,0),j.li.value=Ze,xe(V,Te),j.i.value=Te.texture,j.d.value.set(0,1.1/Me),j.li.value=0,xe(V,ie)},Qe=(J,ie)=>{let Te=t/n,oe=c(ie,0,1),Me=l(s(J/3.6));K+=(Ge-K)*.05,fe+=(q-fe)*.05;let Ze,Ye,S,m;Te<.82?(Ye=1402,Ze=1402*Te,S=690,m=701):(Ze=s(1180+260*Te,1500,1680),Ye=Ze/Te,Ye>1340&&(Ye=1340,Ze=Ye*Te),S=1122-Ze/2-4,m=Math.min(1330-Ye/2,1402-Ye/2)),R.vs2.value.set(Ze,Ye),R.t.value=J+6;let L=Te<.82?1.9:2.15;R.z.value=r(1.06+(1-Me)*.14,L,oe),R.cx.value.set(r(S,Te<.82?665:690-Ze*0,oe),r(m,Te<.82?880:772,oe)),R.cam.value.set(K*46+r(20,-6,Me),fe*22,r(.02,.22,oe)),R.luz.value=r(.12,r(1,1.14,oe),a(s(J/4.2))),R.foco.value=r(.64,.6,oe),R.ab.value=r(9,26,oe),R.so.value=0,R.vap.value=1.05,xe(H,y),re.i.value=y.texture,re.b.value=U.texture,re.c.value=G.texture,re.fade.value=r(.3,1,s(J/.8)),re.vi.value=.8,b(y,U,z,t/4,n/4,.72),b(U,G,X,t/12,n/12,0),xe(de,null)},Pe=()=>s(-qe.getBoundingClientRect().top/Math.max(1,qe.offsetHeight-innerHeight));if(window.cena={pinta:Qe,medir:lt},document.body.classList.add("viva"),Be)Qe(9,0);else{let J=0,ie=0,Te=performance.now();(function oe(Me){if(requestAnimationFrame(oe),!Ie||document.hidden||window.parar){Te=Me;return}let Ze=Me-Te;Te=Me,++J>20&&J<140&&(ie+=Ze,J==139&&ie/119>26&&Oe>.6&&(Oe=.62,lt())),Qe((Me-ve)/1e3,Pe())})(performance.now())}})().catch(i=>{console.error(i),document.body.classList.add("semcena")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
